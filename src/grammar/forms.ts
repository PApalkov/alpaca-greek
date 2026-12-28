/**
 * Data tables of the generated drills (`src/grammar/drills.ts`) for pronouns, numbers, time,
 * prepositions, adjectives, the future and «нравится / болит». Nouns come from `nouns.ts`, verbs from
 * `verbs.ts` and `aorist.ts`. Every form here is taught in sections 1–5 (`npm run test:drills` checks
 * every Greek word of a question against the lessons).
 *
 * Drill ids are built from these rows (a noun key, a verb, a number, a frame's key), so once released
 * every table is append-only: never rename, reorder in a way that changes a key, or remove a row. A new section that teaches new
 * adjectives, verbs or forms adds them here in the same change.
 */
import type { Gender } from "./nouns";

// ---------- numbers ----------

const UNITS: Record<number, string | Record<Gender, string>> = {
  1: { m: "ένας", f: "μία", n: "ένα" },
  2: "δύο",
  3: { m: "τρεις", f: "τρεις", n: "τρία" },
  4: { m: "τέσσερις", f: "τέσσερις", n: "τέσσερα" },
  5: "πέντε",
  6: "έξι",
  7: "εφτά",
  8: "οχτώ",
  9: "εννιά",
  10: "δέκα",
  11: "έντεκα",
  12: "δώδεκα",
  13: { m: "δεκατρείς", f: "δεκατρείς", n: "δεκατρία" },
  14: { m: "δεκατέσσερις", f: "δεκατέσσερις", n: "δεκατέσσερα" },
  15: "δεκαπέντε",
  16: "δεκαέξι",
  17: "δεκαεφτά",
  18: "δεκαοχτώ",
  19: "δεκαεννιά",
};
const TENS = ["", "", "είκοσι", "τριάντα", "σαράντα", "πενήντα", "εξήντα", "εβδομήντα", "ογδόντα", "ενενήντα"];
const HUNDREDS = ["", "εκατ", "διακόσι", "τριακόσι", "τετρακόσι", "πεντακόσι", "εξακόσι", "εφτακόσι", "οχτακόσι", "εννιακόσι"];
const ADJ_END: Record<Gender, string> = { m: "οι", f: "ες", n: "α" };

function below100(n: number, g: Gender): string {
  if (n < 20) {
    const u = UNITS[n];
    return typeof u === "string" ? u : u[g];
  }
  const t = TENS[Math.floor(n / 10)];
  return n % 10 ? `${t} ${below100(n % 10, g)}` : t;
}

/**
 * A number in words, agreeing with a noun of gender `g` (neuter when counting and with ευρώ):
 * 1, 3, 4 and 13, 14 change, also inside compounds; hundreds 200–900 and χίλια agree like adjectives;
 * εκατό becomes εκατόν before another number; thousands are χιλιάδες (feminine). Up to 9999.
 */
export function numberWords(n: number, g: Gender): string {
  const parts: string[] = [];
  const th = Math.floor(n / 1000);
  const h = Math.floor((n % 1000) / 100);
  const rest = n % 100;
  if (th === 1) parts.push(`χίλι${ADJ_END[g]}`);
  else if (th > 1) parts.push(`${below100(th, "f")} χιλιάδες`);
  if (h === 1) parts.push(rest ? "εκατόν" : "εκατό");
  else if (h > 1) parts.push(HUNDREDS[h] + ADJ_END[g]);
  if (rest) parts.push(below100(rest, g));
  return parts.join(" ");
}

export const ORDINALS = ["πρώτ", "δεύτερ", "τρίτ", "τέταρτ", "πέμπτ"];
export const ORDINAL_END: Record<Gender, string> = { m: "ος", f: "η", n: "ο" };

/** Ordinals are taught up to the fifth (e4-l13); the noun is shown with its article. */
export const ORDINAL_NOUNS: { key: string; g: Gender; article: string }[] = [
  { key: "όροφος", g: "m", article: "ο" },
  { key: "μέρα", g: "f", article: "η" },
  { key: "μάθημα", g: "n", article: "το" },
];

/** Number + noun: nouns of the three genders from the noun table, with the numbers each is drilled with. */
export const COUNTED: { noun: string; numbers: number[] }[] = [
  { noun: "μέρα", numbers: [3, 4, 14, 21, 200, 1000] },
  { noun: "ώρα", numbers: [1, 3, 13, 24, 300] },
  { noun: "ντομάτα", numbers: [4, 31, 400] },
  { noun: "γυναίκα", numbers: [1, 3, 34, 500] },
  { noun: "φίλος", numbers: [1, 3, 4, 23, 200] },
  { noun: "άνθρωπος", numbers: [14, 21, 300, 1000, 3000] },
  { noun: "μαθητής", numbers: [3, 13, 24, 600] },
  { noun: "μήνας", numbers: [1, 4, 6] },
  { noun: "παιδί", numbers: [1, 3, 4, 13, 200] },
  { noun: "βιβλίο", numbers: [14, 21, 300, 1000] },
  { noun: "αβγό", numbers: [3, 4, 24] },
  { noun: "μήλο", numbers: [1, 13, 400] },
];

