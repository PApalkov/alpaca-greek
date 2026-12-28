// Checks the course content in src/program: `npm run validate:program`.
// Exit code 1 on errors; warnings are printed but do not fail.
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { createServer } = await import(resolve(root, "node_modules/vite/dist/node/index.js"));
const server = await createServer({ root, server: { middlewareMode: true }, appType: "custom", logLevel: "error" });

const { WRITTEN_EPOCHS, loadEpochs, loadedEpochs, CURRICULUM, LESSON_ITEMS } = await server.ssrLoadModule("/src/program/index.ts");
await loadEpochs(WRITTEN_EPOCHS);
const EPOCHS = loadedEpochs();
const { wordByEl } = await server.ssrLoadModule("/src/data/words.ts");
const { normalizeAnswer } = await server.ssrLoadModule("/src/lib/greek.ts");
const { markAt, markRanges, textFocus, leadingSentences, CARD_LINE } = await server.ssrLoadModule("/src/program/focus.ts");
/** Articles, also merged with σε, and the clitics that look the same: a word after one of them may play another role. */
const ARTICLE = new Set("ο η το οι τα τον τη την τους τις του της των ένας ένα έναν μια μία στο στη στην στον στα στους στις".split(" "));

const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

// Keep in sync with SCENES in src/components/Scene.tsx.
const SCENES = ["village", "harbor", "temple", "grove", "promenade", "market", "beach", "lake", "church", "night", "home", "mountain"];
const LATIN = /[A-Za-z]/;
const GREEK = /[Ͱ-Ͽἀ-῿]/;
const plain = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("el");

/** Greek strings must not hide Latin look-alikes (o, a, v, x, p…). */
function greekOnly(where, s) {
  if (typeof s !== "string" || !s.trim()) return err(where, "empty Greek text");
  // Level codes (A1, A2.3) are allowed; any other Latin letter is probably a look-alike typo.
  if (LATIN.test(s.replace(/\b[AB][12](\.\d)?\b/g, ""))) err(where, `Latin letters inside Greek text: "${s}"`);
  if (!GREEK.test(s)) err(where, `no Greek letters: "${s}"`);
}

const ids = new Set();
const seenWords = new Map();

