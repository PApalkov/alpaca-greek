# Review: "with support, then without" (rule card, the round «Без подсказки», `sup`)

Independent review of the uncommitted feature, 2026-12-28. Nothing under `src/` or `scripts/` was edited. The driver scripts are `srv_*.mjs` in the session scratchpad (`srv_logic.mjs`, `srv_queue.mjs`, `srv_cards.mjs`, `srv_mergefix.mjs` load the modules through Vite's `ssrLoadModule`; `srv_b1.mjs`, `srv_b2.mjs`, `srv_b3.mjs` drive headless Chrome against `vite preview` of the fresh build). Screenshots are in `srv_shots/` there.

## Verdict

Not ready to commit as it is, but close. **Existing progress is safe**: no path loses, demotes or corrupts a record (section «Progress safety»). Two things should be fixed first:

- **«Остальные — завтра в разминке» is not what happens** (finding 1). The warm-up serves the oldest supported exercises first and gives them 5 places, while a core lesson leaves about 12. Over the written course 3% of them come back the next day, 42% within a week and 18% never.
- **A same-day merge can throw away the later answer** (finding 2): a wrong answer with the card on one device loses to an earlier right answer without it.

Findings 3–5 (cards that show the wrong table, the fold state, the word «подсказка» used for two things) are worth doing in the same pass. The rest is small.

## What was run

| Check | Result |
|---|---|
| `typecheck`, `test:support`, `test:merge`, `test:answers` (615), `test:drills` (1649), `validate:program`, `build` | all pass; the validator's only warning is the old one (e4-l19 role-play length) |
| `npm run smoke` (all epochs) | all 100 lessons open without errors |
| `answer()` from a new card and from every box, supported and not | an unsupported answer is identical to the old rule; a supported right answer never lowers a box |
| `mergeBackups`, 200 000 random triples, with `sup` | pairs: 0 non-commutative, 0 non-idempotent. Triples: 4.6% depend on the order, but so do 6.4% without any `sup` (counters take the larger value), so this is not new |
| Detection in the browser (e1-l05, 6 scripted cases) | all as designed: folded mid-exercise still counts; opened and closed during the previous feedback does not leak into the next exercise; the sheet counts only for the exercise on screen |
| The round in the browser | 5 picked, left by ✕ after one answer, came back to the writing step and then a round of the 4 left; nothing recorded twice; with fewer than 3 the round is skipped |
| Queue simulation, 100 lessons, one a day, every first answer with the card | see finding 1 |
| The card of all 64 practice steps | see finding 3 |
| Contrast (computed) | dark 7.6–15.2, light 5.1–16.0: fine |

## Progress safety

- **Records without `sup`** behave exactly as before: `answer(..., supported = false)` gives the old result for a new card and for boxes 1–6, right and wrong, and writes no `sup` key. `pickWarmup` without any `sup` is the old choice.
- **`sup` is written from one place only**: the lesson's practice step (`LessonPlayer.tsx:158–165`, the only `support=`). Word cards (`w:`), the grammar drills, «Мои ошибки», the warm-up and the exam never pass it, so they never write it; the warm-up and the round clear it.
- **A new exercise answered right with the card** gets box 1, due tomorrow: the same box and date as before the change. The only difference is the mark.
- **Re-doing a finished lesson with the card open**: box kept, due pulled to tomorrow, also for a learned exercise (box 6, was due in 60 days). The next answer without the card moves it up as usual (box 4 → 5; box 6 stays, due in 60 days again). Nothing is lost; see question 5.
- **The exam** does not use `Session` or `answer`.
- **The lesson is marked done** on the finish screen as before, with or without the round.

## Findings

### 1. ERROR (scheduling): the rest does not come back tomorrow, and the queue grows without bound

`pickWarmup` (`src/lib/support.ts:59–67`) sorts by box and keeps course order, so among supported exercises the **oldest lessons go first**, and they get 5 of the 8 places. Lesson exercises are reviewed nowhere else (`LESSON_ITEMS` is read only by the warm-up).

Arithmetic: a core lesson has 18 supportable exercises (median), the round clears 6, 12 are carried. One lesson a day with 12 added and 5 served is +7 a day: the leftovers of lesson N wait behind 7·(N−1) older ones, about 1.4·(N−1) days, so lesson 20's wait four weeks. On the real course 38 of 100 lessons have no card, so the average is 7.9 carried a day against 5.

Simulated over the 100 written lessons, one a day, all answers right (`srv_queue.mjs`):

| Variant | Next day | Within 3 days | Within 7 | Most waiting | Never seen |
|---|---|---|---|---|---|
| As built: oldest first, 5 of 8 | 3% | 14% | 42% | 302 | 142 of 790 |
| Oldest first, 8 of 8 | 23% | 80% | 96% | 47 | 0 |
| Newest first, 5 of 8 | 40% | 58% | 65% | 302 | 142 |
| Newest first, 6 of 8 | 48% | 65% | 77% | 206 | 14 |
| Newest first, 8 of 8 | 64% | 81% | 95% | 47 | 0 |
| **Typed kinds only, newest first, 6 of 8** | **81%** | 92% | 100% | 17 | 0 |
| Typed kinds only, newest first, 8 of 8 | 94% | 99% | 100% | 15 | 0 |

So three texts are untrue: the round's summary («остальные с подсказкой — в разминке»), the finish screen («с завтрашнего дня они вернутся в разминке») and the test script's own line («3 days with no other lesson»). A try without the rule that comes three weeks later is also no longer the second half of the pair.

**Fix, smallest that makes the statement true:**

1. In `pickWarmup`, order supported exercises by `last` descending (yesterday's lesson first), wrong ones before right ones, then box.
2. Count as supported only the typed kinds, `gap` and `translate` (`supportCounts`, `src/lib/support.ts:22`). The card does not help a dictation, and tiles and «найди ошибку» are recognition. This takes the carried set from 12 to about 7 a lesson (13 typed, 6 in the round).
3. Raise `WARMUP_SUPPORTED_MAX` to 6.
4. Say «в ближайших разминках», not «завтра», in both texts.

Add a test that the day after a lesson the warm-up contains that lesson's exercises.

### 2. ERROR (merge): the same-day rule discards a later wrong answer

`fresher` (`src/storage/merge.ts:32–39`) lets the copy without `sup` win on the same day before the counters are looked at.

Timeline: the phone answers X right without the card in the morning (box 3, seen 5) and exports. The Mac imports the file, then the learner re-does the lesson with the card and gets X wrong (box 1, `sup: "wrong"`, seen 6). Either device then merges the other:

| | Result |
|---|---|
| Actual | box 3, due in 4 days, seen 6, no mark |
| Expected | box 1, due tomorrow, `sup: "wrong"` (the Mac's copy descends from the phone's and is later) |

Before the change the counters decided this correctly. A later supported **right** answer losing the same way is harmless (it would not have moved the box).

**Fix.** Only a supported right answer should yield; a supported wrong one is a mistake like any other and competes on the counters:

```ts
const cautious = (s: ItemState) => (s.sup === "right" ? 0 : 1);
if (cautious(a) !== cautious(b)) return cautious(b) > cautious(a);
```

in place of line 34, and the last line becomes `return !!a.sup !== !!b.sup && !b.sup;`. Tried outside the app (`srv_mergefix.mjs`): the timeline above gives box 1 with the mark; the three cases of `check-merge.mjs` (`g:a`, `g:b`, `g:c`) still hold; over a grid of states the order is antisymmetric and has no cycles. Add the timeline to `check-merge.mjs`.

Otherwise the merge is sound: a later date wins with its mark, an old backup without `sup` merges as before, an old app that imports a new file simply drops the mark at the next answer, and `parseBackup` passes `sup` through.

### 3. TEACHING: 11 cards show a table that does not cover their exercises, 3 are too long

The card takes the first table that is not an aside, and only paragraphs of 150 characters or fewer; in 26 lessons the rule's opening paragraph is longer and is dropped.

| Lesson | What the card shows | What the exercises need |
|---|---|---|
| e4-l13 | ordinals 1–5, **no line at all** | 5 of 22 are ordinals; the dates (στις, την πρώτη, Μαρτίου, Μαΐου, Οκτωβρίου) are in the hidden month table and the dropped paragraph |
| e4-l16 | masculine nouns only | mostly neuter and feminine (δέματα, γράμματα, προσκλήσεις, η έξοδος); two tables hidden |
| e5-l01, l02, l03, l06, l07, l12, l16 | present → aorist «я» list | other persons (δούλεψε, παίξαμε, ξόδεψες, έπαιξαν); the table by person is hidden |
| e4-l02 | «μου αρέσει να» | 5 exercises on προτιμώ / οδηγώ / τηλεφωνώ by person; that table is hidden |
| e3-l07 | weather phrases | seasons (τον χειμώνα, την άνοιξη) are in the hidden second table; months are covered by a line |
| e3-l06 | 7 prepositions, long cells | fits, but 1.5 rows are visible at a time (808 px of content in a 152 px window) |
| e1-l01 | the whole alphabet, 24 rows, plus 9 digraphs | too long: 1334 px in a 152 px window; the digraph table alone would serve |
| e3-l01 | 23 rows | 799 px in the same window |

No card is empty and none shows an aside. **Fix:** an optional `card: true` on the table that should be shown (an added optional field moves no index), preferred by `ruleCard` over the first table; when a card has no short line, cut the first paragraph at its first sentence instead of showing nothing.

**Answers readable straight from the card.** Normal for a paradigm, and the price of support, but in these steps half or more of the gaps are a cell of the table: e1-l01 (14 of 16 exercises), e1-l13 (8 of 8 gaps), e1-l03 (7 of 15), e1-l04 (7 of 13), e1-l11 (9 of 20), e1-l12 (9 of 19, three of them whole sentences from the «Пример» column), e3-l12 (8 of 18), e1-l07 (6 of 14), e3-l11 (6 of 21). Whole sentences that stand in the card and are also the answer of an exercise: e1-l03 «Είμαι από τη Ρωσία.», e1-l05 «Θέλω ένα τσάι.», e1-l07 «Δεν καταλαβαίνω.», e1-l12 «Πώς είσαι;», «Πότε δουλεύεις;», «Γιατί μαθαίνεις ελληνικά;», e2-l01 «Τι ώρα είναι;», «Δώδεκα παρά πέντε.», e2-l16 «Η Μαρία δεν θα είναι μαζί μας.», e4-l11 «Το μαγαζί που είναι στη γωνία είναι μικρό.» These ten are worth changing in the exercise or the example.

### 4. UX: the card opens again in every lesson, so the first exercise is always supported

`useRuleCard` lives in `LessonPlayer` (`RuleCard.tsx:16–38`): the fold state is kept between exercises and steps, but leaving and re-entering the lesson, or opening the next one, opens the card again. A learner who folds it first thing still has exercise 1 recorded as supported (open at `begin`). In the browser: folded at once, 17 answers, one `sup`. Re-entering also restarts the practice step from exercise 1 (old behaviour), now with the card open, so answers given earlier without it are answered again with it.

**Fix:** keep the fold state per device with `deviceSetting` in `src/lib/settings.ts` (localStorage, not the progress store). A learner who never folds sees no difference.

### 5. UX (wording): «подсказка» already means something else, and three lines are untrue

- The practice step already has a hint: «Показать варианты», answered with «Верно, но с подсказкой — повторим ещё» (`Session.tsx:190`). The new line «Верно, с подсказкой — повторим без неё» (`:194`) differs by one word and means the card. In the round called «Без подсказки» the button «Показать варианты» is still there. Call the card what its button calls it: kicker «Правило», «С открытым правилом ответ повторим потом без него», «Верно, с правилом перед глазами — повторим без него», the round «Без правила».
- After a practice step done entirely with the card and without mistakes, the summary says «Без ошибок. Эти задания вернутся позже, когда начнут забываться» (`Session.tsx:118`; the practice step passes no `summaryNote`). They come back in ten minutes and tomorrow. Pass a note: «Без ошибок, но с правилом перед глазами: часть заданий повторим в конце урока без него».
- The finish screen says «С подсказкой решено N заданий» (`LessonPlayer.tsx:277`), but N is what is still waiting after the round, not what was solved (18 solved, 12 shown). Say «Ещё N заданий ждут попытки без правила: они придут в ближайших разминках».
- «Сейчас повторять нечего … когда их хотя бы три» reads as a rule of a game. «Сегодня без правила повторять нечего» is enough.

### 6. TEACHING: the card stands above a listening step (e1-l10, step 4)

The second practice step of e1-l10 is listening comprehension: 5 `choose` questions and 2 dictations. The summary table of lessons 1–9 sits above «Прослушать текст», pushes the options down and marks the two dictations as supported. **Fix:** no card when the practice step has no `gap` or `translate` (or, with fix 1.2, when nothing in it can be supported).

### 7. UX: the open card on a phone

- The body is a fixed 152 px window (`.rule-card-scroll`, `max-height: 9.5rem`): three or four rows. Enough for 3–6-row tables, not for the long ones in finding 3.
- Tables of five columns are cut on the right and scroll sideways inside that window: e4-l16 (378 px in 318), e4-l17 (431 px).
- With the card open the title is cut on a 390 px screen in every lesson measured except e1-l10, even at 24 characters («Все типы существительн…»), because «Правило» takes the room. Let the open title wrap to two lines.
- The card is not sticky. On a long exercise the page scrolls and the card leaves the screen while still counting as open. This errs on the safe side (more repeats), and fix 1.2 removes most such exercises. On iOS the keyboard scrolls the page the same way; not tested here.

### 8. ENGINEERING: the round in the step menu

- After «Сделать перерыв» on the round's summary the lesson resumes at the role-play, correctly, but the menu shows «Без подсказки» as not done (`done` is rebuilt from step indexes, `LessonPlayer.tsx:85`). Mark the round done on resume when `resumeAt` is past it.
- When the round is skipped the counter goes from «Шаги 5/7» to «7/7» and the round gets a tick. The total is stable, which matters more; acceptable.
- A lesson that crosses midnight between practice and the round gets no round (`last === today()`); the exercises go to the warm-up. Acceptable.
- Leaving by ✕ mid-round returns to the writing step, then to a round of what is left: correct.
- Every lesson with a card ends with a `speak` step, so the «round last» branch is not reached by today's content.

### 9. MINOR

- `.rule-card-scroll` is focusable (`tabIndex={0}`) with an `aria-label` but no role: add `role="region"`. Tab order is sound (✕, Шаги, toggle, Правило, card body, input); the input keeps `autoFocus`, so typing never starts in the card.
- `parseBackup` accepts any value of `sup`; anything but `"right"` and `"wrong"` should be dropped.
- `check-support.mjs` tests the pick functions but not the order among supported exercises of different lessons, which is where finding 1 lives.
- React: `begin` runs in `useLayoutEffect` on `[pos]`; with StrictMode's double call it is idempotent. No ref is read before it is set: the `Session` of a practice step mounts with the tracker already built.

## The author's five questions

1. **Warm-up size, all 8 places.** Keep the warm-up at 8; a longer one delays the lesson. Do not give all 8 unconditionally: mistakes made without the card are the most useful repeats and need their places. Do fix 1: newest first, typed kinds only, 6 of 8. That gives 81% next day and nothing left behind.
2. **The round after the writing step or right after practice.** After the writing step, as built. Right after practice the answers are still in working memory and the round proves nothing; the writing step is a 5–10 minute gap that also uses the rule freely.
3. **The card in the review lesson e1-l10.** Keep it on step 2: a summary table is what a review needs, and only 1 of its 21 answers is in it. Remove it from the listening step (finding 6).
4. **Comprehension questions never supported.** Right. Extend the same reasoning to dictation, tiles and «найди ошибку» (fix 1.2).
5. **A same-day redo sets learned exercises back to due tomorrow.** Acceptable and consistent with what the card says, and the box is kept. But it puts up to 18 exercises the learner already knows into the warm-up queue, where they compete with new material. Cheaper: when the exercise is already in box 3 or higher, record a supported right answer as a no-op for scheduling (keep `box` and `due`, raise the counters, no `sup`). The second try exists for new material.

## What was applied

Applied on 2026-12-28 after checking each claim against the code and the lessons. Only the optional `card: true` field was added to `src/program/epoch*.ts` (5 tables); with it stripped the epoch files are byte-identical to before. No lesson, step or exercise moved.

| Finding | Verdict | What was done |
|---|---|---|
| 1. The next-day promise | applied | `supportCounts` is true only for `choice` (gap) and `translate`; dictation, tiles, «найди ошибку» and comprehension are recorded as ordinary answers even with the card open. `pickWarmup` orders supported exercises by `last` descending, wrong before right, then box; `WARMUP_SUPPORTED_MAX` = 6 of 8, and when there are fewer other due exercises the supported ones take the free places. The review's simulation (`srv_queue.mjs` → `sfx_queue.mjs` with the final functions): **448 carried, 81% the next day, 92% within 3 days, 100% within 7, at most 17 waiting, 0 never seen** (same at 85% right). The same simulation now runs inside `npm run test:support` and fails if anything is left waiting or fewer than 75% come back the next day. Texts: «в ближайших разминках» instead of «завтра»; the practice summary after a run without mistakes but with the rule says so (`summaryNote.supported`); the finish screen names what it counts («Ещё N заданий ждут попытки без правила — в ближайших разминках»: the exercises still marked after the round); the round's summary says how many are left, with number agreement. The «3 days» line in `check-support.mjs` is replaced by the simulation's numbers. New test: the day after e1-l05 (with an older backlog and other due exercises), the warm-up holds 6 of the lesson's exercises the round left. |
| 2. Merge | applied | `fresher`: on the same day only a supported RIGHT answer yields (`weight`); a supported wrong one competes on the counters; a full tie goes to the copy without a mark. One addition, needed by the redo rule (7 below): when last, weight, seen and box are equal but the due dates differ, the sooner date wins. `check-merge.mjs` has the review's timeline and its mirror (both devices, both directions: box 1, due tomorrow, `sup: "wrong"`), a supported right redo that yields, and two random proofs: 200 000 two-device histories built with the real `answer` (redo rule included) and 200 000 pairs of arbitrary states: 0 not commutative, 0 not idempotent in both. `parseBackup` drops a `sup` that is neither "right" nor "wrong". |
| 3. Card content | applied, partly adapted | `card: true` on a table picks the card's table (wins over `aside` for the card only; the validator allows it only on a table, at most one per step). Set after reading each lesson's exercises: **e4-l13** months table (dates: στις + genitive, την πρώτη; the ordinals are in the first line), **e4-l16** neuter table (δέματα, γράμματα, ασανσέρ; four columns instead of five; the line «Типичная ошибка: ο είσοδος…» now fills the second place), **e5-l01** aorist by person (endings and the stress shift: έκανες, ψωνίσαμε, φτάσαμε; the endings line stays), **e4-l02** προτιμώ / οδηγώ by person (6 exercises), **e3-l06** «Πώς πας;» (the step's exercises are about transport; the seven-row preposition table with long cells went to the full rule). **Kept the first table** where the review's claim did not hold: e5-l02 (the list shows the consonant rule φ/β/π/ευ → ψ, γ/χ/κ → ξ, which is the lesson; the by-person table has two verbs), e5-l03, e5-l06, e5-l12, e5-l16 (irregular or -θηκα stems that cannot be derived; the by-person tables cover 1 to 4 of the 8–9 verbs, and the endings are e5-l01's), e5-l07 (the -ησα list serves 7 of 13 typed exercises, the -ασα table 3), e3-l07 (the weather table serves 7 typed exercises — καιρό, βρέχει, φυσάει, κρύο, βαθμούς and two translations — the seasons table 4). Long rule paragraphs: the first paragraph is shown by its first sentence; a long paragraph's first sentence (at least 40 characters) also fills a place left empty (e4-l13 now shows the date rule). Long tables: at most 12 rows (`CARD_ROWS`; a table only one or two rows longer is shown whole, so the 13-row tables of e3-l02 and e5-l02 never lose a row), then a button «Ещё N строк — открыть правило целиком» that opens the full rule (and counts as opening it): **e1-l01** alphabet (12 of 24) and **e3-l01** genitive (12 of 20). Wide tables: cells of 4–5-column tables are tighter; a table still wider than the card scrolls sideways inside it, with a shaded right edge and the line «Таблица шире экрана: листай её вбок →» above it (measured on the table's own wrapper): at 390 px only **e4-l16** (344 px in 318) and **e4-l17** (351 in 318); every other card fits (e4-l13 is 1 px over, invisible). The ten answers that stand verbatim in the card are **not changed**: that needs exercise or example edits, outside this pass; listed in CLAUDE.md for the owner. All 63 cards as shown: `sfx_cards.txt` in the session scratchpad. |
| 4. Fold state | applied | `useRuleCardOpen` in `src/lib/settings.ts` (`deviceSetting`, key `alpaca.ruleCard`, values open / folded, beside `alpaca.keypad` and `alpaca.sidebar`): localStorage only, not in the progress store, the backup or the merge. A first-time learner sees the card open (folded on a screen under 560 px, as before). Checked in the browser: folded survives a reload and a new lesson; the progress store's meta holds only `course`. Restarting a practice step from exercise 1 on re-entry is the old behaviour and stays. |
| 5. Wording | applied | «Подсказка» now means only «Показать варианты». The card: kicker «Правило», button «Целиком» (aria-label «Правило целиком»), note «С открытым правилом ответ повторим потом без него», feedback «Верно, с правилом перед глазами — повторим без него». The round: «Без правила» (step menu and label), note «Теперь без правила. Те же задания, но правило уже не перед глазами», empty round «Сегодня без правила повторять нечего». Summaries and finish as in finding 1. README and CLAUDE.md updated. **«Показать варианты» in the round: hidden** (`noOptions`): the round checks recall without support; «Не знаю» shows the answer and the rule's «Открыть». In the warm-up it stays (a hinted answer is recorded as not known, so it cannot fake a success). |
| 6. Card above a listening step | applied | `ruleCard` returns no card for a practice step with no gap and no translation: e1-l10 step 4 has none now, step 2 keeps its card (question 3). |
| 7. The card on a phone | applied / decided | The open title wraps to two lines (clamped). The scroll window is `min(15rem, 32dvh)` (240 px on a 390×844 phone, about eight rows; 5.5rem with the keyboard open, as before). **Not sticky; counted only while visible:** a sticky card plus the sticky top bar would leave too little room for a three-line prompt, the field and the buttons with the iOS keyboard open (at 390×544 the e4-l13 prompt alone is 230 px), and iOS positions sticky elements against the layout viewport, which the keyboard scrolls. Instead an `IntersectionObserver` (below the sticky top bar) tells the tracker whether the card's body is at least partly on screen: an exercise counts as supported if the card was open and visible at any moment while it was shown (or the full rule was opened). Checked in the browser: an exercise begun with the card scrolled under the top bar and answered right gets plain «Верно». |
| 8. Round in the step menu | applied | Resuming marks every step and the round before the resume point done, so after «Сделать перерыв» on the round's summary the menu shows «Без правила» ticked (checked in the browser). Also: a break taken on the step just before the round now comes back to the round (`resume.round` in the course meta), instead of skipping it; if the round has nothing left by then, the lesson resumes after it. The other notes (counter jump when the round is skipped, crossing midnight, ✕ mid-round) stay as the review accepted them. |
| 9. Minor | applied | `role="region"` on the card's scroll area; `parseBackup` filters `sup`; `check-support.mjs` tests the order across lessons (newest first, wrong first) and the day after a lesson. |
| Q2, Q3 | kept as built | The round stays after the writing step; e1-l10 keeps the card on its first practice step. |
| Q5. Redo of a learned exercise | applied | From box 3 (`SUPPORT_KEEP_BOX`) a supported right answer only counts: box and due kept, `seen` and `correct` raised, `last` set, no `sup` (an old mark is dropped). A supported wrong answer is a mistake as always (box 1, `sup: "wrong"`). Tests for boxes 3–6. |

Checks after the change: `typecheck`, `validate:program` (only the old e4-l19 warning), `test:answers` (615), `test:merge`, `test:drills` (1649), `test:support`, `build`, `smoke` (all 100 lessons) pass. Browser (headless Chrome, `vite preview` of the build, storage and service worker cleared): e1-l05 at 390×844 with the card open through practice, the round and the finish; the clock moved a day forward, the next lesson's warm-up held all 6 exercises the round left; cards of e1-l01, e3-l06, e4-l13, e4-l16, e4-l17, e5-l02 at 390×844 and 390×544; no console errors. Screenshots: `sfx_shots/` in the session scratchpad.

## Verification of the fixes

Second pass by the reviewer, 2026-12-28, on the code after «What was applied». Nothing under `src/` or `scripts/` was edited. Scripts: `sv2_*.mjs` in the session scratchpad (`sv2_queue*.mjs` the queue, `sv2_merge.mjs` and `sv2_merge2.mjs` the merge against the committed baseline, `sv2_b1.mjs` and `sv2_b2.mjs` headless Chrome on the fresh build, `sv2_ex.mjs` and `sv2_lines.mjs` the cards).

### Verdict

**Not ready to commit yet: two one-line fixes first (S1, S2), and S3 with them.** Existing progress is still safe. Both original ERRORs are fixed as far as they were stated; S1 is what is left of the first one, S2 is new and comes from the redo rule.

### What was run

| Check | Result |
|---|---|
| `typecheck`, `test:support`, `test:merge`, `test:answers` (615), `test:drills` (1649), `validate:program`, `build`, `smoke` | all pass; the validator's only warning is the old e4-l19 one; all 100 lessons open |
| **ERROR 1**, queue simulation on the final `pickWarmup` | **confirmed**: 448 carried, 81% the next day, 92% within 3 days, 100% within 7, at most 17 waiting, 0 never seen; the same at 85% right. Over all 1961 exercises only `choice` (gap) and `translate` can get `sup`; `listen`, `build`, `spot`, `choose` never |
| **ERROR 2**, the timeline and its mirror through `mergeBackups` | **confirmed**: both directions give box 1, due tomorrow, `sup: "wrong"`, seen 6 |
| Random histories with the real `answer` | 300 000 two-device pairs (60 269 ending in a redo): 0 not commutative, 0 not idempotent; the suite's own 200 000 + 200 000: 0 and 0 |
| The due tie-break | reached 84 times in 300 000 histories, always with a redo on one side; it never drops a wrong answer (a wrong answer is box 1 with the soonest possible date) |
| Three devices, 200 000 triples | the order of merging changes box, due or `sup` in 1.6% of triples; 0.7% on the committed baseline and 0.7% now when no answer is given with the rule. Same cause as before (counters take the larger value), now with one more rule ahead of them. Not a blocker; two devices are exact |
| Old records | 200 000 histories without `sup`: `answer` and `mergeBackups` give the committed baseline's result every time |
| `parseBackup` | `"maybe"`, `""`, `null`, `0`, `true`, an object and `"RIGHT"` are dropped; `"right"` and `"wrong"` pass |
| `resume.round` | it is in `meta.course`, so it is exported and taken from the file when this device has no resume point of its own. In the browser: flag with nothing answered today → the lesson opens at the role-play with «Без правила» ticked; with four marks of today → at the round; with marks of yesterday → at the role-play. Never an empty round, and the finish is always reachable. A lesson done on this device drops the flag |
| Visibility rule in the browser | without `IntersectionObserver` the card counts whenever it is open (the behaviour before the rule), no errors; a fresh device at 390×500 starts folded, stores nothing until the toggle is used, and the first answer is plain «Верно»; an exercise begun with the card out of view counts once the card is scrolled back in. One fault: S4 |
| Epoch files against the backup | the only difference is five lines `card: true` |
| Number agreement (`plural`) | 1 задание ждёт / решённое / придёт, 2 задания ждут / решённых / придут, 5 and 11 заданий, 21 задание, 22 задания: all correct |

### New findings

**S1. ERROR (scheduling, and a text that is not true): a mistake made without the rule goes to the slow queue.**
A wrong answer in the round «Без правила» (or in the warm-up, on an exercise that was waiting) is recorded without a mark: box 1, no `sup`. From then on it is one of the «others», which get 2 of the 8 places, oldest lesson first, together with every new exercise answered right (a first right answer is also box 1).
- Input: the written course, a lesson a day, 85% right (`sv2_queue5.mjs`).
- Actual: of 55 mistakes made in the round, 0% come back the next day, 7% within a week, about half never. The round's summary says «Ошибки придут в ближайших разминках». Of all mistakes made without the rule (352: dictation, tiles, the round, the warm-up) 20% come back the next day and 24% within a week; before the feature it was 32% and 36%. An exercise failed in the round returns later than one the round never asked (81% the next day).
- Expected: a mistake comes back the next day or the day after, as the text says.
- Fix (tried in the simulation): in `pickWarmup`, among the exercises without a mark put real mistakes first, newest first: `box === 1 && correct < seen` (a first right answer has `correct === seen`). Result: round mistakes 58% the next day, 87% within a week, 0 never; all mistakes without the rule 74% and 91%; the row for supported exercises stays 81 / 92 / 100. The test «without `sup` the warm-up is unchanged» then needs the same ordering in its expected value. Keeping the mark on a wrong answer instead gives 100% for round mistakes but takes the supported row down to 58% the next day, so it is the worse trade.

**S2. ERROR (merge): a redo with the rule erases a mistake made on the other device.**
The redo rule sets `last` and raises `seen` but keeps box and due, and writes no mark, so the record looks like a full answer of that day and cannot yield.
- Timeline: both devices hold X in box 5, due in 9 days, seen 6. Device B answers X wrong without the rule on day D−1 or on day D (box 1, seen 7). Device A, not synced, does the lesson again with the rule on day D and gets X right (box 5, old due date, seen 7, `last` D). Either device merges the other.
- Actual: box 5, the old due date (for box 6 up to two months away), seen 7. The mistake is gone. Same for boxes 3–6, and for a mistake made with the rule (`sup: "wrong"`). In random histories: a wrong last answer against a redo of the same day lost 2194 of 3228 times, against a redo of a later day 4197 of 4197.
- Expected: box 1, due the day after the mistake. Below box 3 this already works: the right answer with the rule carries `sup: "right"` and yields on the same day.
- Fix (tried, `sv2_merge2.mjs`): a redo of a known exercise does not touch the card at all: `if (supported && ok && prev && prev.box >= SUPPORT_KEEP_BOX) return prev;`. The day's activity is counted separately, so the answer still shows in the statistics. All five timelines then keep the mistake, 300 000 pairs stay commutative and idempotent. Keeping the counters and dropping only `last` is not enough: with equal `seen` the higher box wins. Add the timeline to `check-merge.mjs`; the test for boxes 3–6 in `check-support.mjs` changes to «unchanged».

**S3. UX (a text that is not true): the redo still says «повторим без него».**
- Input: e5-l02, exercises 0–3 in box 4, the card open, four right answers (`sv2_b2.mjs`).
- Actual: four times «Верно, с правилом перед глазами — повторим без него», then the summary «…эти задания повторим без него — в конце урока или в ближайших разминках». The records keep box 4 and their date; nothing is repeated and there is no round.
- Expected: plain «Верно», and the ordinary summary.
- Fix: `Session` asks the same condition as `answer` (export it from `leitner.ts`, e.g. `keepsKnown(prev, ok)`) and does not set `supported` on the result, nor count it, when it holds.

**S4. ENGINEERING: the first exercise of a practice step counts as supported with the card out of view.**
`visible` starts as `true` and `begin` runs before the observer's first callback; a later «not visible» does not take `used` back.
- Input: 390×544, the card chosen open, e5-l02 practice (`sv2_b1.mjs`). The input's autofocus scrolls the page before the first paint: the card's body is at −86…14 px under a 100 px top bar.
- Actual: exercise 0 «Верно, с правилом перед глазами — повторим без него», `sup: "right"`. Exercise 1, in the same position, plain «Верно».
- Expected: both plain.
- Fix: `begin` measures instead of trusting the last callback: the hook keeps the body element, and `used = open && rect.bottom > barBottom && rect.top < innerHeight` (the autofocus has already scrolled when the layout effect runs). The observer then only adds later sightings.
- Not testable here: on iOS the keyboard may move the visual viewport without scrolling the page; the observer would then still report the card as visible. That errs towards one more repeat. Worth one look on the phone.

**S5. TEACHING: three cards point away from answers of their own step.**
- e4-l16: the second line is «Типичная ошибка: ο είσοδος, ο έξοδος — по окончанию -ος кажется, что это мужской род.», cut before «Правильно: η είσοδος, η έξοδος». The only Greek forms on the card are the wrong ones, and exercise 1 asks for that article (`___ έξοδος` → Η).
- e5-l12: the card shows only -ηκα; three of the ten typed answers are the exceptions of the lesson's title (Κάθισα, έγινε, καθίσαμε). The sentence «Три глагола на -μαι, у которых аорист «обычный»…» is 140 characters and fits, but loses its place to «Типичная ошибка…».
- e5-l07: the card shows only -ησα; gaps 2 and 3 are ξέχασα and γέλασαν (-ασα, the second table).
- Fix: (a) cut a long paragraph to as many leading sentences as fit `CARD_LINE`, not to one: e4-l16 gets «Правильно: η είσοδος, η έξοδος» (117 characters), and ten other cut lines get their second half (e5-l11 «Три «не». δεν — перед глаголом: Δεν ξέρω.» now names one of the three). (b) allow `card: true` on a paragraph, as on a table, to choose the line: mark the «Три глагола…» paragraph in e5-l12; e5-l07 needs one new short paragraph after its second table («Меньшая часть — на -ασα / -εσα: ξέχασα, γέλασα, πέρασα, φόρεσα, μπόρεσα»), marked the same way.

**S6. TEACHING (minor): the 12-row cut drops rows the exercises ask for.**
- e1-l01 keeps Α–Μ: gaps 6 and 7 are ψ and ξ, and the four «вывеска» exercises need ν, ρ, σ / ς, τ, φ. The digraph table below is whole and serves ου, μπ, ντ, τσ.
- e3-l01 keeps the masculine and feminine rows and drops every neuter one: gap 4 is του παιδιού.
- The button «Ещё N строк — открыть правило целиком» is one tap away and counts as support, so this can wait. If done: an optional list of row indexes on the table for the card.

**S7. MINOR (wording).**
- «С открытым правилом ответ повторим потом без него»: one repeats an exercise, not an answer. «Решишь с открытым правилом — задание повторим без него».
- «Ошибки — тоже в ближайших разминках. Ещё N заданий…»: «тоже» comes before what it refers to. «Ошибки и ещё N заданий, решённых с правилом, придут в ближайших разминках».
- Everything else reads naturally; «правило» and «подсказка» are never mixed (the only «подсказка» left is «Верно, но с подсказкой — повторим ещё» for «Показать варианты»).

### The seven tables that were kept, and the five `card: true`

| Lesson | Verdict | Why |
|---|---|---|
| e5-l02 | accept | the list gives the stem of all 11 aorist answers; the table by person has two verbs |
| e5-l03 | accept | all 11 answers have their stem in the list; the table by person would give 7 of them word for word and nothing for βγήκαν, μπήκαμε, μείναμε, πέρασες |
| e5-l06 | accept | the same: all 12 stems in the list; the other table lacks πήρα, βρήκα, έμαθα, κατάλαβα |
| e5-l07 | accept the table, add a line | 7 answers from the first table, 3 from the second: see S5 |
| e5-l12 | accept the table, change the second line | see S5 |
| e5-l16 | accept | all 9 stems in the list; the other table has two verbs |
| e3-l07 | accept | weather serves 7 answers and the months line 2; the seasons 4, and «τον χειμώνα» stands in two prompts |
| e4-l13, e4-l02, e5-l01, e3-l06 (`card: true`) | accept | each serves more answers of its step than the first table did |
| e4-l16 (`card: true`) | accept, with S5 | neuter and feminine serve about seven answers each; the feminine -ος words come back with the fixed line |
| e4-l16, e4-l17 (sideways) | accept | the shaded edge and the line above the table show that it scrolls; 26 and 33 px are hidden |

### S1–S7: what was applied

Applied on 2026-12-28. In `src/program/epoch*.ts` only three optional `card: true` fields on paragraphs (e4-l16, e5-l12, e5-l07) and one paragraph appended at the end of e5-l07's grammar step; no lesson, step or exercise moved. Scripts: `s7_*.mjs` in the session scratchpad.

| Finding | What was done | Evidence |
|---|---|---|
| S1 | `pickWarmup`: among the exercises without a mark, real mistakes (`box === 1 && correct < seen`) come first, the newest first (`last` descending, then course order); then the lowest boxes, course order, as before. Supported ones keep their 6 places. Shown in box order, as before. | Simulation (`s7_queue.mjs`, the reviewer's `sv2_queue5.mjs` on the final code, 85% right, a lesson a day): supported 448 carried, 81% the next day, 92% within 3 days, 100% within 7, at most 17 waiting, 0 never; round mistakes 55, 58% the next day, 87% within a week, 0 never (before: 0%, 7%, about half never); all mistakes without the rule 352, 74% the next day, 85% within 3 days, 91% within a week (before: 20% and 24%). The 2 mistakes «never seen again» (1%) are made in the warm-up of the last simulated day. `check-support.mjs`: the old test «unchanged without `sup`» now states the new order (four mistakes before six first right answers, yesterday's before older ones, box order when there is no mistake), and a new test: e1-l05 with one wrong answer in the round, an older backlog and older mistakes: the next day's warm-up holds the round's mistake |
| S2 | `answer`: a right answer with the rule on a known exercise (`keepsKnown(prev, ok)`: box ≥ 3) returns `prev` untouched; the day's activity still counts it (`progress.tsx`). The due tie-break in `merge.ts` stays (it keeps arbitrary files commutative); its comment no longer names the redo. | `check-merge.mjs`: boxes 3–6, B wrong without the rule on D−1, on D, with the rule on D, against A's redo on D, both directions: box 1, due the day after the mistake, B's mark, seen 7. The suite's 200 000 histories and 200 000 arbitrary pairs: 0 and 0. The reviewer's `sv2_merge2.mjs` on the final code: 300 000 pairs, 0 not commutative, 0 not idempotent, identical to its «fix» variant; `s7_merge.mjs`: of 11 416 cases where a device's last step is a known redo and the other's a mistake, 0 are lost to the redo (2875 lose to a real answer of the same or a later day on that device) |
| S3 | `Session` asks `keepsKnown` with the progress record: such an answer is still passed to `answer` as given with the rule (so it is not moved up), but is not marked `supported`, not counted for the summary note, and shows plain «Верно». | Browser: e1-l05 done again the next day with exercises 0 and 1 in box 4: «Верно», «Верно», then «Верно, с правилом перед глазами — повторим без него» for 2 and 3; the records of 0 and 1 are unchanged (box 4, due 2027-01-20, seen 4) |
| S4 | The tracker measures the card's body, but not in `begin`: `GreekInput` focuses in a passive effect, after the layout effect that calls `begin`, so at `begin` the page has not scrolled yet (the reviewer's premise did not hold; measuring there changed nothing). `begin` clears `used` and measures two animation frames later (body below the top bar and above the bottom of the window); the observer adds later sightings. | Headless Chrome, 390×544, card chosen open, e5-l02 (`s7_b4.mjs`, `s7_b1.mjs`): before (build with the old `begin`), exercise 0 «Верно, с правилом перед глазами — повторим без него», `sup: "right"`; after, plain «Верно», no `sup` (body at −86…14 under a 100 px bar). Cases A2, D, E, C and B of `sv2_b1.mjs` give the same as before (in D the input's focus scrolls the card back into view, so it counts). On a touch device the input is not focused automatically, so this case does not arise on the iPhone |
| S5 | (a) A long paragraph shows as many leading sentences as fit 150 characters (`leadingSentences`; at least the first). 12 lines grew: e1-l01, e2-l16, e3-l07, e4-l03, e4-l06, e4-l07, e4-l11, e4-l16, e5-l08, e5-l11, e5-l13, e5-l18; each reads as a whole (`s7_cards.mjs`). In e4-l16 the grown filler would have been «Окончание -ος бывает в трёх родах. Почти всегда это мужской род…», which points to the wrong gender, so the «Типичная ошибка» paragraph is marked instead. (b) `card: true` on a paragraph puts it on the card first; the validator allows at most one `card` table and at most two `card` paragraphs per step, and a `card` paragraph whose first sentence is over 150 characters is an error. Marked: e5-l12 «Три глагола на -μαι…», e4-l16 «Типичная ошибка…». e5-l07 had no paragraph on -ασα / -εσα (only the table «Меньшая часть»), so one was appended at the end of the step and marked: «Меньшая часть глаголов — на -ασα или -εσα, их надо запомнить: ξέχασα, γέλασα, πέρασα, φόρεσα, μπόρεσα» (all five are in the rule's table). | Cards (390×844, `s7_shots/s7-card-*.png`, `*-lines.png` with the card scrolled to its lines): e4-l16 «…Правильно: η είσοδος, η έξοδος.»; e5-l12 the -ηκα rule and «Три глагола… κάθισα… ήρθα… έγινα (стал).»; e5-l07 the έ- line and the -ασα / -εσα line |
| S6 | A table cut to 12 rows keeps first the rows whose form (a whole cell or one of its comma-separated items) stands as a whole phrase in the step's typed answers (gaps filled in, translations), the rest in the table's order; shown in the table's order. Neither lesson has a smaller table. **e3-l01**: masculine -ος / -ας, feminine -α / -η, and now the neuter rows (σχολείο, παιδί, σπίτι, όνομα) and μια φίλη; gap 4 «του παιδιού» is on the card; dropped: πατέρας, Γιάννης, υπολογιστής, καφές, Ελένη, τάξη, Κύπρος, ένας φίλος. **e1-l01**: Α–Θ plus Ν, Ξ, Ρ, Ψ (gaps «Звук [кс]», «Звук [пс]», ΝΕΡΟ → νερό); Σ / ς, Τ, Φ, Κ of the signs ΚΑΦΕΣ and ΤΣΑΙ stay behind «Ещё 12 строк» (19 of the 24 letters occur in the answers, so no 12 rows can cover them). | `check-support.mjs` asserts both |
| S7 | Card note «Решишь с открытым правилом — задание повторим без него»; the round's summary with mistakes «Ошибки и ещё N заданий, решённых с правилом, придут в ближайших разминках» (number agreement as `restLine`). | Browser: both texts on screen in the e1-l05 run |

What an existing learner notices (also without the card): when more exercises are due than the warm-up's 8 places, yesterday's mistakes (dictation, tiles, «найди ошибку», the round, an earlier warm-up) now take the places first, the newest first, ahead of exercises answered right once (box 1) and of box 2 and higher; before, box 1 was taken in course order, oldest lesson first, mistakes and first right answers mixed. So a mistake comes back the next day, and old exercises answered right once wait a little longer on busy days. With 8 or fewer due nothing changes, and the order on screen is the same (box, then course order). A lesson done again with the card open no longer says «повторим без него» for exercises already known, and their dates stay.

Checks: `typecheck`, `validate:program` (only the old e4-l19 warning), `test:answers` (615), `test:merge`, `test:drills` (1649), `test:support`, `build`, `smoke` (all 100 lessons) pass. Browser (headless Chrome, `vite preview` of the build, storage cleared): e1-l05 at 390×844 with the card open, practice all right, the round with exercise 0 wrong, finish; the next day's warm-up held exercise 0 and the 6 still marked; no console errors.

## Final check (S1, S2, S4)

Third pass by the reviewer, 2026-12-28, on the code after «S1–S7: what was applied». Nothing under `src/` or `scripts/` was edited. Scripts: `sv3_queue.mjs`, `sv3_merge.mjs`, `sv3_b.mjs`, `sv3_b2.mjs` in the session scratchpad.

**Verdict: ready to commit.** S1 and S2 are confirmed with the claimed numbers. S4 has the opposite error only for an answer submitted within two animation frames (about 35 ms) after the exercise appears, which a person cannot do; a one-line hardening is given below and can wait. `typecheck`, `test:support`, `test:merge` (200 000 + 200 000: 0 and 0), `validate:program` (only the old e4-l19 warning) and `build` pass.

| Fix | Result |
|---|---|
| **S1**, the three rows (85% right, a lesson a day, items in course order, seed 7) | supported: 448 carried, **81 / 92 / 100%**, 0 never. Round mistakes: 55, **58%** the next day, **87%** within a week, 0 never. All mistakes without the rule: 352, **74 / 85 / 91%**; the 2 still open were made in the last 7 simulated days. Over 8 other seeds the supported row does not move (81 / 92 / 100, 0 never); round mistakes 48–79% the next day, 79–93% within a week, 0 never in every seed; all mistakes 68–75 / 81–89 / 88–93% |
| **S1**, the predicate `box === 1 && correct < seen` | It is true only after a wrong answer: a first right answer is 1/1, an introduced card 0/0, and a right answer without the rule leaves box 1. Old records need no migration (box 1 with `correct < seen` was always a mistake). `pickWarmup` is called only in `useLesson.ts` on lesson exercises and the learner's own mistakes; word cards (`dueWords`) and the drills do not pass through it, and only `LessonPlayer` passes `support` to `Session` |
| **S1**, 200 old mistakes | With lessons going on, all 200 come back (22 by day 30, 50 by day 60, the last on day 114 of 160), and new mistakes keep 77 / 90 / 93%. Without new lessons all 200 come back in 29 days. On the committed order only 8 of the 200 ever came back. Nothing is starved for good; the old ones wait behind the new ones, as intended |
| **S1**, an exercise that is always answered wrong | It takes one place every day (129 of 129 warm-ups). While 6 supported ones are due daily, two such exercises hold both free places: other mistakes fall to 35% the next day and 57% within a week, and all of them still come back once fewer than 6 supported are due (longest wait 127 days). The committed order is worse in the same case (30%, 34%, 120 never), and with 8 such exercises it gives them 1020 of 1032 places. So this is the limit of «box 1 first, 8 places», not of the new order. Not a blocker |
| **S2**, `answer` against the committed baseline | 163 previous states (boxes 1–6, with and without a mark) × right / wrong × with / without the rule, 652 combinations, 0 mismatches: every answer without the rule is the baseline's record with no mark; a wrong answer with the rule is the baseline's wrong answer plus `sup: "wrong"`; the 108 known redos return the very same object |
| **S2**, two devices | 48 timelines (boxes 3–6, A redoes on D once or three times; B wrong on D−1, wrong on D, wrong with the rule on D, wrong and then right with the rule, right without the rule, a redo too; both directions): 0 wrong results, 0 where the directions differ |
| **S2**, 300 000 random histories | 0 not commutative, 0 not idempotent. 93 469 pairs hold a known redo; in 0 of them does the record differ from the same history played without the redos. A device ending in a mistake against a device that redid a known exercise: 23 089 cases, 0 lost to the redo (4 908 where the other device did nothing but redos: 0 lost). The 7 423 mistakes not in the merged record lose to a real answer of a later day (5 321) or of the same day on the counters (2 102), as on the baseline |
| **S4**, a fast answer with the card in view (1280×800 and 390×844, e5-l02) | Submitted in the same task as «Дальше», after `setTimeout(0)` or after one frame: plain «Верно», no `sup` (wrong). After two frames or later (20, 50, 120 ms): «Верно, с правилом перед глазами — повторим без него», `sup: "right"` (right). Real key events (Enter on «Дальше», text, Enter): 2, 12 and 26 ms apart → unsupported; 43 and 82 ms → supported |
| **S4**, exercise change and unmount | Exercise change at normal pace with the card in view: supported each time. «Дальше» and leaving the lesson in the same task, or one frame later: no error, no frame callback runs after the lesson is gone (the cleanup cancels it). «Дальше» and another step of the same lesson at once (the practice unmounts, `useRuleCard` stays): no error; the tracker touches only refs, so there is no state update on an unmounted component; back in the practice step the first exercise is supported. No console errors in any run |

### Notes (none blocks the commit)

**F1. S4, the two-frame window.** An answer submitted less than two frames after the exercise appears is recorded as unsupported although the card is in view (cases above). Not reachable by typing: the fastest real sequence is far above 35 ms. Fix if wanted (not tried in the app): `used: () => (measure(), used.current)` in `useRuleCard`, so the card is also measured at the moment of the answer. It cannot bring S4 back: in that case the card is still out of view when the answer is submitted.

**F2. S1, «course order» depends on which epoch chunk arrives first.** `useLesson.ts` builds the due list from `LESSON_ITEMS.values()`, a Map filled as the lazy chunks arrive (in one run here: e1 e2 e4 e5 e3). Ties in `pickWarmup` are therefore broken in a different order from one session to another. This is why `sv2_queue5.mjs` and `s7_queue.mjs` give 58%, 62% or 64% for the round mistakes on the same code (the other two rows are stable). It was so before this feature. Fix: build the list from `lessons` of `useContent()` (always in `WRITTEN_EPOCHS` order), as `sv3_queue.mjs` does.

**F3. S1, a weaker learner.** The claimed rows are for 85% right. At 70% right and a lesson a day about 5–6 new mistakes a day meet 2 free places: the supported row stays 81 / 92 / 100, but round mistakes come back 25% the next day and 33% within a week, and up to 311 mistakes are due on one day. No ordering can change this; it is the size of the warm-up (8) against a lesson a day. The line «Ошибки придут в ближайших разминках» is then true only for the newest ones.

F1 fixed: `used: () => (measure(), used.current)` in `useRuleCard`, so the card is also measured when the answer is given. At 390×844 (e5-l02, card open and in view) an answer in the same task as «Дальше», after one frame and after 50 ms is recorded «с правилом» (`sup: "right"`); the S4 case (390×544, card out of view) and a folded card stay plain «Верно»; no console errors (scripts `f1_test.mjs`, `f1_c.mjs`). In the same pass, by the owner's decision, the card is folded by default on every screen until the learner opens it (`alpaca.ruleCard` still wins); the «first-time learner sees the card open» lines above describe the earlier behaviour.