/** Prices in euros: whole sums, and sums with cents (λεπτά). */
export const EUROS = [1, 3, 4, 13, 14, 17, 21, 34, 48, 59, 63, 77, 81, 99, 100, 101, 104, 150, 200, 300, 400, 690, 750, 800, 900, 1000, 1250, 2000];
export const PRICES: [number, number][] = [
  [1, 50], [2, 50], [3, 20], [4, 80], [5, 40], [6, 90], [7, 30], [8, 60], [9, 10], [11, 70],
  [12, 50], [13, 40], [14, 20], [19, 90], [21, 30], [30, 50],
];
/** «… с половиной» in one word, accepted for x,50 € (e2: «Ο καφές κάνει δυόμισι ευρώ»). */
export const HALF_EURO: Record<number, string> = { 1: "ενάμισι", 2: "δυόμισι", 12: "δωδεκάμισι", 30: "τριαντάμισι" };

// ---------- time ----------

export const DAYS: { el: string; g: Gender; ru: string; every: string }[] = [
  { el: "Δευτέρα", g: "f", ru: "в понедельник", every: "каждый понедельник" },
  { el: "Τρίτη", g: "f", ru: "во вторник", every: "каждый вторник" },
  { el: "Τετάρτη", g: "f", ru: "в среду", every: "каждую среду" },
  { el: "Πέμπτη", g: "f", ru: "в четверг", every: "каждый четверг" },
  { el: "Παρασκευή", g: "f", ru: "в пятницу", every: "каждую пятницу" },
  { el: "Σάββατο", g: "n", ru: "в субботу", every: "каждую субботу" },
  { el: "Κυριακή", g: "f", ru: "в воскресенье", every: "каждое воскресенье" },
];

/** Months: nominative, «когда?» (accusative, with τον), and the genitive used after a date (e4-l13). */
export const MONTHS: { nom: string; acc: string; gen: string; ru: string; ruGen: string }[] = [
  { nom: "Ιανουάριος", acc: "Ιανουάριο", gen: "Ιανουαρίου", ru: "в январе", ruGen: "января" },
  { nom: "Φεβρουάριος", acc: "Φεβρουάριο", gen: "Φεβρουαρίου", ru: "в феврале", ruGen: "февраля" },
  { nom: "Μάρτιος", acc: "Μάρτιο", gen: "Μαρτίου", ru: "в марте", ruGen: "марта" },
  { nom: "Απρίλιος", acc: "Απρίλιο", gen: "Απριλίου", ru: "в апреле", ruGen: "апреля" },
  { nom: "Μάιος", acc: "Μάιο", gen: "Μαΐου", ru: "в мае", ruGen: "мая" },
  { nom: "Ιούνιος", acc: "Ιούνιο", gen: "Ιουνίου", ru: "в июне", ruGen: "июня" },
  { nom: "Ιούλιος", acc: "Ιούλιο", gen: "Ιουλίου", ru: "в июле", ruGen: "июля" },
  { nom: "Αύγουστος", acc: "Αύγουστο", gen: "Αυγούστου", ru: "в августе", ruGen: "августа" },
  { nom: "Σεπτέμβριος", acc: "Σεπτέμβριο", gen: "Σεπτεμβρίου", ru: "в сентябре", ruGen: "сентября" },
  { nom: "Οκτώβριος", acc: "Οκτώβριο", gen: "Οκτωβρίου", ru: "в октябре", ruGen: "октября" },
  { nom: "Νοέμβριος", acc: "Νοέμβριο", gen: "Νοεμβρίου", ru: "в ноябре", ruGen: "ноября" },
  { nom: "Δεκέμβριος", acc: "Δεκέμβριο", gen: "Δεκεμβρίου", ru: "в декабре", ruGen: "декабря" },
];

export const SEASONS: { nom: string; when: string; ru: string; frame: string }[] = [
  { nom: "ο χειμώνας", when: "τον χειμώνα", ru: "зимой", frame: "Εδώ βρέχει συχνά ___." },
  { nom: "η άνοιξη", when: "την άνοιξη", ru: "весной", frame: "Πάμε στο χωριό ___." },
  { nom: "το καλοκαίρι", when: "το καλοκαίρι", ru: "летом", frame: "Πάμε στη θάλασσα ___." },
  { nom: "το φθινόπωρο", when: "το φθινόπωρο", ru: "осенью", frame: "Το μάθημα ξεκινάει ___." },
];

/** Questions a clock time answers; each time gets one, picked by a hash of the time. */
export const CLOCK_PROMPTS = ["Τι ώρα ξεκινάει το μάθημα;", "Τι ώρα φεύγει το λεωφορείο;", "Τι ώρα έρχεσαι;", "Τι ώρα κλείνει το φαρμακείο;"];

/**
 * «Когда?» beyond the calendar (the «Коротко» of the time page): назад, уже, через, с … до, раз в.
 * `key` is the id; `wrong` are really wrong in the frame; `accept` other correct fillers.
 */
