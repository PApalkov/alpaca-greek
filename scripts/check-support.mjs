// "With the rule, then without" tests: `npm run test:support`. The scheduling of answers given with
// the lesson's rule card («Правило») open (src/lib/leitner.ts, src/lib/support.ts) and the card itself
// (src/program/focus.ts), on the real course content. Ends with a simulation of the whole course,
// one lesson a day, every typed answer given with the card open.
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { createServer } = await import(resolve(root, "node_modules/vite/dist/node/index.js"));
const server = await createServer({ root, server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const { answer, isDue, keepsKnown, BOX_INTERVAL_DAYS, SUPPORT_KEEP_BOX } = await server.ssrLoadModule("/src/lib/leitner.ts");
const { addDays } = await server.ssrLoadModule("/src/lib/dates.ts");
const { endRoundPick, pickWarmup, ROUND_MAX, ROUND_MIN, WARMUP_SUPPORTED_MAX, supportCounts } = await server.ssrLoadModule("/src/lib/support.ts");
const { ruleCard, lessonHasCard, firstSentence, leadingSentences, CARD_ROWS, CARD_LINE } = await server.ssrLoadModule("/src/program/focus.ts");
const { WARMUP_ITEMS } = await server.ssrLoadModule("/src/lib/lesson.ts");
const program = await server.ssrLoadModule("/src/program/index.ts");
await program.loadEpochs(program.WRITTEN_EPOCHS);
await server.close();

const on = "2026-12-28";
const tomorrow = addDays(on, 1);
const state = (key, box, extra = {}) => ({ key, box, due: on, seen: 3, correct: 2, last: "2026-12-20", ...extra });

// ---------- answers ----------

// The rule before this change, copied: an answer without the card must give exactly this.
function oldAnswer(prev, key, ok, day) {
  const base = prev ?? { key, box: 0, due: addDays(day, 1), seen: 0, correct: 0, last: day };
  const box = ok ? Math.min(base.box + 1, 6) : 1;
  return { key, box, due: addDays(day, BOX_INTERVAL_DAYS[box]), seen: base.seen + 1, correct: base.correct + (ok ? 1 : 0), last: day };
}

// Without the card: as before, for new cards, every box, right and wrong, and old records (no `sup`).
for (const prev of [undefined, ...[1, 2, 3, 4, 5, 6].map((b) => state("g:x", b))])
  for (const ok of [true, false]) {
    const got = answer(prev, "g:x", ok, on);
    assert.deepEqual(got, oldAnswer(prev, "g:x", ok, on), `unsupported answer from box ${prev?.box ?? "new"} (${ok}) changed`);
    assert.ok(!("sup" in got), "an answer without the card writes no `sup`");
  }

// With the card, right: counted right, but not moved up; due tomorrow for a try without it.
const supNew = answer(undefined, "g:a", true, on, true);
assert.deepEqual(supNew, { key: "g:a", box: 1, due: tomorrow, seen: 1, correct: 1, last: on, sup: "right" });
const supBox2 = answer(state("g:b", 2), "g:b", true, on, true);
assert.equal(supBox2.box, 2, "a supported right answer keeps the box");
assert.equal(supBox2.due, tomorrow, "and is due tomorrow");
assert.equal(supBox2.sup, "right");
// An exercise already known (box 3 and up: a lesson done again) answered right with the card: the
// card is left exactly as it was (no new date, counter or mark), so it is in no round and no warm-up
// queue, and a mistake on another device still wins the merge (check-merge.mjs). `keepsKnown` is the
// same condition, asked by the practice screen for its plain «Верно».
assert.equal(SUPPORT_KEEP_BOX, 3);
for (const box of [3, 4, 5, 6]) {
  const prev = { ...state("g:k", box), due: addDays(on, 9) };
  assert.deepEqual(answer(prev, "g:k", true, on, true), prev, `redo from box ${box}: unchanged`);
  assert.equal(keepsKnown(prev, true), true);
  assert.equal(keepsKnown(prev, false), false);
  // Wrong with the card: a mistake as always, also for a known exercise.
  assert.deepEqual([answer(prev, "g:k", false, on, true).box, answer(prev, "g:k", false, on, true).sup], [1, "wrong"]);
}
for (const prev of [undefined, state("g:k", 1), state("g:k", 2)]) assert.equal(keepsKnown(prev, true), false, `box ${prev?.box ?? "new"}: not known yet`);
// With the card, wrong: a mistake as always (box 1, tomorrow), marked.
const supWrong = answer(state("g:c", 4), "g:c", false, on, true);
assert.deepEqual([supWrong.box, supWrong.due, supWrong.correct, supWrong.sup], [1, tomorrow, 2, "wrong"]);
// The try without the card the next day: an ordinary right answer that moves up and clears the mark.
const cleared = answer(supNew, "g:a", true, tomorrow);
assert.deepEqual([cleared.box, cleared.due, "sup" in cleared], [2, addDays(tomorrow, 2), false]);
// The same day, in the round «Без правила»: also an ordinary answer.
const inRound = answer(supNew, "g:a", true, on);
assert.deepEqual([inRound.box, inRound.due, "sup" in inRound], [2, addDays(on, 2), false]);
const wrongInRound = answer(supNew, "g:a", false, on);
assert.deepEqual([wrongInRound.box, wrongInRound.due, "sup" in wrongInRound], [1, tomorrow, false]);

// ---------- what can be supported: typed production only ----------

const kindOf = (kind) => ({ id: `x.${kind}`, kind });
assert.deepEqual(
  ["choice", "translate", "listen", "build", "spot", "choose"].filter((k) => supportCounts(kindOf(k))),
  ["choice", "translate"],
  "only a gap (choice) and a translation count as supported",
);

// ---------- the round at the end of the lesson ----------

const e105 = program.LESSON.get("e1-l05");
const pIndex = e105.steps.findIndex((s) => s.kind === "practice");
const items = e105.steps[pIndex].exercises.map((_, i) => program.LESSON_ITEMS.get(`lesson.e1-l05.${pIndex}.${i}`));
const kinds = (list) => list.map((q) => q.kind);
const supportedAll = (pattern) => items.map((item, i) => ({ item, state: pattern(item, i) }));

// Everything answered with the card today, a few of them wrong.
const wrongAt = new Set([3, 9, 14]);
const all = supportedAll((item, i) => ({ ...state(`g:${item.id}`, 1), last: on, sup: wrongAt.has(i) ? "wrong" : "right" }));
const round = endRoundPick(all, on);
assert.equal(round.length, ROUND_MAX, "the round has at most ROUND_MAX exercises");
assert.deepEqual(round, endRoundPick(all, on), "the choice is deterministic");
const typedWrong = [...wrongAt].map((i) => items[i]).filter(supportCounts);
assert.deepEqual(round.slice(0, typedWrong.length), typedWrong, "the typed ones answered wrong come first");
const rest = round.slice(typedWrong.length);
assert.ok(round.every(supportCounts), `only typed kinds (got ${kinds(round)})`);
const typedRight = items.filter((q, i) => !wrongAt.has(i) && supportCounts(q));
assert.deepEqual(rest, typedRight.slice(0, rest.length), "then the right ones in lesson order");

// Only today's supported answers count; comprehension questions never; fewer than ROUND_MIN: no round.
const few = supportedAll((item, i) => (i < ROUND_MIN - 1 ? { ...state(`g:${item.id}`, 1), last: on, sup: "right" } : { ...state(`g:${item.id}`, 1), last: on }));
assert.deepEqual(endRoundPick(few, on), [], "fewer than ROUND_MIN supported: no round");
const yesterday = supportedAll((item) => ({ ...state(`g:${item.id}`, 1), last: addDays(on, -1), sup: "right" }));
assert.deepEqual(endRoundPick(yesterday, on), [], "supported yesterday: the warm-up's, not the round's");
const fresh = supportedAll(() => undefined);
assert.deepEqual(endRoundPick(fresh, on), [], "nothing answered: no round");
const choose = { id: "x.choose", kind: "choose", question: "?", options: ["a", "b"], answer: "a" };
assert.equal(supportCounts(choose), false);
const withChoose = [...Array(4)].map(() => ({ item: choose, state: { ...state("g:x.choose", 1), last: on, sup: "right" } }));
assert.deepEqual(endRoundPick(withChoose, on), [], "comprehension questions are not part of the round");

// ---------- the warm-up the next day ----------

const due = (n, box, sup, prefix) => [...Array(n)].map((_, i) => ({ item: `${prefix}${i}`, state: { ...state(`${prefix}${i}`, box), ...(sup ? { sup } : {}) } }));
// Without `sup`: real mistakes first (box 1, correct < seen), the newest first; then the lowest boxes,
// course order. A first right answer is also box 1 but no mistake (correct === seen): it waits behind them.
assert.equal(WARMUP_SUPPORTED_MAX, 6);
const at = (prefix, n, box, last, seen, correct) => [...Array(n)].map((_, i) => ({ item: `${prefix}${i}`, state: { ...state(`${prefix}${i}`, box), last, seen, correct } }));
const old = [
  ...at("o", 5, 2, addDays(on, -3), 2, 2), // box 2
  ...at("f", 6, 1, addDays(on, -1), 1, 1), // box 1, first answer right
  ...at("m", 2, 1, addDays(on, -5), 3, 2), // box 1, wrong five days ago
  ...at("n", 2, 1, addDays(on, -1), 2, 1), // box 1, wrong yesterday
  ...due(3, 3, null, "p"),
];
assert.deepEqual(pickWarmup(old, WARMUP_ITEMS), ["f0", "f1", "f2", "f3", "m0", "m1", "n0", "n1"], "without `sup`: the four mistakes, then the lowest boxes in course order; shown in box and course order");
assert.deepEqual(pickWarmup(old, 3), ["m0", "n0", "n1"], "the newest mistakes first (yesterday's two, then one of five days ago)");
assert.deepEqual(pickWarmup(at("f", 3, 1, on, 1, 1).concat(at("o", 3, 2, on, 2, 2)), 4), ["f0", "f1", "f2", "o0"], "without mistakes: the lowest boxes first, as before");
// A lesson done with the card open: 12 supported exercises due, plus 6 older mistakes.
const burst = [...due(6, 1, null, "old"), ...due(12, 1, "right", "sup")];
const day1 = pickWarmup(burst, WARMUP_ITEMS);
assert.equal(day1.length, WARMUP_ITEMS, "the warm-up keeps its size");
assert.equal(day1.filter((x) => x.startsWith("sup")).length, WARMUP_SUPPORTED_MAX, "supported ones take at most WARMUP_SUPPORTED_MAX places");
assert.equal(day1.filter((x) => x.startsWith("old")).length, WARMUP_ITEMS - WARMUP_SUPPORTED_MAX, "older mistakes keep the rest");
// Newest lesson first: yesterday's supported exercises before older ones, wrong before right, then box.
const dated = (prefix, n, last, sup, box = 1) => [...Array(n)].map((_, i) => ({ item: `${prefix}${i}`, state: { ...state(`${prefix}${i}`, box), last, sup } }));
const queue = [...dated("week", 10, addDays(on, -7), "right"), ...dated("old", 4, addDays(on, -3), "wrong"), ...dated("new", 4, addDays(on, -1), "right"), ...dated("newWrong", 2, addDays(on, -1), "wrong", 2)];
const fromQueue = pickWarmup(queue, WARMUP_ITEMS);
assert.equal(fromQueue.length, WARMUP_ITEMS, "only supported due: they fill the warm-up");
assert.ok(["newWrong0", "newWrong1", "new0", "new1", "new2", "new3"].every((x) => fromQueue.includes(x)), `yesterday's first (got ${fromQueue})`);
assert.deepEqual(fromQueue.filter((x) => x.startsWith("old")), ["old0", "old1"], "then the next newest, older than a week last");
const withOthers = pickWarmup([...queue, ...due(6, 1, null, "mist")], WARMUP_ITEMS);
assert.deepEqual(withOthers.filter((x) => !x.startsWith("mist")).sort(), ["new0", "new1", "new2", "new3", "newWrong0", "newWrong1"], "with older mistakes due: the 6 newest supported");
// Few others: the free places go to supported ones.
assert.deepEqual(pickWarmup(due(12, 1, "right", "s"), WARMUP_ITEMS).length, WARMUP_ITEMS);
assert.deepEqual(pickWarmup([...due(1, 1, null, "o"), ...due(12, 1, "right", "s")], WARMUP_ITEMS).filter((x) => x.startsWith("s")).length, WARMUP_ITEMS - 1);
assert.deepEqual(pickWarmup(due(3, 1, "right", "s"), WARMUP_ITEMS).length, 3);

// ---------- the day after a lesson, on the real course ----------
// Lesson e1-l05 done today with the card open, every answer right; a backlog of older supported
// exercises (two lessons, three and five days ago) and old mistakes also due tomorrow. The warm-up
// tomorrow brings this lesson's exercises that the round left.
{
  const progress = new Map();
  const put = (q, s) => progress.set(q.id, { item: q, state: s });
  const lessonItems = (id) =>
    program.LESSON.get(id).steps.flatMap((s, si) => (s.kind === "practice" ? s.exercises.map((_, ei) => program.LESSON_ITEMS.get(`lesson.${id}.${si}.${ei}`)) : []));
  for (const [id, daysAgo] of [["e1-l03", 5], ["e1-l04", 3]]) {
    const day = addDays(on, -daysAgo);
    for (const q of lessonItems(id)) put(q, answer(undefined, `g:${q.id}`, true, day, supportCounts(q)));
  }
  // Pretend the older ones are still waiting (missed days): due tomorrow too.
  for (const [k, d] of progress) progress.set(k, { ...d, state: { ...d.state, due: tomorrow } });
  const mistakes = due(4, 1, null, "mistake").map((d) => ({ ...d, state: { ...d.state, due: tomorrow } }));
  const today5 = lessonItems("e1-l05");
  for (const q of today5) put(q, answer(undefined, `g:${q.id}`, true, on, supportCounts(q)));
  const roundToday = endRoundPick(today5.map((q) => ({ item: q, state: progress.get(q.id).state })), on);
  // In the round «Без правила» the first one is answered wrong: an ordinary mistake, no mark.
  roundToday.forEach((q, i) => put(q, answer(progress.get(q.id).state, `g:${q.id}`, i > 0, on)));
  const roundMistake = roundToday[0].id;
  assert.deepEqual([progress.get(roundMistake).state.box, progress.get(roundMistake).state.sup], [1, undefined]);
  const left = today5.filter((q) => progress.get(q.id).state.sup).map((q) => q.id);
  assert.ok(left.length > 0, "the round leaves some for the warm-up");
  const dueTomorrow = [...[...progress.values()].filter((d) => isDue(d.state, tomorrow)), ...mistakes];
  const warm = pickWarmup(dueTomorrow.map((d) => ({ item: d.item?.id ?? d.item, state: d.state })), WARMUP_ITEMS);
  const fromLesson = warm.filter((id) => left.includes(id));
  assert.equal(fromLesson.length, Math.min(WARMUP_SUPPORTED_MAX, left.length), `the day after: ${Math.min(WARMUP_SUPPORTED_MAX, left.length)} of the lesson's ${left.length} left are in the warm-up (got ${fromLesson.length})`);
  const marked = new Set(dueTomorrow.filter((d) => d.state.sup).map((d) => d.item?.id ?? d.item));
  assert.equal(warm.filter((id) => !marked.has(id)).length, WARMUP_ITEMS - WARMUP_SUPPORTED_MAX, "the other due exercises and mistakes keep their places");
  // The round's mistake is in the next day's warm-up: ahead of the older lessons' first answers and
  // of the older mistakes (the newest mistake first).
  assert.ok(warm.includes(roundMistake), `the mistake made in the round comes back the next day (got ${warm})`);
  assert.equal(warm.filter((id) => id.startsWith("mistake")).length, 1, "one older mistake takes the other free place");
}

// ---------- the card on the real course ----------

const lessons = program.loadedLessons();
let cards = 0;
for (const lesson of lessons) {
  lesson.steps.forEach((s, i) => {
    const card = ruleCard(lesson, i);
    if (s.kind !== "practice") return assert.equal(card, null, `${lesson.id} step ${i}: a card outside practice`);
    const hasGrammar = lesson.steps.slice(0, i).some((x) => x.kind === "grammar");
    const typed = s.exercises.some((e) => e.kind === "gap" || e.kind === "translate");
    assert.equal(!!card, hasGrammar && typed, `${lesson.id} step ${i}: a card exactly when a grammar step comes before and the step has a gap or a translation`);
    if (!card) return;
    cards++;
    for (const p of card.parts) {
      const step = lesson.steps[p.index];
      const marked = step.blocks.find((b) => b.kind === "table" && b.card);
      assert.ok(p.title, `${lesson.id}: a card without a title`);
      assert.ok(p.table || p.lines.length, `${lesson.id}: an empty card`);
      assert.ok(p.lines.length <= (card.parts.length > 1 ? 1 : 2), `${lesson.id}: too many lines`);
      assert.ok(p.lines.every((l) => l.length <= CARD_LINE) || !p.table, `${lesson.id}: a long line on the card`);
      if (marked) assert.deepEqual(p.table.head, marked.head, `${lesson.id}: the table marked \`card\` is shown`);
      else assert.ok(!p.table?.aside, `${lesson.id}: an aside as the main table without \`card\``);
      if (p.table) assert.ok(p.table.rows.length <= CARD_ROWS + 2, `${lesson.id}: a table longer than the card`);
    }
  });
  if ((lesson.type ?? "core") === "core") assert.ok(lessonHasCard(lesson), `${lesson.id}: a core lesson without a card`);
}
assert.equal(ruleCard(program.LESSON.get("e1-l14"), 1), null, "a practice lesson without grammar has no card");
assert.equal(lessonHasCard(program.LESSON.get("e1-l14")), false);
const c105 = ruleCard(e105, pIndex);
assert.equal(c105.parts[0].title, "Хочу что? — винительный падеж");
assert.deepEqual(c105.parts[0].table.head, ["Род", "Кто? что?", "Хочу что?"]);
assert.equal(ruleCard(program.LESSON.get("e1-l01"), 3).parts.length, 2, "two rules before the practice: both");
// The alphabet: 24 rows cut to CARD_ROWS, the rest in the full rule.
const abc = ruleCard(program.LESSON.get("e1-l01"), 3).parts[0];
assert.deepEqual([abc.table.rows.length, abc.more], [CARD_ROWS, 24 - CARD_ROWS]);
// A cut table keeps the rows the step's typed answers use: ψ and ξ (gaps «Звук [пс]», «Звук [кс]»),
// ν and ρ (ΝΕΡΟ → νερό); the genitive keeps a neuter row for «το όνομα του παιδιού».
const letters = abc.table.rows.map((r) => r[0]);
assert.ok(["Ν ν", "Ξ ξ", "Ρ ρ", "Ψ ψ"].every((x) => letters.includes(x)), `e1-l01: the letters the exercises ask for (got ${letters})`);
const gen = ruleCard(program.LESSON.get("e3-l01"), 3).parts[0];
assert.deepEqual([gen.table.rows.length, gen.more], [CARD_ROWS, 20 - CARD_ROWS]);
assert.ok(gen.table.rows.some((r) => r[1] === "του παιδιού"), "e3-l01: the row of gap 4 (του παιδιού)");
assert.ok(["της Άννας", "της κόρης", "της δασκάλας", "του Νίκου", "του Αντρέα"].every((f) => gen.table.rows.some((r) => r[1] === f)));
// A long paragraph shows as many leading sentences as fit; `card: true` on a paragraph picks a line.
assert.equal(leadingSentences("Раз два. Три четыре. Пять.", 20), "Раз два. Три четыре.");
assert.equal(leadingSentences("Одно длинное предложение без точки", 10), "Одно длинное предложение без точки");
const linesOf = (id) => ruleCard(program.LESSON.get(id), 3).parts[0].lines;
assert.ok(linesOf("e4-l16").some((l) => l.endsWith("Правильно: η είσοδος, η έξοδος.")), "e4-l16: the right article, not only the wrong one");
assert.ok(linesOf("e5-l12").some((l) => l.startsWith("Три глагола на -μαι") && l.includes("κάθισα") && l.includes("έγινα")), "e5-l12: the three exceptions");
assert.ok(linesOf("e5-l07").some((l) => l.includes("-ασα") && l.includes("ξέχασα") && l.includes("γέλασα")), "e5-l07: the -ασα / -εσα minority");
// The review lesson e1-l10: the card stays on «Всё вместе», not on the listening step (no gap, no translation).
const e110 = program.LESSON.get("e1-l10");
assert.ok(ruleCard(e110, 2), "e1-l10: the card on its first practice step");
assert.equal(ruleCard(e110, 4), null, "e1-l10: no card above the listening step");
// `card: true` picks the table the exercises need.
const head = (id) => ruleCard(program.LESSON.get(id), 3).parts[0].table.head;
assert.equal(head("e4-l13")[0], "Месяц", "e4-l13: the months (dates), not the ordinals");
assert.equal(head("e4-l16")[0], "Средний род", "e4-l16: the neuter nouns");
assert.equal(head("e4-l02")[1], "προτιμώ — тип μιλάω (группа B)", "e4-l02: προτιμώ / οδηγώ by person");
assert.equal(head("e5-l01")[0], "Кто", "e5-l01: the aorist by person");
assert.equal(head("e3-l06")[0], "Πώς πας;", "e3-l06: how you get there");
// A long first paragraph: its first sentence.
assert.equal(firstSentence("Аорист — простое прошедшее время: что сделал. Действие названо целиком."), "Аорист — простое прошедшее время: что сделал.");
assert.equal(firstSentence("Τίνος είναι; — Чьё это? Ответ: Είναι του Νίκου."), "Τίνος είναι; — Чьё это?");
assert.equal(firstSentence("Только одно предложение"), "Только одно предложение");
assert.equal(ruleCard(program.LESSON.get("e4-l13"), 3).parts[0].lines.length, 2, "e4-l13: two lines from long paragraphs, by their leading sentences");

// ---------- numbers for a typical lesson ----------

const core = lessons.filter((l) => (l.type ?? "core") === "core");
const counts = core.map((l) =>
  l.steps.reduce((n, s, i) => n + (s.kind === "practice" && ruleCard(l, i) ? s.exercises.filter((_, e) => supportCounts(program.LESSON_ITEMS.get(`lesson.${l.id}.${i}.${e}`))).length : 0), 0),
);
counts.sort((a, b) => a - b);
const median = counts[Math.floor(counts.length / 2)];
const toRound = Math.min(ROUND_MAX, median);

// The whole written course, one lesson a day, every typed answer given with the card open and right,
// each warm-up answered: how soon the exercises the round left get their try without the rule.
const allItems = [...program.LESSON_ITEMS.values()];
const st = new Map();
const supDay = new Map();
const waits = [];
let carried = 0;
let day = on;
for (let d = 0; d < lessons.length + 30; d++) {
  const dueNow = allItems.flatMap((item) => {
    const s = st.get(item.id);
    return s && isDue(s, day) ? [{ item, state: s }] : [];
  });
  for (const q of pickWarmup(dueNow, WARMUP_ITEMS)) {
    const s = st.get(q.id);
    if (s.sup) waits.push(d - supDay.get(q.id));
    st.set(q.id, answer(s, q.id, true, day));
  }
  const lesson = lessons[d];
  if (lesson) {
    const sup = [];
    lesson.steps.forEach((s, si) => {
      if (s.kind !== "practice") return;
      const card = ruleCard(lesson, si);
      s.exercises.forEach((_, ei) => {
        const item = program.LESSON_ITEMS.get(`lesson.${lesson.id}.${si}.${ei}`);
        const isSup = !!card && supportCounts(item);
        st.set(item.id, answer(st.get(item.id), item.id, true, day, isSup));
        if (isSup) (supDay.set(item.id, d), sup.push(item));
      });
    });
    const picked = endRoundPick(sup.map((item) => ({ item, state: st.get(item.id) })), day);
    for (const q of picked) st.set(q.id, answer(st.get(q.id), q.id, true, day));
    carried += sup.length - picked.length;
  }
  day = addDays(day, 1);
}
const never = [...st.values()].filter((s) => s.sup).length;
const share = (n) => Math.round((100 * waits.filter((w) => w <= n).length) / carried);
assert.equal(never, 0, "every exercise answered with the rule gets its try without it");
assert.equal(waits.length, carried);
assert.ok(share(1) >= 75, `most come back the next day (got ${share(1)}%)`);
assert.ok(share(7) === 100, `all within a week (got ${share(7)}%)`);
console.log(
  `support: ${cards} practice steps with a card in ${core.length} core lessons; a core lesson has ${counts[0]}–${counts.at(-1)} typed exercises that can be supported (median ${median}).`,
  `\n  All answered with the card open: ${toRound} go to the round «Без правила», ${median - toRound} wait for the warm-ups (at most ${WARMUP_SUPPORTED_MAX} of their ${WARMUP_ITEMS} places, newest lesson first).`,
  `\n  The course at a lesson a day: of ${carried} left by the rounds, ${share(1)}% come back the next day, ${share(3)}% within 3 days, ${share(7)}% within a week, none is left waiting.`,
);
console.log("support: all checks passed");
