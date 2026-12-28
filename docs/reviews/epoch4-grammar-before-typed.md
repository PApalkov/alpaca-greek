# Epoch 4 «Η ζωή μου στην Κύπρο» (A1.4): audit "grammar taught before typed"

Reviewer role: senior teacher of Greek as a foreign language for Russian-speaking adults, Ελληνομάθεια A1–A2 examiner. One question only: can every answer the learner must PRODUCE in `src/program/epoch4.ts` (typed, built from tiles, corrected in «найди ошибку», and the specific forms demanded by `write` hints, essay requirements and `speak` goals) be produced from (R) a grammar rule of this or an earlier lesson, or (P) a ready phrase given to learn whole (`words`, `extraWords` with examples, phrase tables)?

Method: all `grammar` steps and ready phrases of sections 1–3 were read first (dump: every block, every `extraWords` example), then all 20 lessons of section 4 in full: 459 exercises (335 of them productive: gap, translate, build, spot; the rest are `choose` and `listen`), 19 `write` / `essay` steps and 20 `speak` steps. Each claim "not taught" was checked by grep over `epoch1.ts` … `epoch4.ts` and `src/grammar/`. Nothing under `src/` or `scripts/` was changed.

## Verdict

1. **Section 4 keeps the rule.** No exercise drills a form whose rule comes later: **0 UNTAUGHT, 0 LATER-RULE-NOTE**. The e1-l03 problem (exercises on grammar the lesson does not teach) does not occur here.
2. Three small findings, all cheap to fix by adding one line to a grammar step: **1 THIN** (the case after `εδώ και`) and **2 DIALOGUE-ONLY** (`δεξιά / αριστερά από`, `μάθημα ελληνικών`). One further observation is not counted (an unexplained idiom as the shown answer while the rule-made variant is accepted).
3. The section handles "not yet" grammar the right way, and this is worth copying: e4-l17 marks past and future as «только узнавать» and tests them only with `choose`; e4-l11 and e4-l12 say what must not be built yet (`που` with prepositions, one-time future after `όταν / αν`) and no exercise asks for it; the exam lessons e4-l18 … l20 make the learner produce only numbers, words copied from the text and forms of sections 1–4, while the aorist and `θα έρθεις` stay in the readings and in `choose` options.

## Lessons and findings

| Lesson | Exercises (productive) | UNTAUGHT | DIALOGUE-ONLY | THIN | LATER-RULE-NOTE |
| --- | --- | --- | --- | --- | --- |
| e4-l01 | 22 (19) | 0 | 0 | 0 (the fix of finding 1 lands here) | 0 |
| e4-l02 | 21 (19) | 0 | 0 | 0 | 0 |
| e4-l03 | 22 (20) | 0 | 0 | 0 | 0 |
| e4-l04 | 27 (15) | 0 | 0 | 0 | 0 |
| e4-l05 | 11 (7) | 0 | 0 | **1** | 0 |
| e4-l06 | 19 (17) | 0 | 0 | 0 | 0 |
| e4-l07 | 20 (18) | 0 | 0 | 0 | 0 |
| e4-l08 | 20 (18) | 0 | 0 | 0 | 0 |
| e4-l09 | 27 (15) | 0 | 0 | 0 (one observation) | 0 |
| e4-l10 | 11 (7) | 0 | 0 | 0 | 0 |
| e4-l11 | 21 (19) | 0 | 0 | 0 | 0 |
| e4-l12 | 23 (21) | 0 | 0 | 0 | 0 |
| e4-l13 | 22 (20) | 0 | 0 | 0 | 0 |
| e4-l14 | 29 (17) | 0 | 0 | 0 | 0 |
| e4-l15 | 11 (7) | 0 | 0 | 0 | 0 |
| e4-l16 | 24 (22) | 0 | **1** (two exercises) | 0 | 0 |
| e4-l17 | 27 (23) | 0 | 0 | 0 | 0 |
| e4-l18 | 38 (9) | 0 | 0 | 0 | 0 |
| e4-l19 | 27 (17) | 0 | **1** | 0 | 0 |
| e4-l20 | 37 (25) | 0 | 0 | 0 | 0 |
| **Total** | **459 (335)** | **0** | **2** | **1** | **0** |

