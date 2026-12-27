// Progress merge tests: `npm run test:merge`. Two devices, each with its own progress; merging in
// either direction, or twice, must give the same result and lose nothing.
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { createServer } = await import(resolve(root, "node_modules/vite/dist/node/index.js"));
const server = await createServer({ root, server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const { mergeBackups, parseBackup } = await server.ssrLoadModule("/src/storage/merge.ts");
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

// An empty device takes everything; a wrong file is refused.
const empty = backup([], {}, []);
assert.equal(mergeBackups(empty, mac).merged.items.length, 3);
assert.deepEqual(mergeBackups(empty, mac).merged.meta.course.done, mac.meta.course.done);
assert.throws(() => parseBackup("not json"));
assert.throws(() => parseBackup(JSON.stringify({ app: "other", version: 1, items: [] })));

console.log("merge: all checks passed");
