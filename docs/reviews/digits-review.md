# Review: numbers typed in digits (`checkAnswer`'s `digits` option)

Independent review of the uncommitted change, 2026-12-28. Nothing under `src/` or `scripts/` was edited. The driver scripts are `drv_*.mjs` in the session scratchpad; each loads the modules through Vite's `ssrLoadModule`, as `scripts/check-answers.mjs` does.

## Verdict

Not ready to commit as it is. Two things must be fixed first:

- **A wrong number is accepted** when the learner puts punctuation inside it: «1,5 ευρώ» passes for δεκαπέντε ευρώ, «στις 3.1 Δεκεμβρίου» for the 31st (finding 1). It affects 54 of the 232 items that have the flag on.
- **The second-chance marks show correct digits in red** (finding 2).

The rest holds up:

- **Flag off:** no verdict changed.
- **Near misses:** apart from finding 1, no wrong number, article, month or year was accepted in about 1.46 million inputs against the time drill and about 130 hand-written ones against the 11 dictations.
- **Words that are tested stay words:** ordinals, μισή, τέταρτο, the article ένα, the `numbers` drill and the dictations of the numbers lessons.
- **Checks:** `npm run typecheck`, `test:answers` (226 cases, 94 with digits) and `test:drills` (1649 questions, 344 digit checks) pass.

One teaching decision is for the owner: the clock questions of the time drill should not accept digits (finding 3).

## What was run

| Check | Result |
|---|---|
| Flag off, old checker (`dig_greek.ts.bak`) against new | 1983 lesson and exam exercises, 1597 drill questions, 64 162 (input, key) pairs, each passed four ways (no options, `{}`, `digits: false`, `digits: undefined`): 0 differences |
| Digit forms with the flag off | 0 accepted in any drill; in lessons 32 accepted, all of them keys that contain digits themselves (hand-written `accept` entries such as «το 2025») |
| Where the flag is on | 59 time-drill questions (29 clock, 20 date, 10 year), 173 of 186 dictations (11 of them contain a convertible number), 6 exam notes (1 with a number) |
| Time-drill attack | 1 464 258 inputs: 11 articles, hours and minutes off by one, swapped, 24-hour, 13 separators, glued forms, και and παρά in digits, month in four cases and as a number, year formats. Besides finding 1, the only accepted wrong inputs are a typed underscore («στις 5_40») and extra leading zeros («στις 007») |
| Punctuation inside a number | 1690 inputs over the 232 flag-on items: 992 accepted, in 54 items |

## Findings

### 1. ERROR: punctuation inside a number is dropped, so «1,5» is read as 15

`prepDigits` protects only `digit, separator, two digits`. Everything else goes to `normalizeAnswer`, which deletes `. , : ; ! ' · …` and so glues the digits together.

| Input | Key | Actual | Expected |
|---|---|---|---|
| «Το λεωφορείο κάνει 1,5 ευρώ για όλη τη μέρα.» | e3-l09.1.11, δεκαπέντε ευρώ | correct | wrong |
| «Δεκαέξι βαθμοί στη Λάρνακα, 1,4 στη Λευκωσία» | e3-l09.3.5, δεκατέσσερις | correct | wrong |
| «Σε 2,0 λεπτά φτάνεις στο αεροδρόμιο.» | e3-l06.3.12, είκοσι | correct | wrong |
| «5,0 λεπτά το ένα» | e2-l09.3.4, πενήντα | correct | wrong |
| «αργεί 1.0 λεπτά» | e3-l19.1.11, δέκα | correct | wrong |
| «στις 3.1 Δεκεμβρίου» | time.date.31.12 | correct | wrong (it reads as 3 January) |
| «στις 2.1 Μαρτίου», «στις 1,3 Ιουνίου» | time.date.21.3, time.date.13.6 | correct | wrong |
| «στις 1.2», «στις 1:1» | time.clock.12.0; key στις έντεκα | correct | wrong |
| «το 201.6», «το 1,960», «το 19'60» | time.year.2016, time.year.1960 | correct | wrong |
| «Είμαι 2,5 χρονών» | είκοσι πέντε (if a lesson turns the flag on) | correct | wrong |

Affected: 25 clock, 13 date and 10 year questions, and 6 of the 11 dictations.

The leading-zero rule adds to it: «το 2,016» becomes «2,16» and is rejected, while «το 1,960» is accepted.

**Fix.** In `prepDigits`, after the `H_MM` step and before the leading-zero step, turn any punctuation still standing between two digits into the separator token, so the two parts can never join:

```ts
.replace(/(\d)[^\p{L}\d\s_]+(?=\d)/gu, "$1_")
```

Tried outside the app: «1,5 ευρώ» → `1_5 ευρώ`, «στις 3.1 Δεκεμβρίου» → `στις 3_1 Δεκεμβρίου`, «16 βαθμοί, 14» unchanged. Also make the leading-zero rule fire only at the start of a token (`(^|\s)0+(?=\d)`). Add the rows above to `digitCases` as `wrong`.

The same gluing exists with the flag off for keys that carry digits, and is older than this change: «Ήρθα στην Κύπρο το 20.25» is correct for the key «…το 2025.» (e5-l17.3.7), «Κιτιέως 1,2» for «Κιτιέως 12.» (e3-l05.1.6). Fixing it means changing `normalizeAnswer`, which is outside this change.

### 2. ERROR (feedback): after a first miss the correct digits are shown in red

`useTypedAnswer` calls `diffMarks(typed, answers)` with the keys in words, so the digits never align.

- Input «Είμαι 25 χρονων», key «Είμαι είκοσι πέντε χρονών.», verdict `accent`. The marks show `25` red with two «‸», and the caption is «Красным — лишнее или неверное». Expected: only the ω of χρονων underlined, caption «Почти: проверь ударение».
- The same for «Σημερα στις 6:30 δεν μπορώ» and «16 βαθμοί στη Λαρνακα, 14 στη Λευκωσία».

