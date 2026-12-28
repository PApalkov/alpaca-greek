# «Grammar before typed»: verification of the applied fixes

Reviewer role: senior teacher of Modern Greek to Russian speakers, Ελληνομάθεια examiner. Independent check of the uncommitted changes that close the five audits `docs/reviews/epoch1…5-grammar-before-typed.md` (2026-12-28). Read-only: nothing under `src/`, `scripts/` or the other `docs/` files was changed.

Indexes are 0-based as in the data: `[3.5]` is step 3, exercise 5; `s2 b4` is block 4 of step 2.

## Verdict

**The fixes hold. All 36 findings are closed in the lessons, no position moved, and every added Greek line is correct.** Nothing found blocks a commit.

Three things should still be fixed, none of them in a replaced exercise:

1. `docs/LESSON_PROMPT.md` now contradicts itself on whether a ready phrase may be typed.
2. The rule «χαίρομαι / συγγνώμη που» is on no page of the «Грамматика» tab, and the «Коротко» of its topic still says the opposite.
3. One exercise the section 1 audit missed is still ahead of its rule: e1-l10 `[2.20]` needs «η Μαρία, ο Νίκος» three lessons before the rule about names (e1-l13).

The rest are small: two rule cards now show an answer word for word, one sentence is drilled three times in e1-l03, one over-general Greek note.

## How it was checked

- `git diff -- src/program src/grammar/summaries.ts docs/LESSON_PROMPT.md` read in full.
- A script compared the pre-change copies (`gbtfix_epoch1…5.ts`) with the working tree, lesson by lesson, step by step, exercise by exercise.
- 34 touched or dependent lessons were dumped and read as the learner meets them: words, text, every grammar block with its `aside` / `card` / `on` flags, every exercise, and the rule card as `ruleCard` builds it, before and after.
- `checkAnswer` was run on the new answers (τη / την, σένα / εσένα, για εμένα, έναν / ένα, μία αρχαία πόλη, the reversed word order of e2-l14).
- `npm run validate:program` (OK, one old warning about e4-l19), `typecheck`, `test:support`, `test:drills`, `test:answers`: all pass.

Scripts are in the scratchpad with the prefix `gbtv_`.

## Findings, by severity

### Should fix

**1. `docs/LESSON_PROMPT.md`: two rules about ready phrases contradict each other**

- The new section says: «An exercise may ask for the phrase exactly as given, never for a choice inside it».
- The older text, a few screens below, says the opposite twice:
  - «Before a form is taught, it may appear in a dialogue only as a fixed phrase, and never as an exercise answer»
  - rule 5 of «Not slop»: «…give it as a ready phrase for hearing and saying, in a table «готовые фразы», never as a typed answer»
- The new section also cites e3-l08 as an example of the typed kind. Its table is headed «Готовые фразы» (no «выучи целиком»), is not an `aside`, and is never typed.
- A generator writing section 6 cannot tell which rule applies. The course now has two kinds of table and the guide should name both.
- Fix, in the first bullet of «Grammar before typed», replace the sentence «An exercise may ask for the phrase exactly as given, never for a choice inside it.» with:
  > There are two kinds of phrase table. (1) «Готовые фразы: выучи целиком» (`aside: true`, with the pointer line): short phrases whose words are known and whose grammar comes within a few lessons (από τη Ρωσία, με το αυτοκίνητο, Συγγνώμη που άργησα). An exercise may ask for such a phrase exactly as the table gives it, never for a choice inside it. (2) «Готовые фразы» for hearing and saying (e3-l08: Μπορώ να πληρώσω με κάρτα;), whose grammar is a section away: dialogues and speak goals only, never typed («Not slop», rule 5).
- Remove `e3-l08` from the list of examples in that bullet.
- In rule 5 of «Not slop» change «never as a typed answer» to «never as a typed answer (the typed kind is the «выучи целиком» table, see «Grammar before typed»)».
- In the sentence «Before a form is taught, it may appear in a dialogue only as a fixed phrase, and never as an exercise answer» add «unless a «Готовые фразы: выучи целиком» table of this or an earlier core lesson gives the phrase».