## Findings

### 1. e4-l05, step 1, exercise 8: `εδώ και έναν χρόνο` (THIN)

- **Exercise as written:** `{ kind: "translate", ru: "Я учу греческий уже год.", answer: "Μαθαίνω ελληνικά εδώ και έναν χρόνο.", accept: [… "εδώ και ένα χρόνο" …] }`
- **Form not taught:** the accusative of the term after `εδώ και`. The rule (e4-l01, step 2 «Профессии: он и она; ως; εδώ και») says «εδώ και + срок» and never names the case. Its examples are `δέκα χρόνια`, `μία εβδομάδα`, `τέσσερις μήνες`, none of which shows a case, and the next block gives the singular in the nominative: «ένας χρόνος, δύο χρόνια … ένας μήνας, έξι μήνες». A learner who follows the rule writes `εδώ και ένας χρόνος`, which is marked wrong. The only place the right form is seen before this exercise is the prompt of e4-l01 step 3 ex 4 («— Έναν χρόνο; — Όχι, …»), with no comment.
- **Where the rule is first taught:** nowhere in sections 1–4 (grep: `έναν χρόνο` occurs only in these two exercises; `έναν μήνα` only in a speak goal of e4-l16). Time «when» in the accusative is taught (`τη Δευτέρα` e2-l02, `τον χειμώνα` e3-l07), duration is not.
- **Class:** THIN.
- **Fix:** change the block in place in e4-l01, step 2 (the `p` tagged `on: ["nouns", "time"]`):
  - old: «ο χρόνος — год (и «время»: δεν έχω χρόνο). Во множественном числе форма особая, среднего рода: ένας χρόνος, δύο χρόνια, δέκα χρόνια. Месяц — ο μήνας: ένας μήνας, έξι μήνες. Возраст — другое слово: είμαι τριάντα χρονών»
  - new: «ο χρόνος — год (и «время»: δεν έχω χρόνο). Во множественном числе форма особая, среднего рода: ένας χρόνος, δύο χρόνια, δέκα χρόνια. Месяц — ο μήνας: ένας μήνας, έξι μήνες. Срок после εδώ και стоит в винительном падеже («сколько времени?»), и в мужском роде это видно: εδώ και έναν χρόνο — уже год, εδώ και έναν μήνα — уже месяц (не ένας χρόνος). Возраст — другое слово: είμαι τριάντα χρονών»
  - and append at the END of e4-l01 step 3, so that the form is practised where it is taught: `{ kind: "gap", prompt: "Ζω στη Λάρνακα εδώ και ___ μήνα. — (один) месяц", answer: "έναν", accept: ["ένα"], hint: "ένας: после εδώ και — кого? что?" }`
  - e4-l05 ex 8 then stays as it is.

### 2. e4-l16, step 3, exercises 14 and 23: `αριστερά από`, `δεξιά από` (DIALOGUE-ONLY)

- **Exercises as written:**
  - ex 14: `{ kind: "translate", ru: "Лестница — слева от входа.", answer: "Η σκάλα είναι αριστερά από την είσοδο.", … }`
  - ex 23: `{ kind: "translate", ru: "Лифт не работает, но лестница — справа от выхода.", answer: "Το ασανσέρ δεν δουλεύει, αλλά η σκάλα είναι δεξιά από την έξοδο.", … }`