export const TIME_FRAMES: { key: string; prompt: string; ru: string; answer: string; accept?: string[]; wrong: string[]; note: string }[] = [
  { key: "πριν.Κύπρο", prompt: "Ήρθα στην Κύπρο ___ δύο χρόνια.", ru: "два года назад", answer: "πριν από", accept: ["πριν"], wrong: ["εδώ και", "σε", "από"], note: "«Назад» — πριν από + срок, с прошедшим временем: πριν από δύο χρόνια" },
  { key: "πριν.παντρευτήκαμε", prompt: "Παντρευτήκαμε ___ οκτώ χρόνια.", ru: "восемь лет назад", answer: "πριν από", accept: ["πριν"], wrong: ["εδώ και", "σε", "από"], note: "«Назад» — πριν από + срок, с прошедшим временем: πριν από οκτώ χρόνια" },
  { key: "εδώ.Λάρνακα", prompt: "Μένω στη Λάρνακα ___ δύο χρόνια.", ru: "уже два года", answer: "εδώ και", wrong: ["πριν από", "σε", "από"], note: "«Уже столько-то» — εδώ και + настоящее время: Μένω εδώ και δύο χρόνια (по-русски «живу уже два года»)" },
  { key: "εδώ.ελληνικά", prompt: "Μαθαίνω ελληνικά ___ έξι μήνες.", ru: "уже полгода (шесть месяцев)", answer: "εδώ και", wrong: ["πριν από", "από", "μετά"], note: "«Уже столько-то» — εδώ και + настоящее время: εδώ και έξι μήνες" },
  { key: "σε.λεωφορείο", prompt: "Το λεωφορείο φεύγει ___ δέκα λεπτά.", ru: "через десять минут", answer: "σε", wrong: ["πριν από", "εδώ και", "από"], note: "«Через» (от сейчас) — σε + срок: σε δέκα λεπτά, σε μία ώρα" },
  { key: "σε.μήνες", prompt: "___ έξι μήνες θα μιλάτε πολύ καλά.", ru: "через шесть месяцев", answer: "Σε", wrong: ["Πριν από", "Εδώ και", "Από"], note: "«Через» (от сейчас) — σε + срок: σε έξι μήνες" },
  { key: "μέχρι.πέντε", prompt: "Δουλεύω από τις εννιά ___ τις πέντε.", ru: "с девяти до пяти", answer: "μέχρι", accept: ["ως", "έως"], wrong: ["από", "σε", "με"], note: "«С … до» — από … μέχρι + винительный: από τις εννιά μέχρι τις πέντε (говорят и ως, έως)" },
  { key: "από.εννιά", prompt: "Το φαρμακείο είναι ανοιχτό ___ τις εννιά μέχρι τις δύο.", ru: "с девяти до двух", answer: "από", wrong: ["σε", "με", "μέχρι"], note: "«С … до» — από … μέχρι + винительный: από τις εννιά μέχρι τις δύο" },
  { key: "φορές.εβδομάδα", prompt: "Πηγαίνω στο γυμναστήριο δύο φορές ___.", ru: "два раза в неделю", answer: "την εβδομάδα", accept: ["κάθε εβδομάδα"], wrong: ["στην εβδομάδα", "η εβδομάδα", "σε εβδομάδα"], note: "«Раз в неделю» — φορά / φορές + артикль в винительном, без σε: δύο φορές την εβδομάδα" },
  { key: "πρωί.καφέ", prompt: "Πίνω καφέ ___.", ru: "утром", answer: "το πρωί", wrong: ["στο πρωί", "τον πρωί", "την πρωί"], note: "Часть дня — артикль в винительном, без σε: το πρωί, το βράδυ" },
];

/** Clock times drilled, as [hour, minutes]: every hour, και and παρά, and the feminine μία, τρεις, τέσσερις. */
export const CLOCK: [number, number][] = [
  [1, 0], [3, 0], [4, 0], [7, 0], [12, 0],
  [1, 30], [3, 30], [4, 30], [6, 30], [9, 30],
  [2, 15], [4, 15], [8, 15], [11, 15],
  [5, 10], [3, 10], [10, 20], [1, 20],
  [5, 40], [12, 40], [2, 40], [8, 40],
  [5, 45], [3, 45], [12, 45],
  [9, 50], [2, 50], [11, 55], [3, 55],
];

/** Dates drilled, as [day, month 1–12]: the first is ordinal (την πρώτη), the rest feminine numbers. */
export const DATES: [number, number][] = [
  [1, 5], [1, 4], [1, 9], [3, 3], [4, 7], [6, 12], [13, 6], [14, 2], [15, 2], [15, 8],
  [19, 12], [21, 3], [21, 10], [23, 11], [24, 12], [25, 3], [28, 10], [31, 12], [31, 1], [4, 11],
];

export const YEARS = [1960, 1996, 2000, 2004, 2010, 2016, 2019, 2020, 2024, 2026];

// ---------- pronouns ----------

/** «Кого? что?»: a verb and the objects it is drilled with; `+` after a noun key means the plural. */
export const DIRECT: [verb: string, objects: string[]][] = [
  ["βλέπω", ["φίλος", "δάσκαλος", "Μαρία", "Ελένη", "παιδί", "φίλος+", "αδερφή+"]],
  ["περιμένω", ["γιατρός", "Κώστας", "μητέρα", "αδερφή", "παιδί+"]],
  ["ξέρω", ["γείτονας", "Γιάννης", "Ελένη", "κόρη", "γείτονας+"]],
  ["ψάχνω", ["κλειδί", "τσάντα", "διαβατήριο", "κατάλογος", "κλειδί+"]],
  ["παίρνω", ["κάρτα", "απόδειξη", "λογαριασμός", "βιβλίο", "κλειδί+"]],
  ["θέλω", ["κατάλογος", "λογαριασμός", "σαλάτα", "νερό", "ντομάτα+"]],
  ["έχω", ["διαβατήριο", "κάρτα", "υπολογιστής", "τηλέφωνο", "βιβλίο+"]],
  ["αγοράζω", ["τσάντα", "βιβλίο", "υπολογιστής", "ντομάτα+", "μήλο+"]],
  ["ανοίγω", ["πόρτα", "βιβλίο"]],
];