**2. e5-l12 `s2 b10–b11`: the rule «что = που» is on no tab page, and «Коротко» contradicts it**

- The table and the paragraph («После χαίρομαι, χάρηκα и συγγνώμη русское «что» — это που, а не ότι») are both `aside`. The section 5 audit itself says this note is the whole rule at this level.
- `src/grammar/summaries.ts`, topic `syntax`, still reads «Три русских «что»: τι — вопрос…; ότι — союз…; που — «который»», and the table row for που says only «который; не меняется». A learner who looks it up will write «Συγγνώμη ότι άργησα».
- Fix, minimum, in `summaries.ts` (`syntax`):
  - add a row after `["που", "который; не меняется", …]`: `["που", "что — после χαίρομαι, χάρηκα, συγγνώμη", "Χαίρομαι που ήρθες. Συγγνώμη που άργησα"]`
  - replace the paragraph with: «Русское «что»: τι — вопрос, и внутри фразы тоже (Δεν ξέρω τι θέλει); ότι — союз после λέω, ξέρω, νομίζω (Λέει ότι έρχεται); που — «который», а ещё «что» после χαίρομαι и συγγνώμη (Χαίρομαι που ήρθες)»
- Fuller fix, in `epoch5.ts`: give the e5-l12 grammar step `also: ["syntax"]` and replace `aside: true` on b10 and b11 with `on: ["syntax"]`. The «Прошедшее время» page and the rule card stay as they are (checked against `pageBlocks` and `ruleCard`).

**3. e1-l10 `[2.20]`: a name with the article is typed before its rule (finding 16 of section 1 is half closed)**

- `translate` «Мария работает в таверне, а Никос — в кафе.» → `Η Μαρία δουλεύει σε μια ταβέρνα και ο Νίκος σε μια καφετέρια.` No variant without the articles is accepted.
- The rule «Имя человека — тоже с артиклем» now lives in e1-l13 `s2 b8`, three lessons later. Before it the learner has only seen «ο Νίκος», «η Μαρία» in texts and prompts.
- It is the only such answer in e1-l01 … l12 (scanned).
- Fix: the rule's natural home is the lesson on ο / η / το. Append to the grammar step of e1-l04 («Род: ο, η, το», topic `articles`, so the tab gets it too):
  `{ kind: "p", text: "Имя человека — тоже с артиклем: ο Νίκος, η Μαρία, η Άννα. Без артикля — когда обращаешься (Γεια σου, Νίκο!) и после Με λένε" }`
- e1-l13 `b8` then stays as the reminder for «η φίλη μου η Άννα» and «με τον Πάβελ». The rule card of e1-l04 does not change (its two places are taken by b3 and b4).

### Small, real

**4. e1-l10 `s1` (summary table): the new row gives the answer of `[2.6]` word for word**

- Row: `["после σε, από, με", "με τους φίλους μου, από την Κύπρο"]`. The card of step 2 shows the whole table. `[2.6]` is `Το βράδυ τρώω με ___ φίλους μου.` → `τους`.
- Fix, in place: `["после σε, από, με", "με τον αδερφό μου, από την Κύπρο"]`.

**5. e1-l13 `s2 b7` (`card: true`): the card line holds the fix of spot `[3.15]`**

- Line: «После με — форма «кого? что?»: με τον φίλο μου, με την κόρη της, με τους φίλους μας». `[3.15]` is `…με [η κόρη] της.` → `με την κόρη της`.
- Fix, in place: «После με — форма «кого? что?»: με τον φίλο μου, με τη μαμά της, με τους φίλους μας». No exercise of the step asks for «τη μαμά».

**6. e1-l03 step 3: one sentence is now drilled three times**

- `[3.5]` gap `___ είμαστε από την Ελλάδα`, `[3.11]` build «Мы из Греции.» → `Είμαστε από την Ελλάδα.`, `[3.12]` spot `Εμείς [είναι] από την Ελλάδα.`, «Мы из Греции.». Items 11 and 12 follow each other with the same Russian line.
- Fix, `[3.12]` in place:
  `{ kind: "spot", el: "Εσείς [είναι] από εδώ;", fix: "Εσείς είστε από εδώ;", ru: "Вы отсюда?", explain: "εσείς — είστε; είναι — это «он, она» и «они»" }`

