/**
 * Tap-to-look-up in the exercises: which word the learner tapped, in its dictionary form, among the
 * words the learner has ALREADY MET (lessons started or done, the current lesson, cards in the review).
 * Pure functions, no React; loaded lazily on the first tap (src/components/WordLookup.tsx) and tested
 * by scripts/check-lookup.mjs (`npm run test:lookup`).
 *
 * The resolver is generative, never reductive: every met word produces its own inflected forms (noun
 * cases, adjective genders, verb persons, aorist, dependent forms after να / θα, imperative), and a
 * tapped form is looked up in that table, accents included. So «μένω» can never land on «μένα» and
 * «πόλη» never on «πολύ». A form that two met words produce shows both; a form no met word produces
 * shows «Этого слова ещё не было». Articles, pronouns, particles, conjunctions and prepositions come from a
 * fixed table of short glosses (FUNCTION_WORDS), whatever the learner has met.
 *
 * Data the lessons do not have (irregular forms) lives in this file's own tables, never in the lessons.
 */
import { words as DECK, wordKey, type Word } from "../data/words";
import { AORISTS, aoristForms, hasAugment } from "../grammar/aorist";
import { COMPARATIVE } from "../grammar/forms";
import { NOUNS } from "../grammar/nouns";
import { EXTRA_WORDS, lessonWords } from "../program";
import type { Lesson } from "../program/types";
import type { ItemState } from "./leitner";
import { ACCENTED, GREEK, norm, plainOf, tokenize, type Token } from "./lookupTokens";
export { norm, plainOf, tokenize, type Token };

// ---------- stress ----------

const TONOS: Record<string, string> = { α: "ά", ε: "έ", η: "ή", ι: "ί", ο: "ό", υ: "ύ", ω: "ώ" };
const VOWEL = "αεηιουω";
const DIPHTHONGS = new Set(["αι", "ει", "οι", "ου", "υι", "αυ", "ευ", "ηυ"]);

/** Syllable nuclei of a word (accented or not) as [first, last] letter indexes. A diphthong is one, unless its first letter carries the accent or its second the diaeresis (τσάι, αϊ). */
function nuclei(w: string): [number, number][] {
  const out: [number, number][] = [];
  const chars = [...w];
  const base = chars.map(plainOf);
  for (let i = 0; i < chars.length; i++) {
    if (!VOWEL.includes(base[i])) continue;
    const pair = base[i] + (base[i + 1] ?? "");
    if (DIPHTHONGS.has(pair) && !ACCENTED.test(chars[i]) && !/[ϊϋΐΰ]/.test(chars[i + 1])) {
      out.push([i, i + 1]);
      i++;
    } else out.push([i, i]);
  }
  return out;
}

/** The plain word with the accent on the syllable `fromEnd` (0 = last; clamped to the first). */
function stressAt(plain: string, fromEnd: number): string {
  const n = nuclei(plain);
  if (!n.length) return plain;
  const pos = n[Math.max(0, n.length - 1 - fromEnd)][1];
  const chars = [...plain];
  chars[pos] = TONOS[chars[pos]] ?? chars[pos];
  return chars.join("");
}

/** Which syllable carries the accent, counted from the end (0 = last); -1 without an accent. */
function accentFromEnd(w: string): number {
  const n = nuclei(w);
  const chars = [...w];
  for (let k = n.length - 1; k >= 0; k--) {
    const [a, b] = n[k];
    for (let i = a; i <= b; i++) if (ACCENTED.test(chars[i])) return n.length - 1 - k;
  }
  return -1;
}

// ---------- the fixed glosses of function words ----------

const V = "перед глаголом";
/**
 * Short glosses, A2 level, written for this app; no Greek in them, so a gloss can never show an
 * exercise's answer. When a form has two roles (το: артикль / «его, это»), both are given. These
 * words are never put into the word review.
 */