The learner is told that the right digits are wrong, while the only slip is a stress mark. Fixing the stress alone is then accepted, so the hint contradicts the verdict.

**Fix.** When `check.digits` is set, give `diffMarks` the digit forms as well: `[...answers, ...answers.flatMap((a) => digitForms(normalizeAnswer(a)).map((f) => f.replace(/_/g, ":")))]`. Tried: both cases above then give accent-only marks. «€» still shows red against «ευρώ»; exporting `prepDigits` and applying it to the typed text inside `diffMarks` solves that.

Older than this change: the marks print the typed text without punctuation («630» for «6:30»).

### 3. TEACHING: the clock questions can be answered by copying the hint

The hint is «5:40 — во сколько?» and «στις 5:40» is correct. All 29 clock questions accept the article plus the digits of the hint, and 26 of them accept «στις» plus the digits.

The question's own feedback says what it tests: the feminine hour (μία, τρεις, τέσσερις), και or παρά with the next hour, μισή, τέταρτο. None of it is produced. «στις 12:40» even skips the hardest point of that question, στη μία παρά είκοσι.

A digit answer counts as known, so the Leitner interval grows without the words ever being typed.

**Fix.** Turn `digits` off for `time.clock.*` and say «словами» in the hint. If rejecting «στις 5:40» feels harsh, do not count it as wrong: keep the field open and ask for the same in words.

### 4. TEACHING: dates and years in digits are acceptable, with a cost

- **Dates (20 questions, all accept the digits of the hint).** «στις 3 Μαρτίου» is how Greeks write a date, and στις or την and the genitive of the month are still tested. What is lost is the feminine number in 11 questions (τρεις, τέσσερις, δεκατρείς, είκοσι μία, τριάντα μία) and the ordinal πρώτη in 3; 6 lose nothing. The `numbers` drill (109 questions, flag off) covers the feminine forms. Keep digits on.
- **Years (10 questions, all accept «το» plus the digits of the hint).** Years are written in digits, and the lessons already accept «το 2025» in translations through hand-written `accept` lists (e5-l17, l18, l19). Keep digits on. The ten questions then test only «το, not στο»; δύο χιλιάδες against δύο χίλια is tested only if the learner chooses words. Two or three year questions would do the same job.

### 5. ENGINEERING: «number, two-digit number» is collapsed into one token, so a correct list is rejected

`prepDigits` allows a space after the separator (`\s?[:.,]\s?`).

| Input | Key | Actual | Expected |
|---|---|---|---|
| «Σελίδα 5, 10 ασκήσεις» | Σελίδα πέντε, δέκα ασκήσεις. | wrong | correct |
| «3, 15, 20» | Τρία, δεκαπέντε, είκοσι. | wrong | correct |
| «Είμαι 25. 30 είναι ο αδερφός μου.» | Είμαι είκοσι πέντε. Τριάντα είναι ο αδερφός μου. | wrong | correct |

No current dictation has this shape; «16 βαθμοί στη Λάρνακα, 14 στη Λευκωσία» is safe because words stand between the numbers.

**Fix.** Drop the `\s?` after the separator, so only «5,10» collapses and «5, 10» does not.

### 6. ENGINEERING: number words are joined across punctuation in the key

`digitForms` gets the key after `normalizeAnswer`, without commas and full stops.

- Key «Έχω είκοσι. Τρεις είναι.»: «έχω 23 είναι» is correct, and the right «Έχω 20. 3 είναι» is wrong.
- Key «Χίλια, δύο παιδιά»: «1002 παιδιά» is correct.
- Key «είκοσι, τρεις»: «23» is correct.

No current key has it. **Fix:** split the key at punctuation before normalizing and parse numbers inside each piece only.

### 7. ENGINEERING: `digitForms` builds the whole product before the cap of 256

- With 9 or more numbers in a key, the all-digits form, which is the last of the product, is cut off: «9 9 4 5 2 8 3 3 7» is wrong for the same nine numbers in words. Four παρά clock times in one sentence (625 forms) hit the same cap.
- The product is built in full first: 18 numbers take 41 ms and 230 MB of heap, 20 take 267 ms and 600 MB.

Real content is far from this: the largest flag-on dictation has 3 forms and a check takes 0.03 ms. The 8-digit Cypriot phone number is exactly at the limit (256 forms) and works.

**Fix.** Do not enumerate. Rewrite both the key and the input into one canonical digit form and compare them once. That is linear and needs no cap. If the product stays, put the all-digits form first and stop building at the cap.

### 8. MINOR: «never converts a lone μία» does not hold after στη / τη, and τις + number always gets «:00»

| Input | Key | Actual |
|---|---|---|
| «Τη 1 μέρα δουλεύω, την άλλη όχι» | Τη μία μέρα δουλεύω, την άλλη όχι. | correct |
| «Μένω στη 1 πλευρά», «στη 1:00 πλευρά» | Μένω στη μία πλευρά | correct |
| «Είδα τις 2:00 αδερφές» | Είδα τις δύο αδερφές | correct |
| «Έχω 2:30 ώρες» | Έχω δύο και μισή ώρες. | correct |
| «Είναι 3:10 παιδιά» | Είναι τρεις και δέκα παιδιά. | correct |
| «κάνει 2:20 μέρες ζέστη» | κάνει δύο και είκοσι μέρες ζέστη | correct |

Nobody types these, and no flag-on key has the shape. **Fix:** convert the bare hour after an article only when the next word is not a noun the number counts (end of key, a clock word such as το πρωί, η ώρα, ακριβώς, or a verb); treat «και μισή» without an article as a clock only after είναι or η ώρα.

### 9. MINOR: a lone «one» in digits is rejected where it is a number