**7. e1-l03 rule card: the ready phrases are no longer on it**

- Before, the card's second line was «Страна — с артиклем: από τη Ρωσία, από την Ελλάδα, από την Κύπρο». Now the three phrase blocks are `aside`, the card has one line and a free place, and `[3.9]` «Она с Кипра.» has nothing on the card to lean on.
- Fix: add `card: true` to `s2 b4` (it stays `aside`). The card then shows its first two sentences, 142 characters: «Страна и город — с артиклем, и после από и σε у артикля особая форма: η Ρωσία → από τη Ρωσία. У η Κύπρος меняется и само слово: από την Κύπρο.»

**8. e2-l13 `s2 b6`: «το κλειδί για το σπίτι, για το αυτοκίνητο» says more than Greek does**

- «το κλειδί για το μπαλκόνι» is fine as a ready phrase. But «По-русски «от», по-гречески για» with house and car reads as a rule, and for those Greeks say `το κλειδί του σπιτιού`, `τα κλειδιά του αυτοκινήτου` (e5-l15 has exactly that: `τα κλειδιά του αυτοκινήτου`).
- Fix, in place: «Готовая фраза: το κλειδί για το μπαλκόνι — ключ от балкона. Здесь русское «от» — это για. Чаще говорят родительным падежом (το κλειδί του σπιτιού); он — в разделе 3».

**9. `docs/LESSON_PROMPT.md`: two smaller inaccuracies**

- «Practice, task and test lessons have no grammar step»: e1-l10 (practice) has one, the summary «Итог уроков 1–9». Write «have no grammar step that teaches something new (e1-l10 has only a summary table)».
- «A hint that names the form («ср. р.», «вин. мн.», «τη или την?») often hides a missing rule» sits against «Typed exercises»: «the hint names the slot (`"быть: вы"`, `"артикль: вин. мн."`)», with the same example. Add to the new bullet: «Naming the slot is right when a taught rule decides the form; check that one does».

### Matters of taste (no change needed)

- **e3-l06 `[3.18]`** `Πας κι εσύ με ___; — с ним` → `αυτόν`. Correct and it matches the lesson's table («με αυτόν — с ним»), but in this neutral context a Greek says `μαζί του`, as the lesson's own b7 notes. A contrast makes `αυτόν` natural: `Δεν πάω με τη Μαρία, πάω με ___. — с ним`.
- **e1-l09 `[3.15]`, `[3.16]`**: the hints «перед гласной», «перед μ» do the learner's work; «τη или την?» alone would test the rule. As a first drill they are acceptable.
- **e1-l09 `s2 b5`**: the example «με τον φίλο — с другом» uses a word of e1-l13. It is glossed, so nothing breaks; «με τον αδερφό — с братом» would use a taught word.
- **e1-l09 `[3.17]`**, **e3-l06 `[3.19]`**: the brackets take two words (`[τη κόρη]`, `[για εγώ]`) though one is wrong. This is the house style (`[από η θάλασσα]`), so left alone.
- **e2-l11 `b4` (τον μήνα) and e2-l17 `b6` (μετά + noun)** are `aside`; on the tab the rule is only a row of «Коротко» («Время», «Предлоги»). That is enough to find it. If the owner wants the explanation there too: `also: ["time"]` on the e2-l11 step with `on: ["time"]` on the block, and `also: ["prepositions"]` / `on: ["prepositions"]` for e2-l17. Cards do not change.
- **e4-l01 `[3.19]`** (a correct sentence with «δασκάλα ελληνικών») asks the learner to judge the article-less genitive fifteen lessons before e4-l16 explains it. The section 4 audit did not count it; a word in its `explain` («ελληνικών без артикля — «учительница чего»: так и надо») would help.
- **e3-l06 and e4-l01 cards**: the new exercises on strong pronouns and on `εδώ και έναν μήνα` get no help from the card (it shows the transport table and the lines on professions). The learner opens «Целиком». Not a leak, only less support.

## Checked and found clean

### 1. The 36 findings