export const FUNCTION_WORDS: Record<string, string> = {
  ο: "артикль м. р. (кто? что?)",
  η: "артикль ж. р. (кто? что?)",
  το: `артикль ср. р.; ${V} — «его, это»`,
  οι: "артикль мн. ч., м. и ж. р. (кто? что?)",
  τα: `артикль ср. р. мн. ч.; ${V} — «их»`,
  τον: `артикль м. р. (кого? что?); ${V} — «его»`,
  την: `артикль ж. р. (кого? что?); ${V} — «её»`,
  τη: `артикль ж. р. (кого? что?); ${V} — «её»`,
  του: "артикль м. и ср. р. (чей?); или «его, ему»",
  της: "артикль ж. р. (чей?); или «её, ей»",
  των: "артикль мн. ч. (чей?)",
  τους: "артикль м. р. мн. ч. (кого? что?); или «их, им»",
  τις: `артикль ж. р. мн. ч. (кого? что?); ${V} — «их»`,
  "τ'": "его, это (сокращённо, перед гласной)",
  ένας: "один; неопределённый артикль м. р.",
  έναν: "одного, один; неопределённый артикль м. р. (кого? что?)",
  ενός: "одного (чей?)",
  μια: "одна; неопределённый артикль ж. р.",
  μία: "одна; неопределённый артикль ж. р.",
  μιας: "одной (чей?)",
  ένα: "одно, один; неопределённый артикль ср. р.",
  στο: "в, на, к (с артиклем ср. р.)",
  στον: "в, на, к (с артиклем м. р.)",
  στη: "в, на, к (с артиклем ж. р.)",
  στην: "в, на, к (с артиклем ж. р.)",
  στα: "в, на, к (с артиклем ср. р. мн. ч.)",
  στους: "в, на, к (с артиклем м. р. мн. ч.)",
  στις: "в, на, к (с артиклем ж. р. мн. ч.); о часах — «в» (в восемь)",
  στου: "к, у (кого-то дома)",
  σε: "в, на, к; через (о времени); или «тебя»",
  "σ'": "в, на, к; или «тебя» (сокращённо, перед гласной)",
  με: "с; на (о транспорте); или «меня»",
  "μ'": "с; или «меня» (сокращённо, перед гласной)",
  από: "из, от, с; чем (в сравнении)",
  "απ'": "из, от, с (сокращённо, перед гласной)",
  για: "для; о, про; на (срок); за; в (куда едешь: уезжаю в…)",
  "γι'": "для; о, про (сокращённо, перед гласной)",
  χωρίς: "без",
  μέχρι: "до",
  ως: "до; как, в качестве",
  σαν: "как, словно",
  προς: "к, в сторону",
  κατά: "во время; около; по",
  παρά: "без (о часах: без десяти); чем",
  αντί: "вместо",
  μου: "мой; мне, меня",
  σου: "твой; тебе, тебя",
  μας: "наш; нам, нас",
  σας: "ваш; вам, вас (и вежливое «Вы»)",
  εγώ: "я",
  εσύ: "ты",
  εμείς: "мы",
  εσείς: "вы",
  εμένα: "меня, мне (ударная форма)",
  μένα: "меня, мне (ударная форма, после предлога)",
  εσένα: "тебя, тебе (ударная форма)",
  σένα: "тебя, тебе (ударная форма, после предлога)",
  εμάς: "нас, нам (ударная форма)",
  εσάς: "вас, вам (ударная форма)",
  θα: "частица будущего времени (+ глагол)",
  να: "частица «чтобы», после «хочу, могу, надо…»; или «вот»",
  δεν: "не",
  δε: "не",
  μην: "не (после «чтобы» и в запрете: «не делай!»)",
  μη: "не (после «чтобы» и в запрете: «не делай!»)",
  ας: "пусть, давай",
  ναι: "да",
  όχι: "нет; не",
  και: "и; тоже",
  κι: "и (перед гласной)",
  ή: "или",
  αλλά: "но",
  μα: "но",
  όμως: "однако, но",
  ούτε: "ни; и не",
  ότι: "что (союз: я знаю, что…)",
  πως: "что (союз); «как?» пишется с ударением",
  αν: "если; ли",
  όταν: "когда (не вопрос)",
  επειδή: "потому что",
  γιατί: "почему?; потому что",
  που: "который; где, куда (не вопрос)",
  ενώ: "тогда как; хотя",
  λοιπόν: "итак, ну",
  όπως: "как (например); так же, как",
  πιο: "более (с прилагательным — сравнительная степень)",
  τι: "что? какой?",
  πού: "где? куда?",
  πώς: "как?",
  πότε: "когда?",
  ποιος: "кто? который?",
  ποια: "кто? которая? (ж. р.); которые? (ср. р. мн. ч.)",
  ποιο: "что? которое? (ср. р.)",
  ποιον: "кого? который? (м. р.)",
  ποιοι: "кто? которые? (мн. ч.)",
  ποιες: "которые? (ж. р. мн. ч.)",
  ποιου: "чей? (м. и ср. р.)",
  ποιας: "чей? (ж. р.)",
  ποιανού: "чей?",
  ποιανής: "чей? (ж. р.)",
  πόσο: "сколько? насколько?",
  πόσος: "сколько? (м. р.)",
  πόση: "сколько? (ж. р.)",
  πόσοι: "сколько? (м. р. мн. ч.)",
  πόσες: "сколько? (ж. р. мн. ч.)",
  πόσα: "сколько? (ср. р. мн. ч.)",
  πόσους: "сколько? (м. р. мн. ч., кого? что?)",
  πόσων: "скольких? (чей?)",
  όλος: "весь",
  όλη: "вся",
  όλο: "всё, весь (ср. р.)",
  όλοι: "все (м. р.)",
  όλες: "все (ж. р.)",
  όλα: "всё, все (ср. р.)",
  όλους: "всех (м. р.)",
  όλων: "всех (чей?)",
  άλλος: "другой",
  άλλη: "другая",
  άλλο: "другое; ещё",
  άλλοι: "другие (м. р.)",
  άλλες: "другие (ж. р.)",
  άλλα: "другие (ср. р. мн. ч.); «но» — с ударением на конце",
  άλλον: "другого (м. р.)",
  άλλους: "других (м. р.)",
  κάθε: "каждый",
  τίποτα: "ничего; что-нибудь",
  τίποτε: "ничего; что-нибудь",
  κάτι: "что-то, кое-что",
  κάποιος: "кто-то, какой-то",
  κάποια: "какая-то; какие-то (ср. р.)",
  κάποιο: "какое-то",
  κάποιον: "кого-то, какого-то",
  κάποιοι: "кто-то, некоторые",
  κάποιες: "какие-то (ж. р.)",
  κανείς: "никто; кто-нибудь",
  κανένας: "ни один, никто; кто-нибудь",
  κανέναν: "никого, ни одного; в вопросе — кого-нибудь",
  καμία: "ни одна; какая-нибудь",
  καμιά: "ни одна; какая-нибудь",
  κανένα: "ни одно, ни одного; в вопросе — какой-нибудь",
  πολύς: "много (м. р.)",
  πολλή: "много (ж. р.)",
  πολλοί: "много, многие (м. р.)",
  πολλές: "много, многие (ж. р.)",
  πολλά: "много, многие (ср. р.)",
  πολλούς: "много, многих (м. р.)",
  πολλών: "многих (чей?)",
};

/** Number words: a closed set, glossed by the number; like the function words, never put into the review. */
export const NUMBER_WORDS: Record<string, string> = Object.fromEntries(
  (
    "μηδέν 0|δύο δυο 2|τρεις τρία τριών 3|τέσσερις τέσσερα τεσσάρων 4|πέντε 5|έξι 6|επτά εφτά 7|οκτώ οχτώ 8|εννέα εννιά 9|δέκα 10|" +
    "έντεκα ένδεκα 11|δώδεκα 12|δεκατρία δεκατρείς 13|δεκατέσσερα δεκατέσσερις 14|δεκαπέντε 15|δεκαέξι δεκάξι 16|δεκαεπτά δεκαεφτά 17|" +
    "δεκαοκτώ δεκαοχτώ 18|δεκαεννέα δεκαεννιά 19|είκοσι 20|τριάντα 30|σαράντα 40|πενήντα 50|εξήντα 60|εβδομήντα 70|ογδόντα 80|" +
    "ενενήντα 90|εκατό εκατόν 100|διακόσια διακόσιοι διακόσιες 200|τριακόσια τριακόσιοι τριακόσιες 300|" +
    "τετρακόσια τετρακόσιοι τετρακόσιες 400|πεντακόσια πεντακόσιοι πεντακόσιες 500|εξακόσια εξακόσιοι εξακόσιες 600|" +
    "επτακόσια εφτακόσια επτακόσιοι εφτακόσιοι επτακόσιες εφτακόσιες 700|οκτακόσια οχτακόσια οκτακόσιοι οχτακόσιοι οκτακόσιες οχτακόσιες 800|" +
    "εννιακόσια εννιακόσιοι εννιακόσιες εννεακόσια 900|χίλια χίλιοι χίλιες 1000|χιλιάδες тысячи|χιλιάδων тысяч|ενάμισι ενάμιση μιάμιση 1,5"
  )
    .split("|")
    .flatMap((group) => {
      const parts = group.split(" ");
      const value = parts.pop()!;
      return parts.map((w) => [w, `число ${value}`.replace("число тысяч", "тысяч").replace("число тысячи", "тысячи")]);
    }),
);