for (const epoch of EPOCHS) {
  const plan = CURRICULUM.find((p) => p.id === epoch.id);
  if (!plan) err(epoch.id, "epoch is not in src/program/curriculum.ts");
  else if (plan.lessons.length !== epoch.lessons.length) warn(epoch.id, `${epoch.lessons.length} of ${plan.lessons.length} planned lessons written`);

  epoch.lessons.forEach((lesson, li) => {
    const at = lesson.id ?? `${epoch.id}[${li}]`;
    const expected = `${epoch.id}-l${String(li + 1).padStart(2, "0")}`;
    if (lesson.id !== expected) err(at, `id should be "${expected}"`);
    if (ids.has(lesson.id)) err(at, "duplicate lesson id");
    ids.add(lesson.id);
    if (!SCENES.includes(lesson.scene)) err(at, `scene must be one of ${SCENES.join(", ")}`);
    greekOnly(`${at}.title`, lesson.title);
    if (!lesson.goal?.startsWith("Сможешь:")) warn(at, 'goal should start with "Сможешь:"');

    for (const el of lesson.words) {
      if (!wordByEl.has(el)) err(at, `word "${el}" is not in the deck (exact "el" from src/data/words.json), move it to extraWords`);
      if (seenWords.has(el)) warn(at, `word "${el}" is already new in ${seenWords.get(el)}`);
      seenWords.set(el, lesson.id);
    }
    for (const w of lesson.extraWords ?? []) {
      greekOnly(`${at}.extraWords`, w.el);
      if (wordByEl.has(w.el)) err(at, `extra word "${w.el}" is in the deck: put it in "words" instead`);
      if (!w.tr || !w.ru) err(at, `extra word "${w.el}" needs tr and ru`);
    }

    const kinds = lesson.steps.map((s) => s.kind);
    const type = lesson.type ?? "core";
    const planned = plan?.lessons[li];
    if (planned && planned.type !== type) err(at, `type "${type}" but the curriculum plans "${planned.type}"`);
    const hasWords = lesson.words.length + (lesson.extraWords?.length ?? 0) > 0;
    if (hasWords && !kinds.includes("words")) err(at, 'has new words but no { kind: "words" } step');
    const hasText = kinds.includes("dialogue") || kinds.includes("reading");
    const exercises = lesson.steps.reduce((n, s) => n + (s.kind === "practice" ? s.exercises.length : 0), 0);
    if (type === "core") {
      if (!kinds.includes("practice")) err(at, "core lesson without practice");
      if (!kinds.includes("grammar") && li > 0) warn(at, "core lesson without a grammar step");
      if (!hasText && li > 0) warn(at, "core lesson without dialogue or reading");
      if (!kinds.includes("write") && !kinds.includes("essay")) warn(at, "core lesson without writing");
    }
    if (type === "practice") {
      if (exercises < 15) warn(at, `practice lesson has ${exercises} exercises (aim for 18–25)`);
      if (!hasText) err(at, "practice lesson needs a long reading or listening text");
    }
    if (type === "task" && !kinds.includes("essay") && !kinds.includes("speak")) err(at, "task lesson needs an essay or a speak step");
    if (type === "test") {
      for (const k of ["reading", "practice", "essay", "speak"]) if (!kinds.includes(k)) err(at, `test lesson needs a "${k}" step`);
      if (!lesson.steps.some((s) => (s.kind === "reading" || s.kind === "dialogue") && s.listenFirst)) err(at, "test lesson needs a listening text (listenFirst)");
    }

    // Noticing: a text before a grammar step marks the forms its rule teaches (src/program/focus.ts).
    lesson.steps.forEach((step, si) => {
      if (step.kind === "grammar" && step.focus !== undefined && !step.focus.trim()) err(`${at}.steps[${si}]`, "empty focus");
      if (step.kind === "grammar" && step.focus && /^[а-яё]/.test(step.focus)) warn(`${at}.steps[${si}]`, `focus is shown on its own line like a title: start it with a capital («${step.focus}»)`);
      if (step.kind !== "dialogue" && step.kind !== "reading") return;
      const lines = step.kind === "dialogue" ? step.lines : step.text;
      const marks = lines.reduce((n, l) => n + (l.mark?.length ?? 0), 0);
      const focus = textFocus(lesson, si);
      lines.forEach((l, i) => {
        const lat = `${at}.steps[${si}].${step.kind === "dialogue" ? "lines" : "text"}[${i}]`;
        for (const m of l.mark ?? []) if (!markAt(l.el, m).length) err(lat, `mark "${m}" is not a whole word or phrase of the line: "${l.el}"`);
        if (l.mark && new Set(l.mark).size !== l.mark.length) err(`${at}.steps[${si}]`, `repeated mark in "${l.el}"`);
        if (!l.mark?.length) return;
        // What the learner sees: an occurrence inside a longer shown mark is covered on purpose
        // («την πρώτη Απριλίου» over «πρώτη Απριλίου»); anything else that is dropped or doubled is a slip.
        const { all, shown } = markRanges(l.el, l.mark);
        const inside = (r) => shown.some((s) => s !== r && s.start <= r.start && r.end <= s.end);
        l.mark.forEach((m, k) => {
          const own = all.filter((r) => r.mark === k);
          if (!own.length) return;
          if (!shown.some((r) => r.mark === k)) warn(lat, `mark "${m}" overlaps an earlier mark and is not shown: "${l.el}"`);
          else if (own.some((r) => !shown.includes(r) && !inside(r))) warn(lat, `mark "${m}" half-overlaps another mark, one occurrence is not shown: "${l.el}"`);
          // Every occurrence is highlighted. A repeated verb (είπε … είπε) is the same form twice and fine;
          // the same word once bare and once after an article plays two roles (μόνο μαύρο / το μαύρο,
          // πρώτη Απριλίου / την πρώτη Απριλίου): add the longer stretch as a mark so it wins there.
          const free = own.filter((r) => !inside(r));
          const roles = new Set(free.map((r) => ARTICLE.has(l.el.slice(0, r.start).match(/([\p{L}\p{M}]+)\s+$/u)?.[1].toLowerCase() ?? "")));
          if (roles.size > 1) warn(lat, `mark "${m}" occurs ${free.length} times, bare and after an article, and every one is highlighted: add the longer stretch as a mark, or lengthen this one ("${l.el}")`);
        });
      });
      if (marks && !focus) warn(`${at}.steps[${si}]`, "marks in a text with no grammar step after it: they are not shown");
      if (!marks && focus && type === "core") warn(`${at}.steps[${si}]`, `no marks: highlight the forms of «${focus.rules.map((r) => r.step.title).join(" + ")}» in the ${step.kind}`);
    });

    lesson.steps.forEach((step, si) => {
      const sat = `${at}.steps[${si}]`;
      if (step.kind === "dialogue") step.lines.forEach((l, i) => (greekOnly(`${sat}.lines[${i}]`, l.el), l.ru || err(sat, "line without ru")));
      if (step.kind === "reading") step.text.forEach((l, i) => (greekOnly(`${sat}.text[${i}]`, l.el), l.ru || err(sat, "line without ru")));
      if (step.kind === "essay") {
        if (!step.task || !step.requirements?.length) err(sat, "essay needs task and requirements");
        if (!(step.words?.[0] > 0 && step.words[1] > step.words[0])) err(sat, "essay words must be [min, max]");
      }
      if (step.kind === "speak" && (!step.scenario || !step.aiRole || !step.goals?.length)) err(sat, "speak needs scenario, aiRole and goals");
      if (step.kind === "write") {
        step.model.forEach((m, i) => greekOnly(`${sat}.model[${i}]`, m));
        for (const h of step.hints) for (const c of h.check ?? []) if (c !== plain(c)) warn(sat, `hint check "${c}" should be lowercase without accents: "${plain(c)}"`);
      }
      if (step.kind !== "practice") return;
      // Comprehension steps after a text are short by design; a core lesson's practice is not.
      if (type === "core" && step.exercises.length < 12) warn(sat, `only ${step.exercises.length} exercises (aim for 14–18)`);
      step.exercises.forEach((ex, ei) => {
        const eat = `${sat}.exercises[${ei}] (${ex.kind})`;
        const item = LESSON_ITEMS.get(`lesson.${lesson.id}.${si}.${ei}`);
        if (!item) return err(eat, "not converted to an item");
        switch (ex.kind) {
          case "gap":
            if ((ex.prompt.match(/___/g) ?? []).length !== 1) err(eat, 'prompt must contain exactly one "___"');
            greekOnly(`${eat}.answer`, ex.answer);
            if (ex.options && !ex.options.includes(ex.answer)) err(eat, "options do not include the answer");
            if (!ex.hint) err(eat, "hint is required");
            break;
          case "translate":
            greekOnly(`${eat}.answer`, ex.answer);
            (ex.accept ?? []).forEach((a) => greekOnly(`${eat}.accept`, a));
            if (GREEK.test(ex.ru)) warn(eat, "ru prompt contains Greek");
            break;
          case "listen":
            greekOnly(`${eat}.el`, ex.el);
            break;
          case "build": {
            greekOnly(`${eat}.answer`, ex.answer);
            const pool = [...item.tiles];
            for (const w of item.words) {
              const i = pool.indexOf(w);
              if (i < 0) err(eat, `tile "${w}" missing`);
              else pool.splice(i, 1);
            }
            const answerWords = item.words.map((w) => normalizeAnswer(w));
            for (const x of ex.extra ?? []) if (answerWords.includes(normalizeAnswer(x))) err(eat, `extra tile "${x}" is also in the answer`);
            if (item.words.length > 9) warn(eat, `${item.words.length} tiles: long for a beginner`);
            break;
          }
          case "spot": {
            greekOnly(`${eat}.el`, ex.el);
            greekOnly(`${eat}.fix`, ex.fix);
            const bracketed = /\[.+\]/.test(ex.el);
            const bare = ex.el.replace(/[[\]]/g, "");
            if (bracketed && bare === ex.fix) err(eat, "marked wrong part, but fix equals the sentence");
            if (!bracketed && bare !== ex.fix) err(eat, "no [wrong part] marked, but fix differs");
            break;
          }
          case "choose":
            if (!ex.options?.includes(ex.answer)) err(eat, "options do not include the answer");
            if ((ex.options?.length ?? 0) < 3) warn(eat, "fewer than 3 options");
            if (new Set(ex.options).size !== ex.options.length) err(eat, "duplicate options");
            if (!item.context) err(eat, "comprehension question without a dialogue/reading step before it");
            break;
          default:
            err(eat, "unknown exercise kind");
        }
      });
    });
  });
}

