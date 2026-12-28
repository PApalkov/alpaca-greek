// Grammar drill tests: `npm run test:drills`. Every generated question of every drill must be answerable
// and its options sound; ids are progress keys, so the ids of the drills written before the generated ones
// must stay exactly as in the fixture (taken before those were added), the generated drills may only grow
// at the end (the second fixture), and all ids must be unique.
// The generated drills may use only Greek that the lessons of the written sections contain (or forms of it).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { createServer } = await import(resolve(root, "node_modules/vite/dist/node/index.js"));
const server = await createServer({ root, server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const { TOPICS } = await server.ssrLoadModule("/src/grammar/questions.ts");
const { GENERATED, paradigms } = await server.ssrLoadModule("/src/grammar/drills.ts");
const { AORISTS } = await server.ssrLoadModule("/src/grammar/aorist.ts");
const { PERSONS } = await server.ssrLoadModule("/src/grammar/verbs.ts");
const { checkAnswer } = await server.ssrLoadModule("/src/lib/greek.ts");
const { WRITTEN_EPOCHS, loadEpochs, loadedEpochs } = await server.ssrLoadModule("/src/program/index.ts");
const { wordByEl } = await server.ssrLoadModule("/src/data/words.ts");
await loadEpochs(WRITTEN_EPOCHS);
await server.close();

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

// ---------- old drills: ids unchanged ----------
const before = JSON.parse(readFileSync(resolve(root, "scripts/fixtures/drill-ids-before-generated.json"), "utf8"));
for (const [id, ids] of Object.entries(before)) {
  const t = TOPICS.find((x) => x.id === id);
  if (!t) fail(id, "drill is gone");
  else if (JSON.stringify(t.questions().map((q) => q.id)) !== JSON.stringify(ids)) fail(id, "question ids, set or order changed (they are progress keys)");
}
TOPICS.slice(0, Object.keys(before).length).forEach((t, i) => {
  if (t.id !== Object.keys(before)[i]) fail(t.id, "the first drills must keep their order (mixed practice starts with them)");
});

// ---------- generated drills: append-only ----------
// From now on the tables of the generated drills (aorist.ts, forms.ts, nouns.ts, verbs.ts) are append-only:
// a question id may never be removed, renamed or moved. New rows at the END of a drill are allowed (their
// ids come after the fixture's); add them to the fixture when they are reviewed. Text, hints, feedback,
// options and accepted answers may change, the ids may not.
const generated = JSON.parse(readFileSync(resolve(root, "scripts/fixtures/drill-ids-generated.json"), "utf8"));
for (const [id, ids] of Object.entries(generated)) {
  const t = TOPICS.find((x) => x.id === id);
  if (!t) {
    fail(id, "drill is gone");
    continue;
  }
  const now = t.questions().map((q) => q.id);
  const at = ids.findIndex((q, i) => now[i] !== q);
  if (at >= 0) fail(id, `question ${at} was "${ids[at]}", now "${now[at] ?? "(none)"}": ids are progress keys, only appending at the end is allowed`);
}
const order = [...Object.keys(before), ...Object.keys(generated)];
TOPICS.slice(0, order.length).forEach((t, i) => {
  if (t.id !== order[i]) fail(t.id, `drill ${i} must be "${order[i]}": the drills keep their order, new ones go at the end`);
});

// ---------- the Greek the lessons teach ----------
const taught = new Set();
const addText = (s) => {
  for (const w of String(s).toLocaleLowerCase("el").split(/[^\p{L}\p{M}]+/u)) if (/[α-ωά-ώϊϋΐΰ]/.test(w)) taught.add(w);
};
const walk = (x) => {
  if (typeof x === "string") addText(x);
  else if (Array.isArray(x)) x.forEach(walk);
  // `check` holds unaccented keywords for the speech check (κανει ζεστη): not spellings to learn from.
  else if (x && typeof x === "object") Object.entries(x).forEach(([k, v]) => k !== "check" && walk(v));
};
for (const e of loadedEpochs())
  for (const l of e.lessons) {
    walk(l.steps);
    walk(l.extraWords ?? []);
    for (const el of l.words) {
      addText(el);
      const w = wordByEl.get(el);
      if (w?.past) addText(w.past.split("—")[0]);
    }
  }

// A form the drill tables inflect (πήγαμε, καλές, τριακόσιοι) counts as taught when its dictionary form is.
const lower = (w) => w.toLocaleLowerCase("el");
const lemma = new Map([...paradigms()].map(([f, l]) => [lower(f), lower(l)]));
const isTaught = (w) => taught.has(w) || (lemma.has(w) && taught.has(lemma.get(w)));

// ---------- every question ----------
const NEW = new Set(Object.keys(GENERATED));
const seen = new Map();
let total = 0;
// Old drills draw their wrong options at random from a pool: the extra rounds below see most of each pool.
for (let round = 0; round < 12; round++)
  for (const t of TOPICS.filter((x) => !NEW.has(x.id)))
    for (const q of t.questions()) {
      if (q.kind !== "choice") continue;
      const answers = [q.answer, ...(q.accept ?? [])];
      for (const o of q.options) if (o !== q.answer && checkAnswer(o, answers, { digits: q.digits }) === "correct") fail(`${t.id} ${q.id}`, `option "${o}" is also a correct answer`);
    }
for (const t of TOPICS) {
  const qs = t.questions();
  if (!qs.length) fail(t.id, "no questions");
  for (const q of qs) {
    total++;
    const at = `${t.id} ${q.id}`;
    if (seen.has(q.id)) fail(at, `duplicate id (also in ${seen.get(q.id)})`);
    seen.set(q.id, t.id);
    if (q.kind !== "choice") continue;
    if (!q.prompt?.trim() || !q.hint?.trim() || !q.answer?.trim()) fail(at, "empty prompt, hint or answer");
    const answers = [q.answer, ...(q.accept ?? [])];
    for (const a of answers) if (checkAnswer(a, answers, { digits: q.digits }) !== "correct") fail(at, `answer "${a}" is not accepted`);
    if (new Set(q.options).size !== q.options.length) fail(at, `repeated option: ${q.options.join(" | ")}`);
    if (q.options.filter((o) => o === q.answer).length !== 1) fail(at, "the answer must be among the options exactly once");
    // An option offered as wrong must be wrong when typed too (all drills, old and new).
    for (const o of q.options) if (o !== q.answer && checkAnswer(o, answers, { digits: q.digits }) === "correct") fail(at, `option "${o}" is also a correct answer`);
    if (!NEW.has(t.id)) continue;
    if (q.options.length < 3) fail(at, `only ${q.options.length} options`);
    if (!q.prompt.includes("___")) fail(at, "the prompt has no gap");
    if (!q.explain?.trim()) fail(at, "no feedback");
    for (const s of [q.prompt, q.answer, q.say ?? "", q.hint])
      for (const w of s.toLocaleLowerCase("el").split(/[^\p{L}\p{M}]+/u))
        if (/[α-ωά-ώϊϋΐΰ]/.test(w) && !isTaught(w)) fail(at, `"${w}" is not in any lesson of the written sections`);
  }
}

// ---------- the time drill: dates and years accept digits (only the right number); the clock is words only ----------
// The digit forms are written here by hand from the question id, not derived by the checker.
const GEN = ["Ιανουαρίου", "Φεβρουαρίου", "Μαρτίου", "Απριλίου", "Μαΐου", "Ιουνίου", "Ιουλίου", "Αυγούστου", "Σεπτεμβρίου", "Οκτωβρίου", "Νοεμβρίου", "Δεκεμβρίου"];
const at1 = (h) => (h === 1 ? "στη" : "στις");
let digitChecks = 0;
for (const q of TOPICS.find((x) => x.id === "time").questions()) {
  const [, kind, a, b] = q.id.split(".");
  if (!["date", "year"].includes(kind)) {
    if (q.digits) fail(q.id, "only date and year questions accept digits");
  } else if (!q.digits) fail(q.id, "a date or year question must accept digits");
  if (!["clock", "date", "year"].includes(kind)) continue;
  const answers = [q.answer, ...(q.accept ?? [])];
  let right = [];
  let wrong = [];
  // A number split by a mark is another number (1,5 is not 15; 3.1 is not 31): never accepted.
  const splits = (n) => {
    const s = String(n);
    const out = [];
    for (let k = 1; k < s.length; k++) for (const mark of [".", ",", ":", ";", "'", "·", " "]) out.push(`${s.slice(0, k)}${mark}${s.slice(k)}`);
    return out;
  };
  if (kind === "clock") {
    // Words only: the hint's digits typed back are not an answer.
    const h = Number(a), m = Number(b), mm = String(m).padStart(2, "0");
    wrong = m === 0 ? [`${at1(h)} ${h}`, `${at1(h)} ${h}:00`, `${at1(h)} ${h}.00`, `${at1(h)} 0${h}:00`] : [`${at1(h)} ${h}:${mm}`, `${at1(h)} ${h}.${mm}`, `${at1(h)} ${h} και ${m}`];
  } else if (kind === "date") {
    const d = Number(a), mo = GEN[Number(b) - 1];
    right = d === 1 ? [`την 1η ${mo}`, `την 1 ${mo}`] : [`στις ${d} ${mo}`];
    wrong = d === 1 ? [`στις 1 ${mo}`, `την 2α ${mo}`, `την 2 ${mo}`, `στην 1η ${mo}`] : [`στις ${d + 1} ${mo}`, `στην ${d} ${mo}`, `την ${d} ${mo}`, `στις ${d}/${b}`, `στις ${d}:00 ${mo}`, ...splits(d).map((x) => `στις ${x} ${mo}`)];
  } else {
    const y = Number(a);
    right = [`το ${y}`];
    wrong = [`το ${y + 1}`, `στο ${y}`, `${y}`, ...splits(y).filter((x) => !/^\d\.\d{3}$/.test(x)).map((x) => `το ${x}`)];
  }
  for (const r of right) {
    digitChecks++;
    if (checkAnswer(r, answers, { digits: true }) !== "correct") fail(q.id, `"${r}" should be accepted for "${q.answer}"`);
    if (checkAnswer(r, answers) === "correct") fail(q.id, `"${r}" is accepted without the digits option`);
  }
  for (const w of wrong) {
    digitChecks++;
    if (checkAnswer(w, answers, { digits: q.digits }) !== "wrong") fail(q.id, `"${w}" must stay wrong for "${q.answer}"`);
    if (checkAnswer(w, answers, { digits: true }) === "correct" && kind !== "clock") fail(q.id, `"${w}" must stay wrong for "${q.answer}" with digits on`);
  }
}

// ---------- aorist table and the checker agree ----------
for (const v of AORISTS) {
  const asked = v.persons ?? [0, 1, 2, 3, 4, 5];
  for (const p of [0, 1, 3, 4].filter((x) => asked.includes(x))) {
    const f = v.forms[p];
    if (checkAnswer(`${PERSONS[p]} ${f}`, [f]) !== "correct") fail(`past ${v.key}`, `the checker does not know "${f}": add ${v.forms[0]} to PAST_FORMS`);
  }
  if (v.key !== "είμαι" && asked.includes(5)) {
    const ane = v.forms[3].slice(0, -2) + "νε";
    if (checkAnswer(ane, [v.forms[5]]) !== "correct") fail(`past ${v.key}`, `"${ane}" is not accepted for "${v.forms[5]}"`);
  }
}

if (errors.length) {
  console.log(errors.join("\n"));
  console.log(`drills: ${errors.length} problems`);
  process.exit(1);
}
console.log(`drills: ${TOPICS.length} drills, ${total} questions, ${digitChecks} digit checks of the time drill, all checks passed`);