/** «Кому?»: σε + a person becomes του / της / τους before the verb. */
export const INDIRECT: { verb: string; object: string; ru: string; to: string[] }[] = [
  { verb: "δίνω", object: "το κλειδί", ru: "даю ключ", to: ["Κώστας", "Μαρία", "φίλος+", "παιδί"] },
  { verb: "στέλνω", object: "ένα μήνυμα", ru: "отправляю сообщение", to: ["Ελένη", "φίλος", "αδερφή+"] },
  { verb: "δείχνω", object: "τις φωτογραφίες", ru: "показываю фотографии", to: ["μητέρα", "γείτονας", "φίλος+"] },
  { verb: "λέω", object: "«γεια»", ru: "говорю «привет»", to: ["δάσκαλος", "Μαρία", "παιδί+"] },
  { verb: "τηλεφωνώ", object: "", ru: "звоню", to: ["γιατρός", "μητέρα", "αδερφή+", "Γιάννης"] },
];

/** The full forms after a preposition (e3-l06, e5-l13), in PERSONS order with «она» and «они (ж.)». */
export const FULL_FORMS: { who: string; ru: string; full: string; also?: string; short: string }[] = [
  { who: "εγώ", ru: "я", full: "μένα", short: "μου" },
  { who: "εσύ", ru: "ты", full: "σένα", short: "σου" },
  { who: "αυτός", ru: "он", full: "αυτόν", short: "του" },
  { who: "αυτή", ru: "она", full: "αυτή", also: "αυτήν", short: "της" },
  { who: "εμείς", ru: "мы", full: "εμάς", short: "" },
  { who: "εσείς", ru: "вы", full: "εσάς", short: "" },
  { who: "αυτοί", ru: "они", full: "αυτούς", short: "" },
  { who: "αυτές", ru: "они (ж.)", full: "αυτές", short: "" },
];
/**
 * The full set once, with για; χωρίς for the two forms where it differs (χωρίς εμένα: the ε- stays after
 * a consonant). αυτή and αυτές are left out: there the full form is the subject form (για αυτή).
 */
export const FULL_PREPS: { prep: string; ru: string; who: string[] }[] = [
  { prep: "για", ru: "для", who: ["εγώ", "εσύ", "αυτός", "εμείς", "εσείς", "αυτοί"] },
  { prep: "χωρίς", ru: "без", who: ["εγώ", "εσύ"] },
];

/** με, σε, μας, σας as «кого?» before the verb, in lesson sentences (e1 Πώς σε λένε; e3-l06, the «Коротко»). */
export const ME_FRAMES: { key: string; prompt: string; ru: string; who: number }[] = [
  { key: "πώς.λένε", prompt: "Πώς ___ λένε;", ru: "тебя", who: 1 },
  { key: "λένε.Πάβελ", prompt: "___ λένε Πάβελ.", ru: "меня", who: 0 },
  { key: "να.περιμένεις", prompt: "Μπορείς να ___ περιμένεις;", ru: "меня", who: 0 },
  { key: "δεν.ξέρω", prompt: "Δεν ___ ξέρω.", ru: "тебя", who: 1 },
  // The pronoun first: after a noun it would read as «наша Елена», «ваш врач» (and need an accent, μάς).
  { key: "Ελένη.περιμένει", prompt: "___ περιμένει η Ελένη στο σπίτι.", ru: "нас", who: 4 },
  { key: "γιατρός.περιμένει", prompt: "___ περιμένει ο γιατρός.", ru: "вас", who: 5 },
];

// ---------- prepositions ----------

/** σε + article + noun; `+` means the plural. Feminine nouns of both kinds: στην πλατεία, στη Λάρνακα. */
export const SE_NOUNS = [
  "φούρνος", "γιατρός", "πλατεία", "κουζίνα", "Λάρνακα", "Ρωσία", "Αθήνα", "φαρμακείο", "σπίτι",
  "φίλος+", "μαγαζί+", "ταβέρνα+",
];

/** από, με, για, χωρίς, μέχρι + accusative: two nouns each (the choice of preposition is in PREP_FRAMES). */
export const PREP_NOUNS: { prep: string; ru: string; nouns: string[] }[] = [
  { prep: "από", ru: "из, от", nouns: ["Ρωσία", "φίλος"] },
  { prep: "με", ru: "с", nouns: ["φίλος", "παιδί+"] },
  { prep: "για", ru: "для", nouns: ["μητέρα", "δάσκαλος"] },
  { prep: "χωρίς", ru: "без", nouns: ["κλειδί+", "τσάντα"] },
  { prep: "μέχρι", ru: "до", nouns: ["πλατεία", "φούρνος"] },
];

/**
 * Adverb + σε or από (e2-l13, e3-l03). `also`: another correct joiner (μπροστά από, δίπλα από,
 * απέναντι σε: the dictionaries give both).
 */