- **Form not taught:** `δεξιά / αριστερά από + винительный` («справа / слева от»). The course teaches `δεξιά`, `αριστερά` only as adverbs (e3-l03: `Στρίβετε δεξιά`), and its lists of place words with `από` are closed: `κάτω από`, `πίσω από`, `μπροστά από` (e2-l13), `απέναντι από`, `μακριά από` (e3-l03). The phrase stands in this lesson's reading («Το ασανσέρ είναι δεξιά από την είσοδο») and once in the reading of e3-l19, in no rule and in no phrase list. Ex 14 also asks for `αριστερά από`, which the reading does not have at all.
- **Where the rule is first taught:** nowhere in sections 1–5 (grep over `epoch1.ts` … `epoch5.ts` and `src/grammar/`).
- **Class:** DIALOGUE-ONLY (the analogy with `απέναντι από` is close, so the learner can guess, but it is a guess).
- **Fix (a):** append to the blocks of e4-l16, step 2, next to the note about floors:
  `{ kind: "p", text: "«Справа от, слева от» — δεξιά από, αριστερά από + винительный падеж, как απέναντι από и πίσω από: δεξιά από την είσοδο — справа от входа, αριστερά από το ασανσέρ — слева от лифта. Без дополнения — просто δεξιά, αριστερά: Η σκάλα είναι αριστερά", aside: true }`
  (`aside` because the step's topic is «Существительные».) The better permanent home is the table of e3-l03 («Дорога: ευθεία, δεξιά, απέναντι από, κοντά σε», topic `prepositions`): one more row `["δεξιά από / αριστερά από + вин.", "справа от / слева от (входа)"]`. That file belongs to the section 3 audit; if the row is added there, the note in e4-l16 can shrink to a reminder. Exercises 14 and 23 stay as they are.

### 3. e4-l19, step 1, exercise 8: `μάθημα ελληνικών` (DIALOGUE-ONLY)

- **Exercise as written:** `{ kind: "translate", ru: "Два раза в неделю у меня урок греческого.", answer: "Δύο φορές την εβδομάδα έχω μάθημα ελληνικών.", accept: ["Έχω μάθημα ελληνικών δύο φορές την εβδομάδα.", "Δύο φορές την εβδομάδα έχω ελληνικά.", "Έχω ελληνικά δύο φορές την εβδομάδα."] }`
- **Form not taught:** the genitive without an article that names the kind of thing («урок чего», «учитель чего»). The genitive plural itself is taught (e3-l02: `των + -ων`), but every rule and example of e3-l01, e3-l02 and e4-l16 has the article, so the rule-made answer is `μάθημα των ελληνικών`, which is not accepted (rightly: it is not what Greeks say). The sentence is verbatim in this lesson's model text (Ira's message, step 0); `δασκάλα ελληνικών` is also read in e4-l01 (a correct `spot`), again without a word of explanation.
- **Where the rule is first taught:** nowhere in sections 1–4.
- **Class:** DIALOGUE-ONLY. The lesson is a practice lesson and has no grammar step, so the phrase needs a home in an earlier core lesson.
- **Fix (a):** append to the blocks of e4-l16, step 2 (after «Родительный падеж («чей? чего?») по типам»), so that it also appears on the «Родительный падеж» page:
  `{ kind: "p", text: "Родительный падеж без артикля называет вид предмета — «урок чего, учитель чего»: μάθημα ελληνικών — урок греческого, δασκάλα ελληνικών — учительница греческого (τα ελληνικά → των ελληνικών). С артиклем это конкретный владелец: το μάθημα της Ελένης — урок Элени. Выучи целиком: έχω μάθημα ελληνικών", on: ["genitive"] }`
  The exercise stays as it is. If the owner prefers not to add a rule line, the alternative (b) is to change the exercise in place to a sentence the learner can build: `{ kind: "translate", ru: "Два раза в неделю у меня урок с Элени.", answer: "Δύο φορές την εβδομάδα έχω μάθημα με την Ελένη.", accept: ["Έχω μάθημα με την Ελένη δύο φορές την εβδομάδα.", "Δύο φορές την εβδομάδα έχω μάθημα με τη δασκάλα μου."] }`. I recommend (a): `μάθημα ελληνικών` is a phrase a learner needs for the exam message.

### Observation, not counted: e4-l09, step 3, exercise 14: `Είστε ανοιχτά;`

`{ kind: "translate", ru: "Вы открыты в субботу? (на «вы»)", answer: "Είστε ανοιχτά το Σάββατο;", accept: ["Είστε ανοιχτοί το Σάββατο;", …] }`. The rule-made answer `ανοιχτοί` is accepted, so the exercise is producible and the owner's rule holds. But the answer the app shows is the idiom with the neuter plural (`είμαστε ανοιχτά`, `είμαστε κλειστά`: said of a shop, a bank), which stands only in the texts of e4-l09, l16 and l18 and is explained nowhere. Cheap repair, in place: add `explain: "О магазине, банке, почте говорят в среднем роде мн. ч.: Είστε ανοιχτά; Είμαστε κλειστά. Ανοιχτοί тоже верно"` to this exercise.