| Input | Key | Actual | Note |
|---|---|---|---|
| «Είναι 1 η ώρα», «Είναι 1:00» | Είναι μία η ώρα. | wrong | «Είναι 7 η ώρα» is correct for εφτά |
| «Έχω 1 ώρα για φαγητό.» | e2-l04.3.5 (flag on) | wrong | by design, tested |
| «Ναι, αλλά έχω 1 λεπτό.» | e2-l01.3.11 (flag on) | wrong | |
| «Κάνει 1 €» | Κάνει ένα ευρώ. | wrong | «3 €» is correct for τρία ευρώ |

A phone number with ένα in it would reject «1» too. Rejecting is the safe side, and the learner gets a second try. **Fix, if wanted:** convert a lone ένα / μία before η ώρα and before a unit (ευρώ, λεπτό, ώρα, κιλό, μέρα), and inside a run of bare numbers.

### 10. MINOR: forms the parser does not know, so digits are rejected

- **Number forms:** έναν inside a compound (είκοσι έναν), διακόσιους, διακοσίων, τριών, τεσσάρων, δεκατριών, δεκάξι, ένδεκα, μία χιλιάδα. No flag-on key has them. Add them to `UNIT` and `hundred` when a key needs them.
- **Price formats:** «15,00 €» for δεκαπέντε ευρώ and «3,00 €» for τρία ευρώ are wrong; «€3» and «3ευρώ» too.
- **παρά with 15:** «στις 6 παρά 15» is wrong for 5:45, while «στις 5 και 45» and «στις 2 και 15» are correct through the drill's `accept` list.
- **Mixed forms:** «σαράντα ευρώ και 80 λεπτά» and «ένα και 50» are wrong.

### 11. MINOR: the collapsed separator and other harmless accepts

- «στις 6,30» and «στις 6: 30» are correct for a time; «40:80 €» and «κάνει 1:50» are correct for a price. A teacher would circle the separator, not mark the answer wrong. Keeping two tokens (time `:` or `.`, price `,` or `.`) would end it.
- «το 2.016» is correct for a year, through the thousands point.
- «στις 5_40» (a typed underscore), «στις 007» and «06 χρονών» are correct.
- «την 1ή Μαΐου» gives `accent`.

### 12. MINOR: the `teachesNumbers` boundary

Right for the current content. Flag off in e1-l11, e2-l06, e2-l07 (5 dictations with numbers), e4-l13, e5-l17 and e5-l18 (none).

Gap: the lessons that teach the clock, e2-l01 «Τι ώρα είναι;» and e2-l03 «Ξυπνάω στις επτά», have the topic `time`, so the flag is on. Neither has a dictation with a clock time today. A future «Είναι εφτά και μισή» there would accept «7:30» in the lesson that teaches saying it.

**Fix.** In `validate:program`, require an explicit `digits` on a `listen` exercise whose key has digit forms when the lesson's grammar topic is `time` or `numbers`.

### 13. MINOR, older than this change: the exam note «Ώρα: στις ___ το βράδυ»

«800» and «2000» are scored right, before and after. The reason is the `sounds()` fallback: the keys «8:00» and «20:00» lose their colon. With the flag on, «08:00» and «08» are now right too, which is fine. The flag changes nothing else in the exam: the only note with a number already lists «8» in `accept`.

## Dictations: is accepting digits right?

The practice lessons state listening goals (e2-l09: «на слух понять разговор у прилавка и сдачу»), and writing the price or time one heard in digits is that skill. All 11 are acceptable.

| Exercise | Key | Digits |
|---|---|---|
| e1-l13.3.12 | Η κόρη τους είναι έξι χρονών. | fine: the lesson is about τους |
| e2-l04.3.4 | Σήμερα στις έξι και μισή δεν μπορώ. | fine for the lesson's goal (a voice message about moving a meeting); it is the only clock dictation of the block, so set `digits: false` if the spelling should be practised once |
| e2-l09.3.4 | Πενήντα λεπτά το ένα. | fine; «το 1» stays wrong |
| e2-l09.3.5 | Ορίστε τα ρέστα σας: σαράντα ευρώ και ογδόντα λεπτά. | fine: «40,80 €» is what one notes at the till |
| e2-l13.3.11 | Θέλουν λίγο νερό κάθε δύο μέρες. | fine |
| e3-l06.3.12 | Σε είκοσι λεπτά φτάνεις στο αεροδρόμιο. | fine |
| e3-l09.1.11 | Το λεωφορείο κάνει δεκαπέντε ευρώ για όλη τη μέρα. | fine, once finding 1 is fixed |
| e3-l09.3.5 | Δεκαέξι βαθμοί στη Λάρνακα, δεκατέσσερις στη Λευκωσία. | fine; the masculine δεκατέσσερις is not practised in digits |
| e3-l18.3.14 | Αυτό το φάρμακο, δύο φορές τη μέρα. | fine |
| e3-l19.1.11 | Το λεωφορείο για το αεροδρόμιο αργεί δέκα λεπτά. | fine |
| e3-l19.3.4 | Το εισιτήριο κάνει ένα και πενήντα. | fine; «1,50 €» adds a word that was not said, acceptable |

No lesson has the flag off where it should be on.

## Reasonable inputs: accepted or not

| Input | Verdict | Right? |
|---|---|---|
| «στις 7.30», «στις 07:30», «Στις 7:30», «στις 7 : 30» | correct | yes |
| «7:30» without the article | wrong | yes: the article is tested |
| «στη 1», «στις 3 Μαρτίου», «στις 03 Μαρτίου», «την 1η Μαΐου», «την 1 Μαΐου» | correct | yes |
| «την 1η Μαίου» without the dialytika | accent | yes |
| «τη 1η Μαΐου» | wrong | yes: την πρώτη keeps its ν |
| «στις 3/3», «στις 3.3», «στις 3 του Μάρτη» | wrong | yes for the drill, which asks for the genitive Μαρτίου |
| «το 2016», «το 2016.» | correct | yes |
| «2016» without το | wrong | yes: το is tested |
| «το '96» | wrong | yes |
| «40,80€», «40.80 €», «40 € και 80 λεπτά», «40 ευρώ και 80 λεπτά» | correct | yes |
| «40,80» without € | wrong | yes: ευρώ was said |
| «40,8 €» | wrong | yes |
| «αργεί 10'» | wrong | yes: λεπτά was said |
| a final full stop after digits, the Greek question mark («Έρχεσαι στις 7:30;»), «?» | correct | yes |
| «στις 19:30» for «στις εφτά και μισή το βράδυ», «στις 7:30 μ.μ.» | wrong | acceptable: the 24-hour form is not what was said |
| «στις 7 η ώρα» for στις εφτά | wrong | yes: extra words |

