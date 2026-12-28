# Section 2 (A1.2 «Η μέρα μου»): grammar taught before typed

Scope: `src/program/epoch2.ts`, lessons e2-l01 … e2-l20: every exercise of every practice step (355), the hints and models of the `write` steps, the requirements of the `essay` steps and the goals of the `speak` steps. "Earlier" means all grammar steps, words and word examples of section 1 and of the preceding lessons of section 2.

The rule checked: every form the learner must produce (type, build, choose between forms, correct in «найди ошибку») comes from (R) a rule in a grammar step of this or an earlier lesson, or (P) a ready phrase given to learn whole (a word entry with its example, a phrase table, a «готовая фраза» block).

Nothing in `src/` or `scripts/` was changed. Indexes are 0-based, as in the data. Every fix below changes an exercise in place, appends at the end of a step, edits grammar blocks inside their step or edits a word list; none inserts, deletes or reorders lessons, steps or exercises.

Not counted as producing: `listen` (the learner hears the form) and `choose` (comprehension only; none of the 65 in the section asks for a form).

## Verdict

**Section 2 is nearly clean: 10 of 355 exercises (2.8 %) ask for something that was not taught, and only one of them drills an untaught grammatical form.** Nothing here is like e1-l03.

- The section already follows the decided pattern where it matters most. e2-l16 teaches only θα + present and says «Будущее "сделаю один раз" — в разделе 6. Пока говори о планах так…»; e2-l18 gives έλα, κάθισε, πάρε as ready forms and says «Как образуется повелительное от других глаголов — в разделе 7». The exercises of both lessons stay inside those limits.
- The one real grammar gap: e2-l07 asks for the neuter plural of an adjective (κλειστά) five lessons before adjective plurals are taught (e2-l12).
- The other findings are small: one new verb type given only as a one-line aside (μπορώ), and seven translations whose key phrase (a preposition choice or a collocation) is in the lesson's text but in no rule, word entry or phrase table.

| Class | Exercises |
|---|---|
| UNTAUGHT | 2 |
| DIALOGUE-ONLY | 7 |
| THIN | 1 |
| LATER-RULE-NOTE | 0 |

## By lesson

| Lesson | Type | Exercises | UNTAUGHT | DIALOGUE-ONLY | THIN | LATER-RULE-NOTE |
|---|---|---|---|---|---|---|
| e2-l01 | core | 16 | – | – | 1 | – |
| e2-l02 | core | 17 | – | – | – | – |
| e2-l03 | core | 17 | – | – | – | – |
| e2-l04 | practice | 23 | – | – | – | – |
| e2-l05 | task | 9 | – | – | – | – |
| e2-l06 | core | 17 | 1 | – | – | – |
| e2-l07 | core | 17 | 1 | – | – | – |
| e2-l08 | core | 16 | – | – | – | – |
| e2-l09 | practice | 25 | – | 2 | – | – |
| e2-l10 | task | 9 | – | – | – | – |
| e2-l11 | core | 19 | – | 1 | – | – |
| e2-l12 | core | 19 | – | – | – | – |
| e2-l13 | core | 16 | – | 1 | – | – |
| e2-l14 | practice | 26 | – | 1 | – | – |
| e2-l15 | task | 9 | – | – | – | – |
| e2-l16 | core | 18 | – | – | – | – |
| e2-l17 | core | 16 | – | 1 | – | – |
| e2-l18 | core | 16 | – | – | – | – |
| e2-l19 | practice | 24 | – | 1 | – | – |
| e2-l20 | test | 26 | – | – | – | – |
| **Total** | | **355** | **2** | **7** | **1** | **0** |

## Findings

### e2-l01

**1. Step 3, exercise 5 — THIN**

