/**
 * What a dialogue or reading step tells the learner to notice before the rule: the forms that the
 * lesson's next grammar step(s) teach. A text comes first and the rule after it (meet the form in
 * context, then the rule); the focus line, the «Правило» peek and the marked forms bridge the two.
 */
import type { Lesson, Step } from "./types";

export type GrammarStep = Extract<Step, { kind: "grammar" }>;

export interface TextFocus {
  /** The grammar steps after the text, with their step indexes. */
  rules: { index: number; step: GrammarStep }[];
  /** The caption above the rule's name: «Новое в диалоге», «Повторяем в тексте», «Собираем вместе в диалоге». */
  lead: string;
  /** What is new, one name per grammar step (its `focus`, else its title), each shown on its own line. */
  names: string[];
  /** Where the rule comes: «Правило — на следующем шаге», «Сводка — …», «Итог — …». */
  where: string;
}

export function textFocus(lesson: Lesson, index: number): TextFocus | null {
  const step = lesson.steps[index];
  if (!step || (step.kind !== "dialogue" && step.kind !== "reading")) return null;
  const rules = lesson.steps.flatMap((s, i) => (i > index && s.kind === "grammar" ? [{ index: i, step: s }] : []));
  if (!rules.length) return null;
  const where = step.kind === "dialogue" ? "в диалоге" : "в тексте";
  // A practice lesson brings no new grammar: its text and summary are a review. A pinned grammar
  // step is a summary of forms met before (all noun types, all present types): it gathers, not adds.
  const review = (lesson.type ?? "core") !== "core";
  const summary = !review && rules.every((r) => r.step.pin);
  const lead = review ? `Повторяем ${where}` : summary ? `Собираем вместе ${where}` : `Новое ${where}`;
  const names = rules.map((r) => r.step.focus ?? r.step.title);
  const rule = rules.length > 1 ? "Правила" : review ? "Итог" : summary ? "Сводка" : "Правило";
  const at = rules[0].index === index + 1 ? "на следующем шаге" : "дальше в уроке";
  return { rules, lead, names, where: `${rule} — ${at}` };
}

type Table = Extract<GrammarStep["blocks"][number], { kind: "table" }>;

export interface RuleCard {
  /** The grammar steps before the practice step, for the full rule in the sheet. */
  rules: { index: number; step: GrammarStep }[];
  /**
   * One short part per grammar step. `table` is the table as the card shows it (at most CARD_ROWS
   * rows); `more` is how many rows of it were left for the full rule.
   */
  parts: { index: number; title: string; table?: Table; more: number; lines: string[] }[];
}

/** A rule line short enough for the card. */
export const CARD_LINE = 150;
/** The card shows at most this many rows of a table; one at most two rows longer is shown whole. */
export const CARD_ROWS = 12;