export const PLACES: { adv: string; with: "σε" | "από"; ru: string; also?: "σε" | "από"; nouns: string[] }[] = [
  { adv: "δίπλα", with: "σε", ru: "рядом с", also: "από", nouns: ["φαρμακείο", "φούρνος", "πόρτα"] },
  { adv: "κοντά", with: "σε", ru: "близко к", nouns: ["πλατεία", "σχολείο"] },
  { adv: "μπροστά", with: "σε", ru: "перед", also: "από", nouns: ["σπίτι", "μουσείο"] },
  { adv: "μέσα", with: "σε", ru: "в, внутри", nouns: ["τσάντα", "κουζίνα"] },
  { adv: "απέναντι", with: "από", ru: "напротив", also: "σε", nouns: ["φαρμακείο", "πλατεία"] },
  { adv: "πίσω", with: "από", ru: "за, позади", nouns: ["πόρτα", "σχολείο"] },
  { adv: "μακριά", with: "από", ru: "далеко от", nouns: ["σπίτι", "γραφείο"] },
];

/**
 * Which preposition? A lesson sentence with the gap and a Russian cue: the Russian preposition and case
 * do not tell the Greek one (на автобусе → με το λεωφορείο, к врачу → στον γιατρό). `wrong` are wrong
 * in the frame; `accept` other correct fillers. `key` is the id.
 */
export const PREP_FRAMES: { key: string; prompt: string; ru: string; answer: string; accept?: string[]; wrong: string[]; note: string }[] = [
  { key: "Ρωσία", prompt: "Είμαι ___ τη Ρωσία.", ru: "из России", answer: "από", wrong: ["σε", "στη", "μέχρι"], note: "«Из, от, с» (откуда?) — από: από τη Ρωσία" },
  { key: "γιατρό", prompt: "Πάω ___ γιατρό.", ru: "к врачу", answer: "στον", accept: ["στο", "σε"], wrong: ["στις", "στα", "στους"], note: "«В, на, к» (куда? где?) — σε, слитно с артиклем: στον γιατρό (пишут и στο γιατρό; σε γιατρό — «к какому-нибудь врачу»)" },
  { key: "λεωφορείο", prompt: "Πάω στη δουλειά ___ λεωφορείο.", ru: "на автобусе", answer: "με το", accept: ["με"], wrong: ["στο", "από το", "σε"], note: "Транспорт — με: με το λεωφορείο или просто με λεωφορείο (не σε, как русское «на»)" },
  { key: "δώρο.Μαρία", prompt: "Το δώρο είναι ___ τη Μαρία.", ru: "для Марии", answer: "για", wrong: ["σε", "χωρίς", "μέχρι"], note: "«Для» — για + винительный: για τη Μαρία" },
  { key: "ζάχαρη", prompt: "Πίνω καφέ ___ ζάχαρη.", ru: "без сахара", answer: "χωρίς", wrong: ["από", "σε", "για"], note: "«Без» — χωρίς, часто без артикля: χωρίς ζάχαρη" },
  { key: "γάλα", prompt: "Πίνω τσάι ___ γάλα.", ru: "с молоком", answer: "με", wrong: ["από", "σε", "για"], note: "«С» — με, часто без артикля: με γάλα" },
  { key: "Λάρνακα", prompt: "Μένω ___ Λάρνακα.", ru: "в Ларнаке", answer: "στη", accept: ["στην"], wrong: ["σε", "στο", "από τη"], note: "σε + артикль слитно: στη Λάρνακα (в городе — тоже с артиклем)" },
  { key: "πλατεία", prompt: "Το λεωφορείο πάει ___ την πλατεία.", ru: "до площади", answer: "μέχρι", accept: ["ως", "έως"], wrong: ["σε", "με", "χωρίς"], note: "«До» — μέχρι + винительный: μέχρι την πλατεία (говорят и ως, έως)" },
  { key: "τραπέζι.πάνω", prompt: "Το κλειδί είναι ___ τραπέζι.", ru: "на столе", answer: "πάνω στο", accept: ["στο"], wrong: ["πάνω από το", "στον", "πάνω σε το"], note: "«На» (поверх) — πάνω σε, слитно с артиклем: πάνω στο τραπέζι; можно и просто στο. πάνω από — «над»" },
  { key: "τραπέζι.κάτω", prompt: "Το μπουκάλι είναι κάτω ___ το τραπέζι.", ru: "под столом", answer: "από", wrong: ["σε", "με", "για"], note: "«Под» — κάτω από + винительный: κάτω από το τραπέζι" },
  { key: "δώρο.ευχαριστώ", prompt: "Ευχαριστώ ___ το δώρο!", ru: "за подарок", answer: "για", wrong: ["σε", "από", "με"], note: "«Спасибо за» — ευχαριστώ για: για το δώρο" },
  { key: "φίλο.μιλάω", prompt: "Μιλάω ___ τον φίλο μου στο τηλέφωνο.", ru: "с другом", answer: "με", wrong: ["σε", "από", "χωρίς"], note: "«С кем» — με + винительный: με τον φίλο μου" },
  { key: "καφέ.πάμε", prompt: "Πάμε ___ καφέ;", ru: "на кофе", answer: "για", accept: ["για έναν"], wrong: ["με", "από", "στον"], note: "«Пойти на кофе» — για καφέ, без артикля, или για έναν καφέ" },
  { key: "εταιρεία", prompt: "Δουλεύω ___ μια εταιρεία.", ru: "в компании", answer: "σε", wrong: ["στη", "στην", "στο"], note: "С «один, одна» σε пишется отдельно: σε μια εταιρεία, σε ένα σπίτι" },
  { key: "κάρτα", prompt: "Πληρώνω ___ κάρτα.", ru: "картой", answer: "με", accept: ["με την"], wrong: ["από", "σε", "στην"], note: "«Чем, каким способом» — με: με κάρτα, με το λεωφορείο" },
  { key: "φαρμακείο.απέναντι", prompt: "Η τράπεζα είναι απέναντι ___ το φαρμακείο.", ru: "напротив аптеки", answer: "από", wrong: ["σε", "με", "για"], note: "απέναντι από + винительный (говорят и απέναντι στο φαρμακείο)" },
];