## Clean lessons

e4-l01, l02, l03, l04, l06, l07, l08, l09 (one observation), l10, l11, l12, l13, l14, l15, l17, l18, l20: every produced form is covered by a rule of the lesson or of an earlier one, or by a listed ready phrase. Checked in particular, because they looked risky and turned out to be covered: `τηλεφωνεί`, `προτιμούν` (table in e4-l02); `κανέναν`, `καμία`, `κάποιον τεχνικό` (table in e4-l07); `όλη τη νύχτα` (όλος + article, e4-l06); `πηγαίνει εκδρομή` (note in e4-l12); `την πρώτη Απριλίου`, `Μαΐου` (e4-l13); `μέρη`, `μέλη` (το λάθος — τα λάθη, e3-l13 and e4-l16); `προσκλήσεις` (table in e4-l16); `Καλό Πάσχα`, `Κανένα πρόβλημα`, `Πόσο καιρό…;`, `τα γενέθλιά σου` (given as phrases in their lessons); `θα είμαι στο σπίτι` in the l20 note (e2-l16); letter formulas `Με εκτίμηση`, `Με αγάπη`, `Φιλιά` (given verbatim in the essay requirements).

## Patterns worth a rule in the generation guide

1. **A construction with a slot must name the case of the slot and show it in the masculine singular.** «εδώ και + срок» was illustrated only with plurals and a feminine, where the case is invisible; the masculine singular appeared for the first time as a typed answer four lessons later. The same applies to any new preposition-like word.
2. **Practice, task and test lessons have no grammar step, so they cannot introduce anything that is then typed.** A phrase from their model text may be asked in `translate` only if an earlier core lesson has it as a rule or a ready phrase; otherwise the phrase goes into the nearest earlier core lesson's grammar step (or the exercise asks for something else). `μάθημα ελληνικών` slipped through this way.
3. **Place words with `από` / `σε` are taught as a closed list** (e2-l13, e3-l03). A new member (`δεξιά από`, `αριστερά από`; later `γύρω από`, `ανάμεσα σε`) must be added to a table before a `translate` needs it; a line in a reading is not enough.
4. **When the shown answer is an idiom and the rule-made variant sits in `accept`, add `explain`** (`Είστε ανοιχτά;`). Otherwise the learner is told "correct" and shown a form nobody explained.
5. **Keep what section 4 does well as a stated rule:** forms for recognition only get a block that says «только узнавать» and are tested only with `choose`; a rule block ends with what must not be built yet and where it comes («раздел 6; до тех пор таких фраз не строй»); in exam-format lessons the learner produces numbers, copied words and already taught forms only.

## What was applied

Applied on 2026-12-28 in `src/program/epoch4.ts` (no exercise replaced; one appended).

1. `e4-l05` εδώ και έναν χρόνο: **applied as proposed**: the χρόνος paragraph of e4-l01 step 2 now names the case («Срок после εδώ και стоит в винительном падеже…, εδώ και έναν χρόνο, εδώ και έναν μήνα (не ένας χρόνος)»), and a gap is appended at the end of e4-l01 step 3 (new index 22): `Ζω στη Λάρνακα εδώ και ___ μήνα. — (один) месяц` → `έναν` (accept `ένα`). The «Время» «Коротко» row now reads «εδώ και + срок в вин. п., настоящее время … (έναν χρόνο)».
2. `e4-l16` ex 14 and 23, δεξιά / αριστερά από: **applied in the preferred permanent home**, a row of the e3-l03 table plus one clause in its paragraph (see the section 3 report, item 5). No note was added to e4-l16, so the phrase has one home; the «Предлоги» «Коротко» got the row.
3. `e4-l19` μάθημα ελληνικών: **applied as proposed (a)**: paragraph appended to e4-l16 step 2 with `on: ["genitive"]`.
4. Observation `e4-l09` Είστε ανοιχτά;: **applied as proposed** (the `explain`).