## Code notes

- **Parser.** Correct for: cardinals in all three genders, εκατό / εκατόν, χίλια / χίλιες, δύο / δυο χιλιάδες up to εκατό χιλιάδες, διακόσια to εννιακόσια in -οι / -ες / -α, εφτά / επτά, οχτώ / οκτώ, εννιά / εννέα. «δύο χίλια», «είκοσι δέκα» and «δέκα πέντε» are not merged. The longest match keeps «στις δώδεκα χιλιάδες» from being a clock time.
- **παρά.** The hour and its article are right in all 11 παρά questions, including «στη μία παρά τέταρτο» → «στις 12:45».
- **Regexes.** Anchored correctly apart from findings 1 and 5.
- **UI.** The option reaches `checkAnswer` from all three places (`ChoiceView`, `ListenView`, `itemCorrect`). After a correct digit answer the learner sees the key in words (`q.say ?? q.answer`, `q.el`), which is right. «Показать варианты» lists «στο 2016» as a wrong option for the years, which is fine.
- **Tests.** `check-drills.mjs` writes its digit forms by hand rather than deriving them from the checker, which is right. Neither test file has a case with punctuation inside a number.

## What was applied

Applied 2026-12-28. Code: `src/lib/greek.ts` (the digits section rewritten, `normalizeAnswer`, `checkAnswer`, `canon`), `src/components/TypedAnswer.tsx`, `src/grammar/drills.ts` (the clock), `src/grammar/questions.ts` (a comment), `src/program/index.ts` (`teachesNumbers`). Tests: `scripts/check-answers.mjs`, `scripts/check-drills.mjs`. Driver scripts: `dfx_*.mjs` in the session scratchpad.

**How digits are matched now.** The key is no longer expanded into every combination of words and digits. Each number span of the key becomes a choice (words or digits; for a time also H:MM / H.MM; for a price E,CC / E.CC; mixed forms like «σαράντα ευρώ και 80 λεπτά» included), and the whole key becomes one regular expression that the normalized input is tested against. One pass, no cap, and the set of accepted strings is the old product minus the fixes below. The input is never parsed: words typed by the learner must match the key's words, so «στις έξι και τριάντα» stays wrong for a dictated «έξι και μισή».