// ---------- adjectives ----------

export interface Adjective {
  /** Masculine nominative singular; also the id. */
  key: string;
  ru: string;
  /** Feminine nominative singular: -η, or -α after a vowel (ωραία, παλιά). */
  f: string;
  /** μπλε, γκρι: never change. */
  fixed?: boolean;
  /** Nouns it is drilled with; `!` after a key: singular only. */
  nouns: string[];
}

const adj = (key: string, ru: string, f: string, nouns: string[], fixed = false): Adjective => ({ key, ru, f, nouns, fixed });

export const ADJECTIVES: Adjective[] = [
  adj("καλός", "хороший", "καλή", ["φίλος", "γιατρός", "ταβέρνα", "εστιατόριο", "βιβλίο", "μαθητής"]),
  adj("μεγάλος", "большой", "μεγάλη", ["σπίτι", "πλατεία", "κουζίνα", "δωμάτιο", "λογαριασμός", "εταιρεία"]),
  adj("μικρός", "маленький", "μικρή", ["δωμάτιο", "παιδί", "μαγαζί", "κουζίνα", "σκύλος"]),
  adj("ωραίος", "красивый", "ωραία", ["πλατεία", "σπίτι", "τσάντα", "μουσείο"]),
  adj("καινούριος", "новый", "καινούρια", ["υπολογιστής", "τηλέφωνο", "τσάντα", "αυτοκίνητο", "γείτονας"]),
  adj("παλιός", "старый", "παλιά", ["αυτοκίνητο", "σπίτι", "φίλος", "ταβέρνα", "μουσείο"]),
  adj("νέος", "новый, молодой", "νέα", ["δάσκαλος", "πωλητής", "εταιρεία", "μάθημα"]),
  adj("ακριβός", "дорогой", "ακριβή", ["εστιατόριο", "τσάντα", "υπολογιστής", "αυτοκίνητο"]),
  adj("φτηνός", "дешёвый", "φτηνή", ["ταβέρνα", "μπίρα", "τηλέφωνο", "μαγαζί"]),
  adj("νόστιμος", "вкусный", "νόστιμη", ["σαλάτα", "ψάρι", "ψωμί!", "ντομάτα"]),
  adj("ήσυχος", "тихий", "ήσυχη", ["δωμάτιο", "πλατεία", "παιδί", "γείτονας"]),
  adj("μαύρος", "чёрный", "μαύρη", ["τσάντα", "σκύλος", "αυτοκίνητο"]),
  adj("άσπρος", "белый", "άσπρη", ["πόρτα", "σπίτι", "πιάτο"]),
  adj("κόκκινος", "красный", "κόκκινη", ["μήλο", "αυτοκίνητο", "τσάντα"]),
  adj("πράσινος", "зелёный", "πράσινη", ["πόρτα", "μήλο"]),
  adj("μπλε", "синий", "μπλε", ["τσάντα", "αυτοκίνητο", "πόρτα"], true),
];

/** Comparison: «Η Αθήνα είναι πιο μεγάλη από τη Λάρνακα»; `+` means the plural. */
export const COMPARE: [subject: string, adjective: string, than: string][] = [
  ["Αθήνα", "μεγάλος", "Λάρνακα"],
  ["Λάρνακα", "μικρός", "Αθήνα"],
  ["εστιατόριο", "ακριβός", "ταβέρνα"],
  ["ταβέρνα", "φτηνός", "εστιατόριο"],
  ["ταβέρνα", "καλός", "εστιατόριο"],
  ["σπίτι", "μεγάλος", "γραφείο"],
  ["δωμάτιο", "μικρός", "κουζίνα"],
  ["ντομάτα+", "φτηνός", "πατάτα+"],
  ["μήλο+", "ακριβός", "ντομάτα+"],
  ["Λάρνακα", "ζεστός", "Αθήνα"],
];

/** The -τερος forms the course teaches (e3-l17), accepted next to πιο …. */
export const COMPARATIVE: Record<string, string> = {
  μεγάλος: "μεγαλύτερ",
  μικρός: "μικρότερ",
  φτηνός: "φτηνότερ",
  ακριβός: "ακριβότερ",
  ζεστός: "ζεστότερ",
  καλός: "καλύτερ",
};

