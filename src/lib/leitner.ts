import { addDays, type DateStr } from "./dates";

/**
 * The same 5-box Leitner system as the paper cards:
 * box 1 every day, 2 every other day, 3 every 4 days, 4 weekly, 5 every two weeks.
 * A correct answer in box 5 makes the item learned (box 6), checked again in two months.
 */
export const BOX_INTERVAL_DAYS = [0, 1, 2, 4, 7, 14, 60] as const;
export const LEARNED_BOX = 6;

export interface ItemState {
  key: string;
  box: number; // 1..6
  due: DateStr;
  seen: number;
  correct: number;
  last: DateStr;
  /**
   * The last answer was given with the lesson's rule card open (or its rule sheet opened): "right" or
   * "wrong". Such an answer does not move the card up; it is due the next day for a try without the
   * rule. Absent on every other answer (and on all records written before the field existed).
   */
  sup?: "right" | "wrong";
}

export function introduce(key: string, on: DateStr): ItemState {
  return { key, box: 1, due: addDays(on, BOX_INTERVAL_DAYS[1]), seen: 0, correct: 0, last: on };
}

/** From this box on an exercise counts as known: a right answer with the rule in view does not reschedule it. */
export const SUPPORT_KEEP_BOX = 3;

/**
 * A right answer with the rule in view on an exercise already known (box SUPPORT_KEEP_BOX or higher,
 * e.g. a lesson done again): it proves nothing new and is not recorded on the card at all. The
 * practice screen asks the same question, so such an answer gets a plain «Верно».
 */
export const keepsKnown = (prev: ItemState | undefined, ok: boolean) => ok && !!prev && prev.box >= SUPPORT_KEEP_BOX;

/**
 * `supported`: answered with the rule in view. A right answer then keeps its box (a new card goes
 * into box 1) and is due tomorrow; a wrong one counts as wrong, as always. Both keep `sup`.
 * A known exercise answered right with the rule (`keepsKnown`) returns the card untouched: no new
 * date, counter or mark, so a mistake made on another device always wins the merge (the day's
 * activity still counts the answer, see progress.tsx).
 */
export function answer(prev: ItemState | undefined, key: string, ok: boolean, on: DateStr, supported = false): ItemState {
  if (supported && prev && keepsKnown(prev, ok)) return prev;
  const base = prev ?? { ...introduce(key, on), box: 0 };
  const box = !ok ? 1 : supported ? Math.max(base.box, 1) : Math.min(base.box + 1, LEARNED_BOX);
  const next: ItemState = {
    key,
    box,
    due: addDays(on, BOX_INTERVAL_DAYS[supported ? 1 : box]),
    seen: base.seen + 1,
    correct: base.correct + (ok ? 1 : 0),
    last: on,
  };
  if (supported) next.sup = ok ? "right" : "wrong";
  return next;
}

export function isDue(s: ItemState, on: DateStr): boolean {
  return s.due <= on;
}