| # | Finding | Status |
|---|---|---|
| 1 | Punctuation inside a number glued the digits | **Fixed.** `prepDigits` keeps a separator as a token that `normalizeAnswer` does not drop: `H:MM` (also `H : MM`) → `H_MM`, `H.MM` / `E.CC` → `H=MM`, `E,CC` → `E~CC`; any other mark between two digits → `#`, so «1,5» is `1#5`, never 15. The leading-zero rule fires only on a two-digit number at the start of a token («07:30», «08»; not «012», «01960», «007»). Attack set: every flag-on item (all 186 dictations, 59 clock / date / year questions, 6 exam notes; 76 with a number), each right digit form with one number's digits split by `. , : ; ' ·` or a space: 1260 inputs. Before: 779 accepted, in 58 items. After: 11 accepted, in 11 items, all of them a thousands point («1.175 ευρώ», «το 2.016»), which is a legitimate grouping. Every input of the table above is a `wrong` case in `digitCases`. The older flag-off case is **fixed too**: `normalizeAnswer` keeps a mark between two digits (a thousands point `1.175` → `1175` excepted) and `canon` treats all such marks as one, so «το 20.25» is wrong for «το 2025», «Κιτιέως 1,2» for «12», «800» for «8:00», while «8.00» and «8,00» stay right for «8:00» and «1.175» for «1175». Proof below: 0 flag-off differences. |
| 2 | Right digits shown red in the second-chance marks | **Fixed.** `digitMarkTargets(typed, answers)` (exported from `greek.ts`) writes each key with its numbers the way the learner wrote them (digits where digits were typed, 6:30, 40,80 €; a wrong number in digits is compared with the right digits, «2[4]‸» for 25). `useTypedAnswer` passes these targets to `diffMarks` when `digits` is on, and «€» typed is spaced and kept, so it is not red against «ευρώ». The three inputs above now give accent-only marks; «40,80€» and «1,50 €» too (6 mark cases in `check-answers.mjs`). The marks also show «6:30» instead of «630» now, since `normalizeAnswer` keeps the colon. |
| 3 | The clock questions could be answered by copying the hint | **Fixed as the owner decided.** `time.clock.*` has `digits` off again; the hint is «5:40 — во сколько? Напиши словами», as in the `numbers` drill. Dates and years keep digits. `check-drills.mjs` now fails if a clock question accepts digits and checks that «στις 5:40», «στις 5.40», «στις 5 και 40» are wrong for every clock question. |
| 4 | Dates and years in digits | Kept, as recommended. `check-drills.mjs` also checks every date and year question against its number split by each mark (`στις 3.1 Δεκεμβρίου`, `το 201.6`, `το 19 60`…): all wrong. |
| 5 | «5, 10» collapsed into one token | **Fixed.** Only the colon may have spaces around it («στις 7 : 30» stays right); a point or a comma must be tight. The three rows are `correct` cases. |
| 6 | Number words joined across the key's punctuation | **Fixed.** The key gets a `¦` token at its punctuation before the pattern is built, and no number is read across it. «Έχω 20. 3 είναι» is right and «έχω 23 είναι» wrong; same for «Χίλια, δύο παιδιά» and «είκοσι, τρεις». |
| 7 | 256-form cap and the memory blow-up | **Fixed** by the pattern: nothing is enumerated. Nine numbers in a key are right in digits; 20 numbers take about 0.2 ms; four παρά times in one sentence are right. A size check is in `check-answers.mjs`. |
| 8 | Lone μία after στη / τη, τις + number always a time | **Fixed.** A bare hour after an article is a time (with «:00») only at the end, before a clock or function word (το, η, μέχρι, ακριβώς, και, δεν, θα…) or before a verb of the course; otherwise it is a count, and a lone μία is never 1. Without an article, «και μισή / και δέκα / παρά» is a time only after είναι and before such a word; the price «κάνει X και Y» only before such a word. All six rows are `wrong` cases; «Είδα τις 2 αδερφές», «Έχω 2 και μισή ώρες», «Ξυπνάω στις 7:00 το πρωί», «Στις 9:00 είμαι στο γραφείο» are `correct`. |
| 9 | A lone «one» rejected where it is a number | **Fixed where it is safe.** A lone ένα / μία is 1 before «η ώρα» («Είναι 1 η ώρα», like «Είναι 7 η ώρα») and before «ευρώ» («Κάνει 1 €», «1,00 €»). «Είναι 1:00» stays wrong, as «Είναι 7:00» does (the bare hour without an article is not a time). «Έχω 1 ώρα», «έχω 1 λεπτό» stay wrong by design. |
| 10 | Forms the parser does not know | **Fixed:** έναν (also in a compound), τριών, τεσσάρων, δεκατριών, δεκατεσσάρων, δεκάξι, ένδεκα, the hundreds in -ους and -ων (διακόσιους, διακοσίων), μία χιλιάδα; «15,00 €», «3,00 €»; «στις 6 παρά 15» for 5:45 (and «και 15» / «και 30» in digits for τέταρτο / μισή); mixed «σαράντα ευρώ και 80 λεπτά», «ένα και 50». The parser now looks words up without stress marks, which is safe because only the key is parsed. **Left:** «€3» and «3ευρώ» (not how a price is written) stay wrong; «στις 5 και 45» stays wrong for παρά τέταρτο in dictation (in the drill it was accepted through `accept`; the clock is words-only now anyway). |
| 11 | The collapsed separator | **Fixed:** a time is H:MM or H.MM, a price E,CC or E.CC. «στις 6,30», «40:80 €», «κάνει 1:50» are wrong now; «στις 6: 30» and «στις 7 : 30» right. A typed `_` is a space, so «στις 5_40» is wrong; «στις 007» wrong. **Left:** «το 2.016» (the thousands point, legitimate for amounts; prepDigits cannot tell a year from an amount), «06 χρονών», «την 1ή Μαΐου» → accent. |
| 12 | The `teachesNumbers` boundary | **Guard added, no validator change** (`validate-program.mjs` belongs to another change). e2-l03 has the grammar topic `present`, not `time`; e2-l01 «Τι ώρα είναι;» has `time`, and its two dictations practise time words (ένα λεπτό, το απόγευμα). `teachesNumbers` now counts the topic `time` too, so a future clock dictation in a lesson that teaches the clock trains the spelling by default (`digits: true` on the exercise overrides). Today it turns the flag off in 11 dictations (e2-l01, e2-l02, e3-l07, e4-l01, e5-l08), none of which has a number: no verdict changes. e2-l04.3.4 «στις έξι και μισή» (a practice lesson, listening to a voice message) keeps digits: the clock spelling is trained in e2-l01's gaps, translations and build exercise and in the 29 words-only clock questions of the drill, and noting «6:30» from a message is the listening skill the lesson states. |
| 13 | The exam scored «800» and «2000» right | **Fixed** by the `normalizeAnswer` change: the colon of «8:00» survives in `sounds()` too. «8», «οχτώ», «οχτω», «8:00», «08:00», «20.00» right; «800», «2000», «9» wrong (cases in `check-answers.mjs`). |

**Flag-off proof** (`dfx_off.mjs`, the checker before digits against the new one with the flag off, passed four ways): 1983 lesson and exam exercises, 1597 drill questions, 65 582 (input, key) pairs (self, options, spot, cross inside a lesson and a drill, digit forms typed with `:` `.` `,`, all check-answers cases): **0 differences**.

**Flag on, as the app sets it,** the checker before this fix against the new one over the same pairs: 4 differences, all finding 11 and intended: «στις 6,30» for «έξι και μισή», «40:80 ευρώ», «κάνει 1:50» and «κάνει 1:50 ευρώ» are now wrong.

**Time-drill attack** (the reviewer's 1.46 million inputs, rerun with digits on for clock, date and year): besides the intended changes (comma and «. » are no longer a time separator; «στις 012» wrong now), the only accepted inputs outside the oracle are the ones listed as harmless in finding 11.

**Checks:** `typecheck`, `test:answers` (502 checks: 177 with digits, 170 of them also with the flag off, 6 mark cases, exam note and size checks), `test:merge`, `test:drills` (543 digit checks), `build`: pass.

## Verification of the rewrite

Second independent review, 2026-12-28, of the rewritten matching (`numberSpan`, `digitPattern`, `prepDigits`, `digitMarkTargets`) and the changed `normalizeAnswer`. Nothing under `src/` or `scripts/` was edited. Drivers: `dv2_*.mjs` in the session scratchpad.

### Verdict

Ready to commit. No wrong answer is accepted and no right answer is rejected in any item the app has today, with the flag on or off. The five findings below are one feedback defect (R1) and four cases that no current item reaches (R2–R5); none blocks the commit. R1 is cheap and worth doing first.

### What was run

| Check | Result |
|---|---|
| Flag off, checker before digits against the new one | 3632 items (1961 lesson exercises, 22 exam items, 1649 questions of the 16 drills): each key against itself, its accept variants, its options and the other answers of its lesson or drill. 110 091 pairs, passed three ways: **0 differences** |
| `normalizeAnswer` on its own | Differs on 27 of 12 801 content strings, all of them a price or a time inside a `choose` option or the exam note («2,50 €», «18:30–20:00», «8:00»). `choose` options are picked, not typed |
| Keys and accepts that contain a digit | 84 in 57 items; 21 of the items are typed (e3-l05.1.6, e4-l13.3.12 and .13, e4-l17.3.10, eleven gaps in e4-l14, l18, l20, e5-l17.3.7, e5-l18.3.8, e5-l19.1.12, two `spot` fixes, the exam note «οχτώ»). 1454 realistic inputs (every mark and a space inside each number, the key's own mark changed or removed, thousands separators, € forms, leading zero, final marks): 709 were accepted before and are rejected now, 0 the other way |
| Flag on, every flag-on item | 198 items (162 dictations, 6 exam notes, 30 date and year questions), 42 with a number. 12 076 attack inputs: 0 wrong accepts. The 23 accepted inputs outside my list of right forms are all right (a kept ν, «15,00 €», «6 και 30», «1,50 €») |
| Flag on, cross-item | Every answer, option and digit form of the other items of the lesson or drill: 24 188 pairs, 0 differences from the checker before digits |
| Time-drill attack of the first review, rerun with digits forced on | 1 464 258 inputs. Nothing accepted outside what the first review's table lists as left: «το 2.016» (thousands point), a leading zero («στις 03 Μαρτίου»), «την 1ή Μαΐου» → accent |
| Design probes | 309 hand-written rows (intended-behaviour list, mixed forms, automatic variants with digits, accent verdict, regex metacharacters in the key and typed, token characters typed, word boundaries, empty input). All verdict surprises are R2–R5 or older behaviour |
| Flag on against flag off, as if every item had the flag | 196 535 pairs: flag on is stricter in 4, all one case (R5) |
| Timing | A normal check 0.05 ms. 10 000 digits 1.2 ms; 5000 × «και » 25 ms; 20 000 × «1 » (40 000 characters) 89 ms; a key with 40 clock times 0.7 ms right, 3.7 ms wrong. Growth is linear: the pattern has alternations only, no nested repetition |
| `npm run typecheck`, `test:answers`, `test:drills`, `validate:program` | Pass: 502 answer checks (177 with digits), 16 drills, 1649 questions, 543 digit checks; 100 lessons, 1961 exercises, OK with one older warning (e4-l19 role-play length) |

### Flag off: what `normalizeAnswer` now rejects

All 709 rejections are right. Three kinds:

- **A mark typed inside a whole number of the key (563):** «Κιτιέως 1,2» for «12», «το 20.25» and «το 2,025» for «το 2025», «στις 1.5 Φεβρουαρίου» for «στις 15», «4,5» for «45».
- **The key's mark left out (12):** «800» and «2000» for the exam note «8:00» / «20:00».
- **A second mark inside a time or price (134):** «2.0:00» for «20:00». Nobody types these.

Still accepted, as before: «8.00» and «8,00» for «8:00», a thousands point («το 2.025»), a final period or «;» after a number.

### Decisions as implemented

- **Clock questions:** all 29 `time.clock.*` have `digits` off and the hint ends «Напиши словами». 1508 digit inputs (H:MM, H.MM, H,MM, bare H, «H και M», «παρά», with four articles): 0 accepted.
- **Dates and years:** all 20 and 10 have `digits` on; the right digits are accepted in all 30.
- **`teachesNumbers` with the topic `time`:** turns the flag off in 11 dictations (e2-l01.3.11 and .12, e2-l02.3.11 and .12, e3-l07.3.13 and .14, e4-l01.3.14, .15, .21, e5-l08.3.13 and .14). None contains a number that has a digit form («έχω ένα λεπτό» is a lone ένα). The 11 flag-on dictations with a number are the same as in the first review.
- **Exam note «οχτώ»:** «8», «08», «8:00», «08:00», «8.00», «8,00», «20:00», «οχτω», «οχτο» right; «800», «2000», «9», «18:00», «8:0», «8 00», «80» wrong.
- **Bare hour, time or count:** see R2. Over 2949 Greek sentences of the course, 265 spans of article + hour: every count is read as a count («τις δύο κόρες τους») and no count is read as a time. Four sentences with a real time are read as a count.

### Findings

**R1. MINOR (feedback): right digits are still shown red when the same number has another slip.** `digitMarkTargets` falls back to the shortest digit form when it finds no form of a number in the input, and `diffMarks` then prefers the key in words.

| Input (flag on) | Key | Verdict | Marks now | Expected marks |
|---|---|---|---|---|
| «Σήμερα στις 6 και μισί δεν μπορώ» | Σήμερα στις έξι και μισή δεν μπορώ. | wrong, right | `[6]‸ και μισ[ί]‸` | only the ί |
| «16 βαθμοί στη Λάρνακα, δεκατέσερις στη Λευκωσία» | Δεκαέξι βαθμοί…, δεκατέσσερις… | wrong, right | `[1][6]‸ βαθμοί … δεκατέσ‸ερις` | only the missing σ |
| «Ορίστε τα ρέστα σας: 40 ευρώ και 8 λεπτά» | …σαράντα ευρώ και ογδόντα λεπτά. | wrong, right | `[4][0]‸ ευρώ και [8]‸ λεπτά` | `40 ευρώ και 8‸ λεπτά` |

Fix: for a number with no form found in the input, do not pick one form. Return one target for each of its forms (a handful) and let `diffMarks` choose the closest. Tried by adding «16 βαθμοί στη λάρνακα δεκατέσσερις στη λευκωσία» and «… 40 ευρώ και 80 λεπτά» to the targets: both give the expected marks. The seven accent-only and wrong-digit cases I checked («Είμαι 25 χρονων», «6:30», «6.30», «40,80€», «1,50 €», «στις 13 Μαρτίου» → `[1]3`, «το 2015» → `201[5]‸`) are right.

**R2. ENGINEERING: «H:00» is rejected after an article when the next word is not on the list.** `FREE_AFTER` plus the deck's verbs decide that a bare hour is a time. A real time followed by any other word is read as a count, so only the bare digit passes.

| Input (flag on) | Key | Actual | Expected |
|---|---|---|---|
| «Φεύγουμε στις 9:00 με το λεωφορείο» | Φεύγουμε στις εννιά με το λεωφορείο. (e3-l10.1.6) | wrong | correct |
| «Στις 7:00 πρέπει να είμαι στο γυμναστήριο» | Στις επτά πρέπει να είμαι… (e5-l12.3.18; also e5-l15.1.11, e3-l15 reading) | wrong | correct |
| «Στις 5:00 αύριο», «… σήμερα», «… περίπου», «… κάθε μέρα», «… στο γραφείο», «… για φαγητό», «… πάλι», «… αν θέλεις» | the same in words | wrong | correct |

«στις 9 με το λεωφορείο» is correct in every row. The four course sentences are translations and readings, where the flag is off, so no learner sees this today; it appears when such a sentence becomes a dictation. Fix: after στις / στη take the hour as a time unless a month follows, since accepting «στις 2:00 αδερφές» harms nobody. Keep the list only for τις / τη, and count them as a time after μέχρι, ως, από, κατά, μετά, πριν. At the least add πρέπει, με, σε and its forms, για, από, αύριο, σήμερα, περίπου, κάθε, τώρα, αν, όταν to the list.

**R3. ENGINEERING: a time or price without its trigger word has no «H:MM» / «E,CC» form.** No flag-on item has these shapes.

| Input (flag on) | Key | Actual | Expected |
|---|---|---|---|
| «Ήταν 7:30» | Ήταν εφτά και μισή. | wrong | correct |
| «Είναι 7:30 τώρα», «Είναι σχεδόν 7:30» | the same in words | wrong | correct |
| «Είναι 3,50», «3,50 €» | Είναι τρία και πενήντα. / Τρία και πενήντα. | wrong | correct |

«7 και μισή» and «3 και 50» pass in each. Fix: accept ήταν beside είναι, allow one adverb between (ήδη, σχεδόν, τώρα, περίπου), and put τώρα, ήδη, ακόμα in the words that may follow; for the price, accept it at the start of a key and after είναι when the second number is 10–99 and no noun follows.

**R4. MINOR: a kept ν before a digit.** «Στην 1» for «Στη μία.», flag on: wrong. «Στην μία» is correct (the checker tolerates a kept ν), and so is «Στη 1». Fix: where the pattern writes στη / τη before the digit 1, also allow στην / την.

**R5. ENGINEERING: a dash between two numbers of a key becomes one token with the flag on.** «10 – 14 βαθμοί» and «10 14 βαθμοί» for the key «10–14 βαθμοί»: correct with the flag off, wrong with it on; «18.30–20.00» for «18:30–20:00» the same. It is the only case in 196 535 pairs where the flag makes the checker stricter. No typed key has a range today (both are `choose` options). Fix: in `prepDigits`, turn a dash between digits into a space before the `#` rule, as `normalizeAnswer` does.

