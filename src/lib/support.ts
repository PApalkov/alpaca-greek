/**
 * "With the rule, then without": the practice step of a lesson shows a short card of the lesson's
 * rule («Правило»). A typed answer (a gap or a translation) given while the card was open (or the
 * full rule was opened) is recorded as supported (`sup` in leitner.ts): it does not move the exercise
 * up and brings it back without the rule. The second try comes twice: a short round «Без правила» at
 * the end of the same lesson, and the rest in the next warm-ups, newest lesson first. Pure functions,
 * tested by scripts/check-support.mjs.
 */
import type { Item } from "../grammar/questions";
import type { DateStr } from "./dates";
import type { ItemState } from "./leitner";

/** The end-of-lesson round takes at most this many supported exercises, and is skipped below the minimum. */
export const ROUND_MAX = 6;
export const ROUND_MIN = 3;
/** Of the warm-up's exercises (WARMUP_ITEMS), at most this many are supported ones waiting for a try without the rule. */
export const WARMUP_SUPPORTED_MAX = 6;

/**
 * Whether an answer can be supported at all: only typed production, a gap (`choice`) or a
 * translation. The card does not help a dictation; tiles, finding the mistake and comprehension
 * questions are recognition. Those are always recorded as usual, card open or not.
 */
export const supportCounts = (item: Item) => item.kind === "choice" || item.kind === "translate";

export interface Candidate {
  item: Item;
  state: ItemState | undefined;
}

/**
 * The «Без правила» round: exercises of this lesson answered with the rule today, the ones answered
 * wrong first, then lesson order (the order given). Deterministic. Fewer than ROUND_MIN: no round.
 */
export function endRoundPick(candidates: Candidate[], on: DateStr): Item[] {
  const open = candidates
    .map((c, order) => ({ ...c, order }))
    .filter((c) => c.state?.sup && c.state.last === on && supportCounts(c.item));
  if (open.length < ROUND_MIN) return [];
  return open
    .sort((a, b) => Number(b.state!.sup === "wrong") - Number(a.state!.sup === "wrong") || a.order - b.order)
    .slice(0, ROUND_MAX)
    .map((c) => c.item);
}

/** Supported ones first by the newest answer (yesterday's lesson before older ones), wrong before right, then box. */
const newestFirst = (a: { state: ItemState }, b: { state: ItemState }) =>
  b.state.last.localeCompare(a.state.last) || Number(b.state.sup === "wrong") - Number(a.state.sup === "wrong") || a.state.box - b.state.box;

/** A real mistake: box 1 after a wrong answer (a first right answer is also box 1, but with correct === seen). */
const isMistake = (s: ItemState) => s.box === 1 && s.correct < s.seen;

/** Among the exercises without a mark: real mistakes first, the newest first; then the lowest boxes, course order. */
const mistakesFirst = (a: { state: ItemState }, b: { state: ItemState }) => {
  const ma = isMistake(a.state);
  const mb = isMistake(b.state);
  if (ma !== mb) return Number(mb) - Number(ma);
  return ma ? b.state.last.localeCompare(a.state.last) : a.state.box - b.state.box;
};

/**
 * The warm-up's exercises out of the due ones (given in course order). Without a mark: real mistakes
 * first (wrong in the round «Без правила», in a dictation, in an earlier warm-up), the newest first,
 * so that a mistake comes back the next day; then the lowest boxes, oldest lesson first. Supported
 * exercises (due the day after the lesson) take at most `supportedMax` places, newest lesson first,
 * so that the second try comes while the lesson is fresh and does not push out the mistakes; when
 * there are not enough others, they take the free places too. Shown in box order.
 */
export function pickWarmup<T>(due: { item: T; state: ItemState }[], limit: number, supportedMax = WARMUP_SUPPORTED_MAX): T[] {
  const byBox = [...due].sort((a, b) => a.state.box - b.state.box);
  const supported = due.filter((d) => d.state.sup).sort(newestFirst);
  const others = due.filter((d) => !d.state.sup).sort(mistakesFirst);
  const nOthers = Math.min(others.length, Math.max(0, limit - Math.min(supportedMax, supported.length)));
  const chosen = new Set([...others.slice(0, nOthers), ...supported.slice(0, Math.max(0, limit - nOthers))]);
  return byBox.filter((d) => chosen.has(d)).map((d) => d.item);
}