/**
 * A meaning of one form that its card does not give: appended to the translation of the card `head`
 * when exactly this form is tapped (κάνει of a price or the weather). No Greek in a note.
 */
export const FORM_NOTES: Record<string, { head: string; note: string }> = {
  κάνει: { head: "κάνω", note: "также: стоит (о цене); о погоде — жарко, холодно" },
  κάνουν: { head: "κάνω", note: "также: стоят (о цене)" },
  κάνουνε: { head: "κάνω", note: "также: стоят (о цене)" },
  έχει: { head: "έχω", note: "также: есть, имеется" },
};

/** Appended to the positive adjective's translation when a comparative form of it is tapped. No Greek. */
export const COMPARATIVE_NOTE = "здесь: сравнительная степень";

// ---------- entries ----------

export interface LookupEntry {
  /** As in the deck or the lesson: dictionary form with the article. */
  el: string;
  ru: string;
  tr?: string;
  /** Progress key of the word card (`w:<id>` or `v:<el>`). */
  key: string;
}

export const entryOf = (w: Word): LookupEntry => ({ el: w.el, ru: w.ru, tr: w.tr || undefined, key: wordKey(w) });

/**
 * The words the learner has met: every word of a lesson that is done, named in `lessonIds` (the lesson
 * on screen, the lesson the exercise comes from, the lesson being resumed) or started (one of its
 * exercises has progress, `g:lesson.<id>.…`); and every deck or course-only card that has progress (a
 * lesson's words step puts all its words into the box, so a started lesson's words are met this way
 * too). A card learned on a deck day is met by itself; it does not make its lesson met.
 */
export function metEntries(lessons: Lesson[], items: Map<string, ItemState>, done: Record<string, unknown>, lessonIds: string[] = []): LookupEntry[] {
  const out = new Map<string, LookupEntry>();
  const started = new Set<string>();
  for (const k of items.keys()) if (k.startsWith("g:lesson.")) started.add(k.split(".")[1]);
  for (const lesson of lessons)
    if (done[lesson.id] || lessonIds.includes(lesson.id) || started.has(lesson.id)) lessonWords(lesson).forEach((w) => out.set(wordKey(w), entryOf(w)));
  for (const w of [...DECK, ...EXTRA_WORDS]) if (items.has(wordKey(w))) out.set(wordKey(w), entryOf(w));
  return [...out.values()];
}

/**
 * The lessons named as met besides the done and started ones: those the screen passes (the lesson on
 * screen, the exercise's lesson) and the lesson being resumed. Not the course's «current» lesson: it
 * moves to the next lesson when one is finished, before that lesson is opened.
 */
export function metLessonIds(lessonIds: string[], course?: { resume?: { id?: string } }): string[] {
  return [...lessonIds, course?.resume?.id].filter((x): x is string => !!x);
}

// ---------- paradigms ----------

type Gender = "m" | "f" | "n";

/** Deck words that end like a verb and are not one (as in src/lib/greek.ts), and a few more. */
const NOT_VERBS = new Set(
  "εγώ εδώ οκτώ οχτώ δεκαοκτώ δεκαοχτώ πίσω πάνω κάτω παραπάνω παρακάτω ενώ έξω μέσω απέξω ευρώ αλλιώς".split(" "),
);
/** Verbs in -ώ that also conjugate like μιλάω (απαντάς, απαντάει). */
const A_TYPE = new Set(["απαντώ", "προτιμώ", "συναντώ", "συζητώ", "αντικαθιστώ"]);

function nounForms(h: string, g: Gender): string[] {
  const p = plainOf(h);
  const a = accentFromEnd(h);
  const st = h.slice(0, -2);
  const ps = plainOf(st);
  const out = [h];
  if (g === "n") {
    if (p.endsWith("μα")) {
      const s = plainOf(h.slice(0, -1));
      out.push(stressAt(s + "ατα", 2), stressAt(s + "ατος", 2), s + "άτων");
    } else if (p.endsWith("ος")) out.push(st + "ους", st + "η", ps + "ών");
    else if (p.endsWith("ο")) {
      const s = h.slice(0, -1);
      const sp = plainOf(s);
      if (a === 0) out.push(sp + "ού", sp + "ά", sp + "ών");
      else {
        out.push(s + "α");
        if (a >= 2) out.push(stressAt(sp + "ου", 1), stressAt(sp + "ων", 1));
        else out.push(s + "ου", s + "ων");
      }
    } else if (p.endsWith("ι")) {
      const sp = plainOf(h.slice(0, -1));
      out.push(a === 0 ? sp + "ιά" : h + "α", sp + "ιού", sp + "ιών");
    }
    return out;
  }
  if (p.endsWith("ος")) {
    if (a === 0) out.push(...["ό", "ού", "έ", "οί", "ούς", "ών", "όν"].map((e) => ps + e));
    else {
      out.push(st + "ο", st + "ε", st + "οι", st + "ου", st + "ους", st + "ων");
      if (a >= 2) out.push(stressAt(ps + "ου", 1), stressAt(ps + "ους", 1), stressAt(ps + "ων", 1));
    }
    return out;
  }
  if (g === "m") {
    if (p.endsWith("ας")) out.push(...(a === 0 ? [ps + "ά", ps + "άδες", ps + "άδων"] : [st + "α", st + "ες", st + "ων", ps + "ών"]));
    else if (p.endsWith("ης")) out.push(...(a === 0 ? [ps + "ή", ps + "ές", ps + "ών"] : [st + "η", st + "ες", st + "ων", ps + "ών", stressAt(ps + "ηδες", 2)]));
    else if (p.endsWith("ες")) out.push(ps + "έ", ps + "έδες", ps + "έδων");
    else if (p.endsWith("ους")) out.push(...["ού", "ούδες", "ούδων"].map((e) => plainOf(h.slice(0, -3)) + e));
    return out;
  }
  // feminine
  const s = h.slice(0, -1);
  const sp = plainOf(s);
  if (p.endsWith("α")) out.push(...(a === 0 ? [sp + "άς", sp + "ές", sp + "ών", sp + "άδες"] : [s + "ας", s + "ες", sp + "ών"]));
  else if (p.endsWith("η")) {
    // -ση, -ξη, -ψη (and πόλη, δύναμη): πόλεις, ασκήσεις; the others: αδερφές, τέχνες. Never both: «κράτησες» is «ты держал».
    const eis = /[σξψ]η$/.test(p) || ["πολη", "δυναμη"].includes(p);
    if (a === 0) out.push(sp + "ής", sp + "ές", sp + "ών");
    else out.push(s + "ης", ...(eis ? [stressAt(sp + "εις", 1), stressAt(sp + "εων", 2)] : [s + "ες", sp + "ών"]));
  }
  return out;
}

