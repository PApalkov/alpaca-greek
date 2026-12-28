import type { ItemState } from "../lib/leitner";
import type { DayActivity, ProgressBackup } from "./progressStore";

/**
 * Merging two copies of the progress (this device and a file from another device or an older
 * session). Nothing is summed, so merging the same file twice, or A into B and B into A, gives the
 * same result on both sides:
 * - a card (word, exercise, personal mistake): the copy answered last wins, with its `sup` mark or
 *   without it; a copy never answered yields to one with answers; on the same day a right answer
 *   with the rule in view yields to the other copy;
 *   counters take the larger value;
 * - a day of activity: the copy with more answers;
 * - lessons done, saved texts, AI reviews, mistakes, exam papers: the union of both;
 * - settings and the hand-picked «current lesson»: this device keeps its own.
 */
export interface MergeSummary {
  /** Cards that this device did not have. */
  added: number;
  /** Cards that were fresher in the file. */
  updated: number;
  /** Lessons marked done that this device did not have. */
  lessons: number;
}

type Dict = Record<string, unknown>;
const dict = (v: unknown): Dict => (v && typeof v === "object" && !Array.isArray(v) ? (v as Dict) : {});
const str = (v: unknown) => (typeof v === "string" ? v : "");

/** 0 for a right answer given with the rule in view, which yields on the same day; 1 for every other answer. */
const weight = (s: ItemState) => (s.sup === "right" ? 0 : 1);

/**
 * True when `b` is the fresher state of the same card. Answers carry a date, not a time, so on the
 * same day a right answer with the rule in view (`sup: "right"`) yields to any other answer: it never
 * overwrites a success without the rule on the other device, and it would not have moved the box
 * anyway. A wrong answer with the rule is a mistake like any other and competes on the counters
 * (more answers, then the higher box, then the sooner due date); a full tie goes to the copy without
 * a mark, so both directions agree.
 */
function fresher(a: ItemState, b: ItemState) {
  // A card put into the box but never answered on one device (a words step, a word looked up in an
  // exercise) yields to a copy with answers: its date is not the date of an answer.
  if (!a.seen !== !b.seen) return b.seen > 0;
  if (a.last !== b.last) return b.last > a.last;
  if (weight(a) !== weight(b)) return weight(b) > weight(a);
  if (a.seen !== b.seen) return b.seen > a.seen;
  if (a.box !== b.box) return b.box > a.box;
  // Alike so far, but due on different days (e.g. a file edited by hand): the sooner review, so
  // both directions agree. (A known exercise redone with the rule is not touched at all, leitner.ts.)
  if (a.due !== b.due) return b.due < a.due;
  return !!a.sup !== !!b.sup && !b.sup;
}

function mergeItems(local: ItemState[], file: ItemState[]) {
  const out = new Map(local.map((s) => [s.key, s]));
  let added = 0;
  let updated = 0;
  for (const f of file) {
    const l = out.get(f.key);
    if (!l) {
      out.set(f.key, f);
      added++;
      continue;
    }
    const newer = fresher(l, f);
    const win = newer ? f : l;
    if (newer) updated++;
    const seen = Math.max(l.seen, f.seen);
    out.set(f.key, { ...win, seen, correct: Math.min(seen, Math.max(l.correct, f.correct)) });
  }
  return { items: [...out.values()], added, updated };
}

function mergeActivity(local: DayActivity[], file: DayActivity[]): DayActivity[] {
  const out = new Map(local.map((d) => [d.date, d]));
  for (const f of file) {
    const l = out.get(f.date);
    if (!l || f.answers > l.answers) out.set(f.date, f);
  }
  return [...out.values()].sort((a, b) => a.date.localeCompare(b.date));
}

/** Union of two records by key; on a clash the entry with the later `date` wins, then this device. */
function unionByDate(local: Dict, file: Dict): Dict {
  const out: Dict = { ...file, ...local };
  for (const key of Object.keys(file)) {
    if (key in local && str(dict(file[key]).date) > str(dict(local[key]).date)) out[key] = file[key];
  }
  return out;
}

function mergeCourse(local: Dict, file: Dict) {
  const lDone = dict(local.done);
  const fDone = dict(file.done);
  const done: Dict = { ...fDone, ...lDone };
  let lessons = 0;
  for (const id of Object.keys(fDone)) {
    if (!(id in lDone)) lessons++;
    else if (str(fDone[id]) < str(lDone[id])) done[id] = fDone[id]; // the first time it was finished
  }
  const lText = dict(local.writing);
  const fText = dict(file.writing);
  const writing: Dict = { ...fText, ...lText };
  for (const id of Object.keys(fText)) if (str(fText[id]).length > str(lText[id]).length) writing[id] = fText[id];

  const course: Dict = { ...file, ...local, done, writing };
  const resume = dict(course.resume);
  if (resume.id && done[str(resume.id)]) delete course.resume; // finished on the other device
  return { course, lessons };
}

export function mergeBackups(local: ProgressBackup, file: ProgressBackup): { merged: ProgressBackup; summary: MergeSummary } {
  const { items, added, updated } = mergeItems(local.items, file.items);
  const meta: Dict = { ...file.meta, ...local.meta }; // settings and anything unknown: this device first

  const { course, lessons } = mergeCourse(dict(local.meta.course), dict(file.meta.course));
  if (local.meta.course || file.meta.course) meta.course = course;

  if (local.meta.reviews || file.meta.reviews) meta.reviews = unionByDate(dict(local.meta.reviews), dict(file.meta.reviews));
  if (local.meta.exam || file.meta.exam) meta.exam = unionByDate(dict(local.meta.exam), dict(file.meta.exam));

  const mine = Array.isArray(local.meta.mistakes) ? (local.meta.mistakes as { id: string }[]) : [];
  const theirs = Array.isArray(file.meta.mistakes) ? (file.meta.mistakes as { id: string }[]) : [];
  if (mine.length || theirs.length) {
    const ids = new Set(mine.map((m) => m.id));
    meta.mistakes = [...mine, ...theirs.filter((m) => !ids.has(m.id))];
  }

  const days = [local.meta.activeDay, file.meta.activeDay].filter((d): d is number => typeof d === "number");
  if (days.length) meta.activeDay = Math.max(...days);

  return {
    merged: { app: "alpaca-greek", version: 1, exportedAt: new Date().toISOString(), items, meta, activity: mergeActivity(local.activity, file.activity) },
    summary: { added, updated, lessons },
  };
}

export function parseBackup(json: string): ProgressBackup {
  let data: ProgressBackup;
  try {
    data = JSON.parse(json) as ProgressBackup;
  } catch {
    throw new Error("Это не файл прогресса Alpaca Greek");
  }
  if (data?.app !== "alpaca-greek" || data.version !== 1 || !Array.isArray(data.items)) throw new Error("Это не файл прогресса Alpaca Greek");
  // `sup` is "right" or "wrong"; anything else in a file is dropped.
  const items = data.items.map((s) => {
    if (s?.sup === undefined || s.sup === "right" || s.sup === "wrong") return s;
    const { sup: _bad, ...rest } = s;
    return rest;
  });
  return { ...data, items, meta: data.meta ?? {}, activity: data.activity ?? [] };
}