// ---------- vocabulary discipline (warnings; stem matching is approximate for an inflected language) ----------
const strip = (w) => plain(w).replace(/ς/g, "σ").replace(/[^\p{L}]/gu, "");
/**
 * Cuts at most 3 letters of ending. Short words stay almost whole (γεια → γει, ναι → ναι, not γε, να),
 * longer ones keep at least 4 letters; verbs lose -ω or -άω (έχω → εχ, μιλάω → μιλ) and
 * -ομαι or -άμαι (έρχομαι → ερχ, κοιμάμαι → κοιμ, so έρχεται and κοιμούνται match).
 */
const stem = (w) => {
  const x = strip(w);
  if ((x.endsWith("ομαι") || x.endsWith("αμαι")) && x.length > 6) return x.slice(0, -4);
  if (x.endsWith("αω") && x.length > 4) return x.slice(0, -2);
  if (x.endsWith("ω") && x.length > 2) return x.slice(0, Math.min(x.length - 1, Math.max(3, x.length - 3)));
  if (x.length <= 3) return x;
  return x.slice(0, x.length === 4 ? 3 : Math.max(4, x.length - 3));
};
/** Forms a stem cannot reach: irregular verbs. */
const IRREGULAR = {
  είμαι: ["εισαι", "ειναι", "ειμαστε", "ειστε", "εισαστε"],
  "πάω": ["πασ", "παει", "παμε", "πατε", "πανε", "πηγα", "πηγεσ", "πηγε", "πηγαμε", "πηγατε", "πηγαν"],
  "λέω": ["λεσ", "λεει", "λεμε", "λετε", "λενε"],
  "τρώω": ["τρωσ", "τρωει", "τρωμε", "τρωτε", "τρωνε"],
  "ζω": ["ζεισ", "ζει", "ζουμε", "ζειτε", "ζουν", "ζουνε"],
};
/**
 * People and places of the course that are not deck words. A capitalised word in mid-sentence is
 * checked like any other word unless it is here; add new characters and places as they appear.
 */