/** An adjective from its three nominatives (καλός, καλή, καλό). */
function adjectiveForms(m: string, f: string | undefined, n: string | undefined): string[] {
  const out = [m];
  const pm = plainOf(m);
  if (pm.endsWith("υς")) {
    const s = pm.slice(0, -2);
    out.push(s + "ύ", s + "ιού", s + "ιοί", s + "ιούς", s + "ιών", s + "ιά", s + "ιάς", s + "ιές");
  } else if (pm.endsWith("ης") && f && plainOf(f).endsWith("ια")) {
    const s = pm.slice(0, -2);
    out.push(s + "ή", s + "ιού", s + "ιοί", s + "ιούς", s + "ιών", s + "ιά", s + "ιάς", s + "ιές", s + "ί");
  } else if (pm.endsWith("ος")) {
    const a = accentFromEnd(m);
    const st = m.slice(0, -2);
    const ps = plainOf(st);
    out.push(...(a === 0 ? ["ό", "ού", "έ", "οί", "ούς", "ών", "όν"].map((e) => ps + e) : ["ο", "ου", "ε", "οι", "ους", "ων", "ον"].map((e) => st + e)));
  }
  if (f) {
    out.push(f);
    const pf = plainOf(f);
    const fs = f.slice(0, -1);
    const oxy = accentFromEnd(f) === 0;
    if (pf.endsWith("η") || pf.endsWith("α")) out.push(oxy ? plainOf(fs) + (pf.endsWith("η") ? "ής" : "άς") : f + "ς", oxy ? plainOf(fs) + "ές" : fs + "ες");
    if (oxy && pf.endsWith("η")) out.push(f + "ν"); // αυτήν
  }
  if (n) {
    out.push(n);
    const pn = plainOf(n);
    if (pn.endsWith("ο")) {
      const ns = n.slice(0, -1);
      const oxy = accentFromEnd(n) === 0;
      out.push(oxy ? plainOf(ns) + "ά" : ns + "α", oxy ? plainOf(ns) + "ού" : ns + "ου");
    }
  }
  return out;
}

/** A group of plural nominatives (αυτοί, αυτές, αυτά). */
function pluralGroupForms(m: string, f?: string, n?: string): string[] {
  const out = [m, f, n].filter((x): x is string => !!x);
  const pm = plainOf(m);
  if (pm.endsWith("οι")) {
    const st = m.slice(0, -2);
    const oxy = accentFromEnd(m) === 0;
    out.push(oxy ? plainOf(st) + "ούς" : st + "ους", oxy ? plainOf(st) + "ών" : st + "ων");
  }
  return out;
}

const PRESENT_IRREGULAR: Record<string, string> = {
  είμαι: "είσαι είναι είμαστε είστε είσαστε ήμουν ήμουνα ήσουν ήσουνα ήταν ήτανε ήμασταν ήμαστε ήσασταν ήσαστε",
  πάω: "πας πάει πάμε πάτε πάνε παν πήγαινε πηγαίνετε",
  τρώω: "τρως τρώει τρώμε τρώτε τρώνε τρων φάε φάτε τρώγοντας",
  λέω: "λες λέει λέμε λέτε λένε λεν πες πείτε λέγοντας έλεγα έλεγες έλεγε λέγαμε λέγατε έλεγαν",
  ακούω: "ακούς ακούει ακούμε ακούτε ακούνε ακούν άκου ακούστε ακούγοντας",
  ζω: "ζεις ζει ζούμε ζείτε ζουν ζούνε ζούσα ζούσες ζούσε ζούσαμε ζούσατε ζούσαν",
  κλαίω: "κλαις κλαίει κλαίμε κλαίτε κλαίνε",
  φταίω: "φταις φταίει φταίμε φταίτε φταίνε",
};

/** Imperatives and other forms the rules below do not make. */
const VERB_EXTRA: Record<string, string> = {
  έρχομαι: "έλα ελάτε",
  βλέπω: "δες δείτε",
  παίρνω: "πάρε πάρτε",
  φέρνω: "φέρε φέρτε",
  δίνω: "δώσε δώστε",
  πίνω: "πιες πιείτε",
  βγαίνω: "βγες βγείτε",
  μπαίνω: "μπες μπείτε",
  βρίσκω: "βρες βρείτε",
  κάθομαι: "κάτσε κάτσετε κάτσω κάτσεις κάτσει κάτσουμε κάτσετε κάτσουν",
  ανεβαίνω: "ανέβα ανεβείτε",
  κατεβαίνω: "κατέβα κατεβείτε",
  αφήνω: "άσε αφήστε",
  πηγαίνω: "πήγαινε πηγαίνετε",
};

/** Dependent forms (after να, θα) that do not follow from the aorist by the rule. */
const DEPENDENT_IRREGULAR: Record<string, string> = {
  πήγα: "πάω πας πάει πάμε πάτε πάνε",
  ήρθα: "έρθω έρθεις έρθει έρθουμε έρθετε έρθουν έλθω",
  είδα: "δω δεις δει δούμε δείτε δουν",
  είπα: "πω πεις πει πούμε πείτε πουν",
  ήπια: "πιω πιεις πιει πιούμε πιείτε πιουν",
  έφαγα: "φάω φας φάει φάμε φάτε φάνε",
  βρήκα: "βρω βρεις βρει βρούμε βρείτε βρουν",
  μπήκα: "μπω μπεις μπει μπούμε μπείτε μπουν",
  βγήκα: "βγω βγεις βγει βγούμε βγείτε βγουν",
  ανέβηκα: "ανέβω ανέβεις ανέβει ανεβούμε ανεβείτε ανέβουν",
  κατέβηκα: "κατέβω κατέβεις κατέβει κατεβούμε κατεβείτε κατέβουν",
  πήρα: "πάρω πάρεις πάρει πάρουμε πάρετε πάρουν",
  κάθισα: "καθίσω καθίσεις καθίσει κάτσω κάτσεις κάτσει",
  ήμουν: "",
  είχα: "",
  ήθελα: "",
  ήξερα: "",
  μπορούσα: "",
  περίμενα: "",
};

