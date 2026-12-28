/** Greek text helpers: answer checking and typing Greek on a Latin keyboard. */
import { words } from "../data/words";

const stripMarks = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").normalize("NFC");

/**
 * Lowercase, single spaces, no end punctuation, final sigma fixed. A mark between two digits stays (20.25 is not
 * 2025, 8:00 is not 800), except a thousands point (1.175 → 1175); `canon` treats all those marks as one.
 */
export function normalizeAnswer(s: string): string {
  return s
    .normalize("NFC")
    .toLocaleLowerCase("el")
    .replace(/[—–]/g, " ")
    .replace(/(^|[^\d.,:])(\d{1,3}(?:\.\d{3})+)(?!\d|\.\d)/g, (_m, a: string, n: string) => a + n.replace(/\./g, ""))
    .replace(/(\d?)([.,:;!?·…"«»'’ʼ]+)(?=(\d?))/g, (_m, a: string, p: string, b: string) => (a && b ? a + p : a))
    .replace(/\s+/g, " ")
    .trim()
    .replace(/σ(?=\s|$)/g, "ς");
}

export type Verdict = "correct" | "accent" | "wrong";

/**
 * Strict: stress is part of the answer. "accent" means only the stress marks differ.
 * Variants every answer gets for free (so lesson authors do not have to list them):
 * an optional subject pronoun for 1st/2nd person verbs (Εγώ δεν καταλαβαίνω, Πού δουλεύεις εσύ;)
 * standard doublets (μία/μια, δύο/δυο, μιλώ/μιλάω, μιλά/μιλάει, μιλούμε/μιλάμε, -ουνε/-ουν, καινούργιος, αβγό/αυγό,
 * εφτά, οχτώ, εννιά, εφτακόσια…, καμία/καμιά, τίποτα/τίποτε, and -ώ verbs that conjugate in -άς: προτιμώ/προτιμάω)
 * κι/και before a vowel, είσαστε, εάν, ακόμη, ανοικτός, πάρκινγκ, εταιρία; an apostrophe is ignored (σ' αυτόν);
 * a kept final ν where it is not needed (την Δευτέρα, μην μιλάτε), and the ν of τον / στον / έναν / κανέναν
 * dropped before a continuant, as the traditional school rule has it (το χειμώνα, ένα λογαριασμό).
 * Past tense: the subject pronoun with the aorist and with ήμουν / είχα / ήθελα (Εγώ πήγα), χτες / χθες,
 * προχτές / προχθές, -ανε for -αν (φάγανε / έφαγαν), ήμουνα, ήσουνα, ήτανε, ήμαστε, ήσαστε, κάθησα / κάθισα;
 * για αυτό / γι' αυτό, για εμένα / για μένα (also εσένα, εμάς, εσάς after για, από, σε, με), πως / ότι, μπύρα / μπίρα, κτίζω / χτίζω, συγνώμη / συγγνώμη. The pronoun τον never loses its ν (Τον είδα).
 *
 * `digits` (off by default): a number typed in digits also matches the number words of the key (see
 * `numberSpan`). Turn it on only where the number itself is not what is tested: dictation, exam notes, dates and
 * years in the time drill. The key stays in words, so the feedback still shows the spelling.
 */
export function checkAnswer(input: string, answers: string[], opts: CheckOptions = {}): Verdict {
  const got = normalizeAnswer(opts.digits ? prepDigits(input) : input);
  const all = variants((opts.digits ? answers.map(prepDigits) : answers).map(normalizeAnswer));
  const strict = canon(got);
  if (all.some((a) => canon(a) === strict)) return "correct";
  const marked = opts.digits ? variants(answers.map(markKey)) : [];
  if (marked.some((a) => digitPattern(canon(a), false)?.test(strict))) return "correct";
  const plain = canonPlain(stripMarks(got));
  if (all.some((a) => canonPlain(stripMarks(a)) === plain)) return "accent";
  if (marked.some((a) => digitPattern(canonPlain(stripMarks(a)), true)?.test(plain))) return "accent";
  return "wrong";
}

/** The keys with the free variants: the subject pronoun, the ν of τον dropped, πως for ότι. */
const variants = (keys: string[]) =>
  keys.flatMap(withPronounVariants).flatMap((a) => [...new Set([a, dropNu(a)])]).flatMap((a) => [...new Set([a, a.replace(/ ότι /g, " πως ")])]);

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

// ---------- numbers typed in digits (checkAnswer's `digits` option) ----------

export interface CheckOptions {
  /** A number typed in digits also matches the number words of the key. Off by default. */
  digits?: boolean;
}

/**
 * Numbers written the way `digitPattern` expects them, for the input and the keys alike: € → ευρώ; no thousands
 * point (1.175 → 1175); a separator inside a number becomes a token that normalizeAnswer keeps: H:MM (also
 * H : MM) → H_MM, H.MM or E.CC → H=MM, E,CC → E~CC; any other mark between two digits → # (1,5 → 1#5, never 15;
 * 3.1 → 3#1, never 31); the leading zero of a two-digit number dropped (07:30 → 7_30, 08 → 8; not 012, 01960).
 * A typed _ = ~ # ¦ is a space, and so is a dash between two numbers (10–14 → 10 14, as normalizeAnswer has it).
 */
export function prepDigits(s: string): string {
  return s
    .replace(/[_=~#¦]/g, " ")
    .replace(/(\d)\s*[—–]\s*(?=\d)/g, "$1 ")
    .replace(/\s*€/g, " ευρώ ")
    .replace(/(^|[^\d.,:])(\d{1,3}(?:\.\d{3})+)(?!\d|\.\d)/g, (_m, a: string, n: string) => a + n.replace(/\./g, ""))
    .replace(/(\d)(\s?:\s?|[.,])(\d\d)(?!\d|[.,:]\d)/g, (_m, a: string, sep: string, b: string) => a + (sep.trim() === ":" ? "_" : sep === "." ? "=" : "~") + b)
    .replace(/(\d)[^\p{L}\d\s_=~]+(?=\d)/gu, "$1#")
    .replace(/(^|\s)0(?=\d(?!\d))/g, "$1");
}

/** A key for the digit pattern: prepDigits, and a ¦ token where the key has punctuation, so no number is read across it. */
const markKey = (a: string) =>
  normalizeAnswer(prepDigits(a).replace(/\s*[.,:;!?·…—–]+\s*/g, " ¦ "))
    .split(" ")
    .filter((w, i, t) => !(w === "¦" && (i === 0 || i === t.length - 1 || t[i - 1] === "¦")))
    .join(" ");

/** A word for the number lookups: no stress marks, one spelling (εφτά → επτα, οχτώ → οκτω, εννιά → εννεα). */
const lex = (w: string) =>
  stripMarks(w).replace(/εφτ/g, "επτ").replace(/οχτ/g, "οκτ").replace(/εννια$/, "εννεα").replace(/^εννιακοσι/, "εννεακοσι");

const UNIT: Record<string, number> = {
  μηδεν: 0, ενας: 1, ενα: 1, μια: 1, εναν: 1, δυο: 2, τρεις: 3, τρια: 3, τριων: 3, τεσσερις: 4, τεσσερα: 4, τεσσαρων: 4,
  πεντε: 5, εξι: 6, επτα: 7, οκτω: 8, εννεα: 9, δεκα: 10, εντεκα: 11, ενδεκα: 11, δωδεκα: 12, δεκατρεις: 13, δεκατρια: 13,
  δεκατριων: 13, δεκατεσσερις: 14, δεκατεσσερα: 14, δεκατεσσαρων: 14, δεκαπεντε: 15, δεκαεξι: 16, δεκαξι: 16, δεκαεπτα: 17,
  δεκαοκτω: 18, δεκαεννεα: 19,
};
const TEN: Record<string, number> = { εικοσι: 20, τριαντα: 30, σαραντα: 40, πενηντα: 50, εξηντα: 60, εβδομηντα: 70, ογδοντα: 80, ενενηντα: 90 };
const HUNDRED_STEMS = ["", "", "διακοσι", "τριακοσι", "τετρακοσι", "πεντακοσι", "εξακοσι", "επτακοσι", "οκτακοσι", "εννεακοσι"];
const own = (o: Record<string, number>, w: string | undefined) => (w !== undefined && Object.prototype.hasOwnProperty.call(o, w) ? o[w] : undefined);

function hundred(w: string | undefined): number {
  if (w === "εκατο" || w === "εκατον") return 100;
  const m = w?.match(/^(.+)(οι|ες|α|ους|ων)$/);
  const i = m ? HUNDRED_STEMS.indexOf(m[1]) : -1;
  return i > 1 ? i * 100 : 0;
}

type Num = { v: number; n: number };

/** 0–999 from tokens[i]: [hundreds] [tens [unit]] | [hundreds] [unit or 10–19]. */
function parse999(t: string[], i: number): Num | null {
  let j = i;
  let v = hundred(t[j]);
  if (v) j++;
  const ten = own(TEN, t[j]);
  if (ten) {
    v += ten;
    j++;
    const u = own(UNIT, t[j]);
    if (u && u < 10) {
      v += u;
      j++;
    }
  } else {
    const u = own(UNIT, t[j]);
    if (u !== undefined && !(u === 0 && j > i)) {
      v += u;
      j++;
    }
  }
  return j > i ? { v, n: j - i } : null;
}

/** A cardinal 0–999 999 in words starting at tokens[i] (lex spelling), the longest one. */
function parseNum(t: string[], i: number): Num | null {
  let j = i;
  let v = 0;
  if (/^χιλι(οι|ες|α|ους|ων)$/.test(t[j] ?? "")) {
    v = 1000;
    j++;
  } else {
    const k = parse999(t, j);
    if (k && ((k.v >= 2 && t[j + k.n] === "χιλιαδες") || (k.v === 1 && t[j + k.n] === "χιλιαδα"))) {
      v = k.v * 1000;
      j += k.n + 1;
    }
  }
  const r = parse999(t, j);
  if (r && !(r.v === 0 && j > i)) {
    v += r.v;
    j += r.n;
  }
  return j > i ? { v, n: j - i } : null;
}

const MONTH_GEN = new Set(["ιανουαριου", "φεβρουαριου", "μαρτιου", "απριλιου", "μαιου", "ιουνιου", "ιουλιου", "αυγουστου", "σεπτεμβριου", "οκτωβριου", "νοεμβριου", "δεκεμβριου"]);
const CLOCK_ARTICLES = ["στις", "στη", "τις", "τη"];
/** στις / τις with every hour but one: στη μία, τη μία. */
const clockArticle = (family: string, h: number) => (family.startsWith("σ") ? (h === 1 ? "στη" : "στις") : h === 1 ? "τη" : "τις");
const PRICE_VERBS = new Set(["κανει", "κανουν", "κανουνε", "κοστιζει", "κοστιζουν"]);
/** Words after which a number is a time or a price, not a count of the next noun (στις τρεις το απόγευμα, not τις τρεις αδερφές). */
const FREE_AFTER = new Set(["¦", "ο", "η", "το", "οι", "τα", "τον", "την", "ακριβως", "μεχρι", "ως", "εως", "και", "θα", "δεν", "να", "μην", "που", "αλλα", "γιατι", "ομως"]);
/** τις / τη + hour after these is a time whatever follows (από τις δύο, μέχρι τις πέντε). */
const TIME_BEFORE = new Set(["μεχρι", "ως", "εως", "απο", "κατα", "μετα", "πριν"]);
/** Είναι / ήταν + a time without an article: one of these may stand between, or follow it (Είναι σχεδόν 7:30). */
const TIME_ADVERBS = new Set(["ηδη", "σχεδον", "τωρα", "περιπου", "ακομα", "ακομη"]);
const TIME_VERBS = new Set(["ειναι", "ηταν"]);
/** A clock hour in words that is also a price's euros: neuter forms only (τρία, not τρεις; ένα, not μία). */
const CLOCK_WORDS = new Set(["μια", "δυο", "τρεις", "τεσσερις", "πεντε", "εξι", "επτα", "οκτω", "εννεα", "δεκα", "εντεκα", "ενδεκα", "δωδεκα"]);
const pad2 = (m: number) => String(m).padStart(2, "0");
/** Typed separators: a time is H:MM or H.MM, a price E,CC or E.CC (prepDigits: _ = ~). */
const TIME_SEP = ["_", "="];
const PRICE_SEP = ["~", "="];

/** One alternative for a span of the key: tokens, each a choice of spellings (στις | εφτά, 7 | και | μισή, 30). */
type Tpl = string[][];

/**
 * Ways of writing the number at tokens[i] of a key (raw: the key's tokens; t: the same in lex spelling), or null.
 * - Clock (στις / στη / τις / τη + hour 1–12): στις εφτά → στις 7, στις 7:00; στις εφτά και μισή → στις 7:30, στις 7
 *   και μισή, στις 7 και 30; παρά είκοσι → (H−1):40 with the article of that hour (στις δύο παρά είκοσι → στη 1:40,
 *   στη μία παρά τέταρτο → στις 12:45), also H παρά 20; στη / τη before the digit 1 may be στην / την. A bare hour
 *   after στις is a time unless a month follows (στις εννιά με το λεωφορείο); after τις / τη and a lone στη μία only
 *   at the end, before a clock or function word or a verb, or after μέχρι, από… (στις εφτά το βράδυ, από τις δύο;
 *   not τις δύο αδερφές, στη μία πλευρά). Without an article only after είναι / ήταν, maybe with an adverb between
 *   (Είναι σχεδόν εφτά και μισή → Είναι σχεδόν 7:30), and before such a word or an adverb. A time is H:MM or H.MM.
 * - Date: την πρώτη Μαΐου → την 1η Μαΐου, την 1 Μαΐου; στις τρεις Μαρτίου → στις 3 Μαρτίου (no :00 before a month).
 * - Price: σαράντα ευρώ και ογδόντα λεπτά → 40,80 € (or 40.80), 40 ευρώ και 80 λεπτά; δεκαπέντε ευρώ → 15 €, 15,00 €;
 *   after κάνει / κοστίζει, ένα και πενήντα → 1,50, 1,50 €, 1 και 50; the same as a whole clause at the start of the
 *   key or after είναι when the euros cannot be a clock hour (Τρία και πενήντα. → 3,50 €; not πέντε και πενήντα).
 * - Any other cardinal → its digits (δεκαέξι βαθμοί → 16 βαθμοί, το δύο χιλιάδες δεκαέξι → το 2016), except a lone
 *   ένας / μία / ένα (the article or «one of»: ένα τυρί, το ένα, μία ώρα), which is 1 only before ευρώ or η ώρα.
 * - Digits in the key itself (8:00 in an accept list) → the same with either separator of its kind.
 * Ordinals other than the date's πρώτη stay words.
 */
function numberSpan(raw: string[], t: string[], i: number, plain: boolean): { alts: Tpl[]; len: number } | null {
  const words = (a: number, b: number) => raw.slice(a, b).join(" ");
  const w = (s: string) => (plain ? stripMarks(s) : s);
  const sep = (a: number | string, seps: string[], b: string) => seps.map((s) => `${a}${s}${b}`);
  const isVerb = (j: number) => raw[j] !== undefined && (verbPersons().has(stripMarks(raw[j])) || thirdForms.has(stripMarks(raw[j])));
  const free = (j: number) => j >= t.length || FREE_AFTER.has(t[j]) || isVerb(j);

  const lit = raw[i].match(/^(\d+)([_=~])(\d\d)$/);
  if (lit) return { alts: [[sep(lit[1], lit[2] === "_" ? TIME_SEP : lit[2] === "~" ? PRICE_SEP : ["=", "_", "~"], lit[3])]], len: 1 };

  // Price
  const e = parseNum(t, i);
  if (e) {
    const j = i + e.n;
    const eAlt = [words(i, j), String(e.v)];
    if (t[j] === "ευρω" && t[j + 1] === "και") {
      const c = parseNum(t, j + 2);
      const end = c ? j + 2 + c.n : -1;
      if (c && c.v >= 1 && c.v <= 99 && (t[end] === "λεπτα" || t[end] === "λεπτο"))
        return {
          alts: [
            [eAlt, [raw[j]], [raw[j + 1]], [words(j + 2, end), String(c.v)], [raw[end]]],
            [sep(e.v, PRICE_SEP, pad2(c.v)), [raw[j]]],
          ],
          len: end + 1 - i,
        };
    }
    if (t[j] === "ευρω") return { alts: [[[...eAlt, ...sep(e.v, PRICE_SEP, "00")], [raw[j]]]], len: j + 1 - i };
    // κάνει τρία και πενήντα; also a whole clause «Τρία και πενήντα.» or «Είναι τρία και πενήντα.», where the
    // euros may not read as a clock hour (πέντε και πενήντα could be 5:50, so it stays a time after είναι).
    const clause = (i === 0 || t[i - 1] === "ειναι") && !(e.n === 1 && CLOCK_WORDS.has(t[i]));
    if ((PRICE_VERBS.has(t[i - 1]) || clause) && t[j] === "και") {
      const c = parseNum(t, j + 1);
      const end = c ? j + 1 + c.n : -1;
      const tail = PRICE_VERBS.has(t[i - 1]) ? t[end] !== "ευρω" && t[end] !== "λεπτα" && free(end) : end >= t.length || t[end] === "¦";
      if (c && c.v >= 10 && c.v <= 99 && tail)
        return {
          alts: [[eAlt, [raw[j]], [words(j + 1, end), String(c.v)]], [sep(e.v, PRICE_SEP, pad2(c.v))], [sep(e.v, PRICE_SEP, pad2(c.v)), [w("ευρώ")]]],
          len: end - i,
        };
    }
  }

  // Clock
  const art = CLOCK_ARTICLES.includes(t[i]) ? t[i] : null;
  const k = art ? i + 1 : i;
  const h = parseNum(t, k);
  if (h && h.v >= 1 && h.v <= 12 && (!art || clockArticle(art, h.v) === art)) {
    const j = k + h.n;
    const hourAlt = [words(k, j), String(h.v)];
    let minute: { m: number; hour: number; len: number; alt: string[] } | null = null;
    const prev = h.v === 1 ? 12 : h.v - 1;
    if (t[j] === "και" && t[j + 1] === "μιση") minute = { m: 30, hour: h.v, len: 2, alt: [raw[j + 1], "30"] };
    else if (t[j] === "και" && t[j + 1] === "τεταρτο") minute = { m: 15, hour: h.v, len: 2, alt: [raw[j + 1], "15"] };
    else if (t[j] === "παρα" && t[j + 1] === "τεταρτο") minute = { m: 45, hour: prev, len: 2, alt: [raw[j + 1], "15"] };
    else if (t[j] === "παρα" || t[j] === "και") {
      const m = parseNum(t, j + 1);
      if (m && m.v >= 1 && m.v <= (t[j] === "παρα" ? 29 : 59)) {
        const alt = [words(j + 1, j + 1 + m.n), String(m.v)];
        minute = t[j] === "παρα" ? { m: 60 - m.v, hour: prev, len: 1 + m.n, alt } : { m: m.v, hour: h.v, len: 1 + m.n, alt };
      }
    }
    const end = minute ? j + minute.len : j;
    // στη / τη before the digit 1 may keep its ν, as before μία (Στην 1, Στην 1:40).
    const artAlt = (a: string, hour: number) => (hour === 1 && (a === "στη" || a === "τη") ? [a, `${a}ν`] : [a]);
    const afterVerb = TIME_VERBS.has(t[i - 1]) || (TIME_ADVERBS.has(t[i - 1]) && TIME_VERBS.has(t[i - 2]));
    if (minute && (art || (afterVerb && (free(end) || TIME_ADVERBS.has(t[end]))))) {
      const a = art ? [artAlt(raw[i], h.v)] : [];
      return {
        alts: [
          [...a, hourAlt, [raw[j]], minute.alt],
          [...(art ? [artAlt(clockArticle(art, minute.hour), minute.hour)] : []), sep(minute.hour, TIME_SEP, pad2(minute.m))],
        ],
        len: end - i,
      };
    }
    // A bare hour: after στις / στη a time unless a month follows (στις εννιά με το λεωφορείο); a lone μία after στη
    // and τις / τη + hour only before a clock or function word or a verb, or after μέχρι, από… (τις δύο αδερφές
    // and στη μία πλευρά are counts).
    const listed = free(j) || (TIME_BEFORE.has(t[i - 1]) && (art === "τις" || art === "τη"));
    const timeAfterSe = (art === "στις" || art === "στη") && !(h.n === 1 && h.v === 1);
    if (art && !minute && !MONTH_GEN.has(t[j]) && (timeAfterSe || listed)) return { alts: [[artAlt(raw[i], h.v), [...hourAlt, ...sep(h.v, TIME_SEP, "00")]]], len: j - i };
  }

  // Date: the first of the month is an ordinal
  if (t[i] === "πρωτη" && MONTH_GEN.has(t[i + 1])) return { alts: [[[raw[i], "1η", "1"]]], len: 1 };

  // Any cardinal but a lone «one» (which is 1 only before η ώρα)
  if (e && (!(e.n === 1 && e.v === 1) || (t[i + 1] === "η" && t[i + 2] === "ωρα"))) return { alts: [[[words(i, i + e.n), String(e.v)]]], len: e.n };
  return null;
}

type Seg = Tpl[];

/** The key cut into segments: a number span with its alternatives, or one plain token. ¦ is dropped. */
function digitSegments(key: string, plain: boolean): Seg[] | null {
  const raw = key.split(" ");
  const t = raw.map(lex);
  const segs: Seg[] = [];
  let any = false;
  for (let i = 0; i < t.length; ) {
    if (t[i] === "¦") {
      i++;
      continue;
    }
    const s = numberSpan(raw, t, i, plain);
    if (s) {
      segs.push(s.alts);
      any = true;
      i += s.len;
    } else segs.push([[[raw[i++]]]]);
  }
  return any ? segs : null;
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const choiceRe = (c: string[]) => (c.length === 1 ? esc(c[0]) : `(?:${[...new Set(c)].map(esc).join("|")})`);

/**
 * The key (normalized, canonical spelling) with its numbers in words or digits, as one regular expression: one
 * pass over the key, no list of combinations (a key with nine numbers is as cheap as one). null if it has no number.
 */
function digitPattern(key: string, plain: boolean): RegExp | null {
  const segs = digitSegments(key, plain);
  if (!segs) return null;
  const src = segs.map((seg) => (seg.length === 1 && seg[0].length === 1 ? choiceRe(seg[0][0]) : `(?:${seg.map((tpl) => tpl.map(choiceRe).join(" ")).join("|")})`)).join(" ");
  return new RegExp(`^${src}$`);
}

/**
 * For the second-chance marks: each key written with its numbers the way the learner wrote them (in digits where
 * they typed digits, H:MM, 40,80 €), so right digits are not marked red. A number whose form is not found in the
 * input (it has another slip: «6 και μισί», «40 ευρώ και 8 λεπτά») gets one target per form, and `diffMarks` picks
 * the closest. [] if no key has a number.
 */
export function digitMarkTargets(typed: string, answers: string[]): string[] {
  const got = ` ${stripMarks(normalizeAnswer(prepDigits(typed)))} `;
  const euro = typed.includes("€");
  const out: string[] = [];
  const MAX = 64;
  for (const a of answers) {
    const segs = digitSegments(markKey(a), false);
    if (!segs) continue;
    // Per segment: the form found in the input, or all its forms (the default first: digits if any were typed).
    const choices = segs.map((seg) => {
      const forms = [...new Set(seg.flatMap((tpl) => tpl.reduce<string[]>((acc, c) => acc.flatMap((x) => c.map((y) => (x ? `${x} ${y}` : y))), [""])))];
      const found = forms.filter((f) => got.includes(` ${stripMarks(f)} `)).sort((x, y) => y.length - x.length)[0];
      if (found) return [found];
      // A wrong number typed in digits is compared with the right digits (2[4]‸ for 25), not with the words.
      const digital = /\d/.test(got) ? forms.filter((f) => /\d/.test(f)).sort((x, y) => x.length - y.length)[0] : undefined;
      return [...new Set([digital ?? forms[0], ...forms])];
    });
    const base = choices.map((c) => c[0]);
    const size = choices.reduce((n, c) => n * c.length, 1);
    // Every combination when there are few; otherwise one segment varied at a time.
    const texts =
      size <= MAX
        ? choices.reduce<string[][]>((acc, c) => acc.flatMap((x) => c.map((y) => [...x, y])), [[]])
        : [base, ...choices.flatMap((c, k) => c.slice(1).map((y) => base.map((b, m) => (m === k ? y : b))))];
    for (const parts of texts) {
      const text = parts
        .join(" ")
        .replace(/(\d)_(\d)/g, "$1:$2")
        .replace(/(\d)=(\d)/g, "$1.$2")
        .replace(/(\d)~(\d)/g, "$1,$2");
      out.push(euro ? text.replace(/(\d) ευρώ(?= |$)/g, "$1 €") : text);
    }
  }
  return out;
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
  [/(^| )δυο(?= |$)/g, "$1δύο"],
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
  // The strong pronoun after a preposition: για εμένα / για μένα, από εσάς / από σας.
  [/(^| )(για|από|σε|με|χωρίς) ε(μένα|σένα)(?= |$)/g, "$1$2 $3"],
  [/(^| )(για|από|σε|με) εμάς(?= |$)/g, "$1$2 μας"],
  [/(^| )(για|από|σε|με) εσάς(?= |$)/g, "$1$2 σας"],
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

/** Any mark between two digits counts as one (8:00 = 8.00), as before normalizeAnswer kept them. */
const digitMark = (s: string) => s.replace(/(\d)[.,:;!?·…"«»'’ʼ]+(?=\d)/g, "$1:");
const canon = (s: string) => DOUBLETS.reduce((x, [re, to]) => x.replace(re, to), digitMark(s)).split(" ").map((t) => canonAne(canonB(t, false), false)).join(" ");
const canonPlain = (s: string) =>
  DOUBLETS.reduce((x, [re, to]) => x.replace(new RegExp(stripMarks(re.source), "g"), stripMarks(to)), digitMark(s))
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