/** πολύς, πολλή, πολύ — πολλοί, πολλές, πολλά (e4-l08), with the frame that fixes the case. */
export const MANY: { frame: string; lemma: string; g: Gender; pl: boolean; acc: boolean; noun: string; ru: string }[] = [
  { frame: "Έχω ___.", lemma: "ο χρόνος", g: "m", pl: false, acc: true, noun: "χρόνο", ru: "много времени" },
  { frame: "Έχω ___.", lemma: "η δουλειά", g: "f", pl: false, acc: true, noun: "δουλειά", ru: "много работы" },
  { frame: "Πίνω ___.", lemma: "το νερό", g: "n", pl: false, acc: true, noun: "νερό", ru: "много воды" },
  { frame: "Έχω ___.", lemma: "ο φίλος", g: "m", pl: true, acc: true, noun: "φίλους", ru: "много друзей" },
  { frame: "Έχω ___.", lemma: "η ερώτηση", g: "f", pl: true, acc: true, noun: "ερωτήσεις", ru: "много вопросов" },
  { frame: "Διαβάζω ___.", lemma: "το βιβλίο", g: "n", pl: true, acc: true, noun: "βιβλία", ru: "много книг" },
  { frame: "Σήμερα κάνει ___.", lemma: "η ζέστη", g: "f", pl: false, acc: true, noun: "ζέστη", ru: "очень жарко" },
  { frame: "Σήμερα κάνει ___.", lemma: "το κρύο", g: "n", pl: false, acc: true, noun: "κρύο", ru: "очень холодно" },
  { frame: "Εδώ υπάρχει ___.", lemma: "ο κόσμος", g: "m", pl: false, acc: false, noun: "κόσμος", ru: "много народу" },
  { frame: "Εδώ υπάρχουν ___.", lemma: "ο άνθρωπος", g: "m", pl: true, acc: false, noun: "άνθρωποι", ru: "много людей" },
  { frame: "Εδώ υπάρχουν ___.", lemma: "η ταβέρνα", g: "f", pl: true, acc: false, noun: "ταβέρνες", ru: "много таверн" },
  { frame: "Εδώ υπάρχουν ___.", lemma: "το μαγαζί", g: "n", pl: true, acc: false, noun: "μαγαζιά", ru: "много магазинов" },
];

/** πολύς by gender, number and case: [nom sg, acc sg, nom pl, acc pl]. */
export const POLYS: Record<Gender, [string, string, string, string]> = {
  m: ["πολύς", "πολύ", "πολλοί", "πολλούς"],
  f: ["πολλή", "πολλή", "πολλές", "πολλές"],
  n: ["πολύ", "πολύ", "πολλά", "πολλά"],
};

// ---------- future ----------

/**
 * θα + present, asked by person only where it is the one future form: είμαι, έχω, ξέρω have no other;
 * κάνω has one form for «сделаю / буду делать»; θα πάω is «пойду, поеду» (e2-l16 and the summary),
 * «буду ходить» regularly is θα πηγαίνω (FUTURE_FRAMES).
 */
export const FUTURE_VERBS = ["είμαι", "έχω", "ξέρω", "πάω", "κάνω"];

/**
 * θα + present in the lessons' own sentences (e2-l16, l19, l20, e4-l02, l09, the «Коротко»). Verbs
 * with two futures appear only where the lesson uses θα + present: with κάθε (repeated), or with
 * `accept` holding the other future (θα δουλέψω) where both are right. `verb` is a key of VERBS;
 * `p` a person; `neg`: with δεν; `clitic`: a short pronoun after θα; `wrong`: distractors instead of the
 * other persons (where another person is right too). The id is fut.f.<verb>.<p>[.neg].
 */
export const FUTURE_FRAMES: { verb: string; p: number; prompt: string; ru: string; neg?: boolean; clitic?: string; accept?: string[]; wrong?: string[] }[] = [
  { verb: "είμαι", p: 0, prompt: "Το Σάββατο ___ όλη μέρα στο σπίτι.", ru: "буду" },
  { verb: "είμαι", p: 3, neg: true, prompt: "Την Κυριακή ___ στη Λάρνακα: θα είμαστε στη Λευκωσία.", ru: "нас не будет" },
  { verb: "είμαι", p: 2, neg: true, prompt: "Η Μαρία ___ μαζί μας.", ru: "её не будет" },
  { verb: "έχω", p: 0, prompt: "Το βράδυ ___ φίλους για φαγητό.", ru: "у меня будут" },
  { verb: "έχω", p: 2, prompt: "Την Κυριακή ___ ήλιο.", ru: "будет солнце (έχει ήλιο)", accept: ["θα έχουμε"], wrong: ["θα κάνει", "θα έχουν"] },
  { verb: "κάνω", p: 1, prompt: "Τι ___ το Σαββατοκύριακο;", ru: "будешь делать" },
  { verb: "πάω", p: 3, prompt: "Το βράδυ ___ για βόλτα στην παραλία.", ru: "пойдём" },
  { verb: "πηγαίνω", p: 0, prompt: "Από τη Δευτέρα ___ στο γυμναστήριο κάθε πρωί.", ru: "буду ходить (каждое утро)", accept: ["θα πάω"] },
  { verb: "μιλάω", p: 0, prompt: "Και ___ ελληνικά κάθε μέρα!", ru: "буду говорить (каждый день)" },
  { verb: "γράφω", p: 0, clitic: "σου", prompt: "___ κάθε μέρα.", ru: "буду тебе писать (каждый день)" },
  { verb: "δουλεύω", p: 0, prompt: "Το Σάββατο ___ μέχρι τις τέσσερις.", ru: "буду работать", accept: ["θα δουλέψω"] },
  { verb: "δουλεύω", p: 1, prompt: "___ όλη μέρα σήμερα;", ru: "будешь работать", accept: ["θα δουλέψεις"] },
  { verb: "δουλεύω", p: 2, prompt: "Την Τρίτη και την Πέμπτη η Κάτια ___ μέχρι τις δώδεκα.", ru: "будет работать", accept: ["θα δουλέψει"] },
  { verb: "περιμένω", p: 4, neg: true, prompt: "Ελάτε αύριο το πρωί. ___ στην ουρά.", ru: "вам не придётся ждать («не будете ждать»)" },
];

