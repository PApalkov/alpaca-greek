/**
 * Words of an exercise line for the tap-to-look-up (src/components/WordLookup.tsx): which pieces of a
 * line are Greek words that can be tapped. Small and loaded with the app; the resolver that answers a
 * tap (src/lib/lookup.ts) is loaded on the first tap.
 */

export const GREEK = /[\u0370-\u03FF\u1F00-\u1FFF]/;
export const ACCENTED = /[άέήίόύώΐΰ]/;

/** Without accents and diaeresis. */
export const plainOf = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").normalize("NFC");

/**
 * A word as the index keys it: lower case, no punctuation around it, final ς, one accent (an enclitic
 * adds a second one: «το όνομά μου» → όνομα), a typographic apostrophe as '.
 */
export function norm(token: string): string {
  let s = token.normalize("NFC").toLocaleLowerCase("el").replace(/[’ʼ]/g, "'");
  s = s.replace(/^[^\p{L}]+/u, "").replace(/[^\p{L}']+$/u, "");
  s = s.replace(/σ$/, "ς");
  const marks = [...s].filter((c) => ACCENTED.test(c)).length;
  if (marks >= 2) {
    const chars = [...s];
    for (let i = chars.length - 1; i >= 0; i--)
      if (ACCENTED.test(chars[i])) {
        chars[i] = plainOf(chars[i]);
        break;
      }
    s = chars.join("");
  }
  return s;
}

export interface Token {
  text: string;
  /** A Greek word that can be tapped (names and the gap are not). */
  word: boolean;
  /** Index among the word tokens of the line, -1 for the rest. */
  w: number;
  /** A gap («___»): phrases do not run across it. */
  gap?: boolean;
}

/** Splits a line into words and the rest, keeping every character (so the line renders unchanged). */
export function tokenize(text: string): Token[] {
  const out: Token[] = [];
  const re = /___+|[\p{L}\p{M}]+['’ʼ]?/gu;
  let last = 0;
  let w = 0;
  for (const m of text.matchAll(re)) {
    if (m.index! > last) out.push({ text: text.slice(last, m.index), word: false, w: -1 });
    const end = m.index! + m[0].length;
    // A suffix or a stem written with a hyphen (-ουν, μεγαλ-) is grammar notation, not a word; so is
    // the ending of a number (2ος, 9ο).
    const notation = text[m.index! - 1] === "-" || text[end] === "-" || /\d/.test(text[m.index! - 1] ?? "");
    if (m[0].startsWith("___")) out.push({ text: m[0], word: false, w: -1, gap: true });
    else if (GREEK.test(m[0]) && !isName(m[0]) && !isLetter(m[0]) && !notation && !cutShort(m[0], text.slice(end))) out.push({ text: m[0], word: true, w: w++ });
    else out.push({ text: m[0], word: false, w: -1 });
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last), word: false, w: -1 });
  return out;
}

/** «Τηλ.» on a sign; «συμ… συμβόλαιο»: a word broken off and said again in full. */
const ABBREVIATIONS = new Set(["τηλ"]);
function cutShort(token: string, after: string) {
  if (ABBREVIATIONS.has(plainOf(token.toLocaleLowerCase("el")))) return true;
  const next = after.match(/^(…|\.\.\.)\s*([\p{L}\p{M}]+)/u)?.[2];
  const a = plainOf(token.toLocaleLowerCase("el"));
  return !!next && next.length > token.length && plainOf(next.toLocaleLowerCase("el")).startsWith(a);
}

/**
 * People and places of the course (the list of scripts/validate-program.mjs, with their other cases,
 * and the names of the drills; that list matches stems in any position, so it is kept apart).
 * Only a capitalised word is checked, so «θάλασσα» stays a word and «Θάλασσα» (a place) is a name.
 * Names are not tappable.
 */
const NAMES = new Set(
  (
    "Πάβελ Άννα Άννας Νίκος Νίκο Νίκου Μαρία Μαρίας Ελένη Ελένης Κάτια Κάτιας Γιώργος Γιώργο Γιώργου Αντρέας Αντρέα Σοφία Σοφίας " +
    "Λένα Λένας Κώστας Κώστα Ρένα Ρένας Θεσσαλονίκη Θεσσαλονίκης Μακένζι Νάπα Δασκάλα Σερβιτόρος Πωλήτρια Λάρνακα Λάρνακας " +
    "Λεμεσός Λεμεσό Λεμεσού Λευκωσία Λευκωσίας Αθήνα Αθήνας Μόσχα Μόσχας Φοινικούδες Φοινικούδων Ερμού Γιάννης Γιάννη " +
    "Μιχάλης Μιχάλη Αρτέμιδος Ζήνωνος Κιτιέως Αγίου Λαζάρου Τρόοδος Τρόοδο Άλφα Ελευθερίας Σταύρος Σταύρο Σταύρου Ίρα Ίρας " +
    "Δέσποινα Δέσποινας Γεωργίου Σοκόλοβα Ανδρούλα Ανδρούλας Αλυκή Αλυκής Πάφος Πάφο Πάφου Ψιψίνα Αφροδίτη Αφροδίτης Βάσω " +
    "Κίτιο Κιτίου Ζήνωνας Ζήνωνα Αμμόχωστος Αμμόχωστο Ελπίδα Ελπίδας Θάλασσα Ιβάνοβα Πέτροβα Καλημέρα " +
    "Σοκολόβα Δήμητρα Δήμητρας Νατάσα Νατάσας Πέτρος Πέτρο Πέτρου Σπύρος Σπύρο Σπύρου Ανδρέας Ανδρέα Νικολάου " +
    "Αγία Άγιο Άγιος Λάζαρο Λάζαρος Πιαλέ Πασά Μόλος Μόλο Μόλου Κύμα Μεσογείου Μεσόγειο Μεσόγειος Κατακλυσμός Κατακλυσμό Κατακλυσμού " +
    "Κυπριακής Δημοκρατίας Ανεξαρτησίας Λονδίνο Λονδίνου Ουκρανία Ουκρανίας Τάφους Τάφοι Βασιλέων"
  )
    .split(" ")
    .filter((n) => n !== "Καλημέρα")
    .map(norm),
);
/** A letter or a two-letter spelling of one sound (the alphabet lesson: θ, ου, μπ), not a word. */
const DIGRAPHS = new Set(["μπ", "ντ", "γκ", "γγ", "τσ", "τζ", "ου", "αι", "ει", "αυ", "ευ", "ηυ", "υι"]);
export function isLetter(token: string) {
  if (/['’ʼ]$/.test(token)) return false; // σ', μ': elided words
  const t = plainOf(token.toLocaleLowerCase("el"));
  // No vowel: letters of a rule (γ, χ, χν, κ) or a sound (Μμ…), not a word.
  return (t.length === 1 && !["ο", "η"].includes(t)) || DIGRAPHS.has(t) || !/[αεηιουω]/.test(t);
}

export function isName(token: string) {
  const first = token.normalize("NFC")[0];
  if (!first || first === first.toLocaleLowerCase("el")) return false;
  if (token.length > 1 && token === token.toLocaleUpperCase("el")) return false; // ΝΕΡΟ on a sign: a word in capitals
  return NAMES.has(norm(token));
}
