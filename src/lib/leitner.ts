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

/**
 * A word card looked up in an exercise (tap on a word): it comes back in the word review tomorrow, in
 * its own box. A tap is weak evidence (a check, a tap to hear the word, a tap after the answer), so it
 * costs nothing: tomorrow's answer moves the card on from its box, or sends it to box 1 by the usual
 * rule. Only the due date moves, and only nearer; `seen`, `correct`, `box`, `sup` and `last` stay.
 * `last` is the day of the last answer, and a tap is not one: in a merge, any answer the other device
 * gave after this device's last one wins (a mistake there still sends the card to box 1); against a
 * copy of the same answers, the sooner due date wins, so the lookup survives. A card not in the box
 * yet is put into box 1 (never answered: it yields to an answered copy, src/storage/merge.ts).
 * Returns null when nothing changes (already due by tomorrow, e.g. a second tap the same day). The
 * day's activity is not touched.
 */
export function lookedUp(prev: ItemState | undefined, key: string, on: DateStr): ItemState | null {
  if (!prev) return introduce(key, on);
  const due = addDays(on, BOX_INTERVAL_DAYS[1]);
  if (prev.due <= due) return null;
  return { ...prev, due };
}

export function isDue(s: ItemState, on: DateStr): boolean {
  return s.due <= on;
}