### Not findings

- **Regular expression.** The pattern is anchored and every choice is grouped. Keys with «;», «.», «…», parentheses, `+ * [ ] | \ ^ $ { }` build a correct pattern: «Πόσο κάνει; 5 ευρώ.», «2 + 2», «5 | 6» are right and «5» alone for «πέντε | έξι» is wrong. Typed «.*», «στις [0-9]», «στις 7|8», «στις (7)» are wrong. A typed `_ = ~ # ¦` is a space, so «στις 7_30» and «40~80 €» are wrong. No digit form matches across a word boundary or part of a word («στις 7και μισή», «στις7», «55» for «πέντε πέντε», «23» for «είκοσι, τρεις», «20 5» for «είκοσι πέντε» are wrong). Empty input and spaces are wrong.
- **Automatic variants with digits.** Right: «Εγώ είμαι 25 χρονών», «Είμαι 25 χρονών εγώ», the pronoun dropped, «Ξυπνώ στις 7:30», «Φάγανε στις 8:30», «Δουλεύουνε 8 ώρες», «Έχω μια αδερφή και 2 αδερφούς», «Έχω επτά βιβλία και 7 τετράδια», «Δεν θέλω 2 καφέδες», «Την Δευτέρα στις 7», «Βλέπω το φίλο μου στις 5», «κι άλλα 2», «χτες στις 5». Accent: «εγω ειμαι 25 χρονων», «Δουλευουνε 8 ωρες», «στις εφτα και 30», «40,80 ευρω».
- **Older than this change, same with the flag off:** punctuation typed without a space glues two words («Λάρνακα,14», «Ναι,ευχαριστώ» are wrong); a hyphen is not a dash («10-14»); the marks show an added subject pronoun in red while the verdict is accent («Εγώ δεν καταλαβαινω»).
- **By design:** «0,50 € το ένα» for «Πενήντα λεπτά το ένα», «€3», «Κάνει 2,50 €» for «δυόμισι ευρώ», a phone number typed without spaces.