/** Past forms whose plural the aorist rule gets wrong. */
const PAST_IRREGULAR: Record<string, string> = {
  ήπια: "ήπια ήπιες ήπιε ήπιαμε ήπιατε ήπιαν ήπιανε",
  ήθελα: "ήθελα ήθελες ήθελε θέλαμε θέλατε ήθελαν θέλανε",
  ήξερα: "ήξερα ήξερες ήξερε ξέραμε ξέρατε ήξεραν ξέρανε",
  ήμουν: "ήμουν ήμουνα ήσουν ήσουνα ήταν ήτανε ήμασταν ήμαστε ήσασταν ήσαστε",
};

/** The other persons of a past form, the dependent forms after να / θα and the imperative. */
function pastForms(sg: string, withDependent: boolean): string[] {
  if (PAST_IRREGULAR[sg]) return PAST_IRREGULAR[sg].split(" ");
  if (!/α$/.test(sg)) return [sg];
  const forms = aoristForms(sg);
  const out = [...forms, forms[3].slice(0, -2) + "νε"];
  if (!withDependent) return out;
  if (sg in DEPENDENT_IRREGULAR) {
    if (DEPENDENT_IRREGULAR[sg]) out.push(...DEPENDENT_IRREGULAR[sg].split(" "));
    return out;
  }
  if (/[θτρ]ηκα$/.test(plainOf(sg))) {
    const s = plainOf(sg.slice(0, -3));
    out.push(...["ώ", "είς", "εί", "ούμε", "είτε", "ούν"].map((e) => s + e));
    return out;
  }
  let s = sg.slice(0, -1);
  if (hasAugment(sg)) s = s.slice(1);
  const ps = plainOf(s);
  const st = stressAt(ps, 0);
  out.push(...["ω", "εις", "ει", "ουμε", "ετε", "ουν", "ουνε"].map((e) => st + e));
  out.push(stressAt(ps + "ε", 2), stressAt(ps + "τε", 1));
  return out;
}

/** Present forms (and the B-type past continuous, the gerund) from the dictionary form. */
function presentForms(v: string): string[] {
  const out = [v];
  const p = plainOf(v);
  if (PRESENT_IRREGULAR[v]) return [...out, ...PRESENT_IRREGULAR[v].split(" ")];
  if (p.endsWith("ιεμαι")) {
    const s = p.slice(0, -5);
    out.push(...["ιέμαι", "ιέσαι", "ιέται", "ιόμαστε", "ιέστε", "ιούνται"].map((e) => s + e));
  } else if (p.endsWith("αμαι")) {
    const s = p.slice(0, -4);
    out.push(...["άσαι", "άται", "όμαστε", "άστε", "ούνται", "όμουν", "όσουν", "όταν", "ούνταν"].map((e) => s + e));
  } else if (p.endsWith("ομαι")) {
    const st = v.slice(0, -4);
    const s = p.slice(0, -4);
    out.push(...["εσαι", "εται", "εστε", "ονται"].map((e) => st + e), ...["όμαστε", "όμουν", "όμουνα", "όσουν", "όταν", "όμασταν", "όσασταν"].map((e) => s + e), st + "ονταν");
  } else if (p.endsWith("αω") || A_TYPE.has(v)) {
    const s = p.endsWith("αω") ? p.slice(0, -2) : p.slice(0, -1);
    out.push(
      ...["άω", "άς", "άει", "άμε", "άτε", "άνε", "άν", "ώ", "ούμε", "ούν", "ούνε", "ώντας"].map((e) => s + e),
      ...["ούσα", "ούσες", "ούσε", "ούσαμε", "ούσατε", "ούσαν", "ούσανε"].map((e) => s + e),
      stressAt(s + "α", 1),
    );
  } else if (v.endsWith("ώ")) {
    const s = p.slice(0, -1);
    out.push(...["είς", "εί", "ούμε", "είτε", "ούν", "ούνε", "ώντας", "ούσα", "ούσες", "ούσε", "ούσαμε", "ούσατε", "ούσαν", "ούσανε"].map((e) => s + e));
  } else if (v.endsWith("ω")) {
    const st = v.slice(0, -1);
    out.push(...["εις", "ει", "ουμε", "ετε", "ουν", "ουνε", "οντας"].map((e) => st + e), stressAt(plainOf(st) + "ε", 2));
  }
  return out;
}

// ---------- parsing a dictionary entry ----------

const ARTICLES: Record<string, Gender[]> = { ο: ["m"], η: ["f"], το: ["n"], οι: ["m", "f"], τα: ["n"], "ο/η": ["m"] };
/** Entries that start with an article but are phrases, not nouns. */
const NOT_NOUN_PHRASES = new Set(["τα λέμε"]);

/** Noun forms the rules do not make: keyed by the nominative without the article. */
const NOUN_EXTRA: Record<string, string> = {
  χρόνος: "χρόνια χρονών",
  τσάι: "τσάγια",
  μάιος: "μαΐου μάη",
  γάλα: "γάλατα γάλατος",
  κρέας: "κρέατα κρέατος",
  φως: "φώτα φωτός",
};

/** Forms of an entry that no rule makes: keyed by the entry's `el`. */
const ENTRY_FORMS: Record<string, string> = {
  "μου αρέσει": "αρέσει αρέσουν αρέσουνε άρεσε άρεσαν αρέσανε",
  "πρέπει να": "πρέπει έπρεπε",
  "δεν πειράζει": "πειράζει",
  "τρεις, τρία": "τριών",
  "τέσσερις, τέσσερα": "τεσσάρων",
  "πολύς, πολλή, πολύ": "πολλού πολλοί πολλούς πολλών πολλής πολλές πολλά",
  "γεια σου / γεια σας": "γεια",
  βρέχει: "έβρεξε βρέξει έβρεχε",
};

interface Parsed {
  heads: string[];
  forms: string[];
  phrases: string[][];
  /** Forms made through COMPARATIVE (μεγαλύτερο of μεγάλος): also in `forms`. */
  comparative: string[];
}