Each flagged exercise now rests on a rule or a ready-phrase table that stands before it (a grammar step earlier in the same lesson, or an earlier lesson).

| Section | Finding | Closed by |
|---|---|---|
| 1 | e1-l03 `[3.5]`, `[3.6]`, `[3.12]`, `[3.11]` | replaced in place: pronouns and είμαι only; build tiles `είναι`, `είστε` |
| 1 | e1-l03 `[3.9]`, τη / την block | phrase table and two pointers in `s2` (all `aside`) |
| 1 | e1-l05 `[3.12]` τρία | `s2 b6` |
| 1 | e1-l06 `[3.14]`, e1-l10 `[2.1]` Λεμεσό | e1-l06 `s2 b4` |
| 1 | e1-l08 `[3.12]` | `s2 b5` |
| 1 | e1-l09 `[3.5]` νόστιμο, τη(ν) | `s2 b7`, `s2 b4` |
| 1 | e1-l10 `[2.6]`, e1-l13 `[3.15]`, `[3.17]` | e1-l09 `s2 b5`, e1-l13 `s2 b7` |
| 1 | e1-l13 `[3.7]`, e1-l14 `[3.6]` | e1-l13 `s2 b8` (see finding 3 for the one case before it) |
| 2 | e2-l01 `[3.5]` | table and warning in `s2` |
| 2 | e2-l06 `[3.16]` | word example and `s2 b8` |
| 2 | e2-l07 `[3.14]` | replaced (κλειστό); κλειστά moved to e2-l12 `[3.19]` |
| 2 | e2-l09 `[1.13]`, `[1.16]` | e2-l07 `extraWords` |
| 2 | e2-l11 `[3.16]` | `s2 b4` |
| 2 | e2-l13 `[3.7]` | `s2 b6` (wording: finding 8) |
| 2 | e2-l14 `[1.14]` | replaced; `από` + accusative and `βλέπω` are taught |
| 2 | e2-l17 `[3.10]` | `s2 b6` |
| 2 | e2-l19 `[1.14]` | e2-l18 `s2 b9–b10` |
| 3 | e3-l05 `[1.4]`, `[1.8]` | e3-l03 `s2 b6–b7` |
| 3 | οδό / Λεμεσό (l03, l05, l17) | e3-l03 `s2 b5`, e1-l06 `s2 b4` |
| 4 | e4-l05 `[1.8]` | e4-l01 `s2 b5` |
| 4 | e4-l16 `[3.14]`, `[3.23]` | e3-l03 table row and `s2 b3` |
| 4 | e4-l19 `[1.8]` | e4-l16 `s2 b12` |
| 4 | e4-l09 `[3.14]` (observation) | `explain` |
| 5 | e5-l15 `[1.5]`, `[1.9]` | e5-l12 `s2 b10–b11` |
| 5 | e5-l18 `[3.10]` | replaced (`αρχαία πόλη`) |
| 5 | έχασα (l18, l19, l20) | e5-l01 table row |

- Moving the ν rule from e1-l03 to e1-l09 opens no hole in between. Every answer of e1-l04 … l08 with στη / στην is either an example of the e1-l06 rule line (στη Λάρνακα, στην Αθήνα) or accepted both ways by the checker (στη Ρωσία).

### 2. New and replaced exercises

- **Words**: all taught by their lesson (αγαπάω e1-l07; μαμά, κόρη, οικογένεια e1-l08; δώρο e2-l18; Τετάρτη e2-l02). The validator agrees.
- **One answer each**:
  - e1-l03 `[3.5]` Εμείς, `[3.6]` εσύ
  - e1-l09 `[3.15]` την, `[3.16]` τη: a bare gap is checked strictly, so «την μαμά» is not let through
  - e2-l07 `[3.14]` κλειστό, e2-l12 `[3.19]` κλειστά
  - e2-l14 `[1.14]`: both word orders accepted, also with εμείς and with a kept ν
  - e3-l06 `[3.17]` σένα / εσένα; `[3.19]` για μένα / για εμένα (the second through `checkAnswer`)
  - e4-l01 `[3.22]` έναν / ένα
  - e5-l18 `[3.10]` with and without μια
