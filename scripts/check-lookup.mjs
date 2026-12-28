// Tap-to-look-up checks: `npm run test:lookup`. The resolver (src/lib/lookup.ts) on tricky pairs and on
// glosses that were wrong once, the "only met words" rule, what a lookup writes and how it merges, an
// answer-leak rule written here (not borrowed from `shown`), a golden file of every resolution, and the
// coverage floor per section.
//
// The golden file `scripts/fixtures/lookup-resolutions.tsv` lists, for every tappable word of every
// exercise text a practice screen can show (lessons: with the words met up to that lesson; drills:
// with sections 1–5 met), the word and what its popover says. A change in the resolver, its tables or
// the content shows up as a diff of that file. When a section is added or a resolution changes on
// purpose: run `npm run test:lookup -- --update`, read the diff of the file (git diff) line by line
// (every new row is a translation a learner will see), and commit it with the change.
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const GOLDEN = resolve(root, "scripts/fixtures/lookup-resolutions.tsv");
const update = process.argv.includes("--update");
const { createServer } = await import(resolve(root, "node_modules/vite/dist/node/index.js"));
const server = await createServer({ root, server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const P = await server.ssrLoadModule("/src/program/index.ts");
await P.loadEpochs(P.WRITTEN_EPOCHS);
const L = await server.ssrLoadModule("/src/lib/lookup.ts");
const W = await server.ssrLoadModule("/src/data/words.ts");
const { lookedUp } = await server.ssrLoadModule("/src/lib/leitner.ts");
const { mergeBackups } = await server.ssrLoadModule("/src/storage/merge.ts");
const { TOPICS } = await server.ssrLoadModule("/src/grammar/questions.ts");
const { paradigms } = await server.ssrLoadModule("/src/grammar/drills.ts");
await server.close();

const lessons = P.loadedLessons();
const upTo = (id) => lessons.slice(0, lessons.findIndex((l) => l.id === id) + 1);
const indexOf = (ls) => L.buildIndex(ls.flatMap((l) => P.lessonWords(l)).map(L.entryOf));
const course = indexOf(lessons); // sections 1–5 all met
const deck = L.buildIndex([...W.words, ...P.EXTRA_WORDS].map(L.entryOf)); // every card met

/** Resolve `word` (its first occurrence) in `line`. */
function look(index, line, word) {
  const tokens = L.tokenize(line);
  const t = tokens.find((x) => x.text === word);
  assert.ok(t, `«${word}» is not a word token of «${line}»`);
  assert.ok(t.word, `«${word}» is not tappable in «${line}»`);
  return L.resolve(index, tokens, t.w);
}
const els = (r) => r.senses.map((s) => s.el ?? `[${s.ru}]`);
const first = (r) => r.senses[0];

// ---------- tricky pairs ----------
let r = look(course, "Μένω στη Λάρνακα.", "Μένω");
assert.equal(first(r).el, "μένω");
assert.ok(!els(r).some((e) => e.includes("μένα")), "μένω is not μένα");
assert.match(first(look(course, "Για μένα ένα νερό, παρακαλώ.", "μένα")).ru, /меня/);
assert.equal(first(look(course, "Η πόλη είναι πολύ ωραία.", "πόλη")).el, "η πόλη");
assert.ok(!els(look(course, "Η πόλη είναι πολύ ωραία.", "πολύ")).some((e) => e.includes("πόλη")), "πολύ is not πόλη");
assert.match(first(look(course, "Θέλω κάτι άλλο, αλλά δεν ξέρω τι.", "αλλά")).ru, /^но/);
assert.match(first(look(course, "Έχω άλλα σχέδια.", "άλλα")).ru, /другие/);
assert.match(first(look(course, "Πού μένεις;", "Πού")).ru, /где/);
assert.match(first(look(course, "Το σπίτι που μένω είναι μικρό.", "που")).ru, /который/);
assert.equal(first(look(course, "Πώς σε λένε;", "Πώς")).kind, "phrase");
assert.match(first(look(course, "Ξέρω πως είναι εδώ.", "πως")).ru, /союз/);
assert.match(first(look(course, "Η Άννα ή η Μαρία;", "Η")).ru, /артикль/);
assert.equal(first(look(course, "Η Άννα ή η Μαρία;", "ή")).ru, "или");
assert.match(first(look(course, "Γιατί δεν έρχεσαι;", "Γιατί")).ru, /почему.*потому что/);
assert.ok(!els(look(course, "Μένω στην τρίτη πόρτα.", "τρίτη")).includes("η Τρίτη"), "τρίτη is not Tuesday");
assert.ok(els(look(course, "Την Τρίτη πάω στη δουλειά.", "Τρίτη")).includes("η Τρίτη"));
assert.deepEqual(els(look(course, "Μια φορά τη βδομάδα.", "φορά")), ["η φορά"], "φορά is the noun, not φοράω");
assert.equal(first(look(course, "Το όνομά μου είναι Άννα.", "όνομά")).el, "το όνομα");
assert.equal(first(look(course, "Χθες πήγα στη θάλασσα.", "πήγα")).el, "πάω / πηγαίνω");
assert.equal(first(look(course, "Θέλω να φάω.", "φάω")).el, "τρώω");
assert.equal(first(look(course, "Ήπιαμε καφέ.", "Ήπιαμε")).el, "πίνω");
assert.equal(first(look(course, "Είδα τον φίλο μου.", "Είδα")).el, "είδα");
assert.ok(els(look(course, "Είδα τον φίλο μου.", "Είδα")).includes("βλέπω"));
assert.equal(first(look(course, "Οι δρόμοι των πόλεων", "πόλεων")).el, "η πόλη");
assert.equal(first(look(course, "Τα ονόματα των παιδιών", "ονόματα")).el, "το όνομα");
assert.equal(first(look(course, "Τα ονόματα των παιδιών", "παιδιών")).el, "το παιδί");
assert.equal(first(look(course, "Το σπίτι του παππού", "παππού")).el, "ο παππούς");
assert.equal(first(look(course, "Δύο καφέδες, παρακαλώ.", "καφέδες")).el, "ο καφές");
assert.deepEqual(els(look(deck, "Κράτησες τραπέζι;", "Κράτησες")), ["κρατάω"], "κράτησες is not a plural of κράτηση");
assert.equal(first(look(course, "Δεν την ξέρω.", "την")).kind, "function");
// Wrong forms of «найди ошибку» resolve to nothing: never a guess.
for (const bad of ["πήγησα", "έβλεψα", "μιλάουν", "αγοράσα", "εκάναμε"]) assert.equal(look(deck, `Χθες ${bad}.`, bad).senses.length, 0, bad);
// A phrase is found across the pieces of a line once the whole line is passed (the gap filled in).
assert.equal(first(look(indexOf(upTo("e1-l02")), "Με λένε Άννα.", "λένε")).el, "με λένε");

// ---------- glosses that were wrong in their sentence (review finding 3) ----------
// a. «τα πόδια (με τα πόδια)» is a phrase only: «болят ноги» is not «пешком».
r = look(course, "Τον πονάνε τα πόδια.", "πόδια");
assert.ok(!r.senses.some((s) => /пешком/.test(s.ru)), "πόδια alone is not «пешком»");
assert.equal(first(r).el, "το πόδι");
assert.equal(look(indexOf(upTo("e3-l06")), "Πάω με τα πόδια.", "πόδια").senses[0].kind, "phrase", "the phrase itself still resolves");
assert.ok(!look(indexOf(upTo("e3-l06")), "Πονάει το πόδι μου.", "πόδι").senses.some((s) => /пешком/.test(s.ru)), "a lone πόδι is never «пешком»");
// b. κανένα / κανέναν in a question.
assert.match(first(look(course, "Υπάρχει κανένα περίπτερο εδώ κοντά;", "κανένα")).ru, /какой-нибудь/);
assert.match(first(look(course, "Ξέρετε κανέναν τεχνικό;", "κανέναν")).ru, /кого-нибудь/);
// c. από in a comparison.
assert.match(first(look(course, "Η Λάρνακα είναι καλύτερη από τη Λεμεσό.", "από")).ru, /чем/);
// d. κάνει / κάνουν of a price or the weather; έχει «есть».
assert.match(first(look(course, "Πόσο κάνει ο καφές;", "κάνει")).ru, /стоит/);
assert.match(first(look(course, "Σήμερα κάνει κρύο.", "κάνει")).ru, /погоде/);
assert.match(first(look(course, "Πόσο κάνουν οι ντομάτες;", "κάνουν")).ru, /стоят/);
assert.match(first(look(course, "Έχει πολύ κόσμο σήμερα.", "Έχει")).ru, /есть/);
// e. «τι κάνεις;» only when it closes the clause; a phrase with another card's word writes nothing.
r = look(course, "Εσύ; Τι κάνεις το βράδυ;", "κάνεις");
assert.ok(!r.senses.some((s) => s.el === "τι κάνεις;"), "«Τι κάνεις το βράδυ;» is not «как дела?»");
assert.equal(L.reviewKey(r), r.senses.find((s) => s.el === "κάνω")?.key, "κάνω is the card reviewed");
assert.equal(first(look(course, "Γεια σου, Νίκο! Τι κάνεις;", "κάνεις")).el, "τι κάνεις;");
assert.equal(first(look(course, "Τι κάνεις, Άννα;", "κάνεις")).el, "τι κάνεις;");
assert.equal(first(look(course, "Τι λες για την Κυριακή;", "λες")).kind, "phrase", "«τι λες;» is the phrase mid-sentence too");
r = look(course, "Τι κάνεις;", "κάνεις");
assert.equal(L.reviewKey(r), undefined, "a phrase and a word of another card: ambiguous, nothing written");
// f. έβρεξε is the past of βρέχει.
assert.equal(first(look(course, "Χθες έβρεξε όλη μέρα.", "έβρεξε")).el, "βρέχει");
// g. με of transport.
assert.match(first(look(course, "Πάω στη δουλειά με το λεωφορείο.", "με")).ru, /на \(о транспорте\)/);
// Glosses carry no Greek, so they can never show an answer.
for (const [k, v] of Object.entries({ ...L.FUNCTION_WORDS, ...L.NUMBER_WORDS })) assert.ok(!/[\u0370-\u03FF\u1F00-\u1FFF]/.test(v), `gloss of ${k} has Greek`);
for (const [k, v] of Object.entries(L.FORM_NOTES)) assert.ok(!/[\u0370-\u03FF\u1F00-\u1FFF]/.test(v.note), `note of ${k} has Greek`);

// ---------- which tokens are words ----------
const tappable = (line) => L.tokenize(line).filter((t) => t.word).map((t) => t.text);
assert.deepEqual(tappable("Ο Πάβελ μένει στη Λάρνακα."), ["Ο", "μένει", "στη"]);
assert.deepEqual(tappable("Звук [θ]: θ, μπ, ου"), []);
assert.deepEqual(tappable("Окончание -ουν, основа μεγαλ-"), []);
assert.deepEqual(tappable("Πάω σ' αυτόν."), ["Πάω", "σ'", "αυτόν"]);
assert.deepEqual(tappable("Μένω στον 1ος όροφο."), ["Μένω", "στον", "όροφο"], "«1ος»: the ending of a number is not a word");
assert.deepEqual(tappable("Перед -ω стоит γ, χ, χν, κ"), [], "letters with no vowel are not words");
assert.deepEqual(tappable("Μμ, ναι."), ["ναι"]);
assert.deepEqual(tappable("Η Δήμητρα και ο Σπύρος μένουν στην Αγία Νάπα."), ["Η", "και", "ο", "μένουν", "στην"], "names of the drills and of section 4");
assert.deepEqual(tappable("Αύριο, με το συμ… συμβόλαιο. Τηλ. 24 65 43 21"), ["Αύριο", "με", "το", "συμβόλαιο"], "a word broken off, an abbreviation");
assert.deepEqual(tappable("Θέλω να… δεν ξέρω."), ["Θέλω", "να", "δεν", "ξέρω"], "a word before «…» is still a word");
assert.ok(L.tokenize("Μένω ___ Λάρνακα.").some((t) => t.gap));
// A capitalised word inside a line that no card explains is a name: it must be in NAMES (src/lib/lookupTokens.ts),
// or a future name that is also a noun (Ελπίδα, Χαρά) would be translated as the noun. Words of no card on purpose:
const NOT_NAMES = new Set(["Φραπέ", "Κύπριοι", "Κύπριο", "Έλληνες"]);
const strayCaps = new Set();
const everyItem = [...P.LESSON_ITEMS.values(), ...TOPICS.flatMap((t) => t.questions())];
for (const q of everyItem)
  for (const text of [q.prompt?.split("___").join(q.answer), q.say, q.answer, q.explain, q.question, ...(q.context?.lines ?? []), q.el, q.fix, ...(q.answers ?? [])].filter(Boolean)) {
    const line = text.replace(/^[^:]{1,20}: /, "");
    const tokens = L.tokenize(line);
    for (const t of tokens.filter((x) => x.word && x.text[0] !== x.text[0].toLocaleLowerCase("el") && x.text !== x.text.toLocaleUpperCase("el"))) {
      const before = line.slice(0, line.indexOf(t.text));
      const initial = !/\p{L}/u.test(before) || /[.!?;;:—«]\s*$/.test(before);
      if (!initial && !L.resolve(deck, tokens, t.w).senses.length && !NOT_NAMES.has(t.text)) strayCaps.add(t.text);
    }
  }
assert.deepEqual([...strayCaps], [], "capitalised words that are neither a card nor a name: add them to NAMES");

// ---------- the popover: a sign in capitals, a determiner gap ----------
r = look(course, "На вывеске: ΝΕΡΟ.", "ΝΕΡΟ");
assert.equal(first(r).el, "το νερό");
assert.equal(L.shown(r, ["νερό"], { index: course }).senses[0].el, undefined);
assert.ok(L.shown(r, ["νερό"], { index: course }).senses[0].ru);
r = look(course, "Είναι το σπίτι ___ φίλου μου.", "φίλου");
let s = L.shown(r, ["του"], { index: course }).senses[0];
assert.equal(s.el, "φίλος / φίλη", "no article");
assert.equal(s.tr, "фи́лос / фи́ли", "no article in the transcription");
assert.equal(L.shown(r, [], { index: course }).senses[0].el, "ο φίλος / η φίλη", "after the answer: in full");
r = look(course, "Είναι ___ ποτήρι.", "ποτήρι");
assert.equal(L.shown(r, ["ένα"], { index: course }).senses[0].el, "ποτήρι");
assert.equal(L.shown(r, ["ένα"], { index: course, determiners: false }).senses[0].el, "το ποτήρι", "a comprehension option does not strip articles");
// …and an article of a comprehension answer hides nothing (review «Verification», V4): e4-l20.1.3, answer «Το κείμενο δεν το λέει».
{
  const q = P.LESSON_ITEMS.get("lesson.e4-l20.1.3");
  assert.equal(q.kind, "choose");
  const at = indexOf(upTo("e4-l20"));
  const line = [q.question, ...(q.context?.lines ?? [])].find((x) => x.includes("ενοίκιο"));
  const res = look(at, line, "ενοίκιο");
  assert.equal(L.shown(res, [q.answer], { index: at, determiners: false }).senses[0].el, "το ενοίκιο");
}

// ---------- comparatives: a note when only the positive adjective explains them ----------
for (const [line, word] of [["Το σπίτι είναι μεγαλύτερο.", "μεγαλύτερο"], ["Η Λεμεσός είναι ακριβότερη.", "ακριβότερη"], ["Η μέρα είναι ζεστότερη.", "ζεστότερη"]]) {
  r = look(course, line, word);
  assert.ok(r.senses.length && r.senses.every((x) => x.ru.endsWith(L.COMPARATIVE_NOTE)), `${word}: «${L.COMPARATIVE_NOTE}»`);
}
assert.ok(!/[\u0370-\u03FF\u1F00-\u1FFF]/.test(L.COMPARATIVE_NOTE));
r = look(course, "Αυτό είναι καλύτερο.", "καλύτερο");
assert.ok(r.senses.some((x) => x.el === "καλύτερος, καλύτερη, καλύτερο") && !r.senses.some((x) => x.ru.includes(L.COMPARATIVE_NOTE)), "καλύτερο has its own card: no note");
assert.ok(!look(course, "Το σπίτι είναι μεγάλο.", "μεγάλο").senses[0].ru.includes(L.COMPARATIVE_NOTE), "the positive: no note");

// ---------- only met words ----------
assert.equal(look(indexOf(upTo("e5-l06")), "Έχω μια γάτα.", "γάτα").senses.length, 0, "γάτα is new in e5-l07");
assert.equal(first(look(indexOf(upTo("e5-l07")), "Έχω μια γάτα.", "γάτα")).el, "η γάτα");
const cat = W.words.find((w) => w.el === "η γάτα");
const fromCard = L.metEntries([], new Map([[W.wordKey(cat), {}]]), {}, []);
assert.equal(first(look(L.buildIndex(fromCard), "Έχω μια γάτα.", "γάτα")).el, "η γάτα", "a deck card seen counts as met");
const e1 = lessons.find((l) => l.id === "e1-l02");
assert.ok(L.metEntries(lessons, new Map(), {}, ["e1-l02"]).length >= P.lessonWords(e1).length, "the lesson on screen counts as met");
assert.equal(L.metEntries(lessons, new Map(), {}, []).length, 0, "nothing met: nothing resolves");
// A deck day does not start a lesson: one card of a lesson's words is that card only, not the whole lesson.
const l07 = lessons.find((l) => l.id === "e5-l07");
const deckWord = P.lessonWords(l07).find((w) => !String(W.wordKey(w)).startsWith("v:"));
const met1 = L.metEntries(lessons, new Map([[W.wordKey(deckWord), { box: 2 }]]), {}, []);
assert.deepEqual(met1.map((e) => e.key), [W.wordKey(deckWord)], "a card from a deck day is met; the rest of its lesson is not");
// The course's «current» lesson is not met until it is opened (review «Verification», V3): up to e1-l05 done,
// current = e1-l06 never opened; a drill (no lesson on screen) does not translate σπίτι, μένω, δουλεύω…
{
  const done = Object.fromEntries(upTo("e1-l05").map((l) => [l.id, "2026-12-27"]));
  const ids = L.metLessonIds([], { done, current: "e1-l06" });
  assert.deepEqual(ids, [], "current is not a met lesson");
  const at = L.buildIndex(L.metEntries(lessons, new Map(), done, ids));
  const newIn06 = new Set(P.lessonWords(lessons.find((l) => l.id === "e1-l06")).map((w) => W.wordKey(w)));
  for (const k of new Set(upTo("e1-l05").flatMap((l) => P.lessonWords(l)).map((w) => W.wordKey(w)))) newIn06.delete(k);
  assert.ok(newIn06.size > 0);
  assert.ok(!at.entries.some((e) => newIn06.has(e.key)), "no word new in e1-l06 is met");
  for (const [line, word] of [["Μένω στη Λάρνακα.", "Μένω"], ["Δουλεύω εδώ.", "Δουλεύω"]]) assert.equal(look(at, line, word).senses.length, 0, `${word} is new in e1-l06`);
  assert.deepEqual(L.metLessonIds(["e1-l06"], { done, current: "e1-l06", resume: { id: "e1-l06", step: 2 } }), ["e1-l06", "e1-l06"], "the lesson on screen and the resumed one still count");
}
// A lesson with an exercise answered counts as started, even if its words step was skipped.
const met2 = L.metEntries(lessons, new Map([["g:lesson.e5-l07.3.0", { box: 1 }]]), {}, []);
assert.equal(met2.length, P.lessonWords(l07).length, "a lesson with progress on its exercises is started");

// ---------- the review key ----------
assert.equal(L.reviewKey(look(course, "Δεν την ξέρω.", "την")), undefined, "function words are not reviewed");
assert.equal(L.reviewKey(look(course, "Η πόλη είναι μεγάλη.", "πόλη")), first(look(course, "Η πόλη είναι μεγάλη.", "πόλη")).key);
r = look(course, "Είδα τον φίλο μου.", "Είδα");
assert.equal(L.reviewKey(r), r.senses.find((x) => x.el === "είδα").key, "an aorist card and its own verb: the aorist card is reviewed");
r = look(course, "Φάγαμε στην ταβέρνα.", "Φάγαμε");
assert.equal(L.reviewKey(r), r.senses.find((x) => x.el === "έφαγα, φάγαμε")?.key, "φάγαμε: the aorist card έφαγα");

// ---------- what a lookup writes, and the merge ----------
const on = "2026-12-28";
assert.deepEqual(lookedUp(undefined, "w:5", on), { key: "w:5", box: 1, due: "2026-12-29", seen: 0, correct: 0, last: on });
const known = { key: "w:5", box: 4, due: "2027-01-03", seen: 6, correct: 5, last: "2026-12-20" };
assert.deepEqual(lookedUp(known, "w:5", on), { ...known, due: "2026-12-29" }, "same box, due tomorrow, counters and the day of the last answer kept");
const learned = { key: "w:9", box: 6, due: "2027-02-20", seen: 9, correct: 9, last: "2026-12-22" };
assert.equal(lookedUp(learned, "w:9", on).box, 6, "a learned card keeps its box");
assert.equal(lookedUp({ ...known, due: on }, "w:5", on), null, "already due: unchanged");
assert.equal(lookedUp(lookedUp(known, "w:5", on), "w:5", on), null, "a second tap the same day changes nothing");
assert.equal(lookedUp({ ...known, sup: "right" }, "w:5", on).sup, "right", "sup is never touched");
const backup = (items) => ({ app: "alpaca-greek", version: 1, exportedAt: "x", items, meta: {}, activity: [] });
/** Both directions of the merge give the same card; returns it. */
function merged(a, b) {
  const x = mergeBackups(backup([a]), backup([b])).merged.items[0];
  const y = mergeBackups(backup([b]), backup([a])).merged.items[0];
  assert.deepEqual(x, y, "merge is commutative");
  assert.deepEqual(mergeBackups(backup([x]), backup([x])).merged.items[0], x, "merge is idempotent");
  return x;
}
const look1 = lookedUp(known, "w:5", on);
const rightToday = { key: "w:5", box: 5, due: "2027-01-11", seen: 7, correct: 6, last: on };
const wrongToday = { key: "w:5", box: 1, due: "2026-12-29", seen: 7, correct: 5, last: on };
assert.deepEqual(merged(look1, known), { ...known, due: "2026-12-29" }, "a lookup today wins over a copy of the same answers (the sooner date)");
// Across days (review «Verification», V1): the other device answered yesterday, this one looked the word up today.
const wrongYesterday = { key: "w:5", box: 1, due: on, seen: 7, correct: 5, last: "2026-12-27" };
const rightYesterday = { key: "w:5", box: 5, due: "2027-01-10", seen: 7, correct: 6, last: "2026-12-27" };
assert.deepEqual(merged(look1, wrongYesterday), wrongYesterday, "a lookup today, a mistake yesterday on the other device: box 1");
assert.deepEqual(merged(look1, rightYesterday), rightYesterday, "a lookup today, a right answer yesterday on the other device: the promotion survives");
// A card this device never had, put into the box by a lookup: a copy with answers wins; a copy without answers merges as before.
const fresh = lookedUp(undefined, "w:5", on);
assert.deepEqual(merged(fresh, known), known, "a lookup of a card this device never had does not send the other device's card to box 1");
assert.deepEqual(merged(fresh, wrongYesterday), wrongYesterday, "…nor hide a mistake");
const freshElsewhere = { key: "w:5", box: 1, due: "2026-12-27", seen: 0, correct: 0, last: "2026-12-26" };
assert.deepEqual(merged(fresh, freshElsewhere), fresh, "two copies never answered: the later one wins, as before");
assert.equal(merged(look1, wrongToday).box, 1, "a wrong answer today wins (more answers)");
assert.deepEqual(merged(look1, look1), look1, "the same lookup on both devices");
assert.equal(merged(look1, rightToday).box, 5, "a right answer the same day wins (order unknown within a day)");
assert.equal(merged(lookedUp(rightToday, "w:5", on), rightToday).due, "2026-12-29", "an answer, then a lookup: the lookup survives a copy taken in between");
assert.equal(merged(look1, { ...rightToday, last: "2026-12-29" }).box, 5, "an answer the next day wins");

// ---------- answer leaks: a rule written here, checked on what the popover shows ----------
// Before an exercise is answered, the popover of any word of its prompt must not show:
//  - a Greek word of an answer (other than the tapped word, which is already on screen);
//  - another form of an answer's word (same entry of the drill tables, or the same stem with a different ending);
//  - when an answer has an article or a σε + article form: any article, or the transcription of one (the noun's gender).
const PLAIN = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").normalize("NFC").toLocaleLowerCase("el").replace(/σ$/, "ς");
const toks = (s) => (s.match(/[\u0370-\u03FF\u1F00-\u1FFF]+['’]?/g) ?? []).map(PLAIN);
const LEMMA = new Map();
for (const [form, lemma] of paradigms()) for (const f of form.split(/\s+/)) if (!/\s/.test(form)) LEMMA.set(PLAIN(f), PLAIN(lemma));
const DETERMINERS = new Set("ο η το οι τα τον την τη του της των τους τις ενας εναν ενος μια μιας ενα στο στη στην στον στα στους στις στου".split(" "));
const SHOWN_ARTICLES = new Set(["ο", "η", "το", "οι", "τα"]);
const TR_ARTICLE = /^(о|и|то|та|о\/и)\s/;
const sameWord = (t, a) => t !== a && ((LEMMA.has(t) && LEMMA.get(t) === LEMMA.get(a)) || (t.length >= 5 && a.length >= 5 && t.slice(0, -2) === a.slice(0, -2)));
function leaksOf(tapped, sense, answers) {
  const greek = toks(`${sense.el ?? ""} ${(sense.ru.match(/[\u0370-\u03FF\u1F00-\u1FFF]+/g) ?? []).join(" ")}`);
  const own = PLAIN(tapped);
  // An answer word that is the tapped word itself is on screen already: its other forms give nothing away.
  const ans = new Set(answers.flatMap(toks).filter((a) => a !== own));
  const out = [];
  for (const t of greek) {
    if (t === own) continue;
    if (ans.has(t)) out.push(`shows «${t}» of the answer`);
    else for (const a of ans) if (sameWord(t, a)) out.push(`shows «${t}», a form of «${a}»`);
  }
  if (answers.flatMap(toks).some((a) => DETERMINERS.has(a))) {
    if (greek.some((t) => SHOWN_ARTICLES.has(t) && t !== own)) out.push(`shows an article: «${sense.el}»`);
    // (A tapped article is on screen: the transcription of «τα λέμε» shows nothing new.)
    if (sense.tr && !SHOWN_ARTICLES.has(own) && sense.tr.split(/\s*\/\s*|,\s*/).some((p) => TR_ARTICLE.test(p.trim()))) out.push(`transcription spells the article: [${sense.tr}]`);
  }
  return out;
}
const leaks = [];
let checked = 0;
function checkPrompt(indexes, prompt, answers, where) {
  const tokens = L.tokenize(prompt);
  for (const t of tokens.filter((x) => x.word))
    for (const index of indexes) {
      const res = L.resolve(index, tokens, t.w);
      checked++;
      for (const sense of L.shown(res, answers, { index }).senses) for (const why of leaksOf(t.text, sense, answers)) leaks.push(`${where}: tap «${t.text}» in «${prompt}» (answer ${answers.join(" / ")}): ${why}`);
    }
}
lessons.forEach((lesson, k) => {
  const index = indexOf(lessons.slice(0, k + 1));
  lesson.steps.forEach((step, si) => {
    if (step.kind !== "practice") return;
    step.exercises.forEach((ex, ei) => ex.kind === "gap" && checkPrompt([index, deck], ex.prompt, [ex.answer, ...(ex.accept ?? [])], `${lesson.id}.${si}.${ei}`));
  });
});
for (const topic of TOPICS) for (const q of topic.questions()) if (q.kind === "choice") checkPrompt([course, deck], q.prompt, [q.answer, ...(q.accept ?? [])], `drill ${q.id}`);
console.log(`answer leaks: ${leaks.length} in ${checked} popovers of gap and drill prompts`);
assert.deepEqual(leaks.slice(0, 40), [], "a popover must not give away the answer of its own exercise");

// ---------- golden file of resolutions, and coverage per section ----------
const sig = (res) =>
  res.senses.length
    ? res.senses.map((x) => (x.kind === "function" ? `[fn] ${x.ru}` : `${x.kind === "phrase" ? "{ph} " : ""}${x.el} — ${x.ru}`)).join(" || ")
    : "∅";
const rows = new Set();
const per = {};
const strip = (line) => line.replace(/^[^:]{1,20}: /, "");
/** Every text a practice screen shows for an item, after it is answered (whole lines, the gap filled in). */
function texts(q) {
  const fill = (p) => p.split("___").join(q.answer);
  switch (q.kind) {
    case "choice":
      return [q.prompt, fill(q.prompt), q.say ?? q.answer, q.explain];
    case "translate":
      return [q.label ? q.ru : undefined, q.answers[0], q.explain];
    case "build":
      return [q.answer, q.explain];
    case "listen":
      return [q.el];
    case "spot":
      return [q.words.join(" "), q.fix, q.explain];
    case "choose":
      return [q.question, ...(q.context && !q.context.listenOnly ? q.context.lines.map(strip) : []), q.explain];
  }
}
function visit(index, q, ep) {
  for (const text of texts(q).filter(Boolean)) {
    const tokens = L.tokenize(text);
    for (const t of tokens.filter((x) => x.word)) {
      const res = L.resolve(index, tokens, t.w);
      rows.add(`${res.form}\t${sig(res)}`);
      if (ep && text !== q.explain && !(q.kind === "choose" && text !== q.question)) {
        per[ep] ??= { ok: 0, all: 0 };
        per[ep].all++;
        if (res.senses.length) per[ep].ok++;
      }
    }
  }
}
lessons.forEach((lesson, k) => {
  const index = indexOf(lessons.slice(0, k + 1));
  lesson.steps.forEach((step, si) => {
    if (step.kind === "practice") step.exercises.forEach((_, ei) => visit(index, P.LESSON_ITEMS.get(`lesson.${lesson.id}.${si}.${ei}`), lesson.id.split("-")[0]));
  });
});
for (const topic of TOPICS) for (const q of topic.questions()) visit(course, q);
const now = [...rows].sort();
const body = now.join("\n") + "\n";
if (update) {
  writeFileSync(GOLDEN, body);
  console.log(`golden file written: ${now.length} rows (scripts/fixtures/lookup-resolutions.tsv); read its diff before committing`);
} else {
  let was = [];
  try {
    was = readFileSync(GOLDEN, "utf8").split("\n").filter(Boolean);
  } catch {
    assert.fail("no golden file: run `npm run test:lookup -- --update` and read the file");
  }
  const old = new Set(was);
  const added = now.filter((x) => !old.has(x));
  const gone = was.filter((x) => !rows.has(x));
  if (added.length || gone.length) {
    console.log(`resolutions changed: +${added.length} −${gone.length}`);
    for (const x of added.slice(0, 30)) console.log(`  + ${x}`);
    for (const x of gone.slice(0, 30)) console.log(`  − ${x}`);
    assert.fail("resolutions differ from scripts/fixtures/lookup-resolutions.tsv: check them, then `npm run test:lookup -- --update`");
  }
  console.log(`golden file: ${now.length} resolutions unchanged`);
}
const FLOOR = { e1: 97.4, e2: 99.4, e3: 99.5, e4: 99.1, e5: 99.1 };
for (const [ep, x] of Object.entries(per)) {
  const pct = (100 * x.ok) / x.all;
  console.log(`${ep}: ${x.ok}/${x.all} words resolved (${pct.toFixed(1)}%)`);
  assert.ok(pct >= FLOOR[ep], `${ep}: coverage ${pct.toFixed(1)}% is below the floor ${FLOOR[ep]}%`);
}
console.log("lookup: all checks passed");