const words = (s: string) => s.split(/\s+/).map(norm).filter(Boolean);
const PAST_RU = /\((аорист|прошедшее)/;

/** Dictionary heads (exact), generated forms and multi-word phrases of one entry. */
function parseEntry(e: LookupEntry, pastOf: Map<string, string>): Parsed {
  const heads: string[] = [];
  const forms: string[] = [];
  const phrases: string[][] = [];
  const comparative: string[] = [];
  let el = e.el.replace(/…/g, " ").trim();
  // «το κινητό (τηλέφωνο)», «τα πόδια (με τα πόδια)», «σε (στο, στη, στον)», «ως (δουλεύω ως…)».
  const paren = el.match(/\(([^)]*)\)/);
  el = el.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
  if (paren) {
    const inner = paren[1].trim();
    if (inner.includes(",")) inner.split(",").forEach((x) => heads.push(...words(x).slice(0, 1)));
    else {
      const t = words(inner);
      const base = words(el).filter((x) => !(x in ARTICLES));
      // «τα πόδια (με τα πόδια) — пешком», «ως (δουλεύω ως…)»: the card is the phrase in brackets only;
      // its word alone means something else (τα πόδια «ноги»), so no head and no forms.
      if (t.some((x) => base.includes(x))) return { heads: [], forms: [], phrases: [t], comparative };
      phrases.push([...base, ...t]);
    }
  }
  // «ο/η συμμαθητής, η συμμαθήτρια» and «ο φίλος / η φίλη»: split on the separators, then read each part.
  const parts = el
    .split(/\s*[,;]\s*|\s+\/\s+/)
    .map((x) => x.replace(/[;;?!.]+$/g, "").trim())
    .filter(Boolean);
  const singles = parts.map((x) => x.split(/\s+/));
  const isAdjGroup = singles.length >= 2 && singles.every((t) => t.length === 1) && /(ος|ός|ύς|ής|οί|οι)$/.test(singles[0][0]);
  if (isAdjGroup) {
    const [m, f, n] = singles.map((t) => norm(t[0]));
    heads.push(m, ...(f ? [f] : []), ...(n ? [n] : []));
    forms.push(...(/οι$|οί$/.test(m) ? pluralGroupForms(m, f, n) : adjectiveForms(m, f, n)));
    const comp = COMPARATIVE[m];
    if (comp) comparative.push(...adjectiveForms(comp + "ος", comp + "η", comp + "ο"));
    forms.push(...comparative);
  } else {
    for (const t of singles) {
      const toks = t.map(norm).filter(Boolean);
      if (!toks.length) continue;
      const joined = t.join(" ");
      if (toks.length === 2 && toks[0] in ARTICLES && !NOT_NOUN_PHRASES.has(joined)) {
        const h = toks[1];
        heads.push(h);
        if (toks[0] === "οι" || toks[0] === "τα") {
          const ph = plainOf(h);
          if (ph.endsWith("α")) forms.push(plainOf(h.slice(0, -1)) + "ών");
          if (ph.endsWith("οι")) forms.push(h.slice(0, -1) + "υς", h.slice(0, -2) + "ων");
          if (ph.endsWith("ες") || ph.endsWith("εις")) forms.push(stressAt(plainOf(h.replace(/(ες|εις)$/, "")) + "ων", 0));
        } else for (const g of ARTICLES[toks[0]]) forms.push(...nounForms(h, g));
        // «τα πόδια»: the singular too (πόδι).
        if (toks[0] === "τα" && plainOf(h).endsWith("ια")) forms.push(...nounForms(h.slice(0, -1), "n"));
        const table = NOUNS.find((n) => n.key === h);
        if (table) forms.push(...table.forms.filter((f): f is string => !!f));
        forms.push(...(NOUN_EXTRA[h] ?? "").split(" ").filter(Boolean));
      } else if (toks.length === 1) {
        const h = toks[0];
        heads.push(h);
        if (h in ARTICLES) continue;
        const isVerb = /(ω|ώ|μαι)$/.test(h) && !NOT_VERBS.has(h);
        if (isVerb) {
          forms.push(...presentForms(h), ...(VERB_EXTRA[h] ?? "").split(" ").filter(Boolean));
          const past = pastOf.get(h);
          if (past) forms.push(...pastForms(past, true));
          for (const a of AORISTS.filter((x) => x.key === h || x.alsoPresent === h)) forms.push(...a.forms, ...(a.alt ?? []));
        } else if (PAST_RU.test(e.ru) && /α$|ν$/.test(h)) forms.push(...pastForms(h, false));
        else if (/(ος|ός)$/.test(h) && !(h in FUNCTION_WORDS)) forms.push(...adjectiveForms(h, undefined, undefined));
      } else {
        phrases.push(toks);
        // «η λαϊκή αγορά»: the noun phrase also matches without its article.
        if (toks[0] in ARTICLES) phrases.push(toks.slice(1));
      }
    }
  }
  forms.push(...(ENTRY_FORMS[e.el] ?? "").split(" ").filter(Boolean).map(norm));
  return { heads, forms, phrases, comparative };
}

// ---------- the index ----------

export interface LookupIndex {
  entries: LookupEntry[];
  /** Dictionary forms (heads) → entries. */
  exact: Map<string, number[]>;
  /** Generated forms → entries. */
  forms: Map<string, number[]>;
  /** Plain (no accents) heads and forms, for words written in capitals (ΝΕΡΟ). */
  plain: Map<string, number[]>;
  /** `formula`: a set phrase written with «;» or «!» (τι κάνεις;): it matches only where the clause ends, so «Τι κάνεις το βράδυ;» is not «как дела?». */
  phrases: { tokens: string[]; entry: number; formula: boolean }[];
  /** Progress key of an entry → its number. */
  byKey: Map<string, number>;
  /** Comparative forms → the entries of the positive adjective that make them (μεγαλύτερο → μεγάλος, μεγάλη, μεγάλο). */
  comparative: Map<string, number[]>;
  /** Entries written with a capital (η Τρίτη, ο Ιούνιος, η Κύπρος): they match only a capitalised word, so «τρίτη» («третья») is not «вторник». */
  proper: Set<number>;
}

/** Present form → the past (1st person) given on the deck card («πήγα — пошёл»), for every deck verb. */
function deckPasts(): Map<string, string> {
  const out = new Map<string, string>();
  for (const w of DECK) {
    if (!w.past) continue;
    const past = w.past.split(" — ")[0].trim();
    if (/\s/.test(past)) continue;
    for (const v of w.el.split(" / ")) out.set(norm(v), norm(past));
  }
  return out;
}

let pasts: Map<string, string> | null = null;

/** Set phrases with «;» that are the phrase mid-sentence too («Τι λες για την Κυριακή;»). */
const NOT_FORMULAS = new Set(["τι λες;"]);