const NAMES = new Set(
  "Πάβελ Άννα Νίκος Μαρία Ελένη Κάτια Γιώργος Αντρέας Σοφία Λένα Κώστας Ρένα Θεσσαλονίκη Μακένζι Νάπα Δασκάλα Σερβιτόρος Πωλήτρια Λάρνακα Λεμεσός Λευκωσία Αθήνα Μόσχα Φοινικούδες Θάλασσα Ερμού Γιάννης Μιχάλης Αρτέμιδος Ζήνωνος Κιτιέως Αγίου Λαζάρου Τρόοδος Άλφα Ελευθερίας Σταύρος Ίρα Δέσποινα Γεωργίου Σοκόλοβα Ανδρούλα Αλυκή Πάφος Ψιψίνα Αφροδίτη Βάσω Κίτιο Ζήνωνας Αμμόχωστος Ελπίδα"
    .split(" ")
    .map(stem),
);
const isName = (token) => [...NAMES].some((n) => strip(token).startsWith(n));
/** "ο φίλος / η φίλη" → ["φίλος", "φίλη"]; "τρεις, τρία" → both; "πάω / πηγαίνω" → both. */
const lemmas = (el) =>
  el
    .replace(/\(.*?\)/g, " ")
    .split(/[\/,;]/)
    .map((x) => x.trim().split(/\s+/).filter((t) => !["ο", "η", "το", "οι", "τα"].includes(t)))
    .flat()
    .filter(Boolean);
