// Progress merge tests: `npm run test:merge`. Two devices, each with its own progress; merging in
// either direction, or twice, must give the same result and lose nothing.
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { createServer } = await import(resolve(root, "node_modules/vite/dist/node/index.js"));
const server = await createServer({ root, server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const { mergeBackups, parseBackup } = await server.ssrLoadModule("/src/storage/merge.ts");
const { answer } = await server.ssrLoadModule("/src/lib/leitner.ts");
const { addDays } = await server.ssrLoadModule("/src/lib/dates.ts");
await server.close();

const item = (key, box, last, seen, correct) => ({ key, box, due: last, last, seen, correct });
const backup = (items, meta, activity) => ({ app: "alpaca-greek", version: 1, exportedAt: "x", items, meta, activity });

const phone = backup(
  [item("w:1", 3, "2026-12-20", 4, 3), item("w:2", 1, "2026-12-26", 6, 2), item("w:3", 2, "2026-12-10", 2, 2)],
  {
    course: { done: { "e1-l01": "2026-12-01", "e1-l02": "2026-12-05" }, writing: { "e1-l01": "Γεια" }, current: "e1-l03", resume: { id: "e1-l03", step: 2 } },
    mistakes: [{ id: "my.a" }],
    reviews: { r1: { date: "2026-12-05", score: 12 } },
    activeDay: 4,
    wordDirection: "ru-el",
  },
  [{ date: "2026-12-20", answers: 30, correct: 25 }],
);
const mac = backup(
  [item("w:1", 5, "2026-12-24", 6, 5), item("w:2", 4, "2026-12-22", 5, 4), item("w:9", 1, "2026-12-24", 1, 0)],
  {
    course: { done: { "e1-l02": "2026-12-03", "e1-l03": "2026-12-24" }, writing: { "e1-l01": "Γεια σου, Ελένη" }, current: "e1-l04" },
    mistakes: [{ id: "my.a" }, { id: "my.b" }],
    reviews: { r1: { date: "2026-12-20", score: 16 }, r2: { date: "2026-12-21", score: 9 } },
    activeDay: 7,
    wordDirection: "mix",
  },
  [{ date: "2026-12-20", answers: 12, correct: 12 }, { date: "2026-12-24", answers: 40, correct: 31 }],
);

const byKey = (b) => Object.fromEntries(b.items.map((s) => [s.key, s]));
const { merged: onPhone, summary } = mergeBackups(phone, mac);
const m = byKey(onPhone);

// Cards: the copy answered last wins, counters take the larger value, nothing disappears.
assert.equal(m["w:1"].box, 5, "the Mac answered w:1 later");
assert.equal(m["w:2"].box, 1, "the phone answered w:2 later (and got it wrong): its state wins");
assert.equal(m["w:2"].seen, 6);
assert.equal(m["w:2"].correct, 4, "the larger counter is kept");
assert.ok(m["w:3"] && m["w:9"], "cards known to one device only are kept");
assert.deepEqual(summary, { added: 1, updated: 1, lessons: 1 });

// Course: lessons are added up, the earliest finishing date is kept, the longer text wins.
const c = onPhone.meta.course;
assert.deepEqual(Object.keys(c.done).sort(), ["e1-l01", "e1-l02", "e1-l03"]);
assert.equal(c.done["e1-l02"], "2026-12-03");
assert.equal(c.writing["e1-l01"], "Γεια σου, Ελένη");
assert.equal(c.current, "e1-l03", "the hand-picked current lesson stays as on this device");
assert.equal(c.resume, undefined, "a lesson finished on the other device is not resumed");

// Reviews, mistakes, settings, activity.
assert.equal(onPhone.meta.reviews.r1.score, 16, "the later review wins");
assert.ok(onPhone.meta.reviews.r2);
assert.deepEqual(onPhone.meta.mistakes.map((x) => x.id), ["my.a", "my.b"]);
assert.equal(onPhone.meta.activeDay, 7);
assert.equal(onPhone.meta.wordDirection, "ru-el", "settings stay as on this device");
assert.deepEqual(onPhone.activity, [{ date: "2026-12-20", answers: 30, correct: 25 }, { date: "2026-12-24", answers: 40, correct: 31 }]);

// Both directions give the same cards, lessons and activity; merging again changes nothing.
const { merged: onMac } = mergeBackups(mac, phone);
assert.deepEqual(byKey(onMac), m);
assert.deepEqual(onMac.meta.course.done, c.done);
assert.deepEqual(onMac.activity, onPhone.activity);
const again = mergeBackups(onPhone, mac);
assert.deepEqual(byKey(again.merged), m);
assert.deepEqual(again.summary, { added: 0, updated: 0, lessons: 0 });
assert.deepEqual(mergeBackups(onPhone, onMac).summary, { added: 0, updated: 0, lessons: 0 });

// Answers with the rule card open (`sup`). Answers carry a date, not a time: on the same day a right
// answer with the card yields to the other copy, whatever the counters say, and the winner's state
// travels whole. A wrong answer with the card is a mistake like any other: it competes on the counters.
const sup = (key, box, last, seen, correct, mark) => ({ ...item(key, box, last, seen, correct), due: "2026-12-29", sup: mark });
const phone2 = backup([sup("g:a", 1, "2026-12-28", 2, 2, "right"), item("g:b", 2, "2026-12-28", 1, 1), sup("g:c", 1, "2026-12-28", 1, 1, "right"), item("g:d", 3, "2026-12-20", 4, 4)], {}, []);
const mac2 = backup([item("g:a", 2, "2026-12-28", 1, 1), sup("g:b", 1, "2026-12-28", 3, 3, "right"), sup("g:c", 1, "2026-12-28", 1, 0, "wrong"), sup("g:d", 3, "2026-12-27", 5, 5, "right")], {}, []);
for (const [a, b] of [[phone2, mac2], [mac2, phone2]]) {
  const r = byKey(mergeBackups(a, b).merged);
  assert.equal(r["g:a"].box, 2, "a success without the card beats a supported answer of the same day (it has fewer answers)");
  assert.equal(r["g:a"].sup, undefined, "and no `sup` is left over from the other copy");
  assert.equal(r["g:a"].seen, 2, "counters still take the larger value");
  assert.equal(r["g:b"].box, 2, "the same the other way round");
  assert.equal(r["g:b"].sup, undefined);
  assert.equal(r["g:d"].sup, "right", "a supported answer on a later day is the later answer and wins, with its mark");
  assert.equal(r["g:d"].box, 3);
}
// Two supported copies of the same day: the wrong one wins (a right one with the card yields), with its mark.
assert.equal(byKey(mergeBackups(phone2, mac2).merged)["g:c"].sup, "wrong");
assert.equal(byKey(mergeBackups(mac2, phone2).merged)["g:c"].sup, "wrong", "both directions agree");

// The review's timeline: the phone answers X right without the card in the morning (box 3) and
// exports; the Mac imports the file, then the learner does the lesson again with the card and gets X
// wrong. The Mac's copy descends from the phone's and is later: either device, merging the other,
// must keep the mistake (box 1, due tomorrow, marked), not the morning's success. And the mirror: the
// same with the devices' roles swapped.
{
  const D = "2026-12-28";
  const morning = answer({ key: "g:x", box: 2, due: D, seen: 4, correct: 3, last: "2026-12-26" }, "g:x", true, D);
  assert.deepEqual([morning.box, morning.seen], [3, 5]);
  const redo = answer(morning, "g:x", false, D, true);
  assert.deepEqual([redo.box, redo.sup, redo.seen], [1, "wrong", 6]);
  const first = backup([morning], {}, []);
  const second = backup([redo], {}, []);
  for (const [a, b, label] of [[first, second, "the phone merges the Mac"], [second, first, "the Mac merges the phone"]]) {
    const x = byKey(mergeBackups(a, b).merged)["g:x"];
    assert.deepEqual([x.box, x.due, x.sup, x.seen], [1, addDays(D, 1), "wrong", 6], `${label}: the later mistake with the card wins`);
  }
  // A supported RIGHT redo on a card that was not yet known yields, and loses nothing: the box was not going to move.
  const early = answer({ key: "g:y", box: 1, due: D, seen: 1, correct: 1, last: "2026-12-27" }, "g:y", true, D);
  const redoRight = answer(early, "g:y", true, D, true);
  assert.deepEqual([early.box, redoRight.box, redoRight.sup], [2, 2, "right"]);
  for (const [a, b] of [[backup([early], {}, []), backup([redoRight], {}, [])], [backup([redoRight], {}, []), backup([early], {}, [])]]) {
    const y = byKey(mergeBackups(a, b).merged)["g:y"];
    assert.deepEqual([y.box, y.sup, y.seen, y.due], [2, undefined, 3, early.due], "the success without the card stays, the counters take the larger value");
  }
}
// The second review's timeline (S2): both devices hold X as a known exercise (box 3–6). Device B gets
// it wrong (without the rule the day before or the same day, or with the rule the same day); device A,
// not synced, does the lesson again with the rule on day D and gets X right. The redo leaves A's card
// untouched, so either device, merging the other, keeps the mistake: box 1, due the day after it.
{
  const D = "2026-12-28";
  for (const box of [3, 4, 5, 6]) {
    const common = { key: "g:x", box, due: addDays(D, box === 6 ? 50 : 9), seen: 6, correct: 5, last: addDays(D, -5) };
    const redo = answer(common, "g:x", true, D, true);
    assert.deepEqual(redo, common, `box ${box}: a right redo with the rule leaves the card as it was`);
    for (const [label, wrong] of [
      ["wrong without the rule on D−1", answer(common, "g:x", false, addDays(D, -1))],
      ["wrong without the rule on D", answer(common, "g:x", false, D)],
      ["wrong with the rule on D", answer(common, "g:x", false, D, true)],
    ]) {
      for (const [a, b, dir] of [[redo, wrong, "A merges B"], [wrong, redo, "B merges A"]]) {
        const x = byKey(mergeBackups(backup([a], {}, []), backup([b], {}, [])).merged)["g:x"];
        assert.deepEqual([x.box, x.due, x.sup, x.seen], [1, wrong.due, wrong.sup, 7], `box ${box}, B ${label}, ${dir}: the mistake is kept`);
      }
    }
  }
}

// Idempotent: merging again, in either direction, changes nothing.
const once = mergeBackups(phone2, mac2).merged;
assert.deepEqual(byKey(mergeBackups(once, mac2).merged), byKey(once));
assert.deepEqual(byKey(mergeBackups(once, phone2).merged), byKey(once));
assert.deepEqual(mergeBackups(once, mac2).summary, { added: 0, updated: 0, lessons: 0 });
assert.deepEqual(byKey(mergeBackups(mac2, phone2).merged), byKey(once));
// A backup of the old app (no `sup` anywhere) merges as before; a file with `sup` parses as any file,
// and a `sup` that is neither "right" nor "wrong" is dropped.
assert.deepEqual(byKey(mergeBackups(phone, mac).merged), m);
assert.equal(parseBackup(JSON.stringify(phone2)).items[0].sup, "right");
const odd = parseBackup(JSON.stringify(backup([{ ...item("g:z", 2, "2026-12-28", 1, 1), sup: "maybe" }, sup("g:w", 1, "2026-12-28", 1, 0, "wrong")], {}, [])));
assert.ok(!("sup" in odd.items[0]), "an unknown mark is dropped");
assert.equal(odd.items[1].sup, "wrong");

// Random two-device histories: 200 000 pairs from a common state, each device answering 0–3 times on
// the same or later days, with and without the card, right and wrong (the real `answer`, redo rule
// included). Merging must be commutative (A into B = B into A) and idempotent (merging again changes nothing).
{
  let seed = 20261228;
  const rnd = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pick = (n) => Math.floor(rnd() * n);
  const D0 = "2026-12-20";
  const history = (start) => {
    let s = start;
    let day = start ? start.last : D0;
    for (let k = pick(4); k > 0; k--) {
      day = addDays(day, pick(3) === 0 ? 1 : 0);
      s = answer(s, "g:r", rnd() < 0.7, day, rnd() < 0.5);
    }
    return s;
  };
  const same = (x, y) => JSON.stringify(x) === JSON.stringify(y);
  let pairs = 0;
  let nonCommutative = 0;
  let nonIdempotent = 0;
  while (pairs < 200000) {
    const start = pick(5) === 0 ? undefined : history(answer(undefined, "g:r", rnd() < 0.8, D0, rnd() < 0.5));
    const a = history(start);
    const b = history(start);
    if (!a || !b) continue;
    pairs++;
    const ab = mergeBackups(backup([a], {}, []), backup([b], {}, [])).merged;
    const ba = mergeBackups(backup([b], {}, []), backup([a], {}, [])).merged;
    if (!same(ab.items, ba.items)) {
      nonCommutative++;
      if (process.env.MERGE_DEBUG && nonCommutative <= 3) console.log(JSON.stringify({ a, b, ab: ab.items[0], ba: ba.items[0] }));
    }
    if (!same(mergeBackups(ab, backup([a], {}, [])).merged.items, ab.items) || !same(mergeBackups(ab, backup([b], {}, [])).merged.items, ab.items)) nonIdempotent++;
  }
  console.log(`merge: ${pairs} random two-device histories: ${nonCommutative} not commutative, ${nonIdempotent} not idempotent`);
  assert.equal(nonCommutative, 0, "merge is commutative");
  assert.equal(nonIdempotent, 0, "merge is idempotent");

  // And 200 000 pairs of arbitrary states of one card (any box, counters, dates and mark), as a file could hold them.
  const days = ["2026-12-26", "2026-12-27", "2026-12-28"];
  const any = () => {
    const seen = pick(7); // 0: put into the box, never answered (a words step, a lookup)
    const s = { key: "g:r", box: 1 + pick(6), due: addDays(days[pick(3)], pick(4)), seen, correct: pick(seen + 1), last: days[pick(3)] };
    const mark = pick(3);
    return mark === 0 ? s : { ...s, sup: mark === 1 ? "right" : "wrong" };
  };
  let arbitraryBad = 0;
  for (let n = 0; n < 200000; n++) {
    const a = any();
    const b = any();
    const ab = mergeBackups(backup([a], {}, []), backup([b], {}, [])).merged;
    const ba = mergeBackups(backup([b], {}, []), backup([a], {}, [])).merged;
    if (!same(ab.items, ba.items) || !same(mergeBackups(ab, backup([a], {}, [])).merged.items, ab.items) || !same(mergeBackups(ab, backup([b], {}, [])).merged.items, ab.items)) arbitraryBad++;
  }
  console.log(`merge: 200000 arbitrary pairs: ${arbitraryBad} not commutative or not idempotent`);
  assert.equal(arbitraryBad, 0, "merge is commutative and idempotent on any two states");
}

// A card put into the box but never answered on one device yields to the other device's answers, whatever the dates.
{
  const introduced = { key: "w:7", box: 1, due: "2026-12-29", seen: 0, correct: 0, last: "2026-12-28" };
  const answered = item("w:7", 4, "2026-12-20", 5, 4);
  for (const [x, y] of [[introduced, answered], [answered, introduced]])
    assert.deepEqual(mergeBackups(backup([x], {}, []), backup([y], {}, [])).merged.items[0], answered, "an answered copy beats a newer copy with no answers");
}

// An empty device takes everything; a wrong file is refused.
const empty = backup([], {}, []);
assert.equal(mergeBackups(empty, mac).merged.items.length, 3);
assert.deepEqual(mergeBackups(empty, mac).merged.meta.course.done, mac.meta.course.done);
assert.throws(() => parseBackup("not json"));
assert.throws(() => parseBackup(JSON.stringify({ app: "other", version: 1, items: [] })));

console.log("merge: all checks passed");