- As written: `gap` «___ στις έξι; — Вы можете в шесть?» → `Μπορείτε`, hint «мочь: вы».
- Form not really taught: μπορώ is the learner's first verb of a third conjugation type (-ώ, -είς, -εί, -ούμε, -είτε, -ούν). Section 1 taught only group A (μένω) and group B (μιλάω). The lesson gives the six forms in one `aside` line (step 2: «μπορώ — «могу»: μπορώ, μπορείς, μπορεί, μπορούμε, μπορείτε, μπορούν…»), with no word that this is neither A nor B. A learner who applies group B writes μποράτε.
- Rule first taught: e4-l02, «Μου αρέσει να…, παίζω и глаголы на -ώ» (the table «οδηγώ — тип μπορώ (-ώ, -είς)»).
- Fix (a), in step 2 of e2-l01: replace the aside paragraph about μπορώ with a table and a pointer line, both `aside: true` (the step's topic is «time», so they stay off the grammar tab):
  - table, head `["Кто", "μπορώ — мочь"]`, rows: `["εγώ", "μπορώ"]`, `["εσύ", "μπορείς"]`, `["αυτός, αυτή", "μπορεί"]`, `["εμείς", "μπορούμε"]`, `["εσείς", "μπορείτε"]`, `["αυτοί", "μπορούν"]`
  - paragraph: «μπορώ — не группа A и не группа B: не μποράς, μποράτε, а μπορείς, μπορείτε. Пока выучи эти шесть форм целиком: Μπορείς στις έξι; — Ты можешь в шесть? Почему так — в правиле «Μου αρέσει να…, παίζω и глаголы на -ώ» (раздел 4)»
- The exercise itself stays. With the table the other uses in the section are covered too (Μπορείς, Μπορούμε in the write hints and speak goals of e2-l01, e2-l03, e2-l05).

### e2-l06

**2. Step 3, exercise 16 — UNTAUGHT (ready phrase missing)**

- As written: `translate` «Мелочи у меня нет. У вас есть сдача с пятидесяти евро?» → `Δεν έχω ψιλά. Έχετε ρέστα από πενήντα ευρώ;`
- Not taught: «сдача с …» = ρέστα από. The words are given (τα ρέστα: «Ορίστε τα ρέστα σας.», τα ψιλά: «Δεν έχω ψιλά.»), the grammar aside says only «Сдача — τα ρέστα, мелочь — τα ψιλά». The phrase «Έχετε ρέστα από πενήντα ευρώ;» is not in the dialogue, in a rule or in an example. It first appears in e2-l10 (step 1, exercise 5), as the prompt of a gap.
- Rule first taught: nowhere in sections 1–5 (it is a fixed phrase, not a rule).
- Fix (a), two small edits in e2-l06:
  - `extraWords`, entry τα ψιλά: example → `{ el: "Δεν έχω ψιλά. Έχετε ρέστα από πενήντα ευρώ;", ru: "У меня нет мелочи. У вас будет сдача с пятидесяти евро?" }`
  - step 2, the aside about πληρώνω: add at the end «Готовая фраза у кассы: Έχετε ρέστα από πενήντα ευρώ; — У вас будет сдача с пятидесяти евро?»

### e2-l07

**3. Step 3, exercise 14 — UNTAUGHT**

- As written: `gap` «Την Τετάρτη το απόγευμα τα μαγαζιά είναι ___. — закрыты» → `κλειστά`, hint «закрытый: мн. ч., ср. р.».
- Form not taught: the plural of an adjective. Section 1 taught adjectives in the singular only (e1-l17, «Прилагательное — по роду существительного»). The word entry gives «Το φαρμακείο είναι κλειστό» and «Οι τράπεζες είναι κλειστές»; the dialogue has only «το μαγαζί δίπλα είναι κλειστό». κλειστά occurs nowhere before this exercise.
- Rule first taught: e2-l12, «Прилагательные: -ος / -α / -ο и мн. ч.».
- Fix (b), replace in place (same kind, the lesson's own word in a taught form):
  - `{ kind: "gap", prompt: "Σήμερα είναι Τετάρτη: το απόγευμα το μαγαζί είναι ___. — закрыт", answer: "κλειστό", hint: "закрытый: ср. р." }`
- So that the plural is still practised, append at the end of step 3 of e2-l12:
  - `{ kind: "gap", prompt: "Το μαγαζί είναι κλειστό. → Την Τετάρτη το απόγευμα τα μαγαζιά είναι ___.", answer: "κλειστά", hint: "ср. р., мн. ч." }`

### e2-l09

**4. Step 1, exercises 13 and 16 — DIALOGUE-ONLY**

- As written:
  - 13: `translate` «Павел ходит за продуктами в пятницу вечером.» → `Ο Πάβελ κάνει τα ψώνια την Παρασκευή το βράδυ.`
  - 16: `translate` «В воскресенье София никогда не ходит за покупками.» → `Την Κυριακή η Σοφία δεν κάνει ποτέ ψώνια.`
- Not taught: «ходить за продуктами» = κάνω (τα) ψώνια. The phrase is in the reading of this lesson and in one dialogue line of e2-l07 («κάνεις εσύ τα ψώνια σήμερα;»). The word entry τα ψώνια has «Πάω για ψώνια.» and «Τα ψώνια είναι στο αυτοκίνητο.»; no rule or phrase table has κάνω τα ψώνια. The `write` hint of step 4 («Κάνω τα ψώνια …») relies on it too.
- Rule first taught: nowhere in sections 1–5.
- Fix (a). e2-l09 is a practice lesson without a grammar step, so the phrase goes to the lesson that introduces the word. In e2-l07 add to `extraWords`:
  - `{ el: "κάνω τα ψώνια", tr: "ка́но та псо́нья", ru: "делать покупки, ходить за продуктами", example: { el: "Η Μαρία κάνει τα ψώνια το Σάββατο.", ru: "Мария ходит за продуктами в субботу." } }`
- Both exercises stay.

### e2-l11

**5. Step 3, exercise 16 — DIALOGUE-ONLY**

- As written: `translate` «Квартира стоит пятьсот евро в месяц.» → `Το διαμέρισμα κάνει πεντακόσια ευρώ τον μήνα.`
- Not taught: «в месяц» = the accusative with the article and no preposition (τον μήνα). The only cover is the last dialogue line («εξακόσια ευρώ τον μήνα»). The nearest rule is about another word (e2-l07: «Цена за кило — το κιλό»); the word entry ο μήνας has «Τον επόμενο μήνα πάμε διακοπές», which is a different use.
- Rule first taught: nowhere in sections 1–5 as a rule (e3-l13 has «μία φορά την εβδομάδα, δύο φορές τη μέρα» in a vocabulary aside).
- Fix (a), append to step 2 of e2-l11 (it fits the step: the accusative of a masculine noun):
  - `{ kind: "p", text: "«В месяц», «в неделю», «в день» — винительный с артиклем, без предлога, как το κιλό в ценах: εξακόσια ευρώ τον μήνα — шестьсот евро в месяц (ο μήνας → τον μήνα); τρεις φορές την εβδομάδα — три раза в неделю" }`
- The same line covers «τρεις φορές την εβδομάδα», which the speak goal of e2-l16 uses.

### e2-l13

**6. Step 3, exercise 7 — DIALOGUE-ONLY**

- As written: `translate` «— Что ты ищешь? — Ключ от балкона.» → `Τι ψάχνεις; Το κλειδί για το μπαλκόνι.` (accepted also: από το μπαλκόνι, του μπαλκονιού).
- Not taught: «ключ от …» = το κλειδί για. It stands in the reading («Ψάχνεις το κλειδί για το μπαλκόνι;») and in the `write` model, but no rule or word entry gives it; the lesson's rule covers only the six place expressions. A Russian speaker has no way to choose για here except by recalling the text.
- Rule first taught: nowhere in sections 1–5.
- Fix (a), append to step 2 of e2-l13:
  - `{ kind: "p", text: "Готовая фраза: το κλειδί για το μπαλκόνι — ключ от балкона. По-русски «от», по-гречески για: το κλειδί για το σπίτι, για το αυτοκίνητο", aside: true }`

### e2-l14

**7. Step 1, exercise 14 — DIALOGUE-ONLY**

- As written: `translate` «Большой балкон выходит на море.» → `Το μεγάλο μπαλκόνι βλέπει στη θάλασσα.`
- Not taught: «выходит на» = βλέπει σε. It is an idiom of the reading (second advert) and nothing else; the lesson has no grammar step and no word list.
- Rule first taught: nowhere in sections 1–5.
- Fix (b), replace in place with a sentence the learner can build from taught grammar (από + accusative from e2-l11, βλέπω from e1-l16), on the same content:
  - `{ kind: "translate", ru: "С большого балкона мы видим море.", answer: "Από το μεγάλο μπαλκόνι βλέπουμε τη θάλασσα.", accept: ["Βλέπουμε τη θάλασσα από το μεγάλο μπαλκόνι."] }`
- The idiom stays in the reading, where comprehension question 0 and the text itself carry it.

### e2-l17

**8. Step 3, exercise 10 — DIALOGUE-ONLY**

- As written: `translate` «Конечно! Пойдём в кино после урока.» → `Βέβαια! Πάμε στο σινεμά μετά το μάθημα.`
- Not taught: μετά + noun («после чего-то»). The learner knows μετά as the adverb «потом» (e1-l18: word entry, and the aside «σήμερα, αύριο, μετά обычно стоят в начале»). With a noun it appears only in texts: e2-l01 «μετά τη δουλειά», e2-l02 «μετά τις έξι», and the first line of this lesson's dialogue, «μετά το μάθημα». The list in e2-l11 («После σε, με, για, από — тоже винительный») does not include it.
- Rule first taught: nowhere in sections 1–5 (e3-l06, «Простые предлоги…», does not list μετά either).
- Fix (a), append to step 2 of e2-l17:
  - `{ kind: "p", text: "μετά + существительное с артиклем в винительном — «после»: μετά το μάθημα, μετά τη δουλειά, μετά τις έξι. Без существительного μετά — «потом»: Και μετά φαγητό στην ταβέρνα;" }`

### e2-l19

**9. Step 1, exercise 14 — DIALOGUE-ONLY**

- As written: `translate` «Летом берите с собой воду.» → `Το καλοκαίρι πάρτε νερό μαζί σας.`
- Not taught: «с собой» = μαζί + μου / σου / σας. In section 2 it occurs only in texts and prompts (e2-l04 «είναι μαζί μου», e2-l16 «δεν θα είναι μαζί μας» inside the rule about δεν θα, this lesson's reading and the prompt of exercise 8). The learner knows μαζί only as «вместе».
- Rule first taught: e3-l06, «Простые предлоги: σε, από, με, για, χωρίς, μέχρι…» («Со мной, с тобой, с нами» чаще говорят с μαζί: μαζί μου, μαζί σου, μαζί μας); again in e5-l13.
- Fix (a). e2-l19 has no grammar step, so the phrase goes to e2-l18, where πάρε / πάρτε are taught. Append to step 2 of e2-l18:
  - table, head `["Готовые фразы: выучи целиком", "По-русски"]`, rows: `["Πάρε νερό μαζί σου", "Возьми с собой воду"]`, `["Πάρτε νερό μαζί σας", "Возьмите с собой воду"]`
  - `{ kind: "p", text: "μαζί μου, μαζί σου, μαζί σας — «со мной, с тобой, с вами», здесь «с собой». Подробно — в теме «Простые предлоги» (раздел 3)" }`

## Checked and passed (borderline, not counted)

- **e2-l08, step 3, exercises 5 and 8** («έχει πολύ κόσμο»). Impersonal έχει («там есть») gets its rule only in e2-l13, and πολύ with a masculine noun is never explained in the section. The whole phrase is in the word entry ο κόσμος («Έχει πολύ κόσμο σήμερα.»), so it counts as a ready phrase. A line «έχει πολύ κόσμο — много народу: готовая фраза» in the grammar step would make it explicit.
- **e2-l05, step 1, exercise 8** («Γράψε ___!» → μου). Γράψε is given in the prompt; μου = «мне» is the gloss of the word since e1-l08.
- **e2-l02, exercises 0, 1; e2-l20, step 4, exercise 1** (τη / την). The lesson's own rule («Перед Τ, Π, Κ пишем την») covers every day of the week asked.
- **e2-l06, step 2**: the paragraph on gendered hundreds (διακόσιοι, διακόσιες, χίλιες) is not practised in the section and no exercise asks for it. It is an honest note; it could carry `aside: true`.
- **e2-l16 and e2-l18** are the model for the decided pattern: a limited rule, a pointer to the section where the full rule comes, and exercises that never step outside the limit (no θα φάω, no imperative of another verb).

## Clean lessons

e2-l02, e2-l03, e2-l04, e2-l05, e2-l08, e2-l10, e2-l12, e2-l15, e2-l16, e2-l18, e2-l20.

## Patterns worth a rule in the generation guide

1. **A translate answer may not hinge on a preposition or collocation that only the text shows.** Six of the ten findings are this: ρέστα από, κάνω τα ψώνια, το κλειδί για, βλέπει στη θάλασσα, μετά το μάθημα, μαζί σας. Before writing a `translate` or `build`, ask: which word of the answer could the learner not choose from the rules and word entries? If there is one, the phrase goes into a word example or a «Готовые фразы: выучи целиком» table first.
2. **Practice, task and test lessons have no grammar step, so they cannot teach a phrase.** Everything their exercises need must already sit in a rule, word entry or phrase table of an earlier core lesson. A new idiom of their reading may be asked about in `choose`, not typed.
3. **A new adjective is drilled only in the cells of the paradigm taught so far.** κλειστός arrived in e2-l07 and was asked in the plural; plurals of adjectives come in e2-l12. The same holds for nouns and verbs of a type not met yet.
4. **A verb of a conjugation type not yet taught gets a full table and a warning, not one inline list.** μπορώ in e2-l01: say that it is neither group A nor group B, give the six forms as a table to learn whole, and point to the lesson where the type is explained.
5. **An adverb that starts working as a preposition needs one line when it is first typed.** μετά («потом» → «после» + accusative) and μαζί («вместе» → μαζί μου) slipped through because the word itself was already known.
6. **Keep doing what e2-l16 and e2-l18 do:** state the limit of the rule in the grammar step («Пока говори так…», «Это самые частые готовые формы»), name the section where the rest comes, and keep every exercise, write hint and speak goal inside that limit.

## What was applied

Applied on 2026-12-28 in `src/program/epoch2.ts` (two exercises replaced in place, one appended).

1. `e2-l01` μπορώ: **applied as proposed**: the aside line was replaced by an aside table «Кто | μπορώ — мочь» and an aside paragraph («не группа A и не группа B… Почему так — в правиле «Μου αρέσει να…, παίζω и глаголы на -ώ» (раздел 4)»). The rule card of the step is unchanged.
2. `e2-l06 [3.16]` ρέστα από: **applied as proposed** (example of τα ψιλά, and the phrase added at the end of the πληρώνω aside).
3. `e2-l07 [3.14]`: **applied as proposed**, replaced in place: `Την Τετάρτη το απόγευμα τα μαγαζιά είναι ___. — закрыты` (κλειστά) → `Σήμερα είναι Τετάρτη: το απόγευμα το μαγαζί είναι ___. — закрыт` (κλειστό). Appended at the end of `e2-l12` step 3 (new index 19): `Το μαγαζί είναι κλειστό. → Την Τετάρτη το απόγευμα τα μαγαζιά είναι ___.` → `κλειστά`.
4. `e2-l09 [1.13]`, `[1.16]`: **applied as proposed**: `extraWords` of e2-l07 gets `κάνω τα ψώνια` with the example «Η Μαρία κάνει τα ψώνια το Σάββατο.» (the validator finds it in the dialogue and the exercises).
5. `e2-l11 [3.16]` τον μήνα: **applied, as an `aside`**: the step's topic is «adjectives»; the «Время» page's «Коротко» now carries the rule instead (row «сколько раз; в месяц — артикль в вин. п., без предлога»). Wording extended by «δύο φορές τη μέρα — два раза в день». For consistency the e3-l13 vocabulary note on η φορά now says «(винительный без предлога, как τον μήνα в ценах)», so it no longer reads as new.
6. `e2-l13 [3.7]` το κλειδί για: **applied as proposed** (aside).
7. `e2-l14 [1.14]`: **applied as proposed**, replaced in place: «Большой балкон выходит на море.» → «С большого балкона мы видим море.» (`Από το μεγάλο μπαλκόνι βλέπουμε τη θάλασσα.`, accept the reversed order); the old `explain` was dropped with the idiom.
8. `e2-l17 [3.10]` μετά + noun: **applied, as an `aside`** (the step's topic is «speech»); the «Предлоги» «Коротко» row is now «μετά, μετά από — после; через, спустя — μετά το μάθημα; μετά από έναν χρόνο».
9. `e2-l19 [1.14]` μαζί σας: **applied**, table and pointer appended to the e2-l18 grammar step, both `aside: true` (they would otherwise land on «Повелительное»); the pointer names the e3-l06 rule title.

Borderline notes (e2-l08 έχει πολύ κόσμο, e2-l06 gendered hundreds): not changed.