const FUNCTION_WORDS = new Set(
  "ο η το οι τα τον την τη του της των τους τις στο στη στην στον στα στους στις σε με για από και κι αλλά να δεν δε θα μου σου μας σας ένας μία μια ένα έναν ή όχι ναι"
    .split(" ")
    .map(strip),
);
const taughtStems = [];
for (const epoch of EPOCHS) {
  for (const lesson of epoch.lessons) {
    const ownLemmas = [...lesson.words.flatMap(lemmas), ...(lesson.extraWords ?? []).flatMap((w) => lemmas(w.el))];
    // A three-letter noun keeps its whole form as the stem (ώρα, ζώο), so its plural is added by hand.
    const shortPlural = (l) => {
      const x = strip(l);
      if (x.length !== 3) return [];
      return /[αη]$/.test(x) ? [x.slice(0, 2) + "εσ"] : x.endsWith("ο") ? [x.slice(0, 2) + "α"] : [];
    };
    const own = [...ownLemmas.map(stem), ...ownLemmas.flatMap((l) => (IRREGULAR[l] ?? []).map(strip)), ...ownLemmas.flatMap(shortPlural)].filter((x) => x.length >= 2);
    taughtStems.push(...own);
    // The aorist of a taught verb: without the augment (έκανα → κανα) and with the stem consonant back
    // (έψαξα → ψαχ-, έκρυψα → κρυβ-).
    const pastShapes = (x) => {
      const bases = /^[εη]/.test(x) && x.length > 4 ? [x, x.slice(1)] : [x];
      return bases.flatMap((b) => {
        const i = Math.max(b.lastIndexOf("ξ"), b.lastIndexOf("ψ"));
        if (i < 1) return [b];
        const back = b[i] === "ξ" ? ["χν", "χ", "γ", "κ", "ζ"] : ["φ", "β", "π", "ευ"];
        return [b, ...back.map((c) => b.slice(0, i) + c)];
      });
    };
    const isTaught = (token) => FUNCTION_WORDS.has(strip(token)) || pastShapes(strip(token)).some((x) => taughtStems.some((st) => x.startsWith(st)));

    // Every new word is met twice in its lesson: in the dialogue/reading and in an exercise.
    // Only Greek the learner reads or types counts (not grammar notes, hints or the word card).
    const tokensOf = (strings) => new Set(strings.join(" ").split(/[\s/]+/).map(strip).filter(Boolean));
    const textTokens = tokensOf(lesson.steps.flatMap((st) => (st.kind === "dialogue" ? st.lines : st.kind === "reading" ? st.text : []).map((l) => l.el)));
    const exerciseTokens = tokensOf(
      lesson.steps.flatMap((st) => [
        ...(st.kind === "practice" ? st.exercises.flatMap((ex) => [ex.prompt, ex.answer, ex.el, ex.fix, ...(ex.extra ?? [])].filter(Boolean)) : []),
        ...(st.kind === "write" ? st.model : []),
      ]),
    );
    const uses = (tokens, el) => lemmas(el).some((l) => {
      const st = stem(l);
      return [...tokens].some((t) => t.startsWith(st));
    });
    for (const el of [...lesson.words, ...(lesson.extraWords ?? []).map((w) => w.el)]) {
      // (The alphabet lesson has no text: nothing to check there.)
      if (textTokens.size && !uses(textTokens, el)) warn(lesson.id, `new word "${el}" is not in the lesson's dialogue or reading`);
      if (!uses(exerciseTokens, el)) warn(lesson.id, `new word "${el}" is not in any exercise or write model`);
    }

    // Practice and test texts are long enough to be real reading.
    const longest = Math.max(0, ...lesson.steps.filter((st) => st.kind === "reading" || st.kind === "dialogue").map((st) => (st.kind === "reading" ? st.text : st.lines).reduce((n, l) => n + l.el.split(/\s+/).filter((t) => GREEK.test(t)).length, 0)));
    const type = lesson.type ?? "core";
    if (type === "practice" && longest < 120) warn(lesson.id, `longest text has ${longest} words (practice: at least 120)`);
    if (type === "test" && longest < 80) warn(lesson.id, `longest text has ${longest} words (test: 80–150)`);

    // Typed answers use only taught words; names from NAMES are skipped.
    lesson.steps.forEach((st, si) => {
      if (st.kind !== "practice") return;
      st.exercises.forEach((ex, ei) => {
        const typed = ex.kind === "gap" || ex.kind === "translate" || ex.kind === "build" ? ex.answer : ex.kind === "listen" ? ex.el : null;
        if (!typed) return;
        const unknown = typed
          .split(/\s+/)
          // Single letters and digraphs (the alphabet lesson) and names are not words to check.
          .filter((t) => /[\u0370-\u03FF\u1F00-\u1FFF]/.test(t) && strip(t).length > 2 && !isName(t))
          .filter((t) => !isTaught(t));
        if (unknown.length) warn(`${lesson.id}.steps[${si}].exercises[${ei}] (${ex.kind})`, `typed answer has words not taught yet: ${unknown.join(", ")}`);
      });
    });
  }
}