### R1–R5: what was applied

Applied 2026-12-28 in `src/lib/greek.ts` (`prepDigits`, `numberSpan`, `digitMarkTargets`; `normalizeAnswer`, `canon` and the flag-off path untouched). Tests in `scripts/check-answers.mjs` (now 615 checks, 234 with digits, 11 mark cases). Drivers: `r_*.mjs` in the session scratchpad; `r_greek.ts.bak` is the checker before this change.

| # | Status |
|---|---|
| R1 | **Fixed as proposed.** A number whose form is not found in the input gets one target per form (every combination when there are at most 64, otherwise one number varied at a time), and `diffMarks` picks the closest. The three inputs now give `σήμερα στις 6 και μισ[ί]‸ δεν μπορώ`, `16 βαθμοί στη λάρνακα δεκατέσ‸ερις στη λευκωσία`, `ορίστε τα ρέστα σας 40 ευρώ και 8‸ λεπτά`. «Είμαι 24 χρονών» → `2[4]‸`, «στις 13 Μαρτίου» → `1[3]‸`, «το 2015» → `201[5]‸` as before. The mark cases now compare the exact marks |
| R2 | **Fixed, with one exception.** After στις a bare hour (and H:00) is a time unless a month follows: «Φεύγουμε στις 9:00 με το λεωφορείο», «Στις 7:00 πρέπει να είμαι…», «Στις 5:00 αύριο / σήμερα / περίπου / κάθε μέρα / στο γραφείο / για φαγητό / πάλι / αν θέλεις» are right; «στις 3:00 Μαρτίου» stays wrong. τις / τη + hour keep the word list and are also a time after μέχρι, ως, έως, από, κατά, μετά, πριν («από τις 9:00 μέχρι τις 5:00 κάθε μέρα»); «τις 2:00 αδερφές», «τις 9:00 μέρες», «τη 1:00 μέρα» stay wrong. **Exception:** a lone μία after στη keeps the list too, because μία there is often «one» with a noun: «Μένω στη 1:00 πλευρά» (finding 8) must stay wrong. So «Στη 1:00 με το λεωφορείο» is still wrong; «Στη 1» at the end or before a listed word is right. Accepted on purpose, as the review proposes: «στις 2:00 αδερφές» for a count after στις |
| R3 | **Fixed.** ήταν beside είναι, one of ήδη, σχεδόν, τώρα, περίπου, ακόμα, ακόμη between, or after the time: «Ήταν 7:30», «Είναι 7:30 τώρα», «Είναι σχεδόν 7:30» right; «Ήταν 7,30», «Έχω σχεδόν 7:30», «Είναι 7:30 παιδιά» wrong. **Price:** at the start of a key or after είναι, E και C with C 10–99 is a price (E,CC, E.CC, E,CC €, E και CC) only when it is the whole clause (end of the key or punctuation) and the euros cannot be a clock hour, i.e. they are not one of μία, δύο, τρεις, τέσσερις, πέντε … δώδεκα. So «Είναι 3,50», «Είναι 3,50 €», «3,50 €», «3.50» are right for «(Είναι) τρία και πενήντα»; «δύο και δύο» (C under 10), «Δέκα και δέκα κάνουν είκοσι» (not the whole clause), «Είναι 3,10 παιδιά», «Είναι 3,05» stay wrong. «Είναι πέντε και πενήντα» could be 5:50 or 5,50 €, so it stays a time (5:50 right, 5,50 wrong), and a bare «Δύο και είκοσι.» gets no digit form. Side effect: «Είναι 3:50» for the price «Είναι τρία και πενήντα» was right and is wrong now (τρία is not an hour) |
| R4 | **Fixed.** Where the pattern writes στη / τη before the digit 1 (bare hour, H:MM, και, παρά), στην / την is allowed: «Στην 1», «Στην 1:30», «Στην 1:40» for «Στις δύο παρά είκοσι», «την 1:00». «Στις 1», «Στο 1», «Στην 2», «Μένω στην 1 πλευρά» stay wrong |
| R5 | **Fixed.** `prepDigits` turns a dash between two digits into a space, as `normalizeAnswer` does: «10 – 14 βαθμοί», «10 14 βαθμοί», «18.30–20.00» right for «10–14 βαθμοί» / «18:30–20:00» with the flag on, as with it off. A hyphen («10-14») is now wrong with the flag on too, as it always was with it off. A dash between number words still becomes ¦ (finding 6: «23» for «είκοσι – τρεις» wrong). Flag on is now stricter than flag off in **0** of 196 535 pairs (was 4) |