/** The first sentence of a rule paragraph (up to a full stop, «!», «?» or the Greek «;» before a capital). */
export function firstSentence(text: string): string {
  const m = /^(.+?[.!?;])\s+(?=[«(]?[A-ZА-ЯЁΑ-ΩΆΈΉΊΌΎΏ])/u.exec(text);
  return m ? m[1] : text;
}

/**
 * A long rule paragraph shortened for the card: as many leading sentences as fit `max` characters
 * (at least the first sentence, even when that one is longer).
 */
export function leadingSentences(text: string, max = CARD_LINE): string {
  let end = firstSentence(text).length;
  while (end < text.length) {
    const gap = text.slice(end).length - text.slice(end).trimStart().length;
    const next = end + gap + firstSentence(text.slice(end + gap)).length;
    if (next > max) break;
    end = next;
  }
  return text.slice(0, end);
}

/**
 * The CARD_ROWS rows a long table keeps on the card: the rows whose form (a whole cell, or one of its
 * comma-separated items, e.g. «του παιδιού») stands as a whole phrase in one of the step's typed
 * answers come first, the others fill up in the table's order; shown in the table's order. When the
 * answers use more rows than fit, simply the first CARD_ROWS.
 */
function cardRows(rows: string[][], typed: string[]): string[][] {
  const used = (row: string[]) =>
    row.some((cell) =>
      cell
        .split(/[,;]/)
        .map((s) => s.trim().toLowerCase())
        .some((form) => form && typed.some((t) => markAt(t, form).length > 0)),
    );
  const need = rows.flatMap((r, i) => (used(r) ? [i] : []));
  if (need.length > CARD_ROWS) return rows.slice(0, CARD_ROWS);
  const keep = new Set(need);
  for (let i = 0; i < rows.length && keep.size < CARD_ROWS; i++) keep.add(i);
  return rows.filter((_, i) => keep.has(i));
}

/** The exercise kinds an answer can be supported in (src/lib/support.ts `supportCounts`): typed production. */
const SUPPORTED_KINDS = new Set(["gap", "translate"]);

/**
 * The short card above the exercises of a practice step, built from the grammar step(s) before it:
 * the rule's name (its title, or `focus` when that is shorter), its main table and at most two short
 * rule lines (one each when there are two rules). The main table is the one marked `card: true`
 * (even an aside), else the first one that is not an aside; a long table is cut to CARD_ROWS rows.
 * The lines are the paragraphs marked `card: true` (at most two per step), then the rule's paragraphs
 * that are short enough, the first paragraph shortened to as many leading sentences as fit CARD_LINE
 * when it is long; a long paragraph's leading sentences also fill a place left empty.
 * No grammar step before the practice step, or no gap or translation in it (nothing the card can
 * support, e.g. a listening step): no card.
 */
export function ruleCard(lesson: Lesson, index: number): RuleCard | null {
  const practice = lesson.steps[index];
  if (practice?.kind !== "practice" || !practice.exercises.some((e) => SUPPORTED_KINDS.has(e.kind))) return null;
  const rules = lesson.steps.flatMap((s, i) => (i < index && s.kind === "grammar" ? [{ index: i, step: s }] : []));
  if (!rules.length) return null;
  const perRule = rules.length > 1 ? 1 : 2;
  // The step's typed answers, as whole sentences (a gap filled in), lower case: for cutting long tables.
  const typed = practice.exercises.flatMap((e) =>
    e.kind === "gap" ? [e.prompt.replace("___", e.answer)] : e.kind === "translate" ? [e.answer, ...(e.accept ?? [])] : [],
  ).map((t) => t.toLowerCase());
  const parts = rules.map(({ index: i, step }) => {
    const own = step.blocks.filter((b) => !b.aside);
    const full = step.blocks.find((b): b is Table => b.kind === "table" && !!b.card) ?? own.find((b): b is Table => b.kind === "table");
    const cut = full && full.rows.length > CARD_ROWS + 2;
    const table = full && cut ? { ...full, rows: cardRows(full.rows, typed) } : full;
    const more = full && cut ? full.rows.length - CARD_ROWS : 0;
    const paras = step.blocks.filter((b) => b.kind === "p" && (!b.aside || b.card));
    const texts = paras.map((b) => (b.kind === "p" ? b.text : ""));
    // Each paragraph as the card would show it: whole when short; the first one, and later the
    // ones needed to fill an empty place, by as many leading sentences as fit CARD_LINE.
    const shown = paras.map((b, k) => {
      const t = texts[k];
      return { text: t.length <= CARD_LINE ? t : leadingSentences(t), whole: t.length <= CARD_LINE, first: k === 0, card: !!b.card };
    });
    // A first sentence that is only a lead-in («Как образовать.») says nothing on its own.
    const fits = (p: (typeof shown)[number]) => p.text.length <= CARD_LINE && (p.whole || p.text.length >= 40);
    // A paragraph marked `card: true` takes its place first.
    const chosen = shown.filter((p) => p.card && p.text.length <= CARD_LINE);
    const preferred = shown.filter((p) => !p.card && fits(p) && (p.whole || p.first));
    const filler = shown.filter((p) => !p.card && fits(p) && !p.whole && !p.first);
    let picked = [...chosen, ...preferred, ...filler].slice(0, perRule);
    // Keep the rule's own order on the card.
    picked = shown.filter((p) => picked.includes(p));
    let lines = picked.map((p) => p.text);
    // No table and nothing short: the first rule line as it is, as before.
    if (!table && !lines.length) lines = texts.slice(0, perRule);
    const title = step.focus && step.focus.length < step.title.length ? step.focus : step.title;
    return { index: i, title, table, more, lines };
  });
  return { rules, parts };
}

/** Whether any practice step of the lesson has a rule card (and so the lesson has a «Без правила» round). */
export const lessonHasCard = (lesson: Lesson) => lesson.steps.some((s, i) => s.kind === "practice" && ruleCard(lesson, i));

const WORD = /[\p{L}\p{M}\p{N}]/u;

/** Start offsets of `mark` in `el` as a whole word or phrase (not inside a longer word or number). */
export function markAt(el: string, mark: string): number[] {
  const found: number[] = [];
  if (!mark) return found;
  for (let i = el.indexOf(mark); i >= 0; i = el.indexOf(mark, i + 1)) {
    const before = el[i - 1] ?? "";
    const after = el[i + mark.length] ?? "";
    if (!WORD.test(before) && !WORD.test(after)) found.push(i);
  }
  return found;
}

export interface MarkRange {
  start: number;
  end: number;
  /** Index of the mark in the line's `mark` list. */
  mark: number;
}

/**
 * Every occurrence of every mark, and the ones shown: overlapping occurrences keep the earlier,
 * then the longer one (so «την πρώτη Απριλίου» wins over «πρώτη Απριλίου» inside it).
 */
export function markRanges(el: string, marks: string[] | undefined): { all: MarkRange[]; shown: MarkRange[] } {
  const all = (marks ?? [])
    .flatMap((m, mark) => markAt(el, m).map((start) => ({ start, end: start + m.length, mark })))
    .sort((a, b) => a.start - b.start || b.end - a.end);
  const shown: MarkRange[] = [];
  let pos = 0;
  for (const r of all) {
    if (r.start < pos) continue;
    shown.push(r);
    pos = r.end;
  }
  return { all, shown };
}

/** The line cut into plain and marked pieces. */
export function markSegments(el: string, marks: string[] | undefined): { text: string; marked: boolean }[] {
  if (!marks?.length) return [{ text: el, marked: false }];
  const out: { text: string; marked: boolean }[] = [];
  let pos = 0;
  for (const r of markRanges(el, marks).shown) {
    if (r.start > pos) out.push({ text: el.slice(pos, r.start), marked: false });
    out.push({ text: el.slice(r.start, r.end), marked: true });
    pos = r.end;
  }
  if (pos < el.length) out.push({ text: el.slice(pos), marked: false });
  return out;
}