// ---------- grammar steps: each names its topic of the «Грамматика» tab ----------
const { REF_TOPICS } = await server.ssrLoadModule("/src/grammar/reference.ts");
const REF_IDS = new Set(REF_TOPICS.map((t) => t.id));
for (const epoch of EPOCHS)
  for (const lesson of epoch.lessons)
    for (const step of lesson.steps)
      if (step.kind === "grammar") {
        if (!REF_IDS.has(step.topic)) err(lesson.id, `grammar step «${step.title}» needs a topic from src/grammar/reference.ts (got ${JSON.stringify(step.topic)})`);
        for (const t of step.also ?? [])
          if (!REF_IDS.has(t) || t === step.topic) err(lesson.id, `grammar step «${step.title}»: "also" must list other topics from src/grammar/reference.ts (got ${JSON.stringify(t)})`);
        if (step.topic === "overview" && lesson.id !== "e1-l10") err(lesson.id, `grammar step «${step.title}»: the "overview" topic is hidden; file the rule under its real topic`);
        if (/урок[аеу]? \d|из урока|что вчера|прошло(го|м) урок|следующ(ем|его) урок|через (два|три) урок/i.test(JSON.stringify(step.blocks)))
          warn(lesson.id, `grammar step «${step.title}» refers to a lesson («урок N», «вчера»): on the topic page that means nothing; name the rule or the topic`);
        const pages = new Set([step.topic, ...(step.also ?? [])]);
        for (const b of step.blocks) {
          for (const t of b.on ?? [])
            if (!pages.has(t)) err(lesson.id, `grammar step «${step.title}»: a block is tagged on: "${t}", which is neither the step's topic nor in its "also"`);
          if (b.kind === "table" && b.head.some((h) => !h.trim()) && b.head.some((h) => h.trim()))
            warn(lesson.id, `grammar step «${step.title}»: a table has an empty column head`);
        }
        if (step.blocks.every((b) => b.aside || (b.on && !b.on.includes(step.topic))))
          err(lesson.id, `grammar step «${step.title}» shows nothing on its own topic page`);
        // `card: true` picks the table and the lines of the practice step's rule card (src/program/focus.ts).
        for (const b of step.blocks) {
          if ("card" in b && ((b.kind !== "table" && b.kind !== "p") || b.card !== true))
            err(lesson.id, `grammar step «${step.title}»: "card" is only \`card: true\` on a table or a paragraph`);
          if (b.kind === "p" && b.card && leadingSentences(b.text).length > CARD_LINE)
            err(lesson.id, `grammar step «${step.title}»: a \`card\` paragraph whose first sentence is longer than ${CARD_LINE} characters`);
        }
        if (step.blocks.filter((b) => b.kind === "table" && b.card).length > 1) err(lesson.id, `grammar step «${step.title}»: at most one table has \`card: true\``);
        if (step.blocks.filter((b) => b.kind === "p" && b.card).length > 2) err(lesson.id, `grammar step «${step.title}»: at most two paragraphs have \`card: true\``);
      }