export function buildIndex(entries: LookupEntry[]): LookupIndex {
  pasts ??= deckPasts();
  const index: LookupIndex = { entries, exact: new Map(), forms: new Map(), plain: new Map(), phrases: [], byKey: new Map(), proper: new Set(), comparative: new Map() };
  const add = (map: Map<string, number[]>, k: string, i: number) => {
    if (!k) return;
    const list = map.get(k);
    if (!list) map.set(k, [i]);
    else if (!list.includes(i)) list.push(i);
  };
  entries.forEach((e, i) => {
    const { heads, forms, phrases, comparative } = parseEntry(e, pasts!);
    for (const f of comparative) add(index.comparative, norm(f), i);
    const head = e.el.replace(/^(ο|η|το|οι|τα|ο\/η)\s+/, "");
    if (!/\s/.test(head.replace(/[,;\/].*$/, "").trim()) && head[0] !== head[0].toLocaleLowerCase("el")) index.proper.add(i);
    for (const h of heads) {
      add(index.exact, h, i);
      add(index.plain, plainOf(h), i);
    }
    for (const f of forms) {
      const k = norm(f);
      if (!heads.includes(k)) add(index.forms, k, i);
      add(index.plain, plainOf(k), i);
    }
    index.byKey.set(e.key, i);
    const formula = /[;;!]$/.test(e.el.trim()) && !NOT_FORMULAS.has(e.el.trim());
    for (const t of phrases) if (t.length > 1) index.phrases.push({ tokens: t, entry: i, formula });
  });
  return index;
}

// ---------- resolving a tapped word ----------

export interface Sense {
  kind: "phrase" | "word" | "function";
  /** Dictionary form (word, phrase); absent for a function word. */
  el?: string;
  tr?: string;
  ru: string;
  key?: string;
}

export interface Resolution {
  /** The tapped word as written, in lower case. */
  form: string;
  senses: Sense[];
}

const MAX_SENSES = 3;

let plainFn: Map<string, string> | null = null;
/** Function and number words by their plain spelling, for words in capitals; a spelling two of them share is left out. */
function plainFunction() {
  if (plainFn) return plainFn;
  const all = new Map<string, string[]>();
  for (const [k, v] of Object.entries({ ...FUNCTION_WORDS, ...NUMBER_WORDS })) all.set(plainOf(k), [...(all.get(plainOf(k)) ?? []), v]);
  plainFn = new Map([...all].filter(([, v]) => new Set(v).size === 1).map(([k, v]) => [k, v[0]]));
  return plainFn;
}

const sense = (e: LookupEntry, kind: "word" | "phrase"): Sense => ({ kind, el: e.el, tr: e.tr, ru: e.ru, key: e.key });

/**
 * The tapped word `w` (an index among the word tokens of `tokens`). Order: a met phrase of the line
 * that contains it; the function-word gloss; met words whose dictionary form it is; met words that
 * produce it as a form. A word in capitals (a sign) is matched without accents, and only when one met
 * word fits. Nothing found: no senses («Этого слова ещё не было»).
 */
