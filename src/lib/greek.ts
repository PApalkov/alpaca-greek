/** Greek text helpers: answer checking and typing Greek on a Latin keyboard. */
import { words } from "../data/words";

const stripMarks = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").normalize("NFC");

/** Lowercase, single spaces, no end punctuation, final sigma fixed. */
export function normalizeAnswer(s: string): string {
  return s
    .normalize("NFC")
    .toLocaleLowerCase("el")
    .replace(/[—–]/g, " ")
    .replace(/[.,:;!?·…"«»'’ʼ]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/σ(?=\s|$)/g, "ς");
}

export type Verdict = "correct" | "accent" | "wrong";

/**
 * Strict: stress is part of the answer. "accent" means only the stress marks differ.
 * Variants every answer gets for free (so lesson authors do not have to list them):
 * an optional subject pronoun for 1st/2nd person verbs (Εγώ δεν καταλαβαίνω, Πού δουλεύεις εσύ;)
 * standard doublets (μία/μια, μιλώ/μιλάω, μιλά/μιλάει, μιλούμε/μιλάμε, -ουνε/-ουν, καινούργιος, αβγό/αυγό,
 * εφτά, οχτώ, εννιά, εφτακόσια…, καμία/καμιά, τίποτα/τίποτε, and -ώ verbs that conjugate in -άς: προτιμώ/προτιμάω)
 * κι/και before a vowel, είσαστε, εάν, ακόμη, ανοικτός, πάρκινγκ, εταιρία; an apostrophe is ignored (σ' αυτόν);
 * a kept final ν where it is not needed (την Δευτέρα, μην μιλάτε), and the ν of τον / στον / έναν / κανέναν
 * dropped before a continuant, as the traditional school rule has it (το χειμώνα, ένα λογαριασμό).
 * Past tense: the subject pronoun with the aorist and with ήμουν / είχα / ήθελα (Εγώ πήγα), χτες / χθες,
 * προχτές / προχθές, -ανε for -αν (φάγανε / έφαγαν), ήμουνα, ήσουνα, ήτανε, ήμαστε, ήσαστε, κάθησα / κάθισα;
 * για αυτό / γι' αυτό, πως / ότι, μπύρα / μπίρα, κτίζω / χτίζω, συγνώμη / συγγνώμη. The pronoun τον never loses its ν (Τον είδα).
 */
export function checkAnswer(input: string, answers: string[]): Verdict {
  const got = normalizeAnswer(input);
  const all = answers.flatMap((a) => withPronounVariants(normalizeAnswer(a))).flatMap((a) => [...new Set([a, dropNu(a)])]).flatMap((a) => [...new Set([a, a.replace(/ ότι /g, " πως ")])]);
  if (all.some((a) => canon(a) === canon(got))) return "correct";
  if (all.some((a) => canonPlain(stripMarks(a)) === canonPlain(stripMarks(got)))) return "accent";
  return "wrong";
}

/**
 * The expected answer with the ν of the masculine accusative dropped before β, γ, δ, ζ, θ, λ, μ, ν, ρ, σ, φ, χ
 * (τον χειμώνα → το χειμώνα). Made from the answer only, never from what the learner typed: «τον σπίτι» for
 * «το σπίτι» must stay wrong.
 */
function dropNu(a: string): string {
  const t = a.split(" ");
  return t
    .map((w, i) => {
      const next = t[i + 1];
      if (!next || !/^(σ?τον|έναν|κανέναν)$/.test(w) || !/^([βδζθλρσφχ]|γ(?!κ)|μ(?!π)|ν(?!τ))/.test(next)) return w;
      // The pronoun τον keeps its ν (Τον συνάντησα, Δεν τον ρώτησα): only the article may lose it.
      if (w === "τον" && (["δεν", "να", "θα", "μην", "ας"].includes(t[i - 1]) || verbPersons().has(stripMarks(next)) || thirdForms.has(stripMarks(next)))) return w;
      return w.slice(0, -1);
    })
    .join(" ");
}

// ---------- verb person, from the deck's verbs (dictionary form: 1st person singular) ----------

type Person = "εγώ" | "εσύ" | "εμείς" | "εσείς";

const IRREGULAR: Record<string, Record<Person, string[]>> = {
  είμαι: { εγώ: ["είμαι"], εσύ: ["είσαι"], εμείς: ["είμαστε"], εσείς: ["είστε", "είσαστε"] },
  πάω: { εγώ: ["πάω"], εσύ: ["πας"], εμείς: ["πάμε"], εσείς: ["πάτε"] },
  τρώω: { εγώ: ["τρώω"], εσύ: ["τρως"], εμείς: ["τρώμε"], εσείς: ["τρώτε"] },
  λέω: { εγώ: ["λέω"], εσύ: ["λες"], εμείς: ["λέμε"], εσείς: ["λέτε"] },
  ακούω: { εγώ: ["ακούω"], εσύ: ["ακούς"], εμείς: ["ακούμε"], εσείς: ["ακούτε"] },
  ζω: { εγώ: ["ζω"], εσύ: ["ζεις"], εμείς: ["ζούμε"], εσείς: ["ζείτε"] },
};

/** Deck words that end like a verb and are not one. */
const NOT_VERBS = new Set(["εγω", "εδω", "οκτω", "οχτω", "δεκαοκτω", "δεκαοχτω", "πισω", "πανω", "κατω", "παραπανω", "παρακατω", "ενω", "εξω", "μεσω"]);

/** Deck verbs written with -ώ that conjugate like μιλάω (απαντάς, απαντάει), not like μπορώ. */
const A_TYPE = ["απαντώ", "προτιμώ", "συναντώ", "συζητώ", "αντικαθιστώ"];

/**
 * Past forms of the course's verbs, 1st person singular (the aorist, and the past of έχω, θέλω, ξέρω, μπορώ).
 * The other persons are derived, so a verb listed here gets the optional subject pronoun and the -ανε variant.
 * Add a verb when a lesson teaches its past.
 */
const PAST_FORMS = `
  αγάπησα αγόρασα άκουσα άλλαξα άναψα ανέβηκα άνοιξα απάντησα άργησα άρχισα άφησα βοήθησα γέλασα γέννησα γεννήθηκα
  γιόρτασα γνώρισα γύρισα διάβασα δοκίμασα δούλεψα ετοίμασα ετοιμάστηκα ζήτησα θυμήθηκα κάθισα κάλεσα καθάρισα
  κατέβηκα κέρδισα κοιμήθηκα κολύμπησα κράτησα μαγείρεψα μεγάλωσα μετακόμισα μίλησα μπόρεσα νόμισα ντύθηκα ξέχασα
  ξεκίνησα ξόδεψα ξύπνησα οδήγησα παντρεύτηκα πέρασα περίμενα περπάτησα πίστεψα πλήρωσα πόνεσα πούλησα προσπάθησα ρώτησα
  σηκώθηκα σκέφτηκα σπούδασα σταμάτησα συνάντησα ταξίδεψα τελείωσα τηλεφώνησα φοβήθηκα φόρεσα φώναξα χάρηκα
  χρειάστηκα χτύπησα χόρεψα ψώνισα
  έβαλα έβγαλα έγινα έγραψα έδειξα έδωσα έζησα έκανα έκλεισα έκοψα έκρυψα έμαθα έμεινα ένιωσα έπαιξα έπεσα έπλυνα
  έστειλα έστριψα έτρεξα έφαγα έφερα έφτασα έφτιαξα έφυγα έχασα έχτισα έψαξα
  βγήκα βρήκα είδα είπα ήπια ήρθα κατάλαβα μπήκα πέθανα πήγα πήρα
  είχα ήθελα ήξερα μπορούσα
`.trim().split(/\s+/);

const PAST_PLURAL: Record<string, string> = { ήπια: "ήπιαμε", ήθελα: "θέλαμε", ήξερα: "ξέραμε" };

/** αγόρασα → αγοράσαμε, έγραψα → γράψαμε, είδα → είδαμε: the stress falls on the syllable before -αμε. */
function pastPlural(sg: string): string {
  if (PAST_PLURAL[sg]) return PAST_PLURAL[sg];
  let st = sg.slice(0, -1);
  if (st.startsWith("έ") && /[αεηιουω]/.test(st.slice(1))) st = st.slice(1);
  st = stripMarks(st);
  let i = st.length - 1;
  while (i > 0 && !"αεηιουω".includes(st[i])) i--;
  return st.slice(0, i) + withTonos(st[i]) + st.slice(i + 1) + "αμε";
}

let ane: { full: Map<string, string>; plain: Map<string, string> } | null = null;
/** φάγανε → έφαγαν, αγοράσανε → αγόρασαν: the 3rd person plural has two standard forms. */
function canonAne(token: string, plain: boolean): string {
  if (!ane) {
    ane = { full: new Map(), plain: new Map() };
    for (const sg of PAST_FORMS) {
      const alt = pastPlural(sg).slice(0, -2) + "νε";
      ane.full.set(alt, sg + "ν");
      ane.plain.set(stripMarks(alt), stripMarks(sg + "ν"));
    }
  }
  return (plain ? ane.plain : ane.full).get(token) ?? token;
}

/** Plain 3rd person forms of the same verbs: enough to tell the pronoun τον from the article. */
const thirdForms = new Set<string>();

let personOf: Map<string, Person> | null = null;
/** Plain (unaccented) verb form → person: 1st/2nd person present forms of the deck's verbs, and PAST_FORMS. */
function verbPersons(): Map<string, Person> {
  if (personOf) return personOf;
  personOf = new Map();
  const add = (form: string, p: Person) => personOf!.set(stripMarks(form), p);
  const third = (st: string, ends: string[]) => ends.forEach((e) => thirdForms.add(st + e));
  third("", ["ειναι", "παει", "πανε", "τρωει", "τρωνε", "λεει", "λενε", "ακουει", "ακουνε", "ζει", "ζουν", "ηταν"]);
  const lemmas = words
    .flatMap((w) => w.el.split(" / "))
    .map((x) => x.trim())
    .filter((x) => /^[^\s,()]+(ω|ώ|μαι)$/.test(x) && !NOT_VERBS.has(stripMarks(x)));
  for (const lemma of lemmas) {
    const l = stripMarks(lemma);
    const irr = IRREGULAR[lemma];
    if (irr) {
      for (const [p, forms] of Object.entries(irr) as [Person, string[]][]) forms.forEach((f) => add(f, p));
    } else if (l.endsWith("αμαι")) {
      const st = l.slice(0, -4);
      [["αμαι", "εγώ"], ["ασαι", "εσύ"], ["ομαστε", "εμείς"], ["αστε", "εσείς"]].forEach(([e, p]) => add(st + e, p as Person));
      third(st, ["αται", "ουνται"]);
    } else if (l.endsWith("ομαι")) {
      const st = l.slice(0, -4);
      [["ομαι", "εγώ"], ["εσαι", "εσύ"], ["ομαστε", "εμείς"], ["εστε", "εσείς"]].forEach(([e, p]) => add(st + e, p as Person));
      third(st, ["εται", "ονται"]);
    } else if (l.endsWith("αω") || A_TYPE.includes(lemma)) {
      const st = l.endsWith("αω") ? l.slice(0, -2) : l.slice(0, -1);
      [["αω", "εγώ"], ["ω", "εγώ"], ["ας", "εσύ"], ["αμε", "εμείς"], ["ουμε", "εμείς"], ["ατε", "εσείς"]].forEach(([e, p]) => add(st + e, p as Person));
      third(st, ["αει", "α", "ανε", "αν", "ουν", "ουνε"]);
    } else if (lemma.endsWith("ώ")) {
      const st = l.slice(0, -1);
      [["ω", "εγώ"], ["εις", "εσύ"], ["ουμε", "εμείς"], ["ειτε", "εσείς"]].forEach(([e, p]) => add(st + e, p as Person));
      third(st, ["ει", "ουν", "ουνε"]);
    } else if (l.endsWith("ω")) {
      const st = l.slice(0, -1);
      [["ω", "εγώ"], ["εις", "εσύ"], ["ουμε", "εμείς"], ["ετε", "εσείς"]].forEach(([e, p]) => add(st + e, p as Person));
      third(st, ["ει", "ουν", "ουνε"]);
    }
  }
  const addNew = (form: string, p: Person) => {
    if (!personOf!.has(stripMarks(form))) add(form, p);
  };
  for (const sg of PAST_FORMS) {
    const pl = pastPlural(sg);
    addNew(sg, "εγώ");
    addNew(sg.slice(0, -1) + "ες", "εσύ");
    addNew(pl, "εμείς");
    addNew(pl.slice(0, -2) + "τε", "εσείς");
    third("", [sg.slice(0, -1) + "ε", sg + "ν", pl.slice(0, -2) + "νε"].map(stripMarks));
  }
  [["ήμουν", "εγώ"], ["ήσουν", "εσύ"], ["ήμασταν", "εμείς"], ["ήσασταν", "εσείς"]].forEach(([f, p]) => addNew(f, p as Person));
  return personOf;
}

const PRONOUNS = ["εγώ", "εσύ", "εμείς", "εσείς", "αυτός", "αυτή", "αυτό", "αυτοί", "αυτές", "αυτά"];

/**
 * A sentence whose first verb is in the 1st/2nd person may also have the subject pronoun, at the
 * start, right after the verb or at the end; a sentence that starts with that pronoun may also drop it.
 */
function withPronounVariants(answer: string): string[] {
  const tokens = answer.split(" ");
  const plainTokens = tokens.map(stripMarks);
  const persons = verbPersons();
  const out = [answer];
  if (PRONOUNS.includes(tokens[0]) && tokens.length > 1) {
    const verb = plainTokens.slice(1).map((t) => persons.get(t)).find(Boolean);
    if (verb === tokens[0]) out.push(tokens.slice(1).join(" "));
    return out;
  }
  if (tokens.some((t) => PRONOUNS.includes(t))) return out;
  const i = plainTokens.findIndex((t) => persons.has(t));
  if (i < 0) return out;
  const p = persons.get(plainTokens[i])!;
  out.push(`${p} ${answer}`);
  out.push([...tokens.slice(0, i + 1), p, ...tokens.slice(i + 1)].join(" "));
  out.push(`${answer} ${p}`);
  return out;
}

// ---------- doublets: both spellings are standard ----------

const DOUBLETS: [RegExp, string][] = [
  [/(^| )μια(?= |$)/g, "$1μία"],
  [/(^| )καμιά(?= |$)/g, "$1καμία"],
  [/(^| )τίποτε(?= |$)/g, "$1τίποτα"],
  [/(^| )κι (?=[αεηιουωάέήίόύώ])/g, "$1και "],
  [/(^| )είσαστε(?= |$)/g, "$1είστε"],
  [/(^| )εάν(?= |$)/g, "$1αν"],
  [/(^| )ακόμη(?= |$)/g, "$1ακόμα"],
  [/ανοικτ/g, "ανοιχτ"],
  [/πάρκινγκ/g, "πάρκιγκ"],
  [/εταιρί/g, "εταιρεί"],
  [/(^| )για (?=αυτ)/g, "$1γι "],
  [/μπύρ/g, "μπίρ"],
  [/συγνώμ/g, "συγγνώμ"],
  [/κτίζ/g, "χτίζ"],
  [/κτίσ/g, "χτίσ"],
  [/κτισ/g, "χτισ"],
  [/(^| )χτες(?= |$)/g, "$1χθες"],
  [/(^| )προχτές(?= |$)/g, "$1προχθές"],
  [/(^| )ήμουνα(?= |$)/g, "$1ήμουν"],
  [/(^| )ήσουνα(?= |$)/g, "$1ήσουν"],
  [/(^| )ήτανε(?= |$)/g, "$1ήταν"],
  [/(^| )ήμαστε(?= |$)/g, "$1ήμασταν"],
  [/(^| )ήσαστε(?= |$)/g, "$1ήσασταν"],
  [/κάθησ/g, "κάθισ"],
  [/καθήσ/g, "καθίσ"],
  // Keeping ν before a consonant that does not need it (την Δευτέρα, δεν θέλω, μην μιλάτε) is tolerated; dropping
  // a ν that is required (δε καταλαβαίνω, τη Κύπρο) is not touched here and stays wrong.
  [/(^| )(σ?τη|δε|μη)ν (?=[βδζθλρσφχ]|γ(?!κ)|μ(?!π)|ν(?!τ))/g, "$1$2 "],
  [/καινούργι/g, "καινούρι"],
  [/αβγ/g, "αυγ"],
  [/εφτακόσι/g, "επτακόσι"],
  [/οχτακόσι/g, "οκτακόσι"],
  [/εννιακόσι/g, "εννεακόσι"],
  [/(^| )(δεκα)?εφτά(?= |$)/g, "$1$2επτά"],
  [/(^| )(δεκα)?οχτώ(?= |$)/g, "$1$2οκτώ"],
  [/(^| )(δεκα)?εννιά(?= |$)/g, "$1$2εννέα"],
  [/ούνε(?= |$)/g, "ούν"],
  [/ουνε(?= |$)/g, "ουν"],
];

let bStems: string[] | null = null;
/** Stems of -άω verbs (μιλ, αγαπ…): their 3rd person forms have two standard spellings. */
function verbStemsB(): string[] {
  bStems ??= words
    .flatMap((w) => w.el.split(" / "))
    .map((x) => x.trim())
    .filter((x) => /^[^\s,()]+άω$/.test(x))
    .map((x) => x.slice(0, -2))
    .concat(A_TYPE.map((x) => x.slice(0, -1)));
  return bStems;
}

function canonB(token: string, plain: boolean): string {
  for (const stem0 of verbStemsB()) {
    const stem = plain ? stripMarks(stem0) : stem0;
    if (!token.startsWith(stem)) continue;
    const end = token.slice(stem.length);
    const a = (x: string) => (plain ? stripMarks(x) : x);
    if (end === a("ώ")) return stem + a("άω");
    if (end === a("ά")) return stem + a("άει");
    if (end === a("ούμε")) return stem + a("άμε");
    if ([a("ούν"), a("ούνε"), a("άν")].includes(end)) return stem + a("άνε");
  }
  return token;
}

const canon = (s: string) => DOUBLETS.reduce((x, [re, to]) => x.replace(re, to), s).split(" ").map((t) => canonAne(canonB(t, false), false)).join(" ");
const canonPlain = (s: string) =>
  DOUBLETS.reduce((x, [re, to]) => x.replace(new RegExp(stripMarks(re.source), "g"), stripMarks(to)), s)
    .split(" ")
    .map((t) => canonAne(canonB(t, true), true))
    .join(" ");

/** Standard Greek keyboard layout on top of QWERTY (as on macOS and iOS). */
export const LATIN_TO_GREEK: Record<string, string> = {
  a: "α", b: "β", g: "γ", d: "δ", e: "ε", z: "ζ", h: "η", u: "θ", i: "ι", k: "κ", l: "λ", m: "μ",
  n: "ν", j: "ξ", o: "ο", p: "π", r: "ρ", s: "σ", t: "τ", y: "υ", f: "φ", x: "χ", c: "ψ", v: "ω", w: "ς",
};

const TONOS: Record<string, string> = { α: "ά", ε: "έ", η: "ή", ι: "ί", ο: "ό", υ: "ύ", ω: "ώ", Α: "Ά", Ε: "Έ", Η: "Ή", Ι: "Ί", Ο: "Ό", Υ: "Ύ", Ω: "Ώ" };

export function withTonos(vowel: string): string {
  return TONOS[vowel] ?? vowel;
}

export function latinToGreek(ch: string): string | null {
  const g = LATIN_TO_GREEK[ch.toLowerCase()];
  if (!g) return null;
  return ch === ch.toLowerCase() ? g : g.toUpperCase();
}

/** Final σ → ς at the end of every word, as Greek keyboards do. */
export function fixFinalSigma(s: string): string {
  return s.replace(/σ(?=$|[\s.,;!?])/g, "ς");
}