- **No answer of a new exercise is on its rule card.** The two leaks found (findings 4 and 5) come from new card text against old exercises.

### 3. Greek and Russian

- No error in grammar, stress or the final ν in any added or changed line.
- Checked in particular: οικογένειά μου; τη Λεμεσό / την οδό / της οδού / της Λεμεσού; εδώ και έναν χρόνο, έναν μήνα; δεξιά από την τράπεζα; μετά το μάθημα, μετά τη δουλειά, μετά τις έξι; Έχετε ρέστα από πενήντα ευρώ;; Χάρηκα πολύ που σε είδα; μάθημα ελληνικών; the μπορώ table; the transliteration «ка́но та псо́нья».
- The Russian rule lines are accurate and short. The contrasts are well chosen: «по-русски «два ребёнка», а по-гречески как «два дети»», «хотя по-русски падежи разные».
- Every pointer names a rule title that exists («Хочу что? — винительный падеж», «Артикль в винительном: кого? что?», «Глаголы группы A и σε + артикль», «Числа и возраст», «Прилагательное — по роду существительного», «Μου αρέσει να…, παίζω и глаголы на -ώ», the e3-l06 title).

### 4. Consistency across lessons

- **Preposition + accusative**: e1-l09 (σε, από, με) → e2-l11 (adds για) → e3-l06 (full, pinned). They read as steps of one rule, on three different tab pages.
- **τη / την**: one statement (e1-l09), a pointer before it (e1-l03), reminders after it (e2-l02 for the days, e3-l11 for the pronoun). Both «Коротко» entries say the same.
- **Feminines in -ος**: e1-l06, e3-l01, e3-l03 and e4-l16 use the same words («изменяются как мужские», article stays feminine).
- **δεξιά / αριστερά από**: one home (e3-l03 table and paragraph), nothing repeated in e4-l16.
- **τον μήνα / φορές την εβδομάδα**: e2-l11 states it; e3-l13 now points back.
- **Names with the article**: e1-l13 agrees with e1-l02 (Με λένε Νίκο), e3-l01 (имена склоняются) and e4-l03 (обращение).
- **μετά / μετά από**: e2-l17 (μετά + article + noun, «после») and e5-l17 (μετά από + срок, «спустя», with bare μετά accepted) do not collide.
- **εδώ και**: rule, new gap, e4-l05 answer and the «Коротко» row agree.
- **`summaries.ts`**: the three edited rows («Предлоги»: δεξιά από, μετά; «Время»: в месяц, εδώ και) match the lessons. The only summary that no longer matches is `syntax` (finding 2).

### 5. Positions

- No lesson, step or exercise was inserted, deleted or reordered.
- 7 exercises changed in place, each the same kind at the same index: e1-l03 `[3.5]`, `[3.6]`, `[3.11]`, `[3.12]`; e2-l07 `[3.14]`; e2-l14 `[1.14]`; e5-l18 `[3.10]`. One more got only an `explain`: e4-l09 `[3.14]`.
- 11 exercises appended at the end of their step: e1-l09 `[3.15–17]`, e2-l12 `[3.19]`, e3-l06 `[3.17–19]`, e4-l01 `[3.22]`.
- Grammar blocks were added inside steps and none of the kept ones changed order. Block indexes are not progress keys.
- Outside the steps only `extraWords` of e2-l06 and e2-l07 changed.

### 6. Rule cards and the tab

- Cards changed in five steps only: e1-l03, e1-l09, e1-l10, e1-l13, e3-l03 (one more table row, 10 in all).
- e1-l09 now shows the τη / την line next to the table, which is what its new exercises need. It lost «Женский — только артикль…», but the table row «τη(ν)» still says it.
- e1-l13 swapped «του — его, της — её» for the με line; the table still has του / της.
- The cards of e1-l06, e2-l11, e2-l12, e2-l17, e2-l18, e3-l06, e4-l01, e4-l16, e5-l01 and e5-l12 are the same as before.
- `aside` blocks are off the tab as intended, and for all but one the rule is findable elsewhere:
  - -ος feminines: «Коротко» of «Род и артикль», «Винительный», «Родительный», and e4-l16
  - names: «Когда артикль нужен» (and e1-l04 after finding 3)
  - με + accusative: e1-l09
  - μπορώ: e4-l02; μαζί μου: e3-l06; τρία: e1-l11; νόστιμο: e1-l17
  - τον μήνα, μετά: «Коротко» rows
  - the exception is «που» (finding 2)