export function resolve(index: LookupIndex, tokens: Token[], w: number): Resolution {
  const at = tokens.find((t) => t.w === w);
  const raw = at?.text ?? "";
  const form = norm(raw);
  const senses: Sense[] = [];
  const seen = new Set<number>();
  const push = (i: number, kind: "word" | "phrase") => {
    if (seen.has(i) || senses.length >= MAX_SENSES) return;
    seen.add(i);
    senses.push(sense(index.entries[i], kind));
  };

  // The words of the line around the tapped one, as runs between gaps; `end`: the clause ends after
  // the word (punctuation or the end of the line follows, not another word).
  const run: { n: string; w: number; end: boolean }[] = [];
  let cur: { n: string; w: number; end: boolean }[] = [];
  tokens.forEach((t, i) => {
    if (run.length) return;
    if (t.gap) {
      if (cur.some((x) => x.w === w)) run.push(...cur);
      cur = [];
    } else if (t.word || GREEK.test(t.text)) {
      const next = tokens[i + 1];
      const end = !next || (!next.word && !next.gap && !GREEK.test(next.text) && /^\s*[,.;;!?…:»")—–-]/.test(next.text));
      cur.push({ n: norm(t.text), w: t.word ? t.w : -2, end });
    }
  });
  if (!run.length && cur.some((x) => x.w === w)) run.push(...cur);
  const pos = run.findIndex((x) => x.w === w);
  for (const ph of index.phrases) {
    const len = ph.tokens.length;
    for (let s = Math.max(0, pos - len + 1); s <= pos && s + len <= run.length; s++)
      if (ph.tokens.every((t, k) => run[s + k].n === t) && (!ph.formula || run[s + len - 1].end)) push(ph.entry, "phrase");
  }

  const caps = raw.length > 1 && raw === raw.toLocaleUpperCase("el") && !ACCENTED.test(raw.toLocaleLowerCase("el"));
  const fn = FUNCTION_WORDS[form] ?? NUMBER_WORDS[form] ?? (caps ? plainFunction().get(form) : undefined);
  if (fn) senses.push({ kind: "function", ru: fn });
  else if (caps) {
    const hits = index.plain.get(plainOf(form)) ?? [];
    if (hits.length === 1) push(hits[0], "word");
  } else {
    const lower = raw[0] === raw[0]?.toLocaleLowerCase("el");
    const fits = (i: number) => !(lower && index.proper.has(i));
    (index.exact.get(form) ?? []).filter(fits).forEach((i) => push(i, "word"));
    (index.forms.get(form) ?? []).filter(fits).forEach((i) => push(i, "word"));
  }
  const note = FORM_NOTES[form];
  let out = note ? senses.map((x) => (x.kind === "word" && x.el === note.head ? { ...x, ru: `${x.ru}; ${note.note}` } : x)) : senses;
  // A comparative found only through its positive adjective (μεγαλύτερο → «большой»): say what form it is.
  // Not when a card of its own explains it (καλύτερος, καλύτερη, καλύτερο — «лучший, лучше»).
  const comp = index.comparative.get(form);
  const words = out.filter((x) => x.kind === "word");
  if (comp && words.length && words.every((x) => comp.includes(index.byKey.get(x.key!) ?? -1)))
    out = out.map((x) => (x.kind === "word" ? { ...x, ru: `${x.ru}; ${COMPARATIVE_NOTE}` } : x));
  return { form, senses: out };
}

// ---------- what the popover shows, and whether that gives the answer away ----------

/** The words of a text as the index keys them (lower case, accents kept). */
const textWords = (s: string) => (s.match(/[\p{L}\p{M}]+'?/gu) ?? []).map(norm).filter(Boolean);

/** Articles, ένας / μία / ένα, σε + article (without accents): an answer with one of them asks for the gender. */
const DETERMINERS = new Set("ο η το οι τα τον την τη του της των τους τις ενας εναν ενος μια μιας ενα στο στη στην στον στα στους στις στου".split(" "));
const SHOWN_ARTICLES = new Set(["ο", "η", "το", "οι", "τα"]);
/** «ο φίλος / η φίλη» → «φίλος / φίλη»; the same for the transcription («о фи́лос / и фи́ли»). */
const stripArticles = (el: string) => el.replace(/(^|\s\/\s|,\s*)(ο\/η|ο|η|το|οι|τα)\s+/g, "$1");
const stripTrArticles = (tr: string) => tr.replace(/(^|\s\/\s|,\s*)(о\/и|о|и|то|та)\s+/g, "$1");
/** A translation without its Greek: brackets with Greek go, then «; …» parts with Greek; else each Greek word becomes «…». */
function withoutGreek(ru: string) {
  const parts = ru
    .replace(/\s*\([^)]*\)/g, (m) => (GREEK.test(m) ? "" : m))
    .split(/;\s*/)
    .filter((x) => x.trim() && !GREEK.test(x));
  return parts.length ? parts.join("; ") : ru.replace(/[\p{L}\p{M}]+/gu, (x) => (GREEK.test(x) ? "…" : x));
}

export interface Shown {
  /** The senses as the popover shows them; `el` and `tr` dropped or cut where they would give the answer away. */
  senses: Sense[];
  /** Some Greek was held back (the popover then has no speaker: it would say it). */
  masked: boolean;
}

export interface MaskOptions {
  /** The met words' index: tells which forms an entry makes. */
  index?: LookupIndex;
  /** Hide the noun's gender when an answer has an article (default). Off for a comprehension question, whose options are on screen anyway. */
  determiners?: boolean;
}

/**
 * What the popover may show while the exercise is still open (`answers`: its accepted answers; none
 * once it is answered, and then everything is shown). The tapped word itself is on screen, so it is
 * never a leak. For each sense:
 * - when an answer has an article or a σε + article form («___ ποτήρι» → ένα), nouns are shown
 *   without the article and the transcription without it too, so the gender cannot be read off the card;
 * - the dictionary form and its transcription are held back when they show another word of an answer
 *   («καλός, καλή, καλό» for «το καλό εστιατόριο»), or when an answer is another form of this very
 *   entry («έφαγα, φάγαμε» when «φάγατε» is asked, «ο άνθρωπος» when «τους ανθρώπους» is asked);
 * - Greek inside the Russian translation («мн. οι άνθρωποι») is dropped on the same conditions.
 * The Russian translation always stays.
 */
export function shown(res: Resolution, answers: string[] = [], { index, determiners = true }: MaskOptions = {}): Shown {
  // The tapped word is on screen: an answer that is the same word (accents included, so «ΝΕΡΟ» is
  // not «νερό») gives nothing away, and the card may show it.
  const own = res.form;
  const all = answers.flatMap(textWords);
  // Without `determiners` the articles stay on the card, and an article of the answer gives nothing away.
  const ans = new Set(all.filter((a) => a !== own && (determiners || !DETERMINERS.has(plainOf(a)))).map(plainOf));
  const det = determiners && all.some((a) => DETERMINERS.has(plainOf(a)));
  let masked = false;
  const senses = res.senses.map((s) => {
    if (s.kind === "function" || !ans.size) return s;
    const i = s.key !== undefined ? index?.byKey.get(s.key) : undefined;
    // An answer is another form of this entry: any other Greek of the card hints at it.
    const formOfAnswer = i !== undefined && [...ans].some((a) => index!.plain.get(a)?.includes(i));
    const gives = (text: string) => {
      const ws = textWords(text)
        .filter((x) => x !== own)
        .map(plainOf);
      // (An article next to the word is on screen too, unless the answer asks for the gender.)
      return ws.some((x) => ans.has(x) || (det && SHOWN_ARTICLES.has(x))) || (formOfAnswer && ws.some((x) => !SHOWN_ARTICLES.has(x)));
    };
    let { el, tr, ru } = s;
    if (el && det) {
      const bare = NOT_NOUN_PHRASES.has(el) ? el : stripArticles(el);
      if (bare !== el) {
        el = bare;
        tr = tr && stripTrArticles(tr);
      }
    }
    if (el && gives(el)) {
      el = undefined;
      tr = undefined;
      masked = true;
    }
    const greek = (ru.match(/[\p{L}\p{M}]+/gu) ?? []).filter((x) => GREEK.test(x)).join(" ");
    if (greek && gives(greek)) {
      ru = withoutGreek(ru);
      masked = true;
    }
    return el === s.el && tr === s.tr && ru === s.ru ? s : { ...s, el, tr, ru };
  });
  return { senses, masked };
}

/** «я увидел (аорист от βλέπω)»: the verb a past card belongs to. */
const pastOfVerb = (s: Sense) => (PAST_RU.test(s.ru) ? s.ru.match(/от\s+([\p{L}\p{M}]+)\)/u)?.[1] : undefined);

/**
 * The card a lookup puts into the word review: the only card that fits. None for a function word or
 * an ambiguous form (two cards; a phrase of the line and a word of another card: «Τι κάνεις;» may be
 * «как дела?» or «что ты делаешь?»). One exception: a past card and its own verb (είδα and βλέπω) are
 * one word, and the past card is the one forgotten.
 */
export function reviewKey(res: Resolution): string | undefined {
  const cards = res.senses.filter((s) => s.kind !== "function" && s.key);
  const keys = new Set(cards.map((s) => s.key));
  if (keys.size === 1) return cards[0].key;
  if (cards.some((s) => s.kind === "phrase")) return undefined;
  const pasts = cards.filter((s) => pastOfVerb(s));
  if (pasts.length === 1) {
    const verb = pastOfVerb(pasts[0])!;
    if (cards.every((s) => s === pasts[0] || s.el!.split(/\s*\/\s*/).includes(verb))) return pasts[0].key;
  }
  return undefined;
}

// ---------- a cache for the app: one index per set of met words ----------

let cached: { sig: string; index: LookupIndex } | null = null;

/** The index for these entries, rebuilt only when the set of met words changes. */
export function indexFor(entries: LookupEntry[]): LookupIndex {
  const sig = entries
    .map((e) => e.key)
    .sort()
    .join("|");
  if (cached?.sig !== sig) cached = { sig, index: buildIndex(entries) };
  return cached.index;
}