// «Коротко» of the topic pages
const { SUMMARIES } = await server.ssrLoadModule("/src/grammar/summaries.ts");
for (const id of Object.keys(SUMMARIES)) if (!REF_IDS.has(id)) err("summaries.ts", `no such topic: ${id}`);
for (const t of REF_TOPICS)
  if (!t.hidden && !SUMMARIES[t.id] && !t.drill) warn("summaries.ts", `topic «${t.title}» has no «Коротко»`);

// ---------- closing role-plays: every core and practice lesson of these epochs ends with a short speak step ----------
const SPEAK_EVERY_LESSON = new Set(["e1", "e2", "e3", "e4", "e5"]);
const { speakPrompt, chatLinks } = await server.ssrLoadModule("/src/program/aiPrompts.ts");
let closingSpeaks = 0;
for (const epoch of EPOCHS) {
  if (!SPEAK_EVERY_LESSON.has(epoch.id)) continue;
  for (const lesson of epoch.lessons) {
    const type = lesson.type ?? "core";
    if (type !== "core" && type !== "practice") continue;
    const last = lesson.steps[lesson.steps.length - 1];
    if (last?.kind !== "speak") {
      err(lesson.id, "a core or practice lesson of this epoch must end with a speak step");
      continue;
    }
    closingSpeaks++;
    if (last.goals.length < 3 || last.goals.length > 4) warn(lesson.id, `closing role-play has ${last.goals.length} goals (3–4)`);
    if (!chatLinks(speakPrompt({ level: epoch.level, title: last.title, scenario: last.scenario, aiRole: last.aiRole, goals: last.goals }))[0].prefilled)
      warn(lesson.id, "closing role-play is too long for a pre-filled chat link: shorten scenario, aiRole or goals");
  }
}