// ---------- нравится, болит ----------

/**
 * What one likes: nouns from the noun table (`+` means the plural: μου αρέσουν) and who likes it, as
 * indexes into WHO; the persons are spread evenly over the table.
 */
export const LIKED: [noun: string, who: number[]][] = [
  ["σαλάτα", [0, 3]], ["μπίρα", [2, 5]], ["Λάρνακα", [0, 6]], ["Ελλάδα", [1, 4]], ["Αθήνα", [3, 5]],
  ["ταβέρνα", [4, 6]], ["κουζίνα", [1, 2]], ["μουσείο", [0, 5]], ["ψάρι", [3, 6]], ["σπίτι", [2, 4]],
  ["χρώμα", [1, 0]], ["μουσείο+", [6, 1]], ["ταβέρνα+", [0, 4]], ["μήλο+", [2, 3]], ["βιβλίο+", [5, 1]],
  ["μάθημα+", [6, 2]], ["ψάρι+", [0, 4]],
];

/**
 * What hurts (e3-l18) and who: indexes into WHO. One body part goes with one person (у меня болит
 * голова), never with «нас»; «у вас» is the doctor's polite question; plural parts may go with several.
 */
export const ACHES: { el: string; pl: boolean; ru: string; who: number[] }[] = [
  { el: "το κεφάλι", pl: false, ru: "голова", who: [0, 2, 5] },
  { el: "ο λαιμός", pl: false, ru: "горло", who: [1, 0] },
  { el: "το στομάχι", pl: false, ru: "живот", who: [0, 3] },
  { el: "το πόδι", pl: false, ru: "нога", who: [0, 2] },
  { el: "το χέρι", pl: false, ru: "рука", who: [3, 1] },
  { el: "τα πόδια", pl: true, ru: "ноги", who: [0, 4, 2] },
  { el: "τα χέρια", pl: true, ru: "руки", who: [1, 4, 6] },
];

/** «Не нравится»: δεν before the short pronoun (e2-l08). The noun phrase is the subject. */
export const LIKE_NOT: { el: string; pl: boolean; ru: string; who: number }[] = [
  { el: "η ζέστη", pl: false, ru: "жара", who: 0 },
  { el: "η παραλία", pl: false, ru: "пляж", who: 3 },
  { el: "τα μουσεία", pl: true, ru: "музеи", who: 1 },
  { el: "ο καφές", pl: false, ru: "кофе", who: 2 },
];

/** «Нравится делать» — αρέσει να + the verb in the person who likes (e4-l02, the «Коротко»): no infinitive. */
export const LIKE_NA: { who: number; ru: string; tail: string; right: string; wrong: string[] }[] = [
  { who: 0, ru: "гулять", tail: "στην παραλία", right: "περπατάω", wrong: ["περπατάει", "περπατάς"] },
  { who: 3, ru: "готовить", tail: "", right: "μαγειρεύει", wrong: ["μαγειρεύω", "μαγειρεύουν"] },
  { who: 4, ru: "ходить на море", tail: "στη θάλασσα", right: "πηγαίνουμε", wrong: ["πηγαίνω", "πηγαίνει"] },
  { who: 1, ru: "говорить", tail: "ελληνικά", right: "μιλάς", wrong: ["μιλάω", "μιλάει"] },
  { who: 2, ru: "читать", tail: "", right: "διαβάζει", wrong: ["διαβάζω", "διαβάζουν"] },
];

/** «Понравилось» — μου άρεσε / άρεσαν (e5-l11, the «Коротко»). */
export const LIKE_PAST: { el: string; pl: boolean; ru: string; who: number }[] = [
  { el: "Η ταινία", pl: false, ru: "понравился фильм", who: 0 },
  { el: "Τα μουσεία", pl: true, ru: "понравились музеи", who: 4 },
  { el: "Η Λάρνακα", pl: false, ru: "понравилась Ларнака", who: 3 },
  { el: "Οι ταβέρνες", pl: true, ru: "понравились таверны", who: 6 },
];

/** The two short series in PERSONS order, with «она»: «кому?» for αρέσει, «кого?» for πονάει. */
export const WHO: { ru: string; to: string; whom: string }[] = [
  { ru: "мне", to: "μου", whom: "με" },
  { ru: "тебе", to: "σου", whom: "σε" },
  { ru: "ему", to: "του", whom: "τον" },
  { ru: "ей", to: "της", whom: "την" },
  { ru: "нам", to: "μας", whom: "μας" },
  { ru: "вам", to: "σας", whom: "σας" },
  { ru: "им", to: "τους", whom: "τους" },
];