### 7. `docs/LESSON_PROMPT.md`

- The facts in «Grammar before typed» match the course: the lessons named, the block shape, `words.json` field `ex`, e1-l09 as the home of the ν rule and of preposition + accusative, e1-l13 for names, e2-l01 for μπορώ, the χάνω row.
- Item 3a of the self-review is usable.
- The section is fit for a generator once findings 1 and 9 are applied.

## What was applied

Applied on 2026-12-28, in place only: no lesson, step or exercise was inserted, deleted or reordered. Backups and the edit script are in the scratchpad with the prefix `gbtfix2_`. A snapshot of every rule card and every tab page before and after was compared (`gbtfix2_snap.mjs`).

- **1.** `docs/LESSON_PROMPT.md`: the first bullet of «Grammar before typed» names the two kinds of phrase table (text as proposed); `e3-l08` removed from its examples; rule 5 of «Not slop» and the «Before a form is taught…» sentence got the proposed additions.
- **2. Fuller fix.** e5-l12 grammar step: `also: ["syntax"]`; b10 (table) and b11 (paragraph) carry `on: ["syntax"]` instead of `aside`. `summaries.ts` (`syntax`): the new που row and the reworded paragraph. The validator accepts it; the «Синтаксис» page now shows only b10–b11 from that lesson; the «Прошедшее время» page and the e5-l12 rule cards are unchanged (snapshot).
- **3.** e1-l04 grammar step: the paragraph «Имя человека — тоже с артиклем: ο Νίκος, η Μαρία, η Άννα. Без артикля — когда обращаешься (Γεια σου, Νίκο!) и после Με λένε» appended (on the «Артикли» page too). It agrees with e1-l13 `s2 b8`, which stays as the reminder. The e1-l04 card is unchanged.
- **4.** e1-l10 `s1` row: «με τον αδερφό μου, από την Κύπρο».
- **5.** e1-l13 `s2 b7`: «…με τον φίλο μου, με τη μαμά της, με τους φίλους μας». No exercise of the step asks for it (the only later «με τη μαμά της» is a gap for μιλάει).
- **6.** e1-l03 `[3.12]`: `Εσείς [είναι] από εδώ;` → `Εσείς είστε από εδώ;`, «Вы отсюда?».
- **7.** e1-l03 `s2 b4`: `card: true` (still `aside`). The card now has the second line of 142 characters, as predicted.
- **8.** e2-l13 `s2 b6`: «Готовая фраза: το κλειδί για το μπαλκόνι — ключ от балкона. Здесь русское «от» — это για. Чаще говорят родительным падежом (το κλειδί του σπιτιού); он — в разделе 3». Agrees with e3 (genitive in l01–l02; «το κλειδί του σπιτιού» in a section 3 text) and e5-l15.
- **9.** `docs/LESSON_PROMPT.md`: «have no grammar step that teaches something new (e1-l10 has only a summary table)»; the hint bullet ends «Naming the slot is right when a taught rule decides the form; check that one does».
- **Taste, e3-l06 `[3.18]`:** `Ο Γιώργος πάει στο αεροδρόμιο. Δεν πάω με τη Μαρία, πάω με ___. — с ним` → `αυτόν` (same index, same answer and hint; all words taught by then).
- **Taste, e4-l01 `[3.19]`:** `explain` «Профессия без артикля, женская форма δασκάλα; ελληνικών тоже без артикля — «учительница чего», так и надо. Всё верно» (matches e4-l16).
- **Left:** the other matters of taste (e1-l09 hints and example, the two-word brackets, `also` for e2-l11 / e2-l17, the e3-l06 and e4-l01 cards).

Checks: `typecheck` clean; `validate:program` OK (the old e4-l19 warning only); `test:answers` 615 passed; `test:drills`, `test:support`, `test:merge` all passed; `build` OK; `smoke` e1–e5: all 20 lessons of each open without errors.