// ---------- mock exams (src/program/examA1.ts): the shape of the official paper ----------
const { EXAMS } = await server.ssrLoadModule("/src/program/examA1.ts");
const { PART_POINTS, taskScore } = await server.ssrLoadModule("/src/program/exam.ts");
// Answers per task on the official A1/A2 papers, without the example.
const ANSWERS = [7, 6, 4, 4];
let examItems = 0;
for (const exam of EXAMS) {
  if (!CURRICULUM.some((p) => p.id === exam.after)) err(`exam ${exam.id}`, `"after" is not an epoch: ${exam.after}`);
  for (const part of ["reading", "listening"]) {
    const tasks = exam[part].tasks;
    const at = `exam ${exam.id} ${part}`;
    if (tasks.length !== 4) err(at, `${tasks.length} tasks, the paper has 4`);
    const points = tasks.reduce((n, t) => n + t.points, 0);
    if (points !== PART_POINTS) err(at, `tasks add up to ${points} points, not ${PART_POINTS}`);
    tasks.forEach((task, ti) => {
      const where = `${at} task ${ti + 1}`;
      greekOnly(where, task.instruction.replace(/Internet/g, ""));
      if (!task.instructionRu?.trim()) err(where, "no Russian instruction");
      if (part === "reading" && !task.text && !task.pool) err(where, "a reading task needs a text or a pool");
      if (part === "listening" && !task.audio?.length) err(where, "a listening task needs audio lines");
      for (const l of [...(task.text?.lines ?? []), ...(task.audio ?? [])]) {
        greekOnly(where, l.el);
        if (!l.ru?.trim()) err(where, `no translation: "${l.el}"`);
      }
      const kinds = new Set(task.items.map((it) => it.kind));
      if (kinds.size !== 1) err(where, `mixed item kinds: ${[...kinds].join(", ")}`);
      const kind = task.items[0].kind;
      const answers = kind === "tick" ? task.items.filter((it) => it.answer).length : task.items.length;
      if (answers !== ANSWERS[ti] && !(ti === 1 && answers === 6) && !(ti === 3 && answers === 6)) err(where, `${answers} answers; the paper has ${ANSWERS[ti]}`);
      if (kind === "tick" && task.items.length - answers !== 2) err(where, "a tick list has exactly two wrong options");
      task.items.forEach((it, ii) => {
        examItems++;
        const w = `${where} item ${ii + 1}`;
        greekOnly(w, it.text.replace(/___/g, ""));
        if (it.kind === "choice") {
          if (it.options.length !== 3) err(w, "a choice has three options (α, β, γ)");
          if (!(it.answer >= 0 && it.answer < it.options.length)) err(w, "answer index out of range");
          if (new Set(it.options).size !== it.options.length) err(w, "repeated option");
        }
        if (it.kind === "match" && !task.pool?.includes(it.answer)) err(w, `answer is not in the pool: ${it.answer}`);
        if (it.kind === "note" && (it.text.match(/___/g) ?? []).length !== 1) err(w, "a note needs exactly one ___");
      });
      if (kind === "match") {
        const used = task.items.map((it) => it.answer);
        if (new Set(used).size !== used.length) err(where, "two items share an answer");
        if (!task.pool.includes(task.example.answer)) err(where, "the example's answer is not in the pool");
        if (task.pool.length !== used.length + 3) err(where, `pool has ${task.pool.length} entries; expected the answers, the example and two extra`);
        if (new Set(task.pool).size !== task.pool.length) err(where, "repeated pool entry");
      }
      // The key must earn full marks, and an empty sheet none.
      const key = task.items.map((it) => it.answer);
      if (Math.abs(taskScore(task, key) - task.points) > 1e-9) err(where, "the key does not earn full marks");
      if (taskScore(task, task.items.map(() => null)) !== 0) err(where, "an empty sheet earns points");
    });
  }
  const w = exam.writing.tasks;
  if (w.length !== 2) err(`exam ${exam.id} writing`, "the paper has two parts");
  if (w.reduce((n, t) => n + t.points, 0) !== PART_POINTS) err(`exam ${exam.id} writing`, `parts do not add up to ${PART_POINTS} points`);
  w.forEach((t, i) => {
    const words = t.model.join(" ").split(/\s+/).filter((x) => GREEK.test(x)).length - t.opening.split(/\s+/).filter((x) => GREEK.test(x)).length;
    if (words < t.words[0] || words > t.words[1]) warn(`exam ${exam.id} writing part ${i + 1}`, `the model adds ${words} words to the opening; the range is ${t.words[0]}-${t.words[1]}`);
    if (!t.model.join("\n").startsWith(t.opening.split("\n")[0])) err(`exam ${exam.id} writing part ${i + 1}`, "the model does not start with the opening");
  });
}

await server.close();

const count = EPOCHS.reduce((n, e) => n + e.lessons.length, 0);
console.log(`${EPOCHS.length} epoch(s), ${count} lessons, ${LESSON_ITEMS.size} exercises; ${EXAMS.length} mock exam(s), ${examItems} marked answers`);
for (const w of warnings) console.log("  warning", w);
for (const e of errors) console.log("  ERROR  ", e);
console.log(errors.length ? `\n${errors.length} error(s)` : "\nOK");
process.exit(errors.length ? 1 : 0);