**Flag off, the checker before digits (`dig_greek.ts.bak`) against the new one** (`r_off.mjs`): 3632 items (1961 lesson exercises, 22 exam items, 1649 drill questions), 110 091 pairs passed three ways: **0 differences**. The 1454 mutated digit keys give the same 709 intended rejections as in the verification, nothing else.

**Flag on, `r_greek.ts.bak` against the new one:**

- Every flag-on item as the app sets it (`r_on.mjs`): 198 items, 71 261 inputs (keys, options, right digit forms of both versions, the reviewer's attack set on every form and on the key, every answer and form of the other items of the lesson or drill): **0 verdict changes**. No item of the app reaches R2–R5 today.
- The time drill with digits forced on, 1 464 258 inputs (`r_attack_time.mjs`): **32 changes, all wrong → correct and all R4**: «στην 1», «στην 1:00», «στην 1:30», «στην 1 και μισή», «στην 1:20», «στην 1 παρά 20», «στην 1 παρά τέταρτο» and the same with 01, «.», « : ». The clock questions are words-only in the app, so a learner sees none of them.
- Every item as if it had the flag (`r_all.mjs`): 26 items where a digit form changes verdict, 113 850 attack inputs on them: **238 changes, all wrong → correct**, all right answers: R2 in ten sentences of the course (e2-l01.3.10, e2-l05.1.6, e3-l10.1.6, e5-l01.3.8, e5-l04.1.11, e5-l05.1.7, e5-l12.3.10, e5-l12.3.18, e5-l15.1.11, e5-l20.4.20: «στις 9:00 με το λεωφορείο», «μέχρι τις 12:00 πρέπει»), R4 (e2-l01.3.15, e4-l09.3.13 and five clock questions), R5 (e2-l20.1.0 «18:30 20:00»), R3 (eight `num.price` questions: «3,20», «13.40», «1 και 50»; words-only in the app). No wrong input became accepted.

**Checks:** `typecheck`, `validate:program` (one older warning, e4-l19), `test:answers` (615), `test:merge`, `test:drills` (16 drills, 1649 questions, ids and order unchanged, 543 digit checks), `build`, `smoke` (100 lessons): pass.
