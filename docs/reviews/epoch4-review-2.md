# Epoch 4 «Η ζωή μου στην Κύπρο» (A1.4): second independent review

Reviewed file: `src/program/epoch4.ts` (20 lessons) against `docs/LESSON_PROMPT.md`, epochs 1–3, `checkAnswer`, `GreekInput` and, for l18–l20, the official A1 series-A sample papers and the 2022 exam guide. Every lesson was read line by line. 534 typed inputs were run through `checkAnswer`; every trap below quotes its verdict. Locations are `lNN s[n] ex[n]`, 0-based. Each `Current:` string is copied from the file and occurs once unless the entry says otherwise. All fixes are in place or appended at the end of a step.

## Verdict

**Not ready to release as it stands; one focused editing pass makes it ready.** The Greek of the texts, grammar tables and write models is clean: no wrong form, agreement, stress, enclitic accent or final ν was found in any dialogue, reading, table or model of the twenty lessons. Dates, weekdays, phone numbers, prices and character facts match the 2026 calendar and «The people», with one exception (the gym's opening hour). What is still wrong sits in three places: the answer keys, a handful of future-day sentences left in the bare present, and the exam lessons, which describe the A1 paper accurately where they describe it but leave out the facts that decide a pass.

### Top 5

1. **The exam lessons do not tell the learner how the exam is passed or how long it is (l17–l20).** The guide requires 60 % in each of the four parts (15 of 25; one failed part fails the exam) and gives 30 / 25 / 40 / 10–12 minutes. Neither fact appears. The l20 «пробный экзамен» has one reading text and one recording against the paper's four and four (21 + 23 items) and does not say so. The listening questions of l18 and l20 are in Russian, against the course's own exam-format rule. No complete Greek rubric is ever shown, `θα γίνει` (in five of the seven statements of the real true/false task) appears nowhere, and the oral part differs from the paper's (picture questions, six topic questions, a role card between two candidates). Details in «Exam readiness».
2. **Floors are mistranslated twice (l18 s[2], l20 s[0]).** `τρίτος όροφος` is rendered «третий этаж», two lessons after l16 taught that the Greek count is one lower than the Russian one, and in the same lesson where the gym line gets it right.
3. **Answer keys that teach a mistake.** l15 s[1] ex[5] keys `υπάρχει` in «Στο κέντρο ___ η παλιά πόλη» and rejects `είναι`, which is what the model text says and what Greek requires. Nine `accept` entries in l03, l09, l13, l17 and l19 mark a missing enclitic accent (`το διαβατήριο σας`, `τα γενέθλια σου`, `η οικογένεια μου`) as fully correct, in the lessons that teach that accent, while sibling items in the same steps answer «accent».
4. **36 traps, most of one kind.** The largest group is «variant A accepted, variant B accepted, A + B rejected» (l07 ex[9], l08 ex[13], l10 ex[8] and ex[10], l12 ex[10], l19 ex[8]–ex[11]). The rest are a time phrase or `εδώ και` in a second neutral position, a 3rd-person or second-clause pronoun, `κι` before a vowel, `είσαστε`, `ανοικτός`, and three `build` items with a second natural order (l07 ex[16], l13 ex[18], l16 ex[18]).
5. **Future-day facts left in the bare present, against the prompt's own «do not avoid θα» rule**: l09 s[2] (`Δεν περιμένετε στην ουρά`), l14 s[2] (`Στη Λεμεσό είμαστε στις έντεκα`), l18 s[0] (`Έχουμε μουσική`, `είναι κλειστό το Σάββατο`), l20 s[0] and s[2] (`ο τεχνικός δουλεύει`, `στις δέκα είμαστε ήδη στο βουνό`, `Στις έξι είμαστε σπίτι`) and the l20 essay requirement `Τη Δευτέρα είμαι στο σπίτι`. Two more points of the same family: l17 s[1] `Και αν δεν καταλαβαίνω μια ερώτηση;` (αν + present for one future moment) and l04 s[2] `Το πρωί ανοίγουμε στις εφτά`, which contradicts the gym notice of e3-l14 (open from 6:00).

## Counts

| Severity | Count | Meaning |
| --- | --- | --- |
| error | 10 | wrong Russian, wrong fact, or an answer key that accepts or requires wrong Greek |
| trap | 36 | a correct learner answer is rejected, or a build has two orders |
| weak | 26 | pedagogy, naturalness, exam fidelity, tense-rule slips |
| nit | 22 | cosmetic |

No error is a wrong Greek sentence in a text. The errors are: two floor translations, the gym hour, the `υπάρχει` key, and the accent entries in `accept` (six items in l03, l09, l13, l17 and l19).


## Issues by lesson

### e4-l01

**l01 s[3] ex[10] — trap — «εδώ και» in the middle is rejected**
Current: `{ kind: "translate", ru: "Я работаю программистом уже десять лет.", answer: "Δουλεύω ως προγραμματιστής εδώ και δέκα χρόνια.", accept: ["Εδώ και δέκα χρόνια δουλεύω ως προγραμματιστής.", "Δουλεύω ως προγραμματίστρια εδώ και δέκα χρόνια.", "Εδώ και δέκα χρόνια δουλεύω ως προγραμματίστρια.", "Είμαι προγραμματιστής εδώ και δέκα χρόνια.", "Είμαι προγραμματίστρια εδώ και δέκα χρόνια."] },` (once)
Problem: `Δουλεύω εδώ και δέκα χρόνια ως προγραμματιστής` is equally natural (ex[11] of the same step does accept the mid position: `Ζω εδώ και δύο χρόνια στην Κύπρο`).
Fix: append to `accept`: `"Δουλεύω εδώ και δέκα χρόνια ως προγραμματιστής.", "Δουλεύω εδώ και δέκα χρόνια ως προγραμματίστρια."`
Checked: `Δουλεύω εδώ και δέκα χρόνια ως προγραμματιστής` => wrong.

**l01 s[1] line 5 and s[3] ex[14] — nit — «на экране» for στον υπολογιστή**
Current: `коллег вижу только на экране!` (once, dialogue) and `ru: "Коллег я вижу только на экране."` (once, listen)
Problem: the Greek says «в компьютере»; the learner who is asked to hear/type υπολογιστή sees «экран» (η οθόνη, untaught).
Fix: `коллег вижу только в компьютере!` and `ru: "Коллег я вижу только в компьютере."`

### e4-l02

**l02 s[3] ex[11] — trap — second neutral order rejected**
Current: `{ kind: "translate", ru: "Мы играем в футбол каждую субботу.", answer: "Παίζουμε ποδόσφαιρο κάθε Σάββατο.", accept: ["Κάθε Σάββατο παίζουμε ποδόσφαιρο."] },` (once)
Problem: `Παίζουμε κάθε Σάββατο ποδόσφαιρο` is normal Greek (accept policy 6, order).
Fix: `accept: ["Κάθε Σάββατο παίζουμε ποδόσφαιρο.", "Παίζουμε κάθε Σάββατο ποδόσφαιρο."]`
Checked: => wrong.

**l02 s[3] ex[14] — nit — the dictation repeats the translate four items above; ελεύθερος is never typed**
Current: `{ kind: "listen", el: "Εγώ προτιμώ το σινεμά.", ru: "Я предпочитаю кино." },` (once)
Problem: ex[10] of the same step is `Προτιμώ το σινεμά.`; and the new word ελεύθερος is typed nowhere in this lesson (only in the write model).
Fix (in place): `{ kind: "listen", el: "Στις έντεκα είμαι ελεύθερος.", ru: "В одиннадцать я свободен." },`

### e4-l03

**l03 s[3] ex[17] — weak — an imperative as a typed answer, plus a κι / και trap**
Current: `{ kind: "listen", el: "Κυρία Δέσποινα, πάρτε κι εσείς!", ru: "Госпожа Деспина, возьмите и вы!" },` (the sentence occurs twice in the file: dialogue line 2 and this listen; change only the listen)
Problem: πάρτε is an untaught imperative (LESSON_PROMPT: recognition only, never in `listen`); and a learner who types `και εσείς` (same meaning, almost the same sound in TTS) is marked wrong.
Fix (in place): `{ kind: "listen", el: "Πόσες ξένες γλώσσες ξέρετε;", ru: "Сколько иностранных языков вы знаете?" },`
Checked: `Κυρία Δέσποινα, πάρτε και εσείς` => wrong.

**l03 s[3] ex[12] — trap — εσείς after the vocative rejected**
Current: `{ kind: "translate", ru: "Вы говорите по-гречески, госпожа Мария?", answer: "Μιλάτε ελληνικά, κυρία Μαρία;", accept: ["Κυρία Μαρία, μιλάτε ελληνικά;"] },` (once)
Problem: the Russian starts with «Вы»; `Κυρία Μαρία, εσείς μιλάτε ελληνικά;` is not covered by the automatic pronoun (it only goes at the very start, after the verb, or at the end). Policy point 1.
Fix: `accept: ["Κυρία Μαρία, μιλάτε ελληνικά;", "Κυρία Μαρία, εσείς μιλάτε ελληνικά;"]`
Checked: => wrong. (Side note: Μαρία is Greek; a neutral name such as κυρία Όλγα would make the question less odd. Optional.)

**l03 s[3] ex[13] — error — `accept` lists the very mistake the course teaches against**
Current: `accept: ["Το επώνυμό σας;", "Ποιο είναι το επώνυμο σας;"] },` (once)
Problem: `το επώνυμο σας` without the second accent is a spelling error; the dialogue of this lesson shows `το επώνυμό μου`, the table `το όνομά σας`, and l01 ex[8]/ex[12] do not forgive it (`Ο συνάδελφος μου…` => accent). Without the entry the checker already answers «accent», which is the right feedback.
Fix: `accept: ["Το επώνυμό σας;"] },`

**l03 s[1] line 9 — weak — «ζω εδώ και θέλω» right after «εδώ και» was taught**
Current: `el: "Επειδή ζω εδώ και θέλω να μιλάω με τους γείτονες. Με εσάς, κυρία Δέσποινα!"` (once)
Problem: two lessons after `Ζω … εδώ και τρεις μέρες` the learner meets `ζω εδώ και` where it is «здесь + и». Correct Greek, but an avoidable garden path.
Fix: `el: "Επειδή ζω στην Κύπρο και θέλω να μιλάω με τους γείτονες. Με εσάς, κυρία Δέσποινα!", ru: "Потому что я живу на Кипре и хочу разговаривать с соседями. С вами, госпожа Деспина!"`

### e4-l04

**l04 s[2] line 10 — error — the gym's opening hour contradicts e3-l14**
Current: `el: "Τρίτη και Πέμπτη στις έξι… Εντάξει, μπορούμε. Το πρωί ανοίγουμε στις εφτά. Είναι νωρίς για εσάς;", ru: "Вторник и четверг в шесть… Хорошо, можем. Утром мы открываемся в семь. Для вас это рано?"` (once)
Problem: the notice of the same gym in e3-l14 says `από τη Δευτέρα μέχρι την Παρασκευή από τις έξι το πρωί` (opens at 6:00). «The people» only says Ira works «every morning from 7:00», which is her shift.
Fix: `el: "Τρίτη και Πέμπτη στις έξι… Εντάξει, μπορούμε. Το πρωί δουλεύετε από τις εφτά. Είναι νωρίς για εσάς;", ru: "Вторник и четверг в шесть… Хорошо, можем. Утром вы работаете с семи. Для вас это рано?"`
(s[3] ex[3] and its distractor «В семь» stay valid. No other lesson of the epoch states an opening hour for the gym: l05, l18 and l19 were checked.)

**l04 s[1] ex[8] — trap — κι before a vowel; redundant entries**
Current: `{ kind: "translate", ru: "Я говорю по-русски и по-английски.", answer: "Μιλάω ρωσικά και αγγλικά.", accept: ["Μιλάω αγγλικά και ρωσικά.", "Μιλώ ρωσικά και αγγλικά.", "Μιλώ αγγλικά και ρωσικά."] },` (once)
Problem: `κι αγγλικά` (policy point 5) is rejected; the two `Μιλώ…` entries are automatic and can go.
Fix: `accept: ["Μιλάω αγγλικά και ρωσικά.", "Μιλάω ρωσικά κι αγγλικά."] },`
Checked: `Μιλάω ρωσικά κι αγγλικά` => wrong; `Εγώ μιλώ ρωσικά και αγγλικά` => correct without the listed entries' help.

**l04 s[3] ex[16] — trap — fronted bare days rejected**
Current: `accept: ["Είμαι ελεύθερη την Τρίτη και την Πέμπτη.", "Την Τρίτη και την Πέμπτη είμαι ελεύθερος.", "Την Τρίτη και την Πέμπτη είμαι ελεύθερη.", "Είμαι ελεύθερος Τρίτη και Πέμπτη.", "Είμαι ελεύθερη Τρίτη και Πέμπτη."] },` (once)
Problem: the dialogue itself says `Τρίτη και Πέμπτη στις έξι…`; the list accepts the bare days at the end but not at the start.
Fix: append `"Τρίτη και Πέμπτη είμαι ελεύθερος.", "Τρίτη και Πέμπτη είμαι ελεύθερη."`
Checked: `Τρίτη και Πέμπτη είμαι ελεύθερος` => wrong.

**l04 s[1] ex[0], ex[1] — weak — giveaway distractors on a «hardest day»**
Current: `options: ["Тренера с опытом", "Продавца", "Повара"]` and `options: ["Каждое утро в будни и два раза в неделю после обеда", "Только в выходные", "Каждый вечер до ночи"]` (each once; verify the exact option order in the file before replacing)
Problem: none of the wrong options is in the text (rule: distractors are details that are in the text about something else); both items are answerable without reading.
Fix: `options: ["Тренера с опытом", "Тренера для детей, без опыта", "Тренера, который говорит на трёх языках"]` and `options: ["Каждое утро в будни и два раза в неделю после обеда", "Два утра в неделю и каждый день после обеда", "Каждое утро, с понедельника по воскресенье"]` (answers unchanged).

### e4-l05

No errors or traps. All plausible variants of ex[7]–ex[10] that a learner can produce are accepted (`Λέγομαι Πάβελ. Είμαι από τη Ρωσία.`, pronoun, kept ν, `ένα χρόνο`). The model letter is ≈85 words, inside the 80–100 target; the opening `Αγαπητέ κύριε Σταύρο,` / `Με εκτίμηση,` is right for the register.

### e4-l06

**l06 s[3] ex[12] — trap — «другую коробку» is also `το άλλο κουτί`**
Current: `{ kind: "translate", ru: "Я хочу другую коробку.", answer: "Θέλω ένα άλλο κουτί.", accept: ["Θέλω άλλο κουτί."] },`
Problem: the lesson's own grammar note teaches `ο άλλος δρόμος` = «другая дорога, вторая из двух». With two boxes on the table «Я хочу другую коробку» is exactly `Θέλω το άλλο κουτί`. Russian has no article, so both are right.
Fix: `{ kind: "translate", ru: "Я хочу другую коробку.", answer: "Θέλω ένα άλλο κουτί.", accept: ["Θέλω άλλο κουτί.", "Θέλω το άλλο κουτί."] },`
Checked: `Θέλω το άλλο κουτί` => wrong.

**l06 s[4] hint 3 — nit — the check `"αλλ"` is ticked by `αλλά`**
Current: `check: ["ιδι", "αλλ"]`
Problem: the hint is meant to tick for `το ίδιο` / `άλλα`, but any sentence with `αλλά` («но») ticks it.
Fix: `check: ["ιδι", "αλλο", "αλλη", "αλλος", "αλλα "]` — or simply `check: ["ιδι"]` if a trailing space is not supported by the matcher.

### e4-l07

**l07 s[3] ex[9] — trap — the accept list has holes in its own combinations**
Current: `{ kind: "translate", ru: "Здесь поблизости есть пекарня?", answer: "Υπάρχει φούρνος εδώ κοντά;", accept: ["Υπάρχει κανένας φούρνος εδώ κοντά;", "Υπάρχει ένας φούρνος εδώ κοντά;", "Υπάρχει εδώ κοντά φούρνος;", "Υπάρχει εδώ κοντά κανένας φούρνος;", "Έχει φούρνο εδώ κοντά;", "Έχει κανέναν φούρνο εδώ κοντά;", "Υπάρχει κάποιος φούρνος εδώ κοντά;", "Εδώ κοντά υπάρχει φούρνος;", "Εδώ κοντά υπάρχει κανένας φούρνος;", "Υπάρχει φούρνος κοντά;", "Υπάρχει κανένας φούρνος κοντά;"] },`
Problem: three free choices (υπάρχει / έχει · ∅ / ένας / κανένας · position of εδώ κοντά) give about 20 right answers; 12 are listed. The grammar note of this lesson models `Έχει έναν φούρνο στη γωνία`, so `Έχει έναν φούρνο εδώ κοντά;` is the most likely miss. `κανένα φούρνο` (ν dropped before φ) is accepted elsewhere in the lesson (ex[13] accepts `κανένα εδώ`).
Fix (append to `accept`): `"Έχει έναν φούρνο εδώ κοντά;", "Έχει κανένα φούρνο εδώ κοντά;", "Έχει φούρνο κοντά;", "Έχει εδώ κοντά φούρνο;", "Εδώ κοντά έχει φούρνο;", "Εδώ κοντά έχει κανέναν φούρνο;", "Εδώ κοντά υπάρχει ένας φούρνος;", "Υπάρχει εδώ κοντά ένας φούρνος;", "Υπάρχει ένας φούρνος κοντά;"`
Checked: all nine => wrong today.

**l07 s[3] ex[16] — trap — build with two natural orders**
Current: `{ kind: "build", ru: "Кто-то стоит у двери.", answer: "Κάποιος είναι στην πόρτα.", extra: ["κάποιον", "τον"] },`
Problem: `Στην πόρτα είναι κάποιος.` is just as natural (new information last) and the build compares the tile order exactly (`Session.tsx:284`). LESSON_PROMPT already bans a movable place phrase with υπάρχει / έχει; it applies to είναι too. Also `τον` is not a wrong form of an answer word in a way that tempts: `στην` → `στον` would be.
Fix (in place, one order, not a copy of ex[10] or ex[13]): `{ kind: "build", ru: "Мне больше ничего не нужно.", answer: "Δεν χρειάζομαι τίποτα άλλο.", extra: ["κάποιος", "άλλη"] },`
Checked: not checkable with checkAnswer (tile comparison); read from the code.

**l07 s[3] ex[6], ex[12] and l09 s[3] ex[14] — trap — `ανοικτός` is rejected**
Current (l07 words): `ανοιχτός, ανοιχτή, ανοιχτό`; answers `ανοιχτό`, `Το περίπτερο είναι ανοιχτό όλη τη νύχτα.`, `Είστε ανοιχτά το Σάββατο;`
Problem: `ανοικτός` is the equally standard spelling and it is the one on most shop doors in Larnaca (ΑΝΟΙΚΤΟ / ΚΛΕΙΣΤΟ). A learner who copies what he sees every day is marked wrong.
Fix: in code, not in every `accept`: add to `DOUBLETS` in `src/lib/greek.ts` `[/ανοικτ/g, "ανοιχτ"],` and a case in `scripts/check-answers.mjs`. Add one sentence to the l07 grammar block (append at the end of the `p` that starts `κάτι и τίποτα не изменяются`): `На дверях магазинов часто пишут ΑΝΟΙΚΤΟ: ανοικτός и ανοιχτός — одно и то же слово`.
Checked: `Το περίπτερο είναι ανοικτό όλη τη νύχτα` => wrong; `Είστε ανοικτά το Σάββατο;` => wrong.

**l07 s[3] ex[12] — nit — time phrase first is not accepted**
Current: `{ kind: "translate", ru: "Киоск открыт всю ночь.", answer: "Το περίπτερο είναι ανοιχτό όλη τη νύχτα.", accept: ["Το περίπτερο είναι ανοιχτό όλη νύχτα.", "Το περίπτερο είναι όλη τη νύχτα ανοιχτό."] },`
Problem: accept policy 6 (time words first or last). The marked middle position is listed, the plain fronted one is not.
Fix: append `"Όλη τη νύχτα το περίπτερο είναι ανοιχτό."`
Checked: => wrong.

### e4-l08

**l08 s[3] ex[13] — trap — accepted variants do not combine; the copular rendering is missing**
Current: `{ kind: "translate", ru: "В банке большая очередь.", answer: "Στην τράπεζα έχει μεγάλη ουρά.", accept: ["Στην τράπεζα υπάρχει μεγάλη ουρά.", "Η τράπεζα έχει μεγάλη ουρά.", "Έχει μεγάλη ουρά στην τράπεζα.", "Υπάρχει μεγάλη ουρά στην τράπεζα.", "Στην τράπεζα έχει μια μεγάλη ουρά.", "Στην τράπεζα υπάρχει μια μεγάλη ουρά."] },`
Problem: `μια` is accepted with the place first but not with the place last; and «В банке большая очередь» is naturally `Η ουρά στην τράπεζα είναι μεγάλη` / `Στην τράπεζα η ουρά είναι μεγάλη`, which a learner who has just done adjectives will write.
Fix (append): `"Έχει μια μεγάλη ουρά στην τράπεζα.", "Υπάρχει μια μεγάλη ουρά στην τράπεζα.", "Η ουρά στην τράπεζα είναι μεγάλη.", "Στην τράπεζα η ουρά είναι μεγάλη."`
Checked: `Έχει μια μεγάλη ουρά στην τράπεζα` => wrong; `Η ουρά στην τράπεζα είναι μεγάλη` => wrong; `Στην τράπεζα η ουρά είναι μεγάλη` => wrong.

**l08 s[3] ex[10] — nit — `λίγη ώρα`**
Current: `{ kind: "translate", ru: "У нас мало времени.", answer: "Έχουμε λίγο χρόνο.", accept: ["Δεν έχουμε πολύ χρόνο."] },`
Problem: the lesson's grammar itself uses ώρα for an amount of time (`αρκετή ώρα`, `Πόση ώρα περιμένεις; — Πολλή`), so `Έχουμε λίγη ώρα` / `Δεν έχουμε πολλή ώρα` are fair answers.
Fix: `accept: ["Δεν έχουμε πολύ χρόνο.", "Έχουμε λίγη ώρα.", "Δεν έχουμε πολλή ώρα."]`
Checked: `Έχουμε λίγη ώρα` => wrong.

### e4-l09

**l09 s[1] ex[5] — error — the key accepts the misspelling the item is about**
Current: `{ kind: "gap", prompt: "Το ___ σας ή την ταυτότητά σας, παρακαλώ. — паспорт", answer: "διαβατήριό", accept: ["διαβατήριο"], hint: "паспорт (перед σας — второе ударение)" },`
Problem: `Το διαβατήριο σας` is a spelling mistake, and the hint says so. With the `accept` it is marked fully correct. Without it checkAnswer returns "accent", and the app then says «Почти: проверь ударение… Исправь и проверь ещё раз», which is exactly the right feedback. l08 s[3] ex[11] (`το διαβατήριό μου`) and l10 s[1] ex[8] (`το διαμέρισμά μου`) already behave that way, so the epoch is inconsistent.
Fix: `{ kind: "gap", prompt: "Το ___ σας ή την ταυτότητά σας, παρακαλώ. — паспорт", answer: "διαβατήριό", hint: "паспорт (перед σας — второе ударение)" },`
Checked: `διαβατήριο` => correct today (should be accent).

**l09 s[1] ex[9] — error — same: `τη διεύθυνση μου` accepted as correct**
Current: `{ kind: "translate", ru: "Мне нужна бумага с моим адресом.", answer: "Χρειάζομαι ένα χαρτί με τη διεύθυνσή μου.", accept: ["Χρειάζομαι χαρτί με τη διεύθυνσή μου.", "Χρειάζομαι ένα χαρτί με τη διεύθυνση μου."] },`
Fix: `{ kind: "translate", ru: "Мне нужна бумага с моим адресом.", answer: "Χρειάζομαι ένα χαρτί με τη διεύθυνσή μου.", accept: ["Χρειάζομαι χαρτί με τη διεύθυνσή μου."] },`
Checked: `Χρειάζομαι ένα χαρτί με τη διεύθυνση μου` => correct today (should be accent).

**l09 s[3] ex[14] — trap — `είσαστε` only in one of four combinations**
Current: `{ kind: "translate", ru: "Вы открыты в субботу? (на «вы»)", answer: "Είστε ανοιχτά το Σάββατο;", accept: ["Είστε ανοιχτοί το Σάββατο;", "Το Σάββατο είστε ανοιχτά;", "Το Σάββατο είστε ανοιχτοί;", "Είσαστε ανοιχτά το Σάββατο;"] },`
Problem: `είσαστε` (accepted since e1-l04) passes with `ανοιχτά` + time last only.
Fix: make it a checker doublet instead of listing (see «Code»): `[/(^| )είσαστε(?= |$)/g, "$1είστε"],`. Then the last `accept` entry can go. Until then append `"Είσαστε ανοιχτοί το Σάββατο;", "Το Σάββατο είσαστε ανοιχτά;", "Το Σάββατο είσαστε ανοιχτοί;"`.
Checked: `Είσαστε ανοιχτοί το Σάββατο;` => wrong; `Το Σάββατο είσαστε ανοιχτά;` => wrong.

**l09 s[2] line 10 — weak — a bare present where the prompt's own rule asks for θα**
Current: `Όχι, κλείνουμε στη μία και μισή. Ελάτε αύριο το πρωί, ξανά στο γραφείο τρία. Δεν περιμένετε στην ουρά: λέτε το όνομά σας και έρχεστε σε μένα.`
Problem: `λέτε … και έρχεστε` is a normal instructing present, but `Δεν περιμένετε στην ουρά` about tomorrow reads as a statement about now. The clerk would say `Δεν θα περιμένετε στην ουρά`; περιμένω is a one-stem verb, so this is within the rules («Do not avoid θα where it is allowed»).
Fix: `el: "Όχι, κλείνουμε στη μία και μισή. Ελάτε αύριο το πρωί, ξανά στο γραφείο τρία. Δεν θα περιμένετε στην ουρά: λέτε το όνομά σας και έρχεστε σε μένα."` and `ru: "Нет, мы закрываемся в половине второго. Приходите завтра утром, снова в кабинет три. В очереди стоять не будете: называете своё имя и проходите ко мне."`

**l09 s[0] line 12 — nit — the slogan says nothing and contradicts line 7**
Current: `{ el: "Η ίδια τράπεζα, κάθε μέρα δίπλα σας.", ru: "Тот же банк, каждый день рядом с вами." },`
Problem: «the same bank» as what? It is there only to recycle ίδιος (the prompt's «bad» example type). And the bank is closed two days a week.
Fix: `{ el: "Η τράπεζά σας, πάντα δίπλα σας.", ru: "Ваш банк — всегда рядом с вами." },`

**l09 — weak — lighter than a practice day should be**
The lesson has 3 translate items (prompt: 3–4 longer ones that make a paragraph), no transformation gap («→ во мн. ч.», «→ на „вы“») and gaps that copy l08 (πολλοί, λίγη, άλλο). The listening has 13 lines (rule: 6–10). Suggested appends at the end of s[3] (indexes 15–17, nothing moves):
`{ kind: "gap", prompt: "Έχω πολλή δουλειά. → Έχω ___ πελάτες.", answer: "πολλούς", hint: "πολύς: м. р., мн. ч., кого?" },`
`{ kind: "gap", prompt: "Τι δουλειά κάνεις; → (на «вы») Τι δουλειά ___;", answer: "κάνετε", hint: "κάνω: вы" },`
`{ kind: "translate", ru: "У меня нет счёта на Кипре.", answer: "Δεν έχω λογαριασμό στην Κύπρο.", accept: ["Στην Κύπρο δεν έχω λογαριασμό.", "Δεν έχω έναν λογαριασμό στην Κύπρο."] },`
(The second repeats s[3] ex[4] in form; replace it with any other «ты → вы» pair if preferred.)

### e4-l10

**l10 s[1] ex[8] — trap — accepted variants do not combine**
Current: `{ kind: "translate", ru: "У меня проблема в квартире.", answer: "Έχω ένα πρόβλημα στο διαμέρισμά μου.", accept: ["Έχω πρόβλημα στο διαμέρισμά μου.", "Έχω ένα πρόβλημα στο σπίτι μου.", "Έχω πρόβλημα στο σπίτι μου.", "Έχω ένα πρόβλημα στο διαμέρισμα.", "Έχω ένα πρόβλημα στο σπίτι.", "Υπάρχει ένα πρόβλημα στο διαμέρισμά μου."] },`
Problem: «без ένα» and «без μου» are each accepted, but not together; the same for υπάρχει.
Fix (append): `"Έχω πρόβλημα στο διαμέρισμα.", "Έχω πρόβλημα στο σπίτι.", "Υπάρχει πρόβλημα στο διαμέρισμά μου.", "Υπάρχει ένα πρόβλημα στο διαμέρισμα."`
Checked: `Έχω πρόβλημα στο διαμέρισμα` => wrong; `Έχω πρόβλημα στο σπίτι` => wrong; `Υπάρχει πρόβλημα στο διαμέρισμά μου` => wrong; `Υπάρχει ένα πρόβλημα στο διαμέρισμα` => wrong.

**l10 s[1] ex[10] — trap — same: `σπίτι` without article × word order**
Current: `{ kind: "translate", ru: "Утром я всегда дома.", answer: "Το πρωί είμαι πάντα στο σπίτι.", accept: ["Το πρωί είμαι πάντα σπίτι.", "Το πρωί πάντα είμαι στο σπίτι.", "Είμαι πάντα στο σπίτι το πρωί.", "Το πρωί είμαι πάντα στο σπίτι μου."] },`
Fix (append): `"Το πρωί πάντα είμαι σπίτι.", "Είμαι πάντα σπίτι το πρωί.", "Πάντα είμαι στο σπίτι το πρωί.", "Το πρωί είμαι πάντα σπίτι μου."`
Checked: all four => wrong.

**l10 s[1] ex[9] — trap — `από το σπίτι μου`, adverb before the object**
Current: `{ kind: "translate", ru: "Я работаю из дома, и интернет мне нужен каждый день.", answer: "Δουλεύω από το σπίτι και χρειάζομαι ίντερνετ κάθε μέρα.", accept: ["Δουλεύω από το σπίτι και χρειάζομαι το ίντερνετ κάθε μέρα.", "Δουλεύω από το σπίτι και κάθε μέρα χρειάζομαι ίντερνετ.", "Δουλεύω από το σπίτι και κάθε μέρα χρειάζομαι το ίντερνετ.", "Δουλεύω από το σπίτι και το ίντερνετ το χρειάζομαι κάθε μέρα."] },`
Problem: nine Greek words with two free articles and a movable adverb is too open for a typed A1 item (the prompt's limit is 8 words), and it sits right before the essay, where a failed rehearsal discourages. `χρειάζομαι κάθε μέρα το ίντερνετ` and `από το σπίτι μου` are both ordinary.
Fix: shorten the Russian so that one order is natural, and keep the phrase the essay needs: `{ kind: "translate", ru: "Я работаю из дома, и мне нужен интернет.", answer: "Δουλεύω από το σπίτι και χρειάζομαι ίντερνετ.", accept: ["Δουλεύω από το σπίτι και χρειάζομαι το ίντερνετ.", "Δουλεύω από το σπίτι μου και χρειάζομαι ίντερνετ.", "Δουλεύω από το σπίτι μου και χρειάζομαι το ίντερνετ."] },`
Checked: `…χρειάζομαι κάθε μέρα το ίντερνετ` => wrong; `Δουλεύω από το σπίτι μου και χρειάζομαι ίντερνετ κάθε μέρα` => wrong.

### e4-l11

**l11 s[3] ex[10] — trap — «он» answer with αυτός only in one position**
Current: `{ kind: "translate", ru: "В марте он продаёт цветы.", answer: "Τον Μάρτιο πουλάει λουλούδια.", accept: ["Πουλάει λουλούδια τον Μάρτιο.", "Τον Μάρτιο αυτός πουλάει λουλούδια."] },`
Problem: the Russian has «он»; 3rd-person pronouns are not automatic. Only the mid-sentence position is listed.
Fix: `accept: ["Πουλάει λουλούδια τον Μάρτιο.", "Τον Μάρτιο αυτός πουλάει λουλούδια.", "Αυτός πουλάει λουλούδια τον Μάρτιο.", "Αυτός τον Μάρτιο πουλάει λουλούδια."]`
Checked: `Αυτός πουλάει λουλούδια τον Μάρτιο` => wrong; `Αυτός τον Μάρτιο πουλάει λουλούδια` => wrong.

**l11 s[3] ex[9] — trap (minor) — the two accepted variants cannot be combined**
Current: `{ kind: "translate", ru: "Это сосед, которого я вижу каждый день.", answer: "Είναι ο γείτονας που βλέπω κάθε μέρα.", accept: ["Αυτός είναι ο γείτονας που βλέπω κάθε μέρα.", "Είναι ο γείτονας που τον βλέπω κάθε μέρα."] },`
Fix: add `"Αυτός είναι ο γείτονας που τον βλέπω κάθε μέρα."`
Checked: => wrong.

**l11 s[3] ex[11] — trap (minor) — εδώ first**
Current: `{ kind: "translate", ru: "Мне нравится моя жизнь здесь.", answer: "Μου αρέσει η ζωή μου εδώ.", accept: ["Η ζωή μου εδώ μου αρέσει.", "Εμένα μου αρέσει η ζωή μου εδώ.", "Μου αρέσει εδώ η ζωή μου."] },`
Fix: add `"Εδώ μου αρέσει η ζωή μου."`
Checked: => wrong.

No other issues in l11 (text, grammar notes, spot and build items are sound).

### e4-l12

**l12 s[3] ex[9] — trap — εγώ in the second clause**
Current: `{ kind: "translate", ru: "Когда идёт дождь, я остаюсь дома.", answer: "Όταν βρέχει, μένω σπίτι.", accept: ["Όταν βρέχει, μένω στο σπίτι.", "Μένω σπίτι όταν βρέχει.", "Μένω στο σπίτι όταν βρέχει."] },`
Problem: the Russian has «я»; the checker adds εγώ only at the start, after the first 1st/2nd-person verb or at the end, and here the first clause blocks it.
Fix: add `"Όταν βρέχει, εγώ μένω σπίτι.", "Όταν βρέχει, εγώ μένω στο σπίτι."`
Checked: `Όταν βρέχει, εγώ μένω σπίτι` => wrong.

**l12 s[3] ex[10] — trap — accepted variants not combinable**
Current: `{ kind: "translate", ru: "Если хочешь, пойдём вместе.", answer: "Αν θέλεις, πάμε μαζί.", accept: ["Αν θέλεις, πηγαίνουμε μαζί.", "Πάμε μαζί, αν θέλεις.", "Εάν θέλεις, πάμε μαζί."] },`
Problem: each variant (πηγαίνουμε, reversed order, εάν) is accepted alone, not together.
Fix: `accept: ["Αν θέλεις, πηγαίνουμε μαζί.", "Πάμε μαζί, αν θέλεις.", "Εάν θέλεις, πάμε μαζί.", "Πάμε μαζί, εάν θέλεις.", "Πηγαίνουμε μαζί, αν θέλεις.", "Εάν θέλεις, πηγαίνουμε μαζί."]`
Checked: the three added strings => wrong today.

**l12 s[3] ex[11] — trap (minor) — πως + αυτός**
Current: `accept: ["Νομίζω ότι σήμερα δουλεύει.", "Νομίζω πως δουλεύει σήμερα.", "Νομίζω πως σήμερα δουλεύει.", "Νομίζω ότι αυτός δουλεύει σήμερα.", "Νομίζω ότι αυτός σήμερα δουλεύει."]`
Fix: add `"Νομίζω πως αυτός δουλεύει σήμερα."`
Checked: => wrong.

**l12 s[3] ex[13] and l14 s[1] ex[11] — trap — «πολύ ζέστη» accepted in one order only**
Current (l12): `{ kind: "translate", ru: "В августе очень жарко.", answer: "Τον Αύγουστο κάνει πολλή ζέστη.", accept: ["Τον Αύγουστο έχει πολλή ζέστη.", "Κάνει πολλή ζέστη τον Αύγουστο.", "Έχει πολλή ζέστη τον Αύγουστο.", "Τον Αύγουστο κάνει πολύ ζέστη."] },`
Current (l14): `{ kind: "translate", ru: "Летом очень жарко.", answer: "Το καλοκαίρι κάνει πολλή ζέστη.", accept: ["Το καλοκαίρι έχει πολλή ζέστη.", "Κάνει πολλή ζέστη το καλοκαίρι.", "Το καλοκαίρι κάνει πολύ ζέστη."] },`
Problem: the adverbial `κάνει πολύ ζέστη` is accepted (reasonably: it is everyday Greek) but only with the time word first and only with κάνει; l14 also lacks `Έχει πολλή ζέστη το καλοκαίρι`. Decide one way: either accept πολύ everywhere or nowhere. Since l08 teaches πολλή ζέστη and πολύ ζέστη is said by everyone, accept everywhere.
Fix (l12): add `"Κάνει πολύ ζέστη τον Αύγουστο.", "Τον Αύγουστο έχει πολύ ζέστη.", "Έχει πολύ ζέστη τον Αύγουστο."`
Fix (l14): add `"Έχει πολλή ζέστη το καλοκαίρι.", "Κάνει πολύ ζέστη το καλοκαίρι.", "Το καλοκαίρι έχει πολύ ζέστη.", "Έχει πολύ ζέστη το καλοκαίρι."`
Checked: `Κάνει πολύ ζέστη τον Αύγουστο` => wrong; `Τον Αύγουστο έχει πολύ ζέστη` => wrong; `Έχει πολλή ζέστη το καλοκαίρι` => wrong; `Κάνει πολύ ζέστη το καλοκαίρι` => wrong.
Note: the same Russian sentence type is typed three times in four lessons (l12 ex13, l14 ex11, and the l15 model text). l14 could ask something new, e.g. `ru: "Зимой на Троодосе идёт снег."` → `"Τον χειμώνα στο Τρόοδος χιονίζει."` with accept `["Στο Τρόοδος χιονίζει τον χειμώνα.", "Τον χειμώνα χιονίζει στο Τρόοδος.", "Στο Τρόοδος τον χειμώνα χιονίζει."]` (in place; the Leitner key stays).

**l12 s[1] lines 8–9 — weak — «τη Δευτέρα» is not the nearest Monday**
Current: `el: "Και τι ώρα γυρίζουμε; Τη Δευτέρα το πρωί δουλεύω. Όταν γυρίζω αργά, δεν ξυπνάω!"` and `el: "Γυρίζουμε στις επτά το βράδυ. Και τη Δευτέρα δεν δουλεύει κανένας: είναι Καθαρά Δευτέρα, μεγάλη γιορτή."`
Problem: the scene is Thursday 12 Feb; `τη Δευτέρα` is 16 Feb, but both speakers mean 23 Feb (the day after the trip). LESSON_PROMPT «Relative days» asks for the explicit form. Context rescues it, so only weak.
Fix: `el: "Και τι ώρα γυρίζουμε; Την άλλη μέρα το πρωί δουλεύω. Όταν γυρίζω αργά, δεν ξυπνάω!", ru: "А во сколько мы возвращаемся? На следующий день утром я работаю. Когда я возвращаюсь поздно, я не просыпаюсь!"` and `el: "Γυρίζουμε στις επτά το βράδυ. Και την άλλη μέρα δεν δουλεύει κανένας: είναι Καθαρά Δευτέρα, μεγάλη γιορτή.", ru: "Возвращаемся в семь вечера. А на следующий день никто не работает: это Чистый понедельник, большой праздник."`

**l12 s[1] line 11 — nit — Russian line**
Current: `ru: "И май, и июнь… А вот в августе очень жарко: когда жарко, я хочу только к морю. Идите, едим!"`
Problem: «Идите, едим!» is not something a Russian says.
Fix: `… я хочу только к морю. Идите сюда, давайте есть!"`

**l12 s[4] hint — nit — the αν hint ticks itself on όταν**
Current: `{ text: "Αν έχω χρόνο, …", check: ["αν "] },`
Problem: `hintMet` is a substring test on the unaccented text (`LessonBlock.tsx:185`), and `οταν ` contains `αν `, so the αν hint is ticked by any όταν sentence.
Fix: `check: ["αν εχ", "αν θελ", "αν ειμαι", "αν δεν", "εαν "]` — or, if `plain()` keeps punctuation, `[" αν ", ...]` plus a start-of-text case. (Still matches «όταν έχ…»: a clean fix needs a word-boundary test in `hintMet`; see code suggestions.)

### e4-l13

**l13 s[3] ex[18] — trap — build has a second natural order**
Current: `{ kind: "build", ru: "Это четвёртая дверь слева.", answer: "Είναι η τέταρτη πόρτα αριστερά.", extra: ["τέταρτο", "στις"] },`
Problem: the same tiles give `Η τέταρτη πόρτα είναι αριστερά.` — a fully natural sentence, and with a lowercased first tile nothing rules it out. The extra `στις` is an unrelated word, not a wrong form of an answer word.
Fix (in place, one order; a flat is numbered `στο διαμέρισμα 4`, so the sentence is about a house): `{ kind: "build", ru: "Мы живём в третьем доме слева.", answer: "Μένουμε στο τρίτο σπίτι αριστερά.", extra: ["τρίτη", "στον"] },`

**l13 s[3] ex[12] — trap — date first; «έχει τα γενέθλιά της»**
Current: `{ kind: "translate", ru: "День рождения Кати — пятнадцатого февраля.", answer: "Τα γενέθλια της Κάτιας είναι στις δεκαπέντε Φεβρουαρίου.", accept: ["Τα γενέθλια της Κάτιας είναι στις 15 Φεβρουαρίου.", "Η Κάτια έχει γενέθλια στις δεκαπέντε Φεβρουαρίου.", "Η Κάτια έχει γενέθλια στις 15 Φεβρουαρίου."] },`
Problem: policy point 6 (time expression first or last) is not applied; ex[11] accepts `Πότε έχεις τα γενέθλιά σου;` but the parallel form is rejected here.
Fix: add `"Στις δεκαπέντε Φεβρουαρίου είναι τα γενέθλια της Κάτιας.", "Στις δεκαπέντε Φεβρουαρίου η Κάτια έχει γενέθλια.", "Η Κάτια έχει τα γενέθλιά της στις δεκαπέντε Φεβρουαρίου."`
Checked: all three => wrong.

**l13 s[3] ex[13] — trap (minor) — order of the two time expressions**
Current: `{ kind: "translate", ru: "Вечеринка — в воскресенье в шесть.", answer: "Το πάρτι είναι την Κυριακή στις έξι.", accept: ["Το πάρτι είναι την Κυριακή στις 6."] },`
Fix: add `"Το πάρτι είναι στις έξι την Κυριακή.", "Την Κυριακή στις έξι είναι το πάρτι."`
Checked: both => wrong.

**l13 s[3] ex[14] — trap (minor) — verb before subject after a fronted date**
Current: `accept: ["Η σχολή είναι κλειστή την πρώτη Απριλίου.", "Την πρώτη Απριλίου το σχολείο είναι κλειστό.", "Το σχολείο είναι κλειστό την πρώτη Απριλίου."]`
Problem: `Την πρώτη Απριλίου είναι κλειστή η σχολή.` is the order Greeks use most after a fronted time phrase.
Fix: add `"Την πρώτη Απριλίου είναι κλειστή η σχολή.", "Την πρώτη Απριλίου είναι κλειστό το σχολείο."`
Checked: => wrong.

**l13 s[3] ex[15] — trap (minor) — έχει / έχουμε with the month last**
Current: `accept: ["Τον Νοέμβριο δεν υπάρχει καμιά γιορτή.", "Τον Νοέμβριο δεν έχει καμία γιορτή.", "Τον Νοέμβριο δεν έχει καμιά γιορτή.", "Δεν υπάρχει καμία γιορτή τον Νοέμβριο.", "Δεν υπάρχει καμιά γιορτή τον Νοέμβριο.", "Τον Νοέμβριο δεν έχουμε καμία γιορτή.", "Τον Νοέμβριο δεν έχουμε καμιά γιορτή."]`
Problem: `καμιά` is automatic in checkAnswer, so four entries are dead weight, while the reversed order with έχει / έχουμε is missing.
Fix: `accept: ["Τον Νοέμβριο δεν έχει καμία γιορτή.", "Δεν υπάρχει καμία γιορτή τον Νοέμβριο.", "Τον Νοέμβριο δεν έχουμε καμία γιορτή.", "Δεν έχει καμία γιορτή τον Νοέμβριο.", "Δεν έχουμε καμία γιορτή τον Νοέμβριο."]`
Checked: `Δεν έχουμε καμία γιορτή τον Νοέμβριο` => wrong; `Δεν έχει καμία γιορτή τον Νοέμβριο` => wrong.

**l13 s[3] ex[8] — weak — nobody tells the learner how to type ΐ**
Current: `{ kind: "gap", prompt: "την πρώτη ___ — мая", answer: "Μαΐου", hint: "ο Μάιος: после числа" },`
Problem: Μαΐου is typable (`;` + `i`, then `:`; or accent key, ι, then ¨ on the keypad), but the desktop hint line only says «: после ι — ϊ», which yields the unstressed `Μαϊου`. The learner then gets «Почти: проверь ударение» with no way to guess the sequence. Μαΐου is also needed in every free-typed date later.
Fix: `hint: "ο Μάιος: после числа. Набор ΐ: ударение, ι, затем «:» (на экранной клавиатуре — ¨)"` and one sentence in the grammar block that ends `«ма-и́-у»`: append ` Набрать ΐ: сначала ι с ударением, затем «:» (на экранной клавиатуре — кнопка ¨)`.
Checked: `Μαϊου` => accent; `Μαίου` => accent; `Μαΐου` => correct (precomposed and decomposed).

**l13 s[3] ex[11] — error — accept list legitimises the missing second accent**
Current: `accept: ["Πότε είναι τα γενέθλια σου;", "Πότε έχεις γενέθλια;", "Πότε έχεις τα γενέθλιά σου;"]`
Problem: `τα γενέθλια σου` is the very error the grammar note of this lesson teaches against (τα γενέθλιά σου). Listed in `accept`, it is marked fully correct; without it the checker returns "accent" («Почти: проверь ударение»), which is the right feedback.
Fix: `accept: ["Πότε έχεις γενέθλια;", "Πότε έχεις τα γενέθλιά σου;"]`

**l13 s[1] line 11 — nit — Russian says more than the Greek**
Current: `ru: "И кое-что про названия: в греческом воскресенье — первый день недели, понедельник — второй, вторник — третий, среда — четвёртый, а четверг — пятый! Отсюда их имена."`
Problem: «Отсюда их имена.» has no Greek counterpart.
Fix: delete the last sentence from `ru` (the point is made in the grammar block), or add to `el`: ` Γι' αυτό έχουν αυτά τα ονόματα.` — the first is safer (γι' αυτό is untaught).

### e4-l14

**l14 s[1] ex[10] — trap — ένα with έχει**
Current: `{ kind: "translate", ru: "В Ларнаке есть аэропорт.", answer: "Στη Λάρνακα υπάρχει αεροδρόμιο.", accept: ["Στη Λάρνακα υπάρχει ένα αεροδρόμιο.", "Η Λάρνακα έχει αεροδρόμιο.", "Στη Λάρνακα έχει αεροδρόμιο.", "Υπάρχει αεροδρόμιο στη Λάρνακα.", "Υπάρχει ένα αεροδρόμιο στη Λάρνακα."] },`
Problem: ένα is accepted with υπάρχει but not with έχει.
Fix: add `"Η Λάρνακα έχει ένα αεροδρόμιο.", "Στη Λάρνακα έχει ένα αεροδρόμιο."`
Checked: both => wrong.
Side note: the text two screens earlier says `Στη Λάρνακα είναι το μεγάλο αεροδρόμιο του νησιού`, so a learner may type `Στη Λάρνακα είναι το αεροδρόμιο` (=> wrong, rightly: the Russian is «есть аэропорт»). An `explain` would help: `explain: "«Есть (какой-то) аэропорт» — υπάρχει / έχει. «Аэропорт острова находится в Ларнаке» — Στη Λάρνακα είναι το αεροδρόμιο"`.

**l14 s[2] line 4 — weak — bare present where LESSON_PROMPT now asks for θα + είμαι**
Current: `el: "Στη Λεμεσό είμαστε στις έντεκα. Το καρναβάλι είναι στη μία, και μέχρι τη μία έχουμε χρόνο για έναν καφέ δίπλα στη θάλασσα."`
Problem: «Do not avoid θα where it is allowed»: a state on a named future day. `Στη Λεμεσό είμαστε στις έντεκα` is possible as an itinerary but `θα είμαστε` is what a teacher says in a voice message, and the same message already has `θα έχει ήλιο`.
Fix: `el: "Στη Λεμεσό θα είμαστε στις έντεκα. Το καρναβάλι είναι στη μία, και μέχρι τη μία έχουμε χρόνο για έναν καφέ δίπλα στη θάλασσα."` (Russian unchanged: «В Лимасоле мы в одиннадцать» → better «В Лимасоле будем в одиннадцать».)

**l14 s[1] ex[5] — nit — «not stated» distractor**
Current: `options: ["Что это хорошо", "Что это проблема", "В тексте об этом не сказано"]`
Problem: LESSON_PROMPT forbids «Не сказал»-type options outside exam-format lessons.
Fix: `options: ["Что это хорошо", "Что это проблема", "Что так живут только летом"]`

**l14 s[0] line 8 — nit — αργά**
Current: `ru: "А еда? Сыр, который знают все, — халуми. Киприоты едят долго и много, и всегда с друзьями."`
Problem: `τρώνε αργά` is «едят медленно / не спеша» (or «поздно»); «долго» is a third meaning.
Fix: `… Киприоты едят не спеша и много, и всегда с друзьями."`

Practice weight: 12 + 15 = 27 exercises (rule: 18–25) — acceptable; but there is no transformation item («перепиши во мн. ч. / от другого лица») that the practice type asks for. Optional append at the end of s[1]: `{ kind: "gap", prompt: "Ο Κύπριος τρώει αργά. → Οι Κύπριοι ___ αργά.", answer: "τρώνε", accept: ["τρώνε"], hint: "есть: они" }`.

### e4-l15

**l15 s[1] ex[5] — error — answer key «υπάρχει η παλιά πόλη» contradicts the model text and Greek usage**
Current: `{ kind: "gap", prompt: "Στο κέντρο ___ η παλιά πόλη. — есть, находится", answer: "υπάρχει", hint: "есть, имеется" },`
Problem: the model text the learner has just read says `Στο κέντρο είναι η παλιά πόλη`. With a definite, unique thing Greek uses είναι; `υπάρχει η παλιά πόλη` is exactly the error LESSON_PROMPT («υπάρχει») warns the author about. The learner who copies the text is marked wrong, and the key teaches the mistake before the essay.
Fix (keeps the slot for υπάρχει, which the essay needs): `{ kind: "gap", prompt: "Στο κέντρο ___ πολλές ταβέρνες. — есть, имеются", answer: "υπάρχουν", accept: ["έχει"], hint: "есть, имеется: мн. ч." },`
Alternative (keeps the sentence): `answer: "είναι", accept: ["βρίσκεται"], hint: "находится (известное место — не υπάρχει)"`.
Checked: `είναι` => wrong; `υπάρχει` => correct.

**l15 s[1] ex[6] — weak — the hint is the answer**
Current: `{ kind: "gap", prompt: "Το καλοκαίρι υπάρχει ___ κόσμος. — много", answer: "πολύς", hint: "πολύς: м. р., ед. ч." },`
Fix: `hint: "много: м. р., ед. ч., именительный"`

**l15 s[1] ex[8] — trap (minor) — έχει with the place last**
Current: `{ kind: "translate", ru: "В центре есть много магазинов.", answer: "Στο κέντρο υπάρχουν πολλά μαγαζιά.", accept: ["Στο κέντρο έχει πολλά μαγαζιά.", "Υπάρχουν πολλά μαγαζιά στο κέντρο.", "Το κέντρο έχει πολλά μαγαζιά."] },`
Fix: add `"Έχει πολλά μαγαζιά στο κέντρο."`
Checked: => wrong.

**l15 s[0] line 3 — nit — Russian «набережная» for «μεγάλος δρόμος για βόλτα»**
Current: `Δίπλα στη θάλασσα υπάρχει ένας μεγάλος δρόμος για βόλτα` / `У моря — длинная набережная для прогулок`
Problem: the Russian names what the Greek only paraphrases; a learner maps δρόμος → «набережная». Either is fine, but they should say the same thing.
Fix: `ru: "… У моря есть большая дорога для прогулок: там я гуляю каждое воскресенье с сыном."`

Essay and speak steps: consistent with the people and the tense rules; nothing to change.

### e4-l16

**l16 s[3] ex[14] — trap — «Οι σκάλες» is rejected in the lesson that teaches it**
Current: `{ kind: "translate", ru: "Лестница — слева от входа.", answer: "Η σκάλα είναι αριστερά από την είσοδο.", accept: ["Η σκάλα βρίσκεται αριστερά από την είσοδο."] },`
Problem: the grammar note of this lesson says that stairs you walk are plural (`πάω από τις σκάλες`), the reading has `Με βοηθάς στις σκάλες;`, and `Οι σκάλες είναι αριστερά από την είσοδο` is what a Greek says about a staircase in a building. A learner who applies the note is marked wrong.
Fix: `accept: ["Η σκάλα βρίσκεται αριστερά από την είσοδο.", "Οι σκάλες είναι αριστερά από την είσοδο.", "Οι σκάλες βρίσκονται αριστερά από την είσοδο."]`
Checked: `Οι σκάλες είναι αριστερά από την είσοδο` => wrong.

**l16 s[3] ex[11] — trap — «το πακέτο» is «посылка» in the learner's own deck**
Current: `{ kind: "translate", ru: "У меня посылка из России.", answer: "Έχω ένα δέμα από τη Ρωσία.", accept: ["Έχω δέμα από τη Ρωσία."] },`
Problem: `το πακέτο` was taught in e2-l07 and its deck card reads «пачка, посылка». `Έχω ένα πακέτο από τη Ρωσία` is natural Greek and is rejected.
Fix: `accept: ["Έχω δέμα από τη Ρωσία.", "Έχω ένα πακέτο από τη Ρωσία.", "Έχω πακέτο από τη Ρωσία."]`
Checked: `Έχω ένα πακέτο από τη Ρωσία` => wrong.

**l16 s[3] ex[15] — weak — the Russian has no «своим», the answer requires μου**
Current: `{ kind: "translate", ru: "Я пишу письмо родителям.", answer: "Γράφω ένα γράμμα στους γονείς μου.", accept: ["Γράφω γράμμα στους γονείς μου.", "Γράφω στους γονείς μου ένα γράμμα."] },`
Problem: a faithful translation (`Γράφω ένα γράμμα στους γονείς`) is rejected; LESSON_PROMPT asks to make such prompts specific.
Fix: `ru: "Я пишу письмо своим родителям."` (rest unchanged).
Checked: `Γράφω ένα γράμμα στους γονείς` => wrong.

**l16 s[3] ex[17] (and ex[9], words) — weak — πάρκιγκ / πάρκινγκ in a dictation**
Current: `{ kind: "listen", el: "Η έξοδος είναι πίσω, στο πάρκιγκ.", ru: "Выход — сзади, на парковку." },`
Problem: the dictionary spelling is `πάρκινγκ` (ΛΚΝ, Babiniotis); `πάρκιγκ` (the deck's spelling) is the common simplified one. Both are seen on signs in Cyprus. A `listen` item has no `accept`, so the dictionary spelling is marked wrong, also in gap ex[9].
Fix (code, not content): add a doublet in `DOUBLETS` of `src/lib/greek.ts`: `[/πάρκινγκ/g, "πάρκιγκ"],` and a case in `scripts/check-answers.mjs`. Optionally one line in the grammar note: «пишут и πάρκινγκ».
Checked: `Η έξοδος είναι πίσω στο πάρκινγκ` => wrong.

**l16 s[2] — weak — «Слова из других языков не изменяются» is too broad**
Current: `Слова из других языков не изменяются: το ασανσέρ, το πάρκιγκ, το πάρτι, το ταξί, το σινεμά, το ίντερνετ. Меняется только артикль: τα ταξί, τα πάρτι`
Problem: counter-examples the learner already declines: ο καφές — οι καφέδες (in this very table), η πίτσα, η σαλάτα, η μπίρα, το πακέτο. The rule holds for loans that kept a foreign shape.
Fix: `Новые заимствованные слова, которые не получили греческого окончания, не изменяются: το ασανσέρ, το πάρκιγκ, το πάρτι, το ταξί, το σινεμά, το ίντερνετ. Меняется только артикль: τα ταξί, τα πάρτι. А слова с греческим окончанием изменяются как обычные: η πίτσα — οι πίτσες, ο καφές — οι καφέδες`

**l16 s[3] ex[18] — weak — the build repeats gap ex[0] of the same step, and has a second order**
Current: `{ kind: "build", ru: "Посылки — на втором этаже (по греческому счёту).", answer: "Τα δέματα είναι στον δεύτερο όροφο.", extra: ["δέμα", "στην"] },`
Problem: ex[0] is `Τα δέματα είναι στον δεύτερο ___.`, so the build is solved from memory. With lowercase tiles `Στον δεύτερο όροφο είναι τα δέματα` is also a correct sentence. The step also asks the same sentence three times: ex[1] gap `Πού είναι ___ έξοδος;`, ex[10] translate «Где выход?», ex[19] spot `Πού είναι [ο] είσοδος;`.
Fix (in place; no adverb that can move): `{ kind: "build", ru: "Ты поможешь мне с этими посылками?", answer: "Με βοηθάς με αυτά τα δέματα;", extra: ["δέμα", "αυτό"] },` and, so that the floor is still built once, change ex[0] to `prompt: "Το γραφείο 5 είναι στον δεύτερο ___. — этаж"` (answer and hint unchanged).

**l16 s[3] ex[12] — nit — the two `σ'` accept entries cannot be typed on a Mac or the keypad**
Current: `"Το γραφείο είναι σ' αυτόν τον όροφο.", "Το γραφείο είναι σ’ αυτόν τον όροφο.", `
Problem: in `GreekInput` the `'` key is the accent dead key and the on-screen keypad has no apostrophe, so only a phone's system keyboard can produce these. Harmless, but `σ αυτόν` (what a Mac user can type) is wrong. See code recommendations.
Checked: `σ' αυτόν` => correct; `σ αυτόν` => wrong.

**l16 s[2] — nit — the -μα stress shift is shown but not named; the goal overpromises**
Current: `Слова на -μα всегда среднего рода и во множественном числе получают -τα: το δέμα — τα δέματα, το γράμμα — τα γράμματα, το πρόβλημα — τα προβλήματα, το όνομα — τα ονόματα, το μάθημα — τα μαθήματα, το μήνυμα — τα μηνύματα`
Problem: four of the six examples move the stress and the note does not say so; the neuter table has only stressed -ί (κουτί — κουτιά), not σπίτι — σπίτια; the goal says «любого существительного» while -άς/-άδες, -ά/-άδες, -ού are not here.
Fix: append to the paragraph ` В длинных словах ударение при этом сдвигается на слог вправо: όνομα — ονόματα, μάθημα — μαθήματα`; change the neuter row to `["-ι", "το κουτί, το σπίτι", "τα κουτιά, τα σπίτια"]`; goal: `…множественное число большинства существительных`.

### e4-l17

**l17 s[1] line 9 — weak (tense rule) — `αν` + present for a single future event**
Current: `{ who: "Κάτια", el: "Και αν δεν καταλαβαίνω μια ερώτηση;", ru: "А если я не понимаю вопрос?" },`
Problem: Katya asks about one moment at the exam; a Greek says `Κι αν δεν καταλάβω μια ερώτηση;`. The present with `μια ερώτηση` is exactly the pattern the `όταν`/`αν` rule forbids (single future event), and the Russian line is a calque («если я не понимаю»).
Fix: `{ who: "Κάτια", el: "Και αν δεν καταλαβαίνω κάτι;", ru: "А если я чего-то не понимаю?" },` (a present state, natural Greek, same words taught).

**l17 s[3] ex[12], ex[14] — error — `accept` lists the missing enclitic accent, and only for some variants**
Current: `accept: ["Πόσα μέλη έχει η οικογένεια σας;", "Πόσα άτομα έχει η οικογένειά σας;"]` and `"Δεν απαντάει στα μηνύματα μου.", `
Problem: `η οικογένεια σας` and `στα μηνύματα μου` are the spelling mistakes the course teaches against; here they are graded «correct», while the same slip in a sibling variant is graded «accent». The checker already returns «accent» for them, which is the right feedback.
Fix: `accept: ["Πόσα άτομα έχει η οικογένειά σας;"]` and remove `"Δεν απαντάει στα μηνύματα μου.", ` from ex[14].
Checked: `Πόσα άτομα έχει η οικογένεια σας` => accent; `Αυτός δεν απαντάει στα μηνύματα μου` => accent; `Δεν απαντά στα μηνύματα μου` => correct.

**l17 s[3] — weak — a lesson on «all verb types» never asks for an -ομαι or a short verb**
Problem: the ten gaps test only ξεκινάω, απαντώ, προσπαθώ; the table's fourth column (έρχομαι), κοιμάμαι and the λέω group are explained and not drilled. The curriculum names -ομαι for this lesson, and the A1 test follows.
Fix: append at the end of s[3]:
```ts
{ kind: "gap", prompt: "Εμείς ___ στο μάθημα με τα πόδια. — приходим", answer: "ερχόμαστε", hint: "έρχομαι: мы" },
{ kind: "gap", prompt: "Τα παιδιά ___ νωρίς. — спят", answer: "κοιμούνται", hint: "κοιμάμαι: они" },
{ kind: "gap", prompt: "Τι ___ οι γονείς σου; — говорят", answer: "λένε", accept: ["λεν"], hint: "λέω: они" },
{ kind: "spot", el: "Εσείς πού [κάθεσαι];", fix: "Εσείς πού κάθεστε;", ru: "А вы где сидите?", explain: "εσείς — κάθεστε" },
```
(all four verbs taught in e2-l03 / e3-l08.)

**l17 s[3] ex[8], ex[19], ex[20] — weak — one sentence four times**
Current: `Θέλω να ___ αργώ στο μάθημα.` (gap ex[8]), `Προσπαθώ να μην αργώ στο μάθημα.` (build ex[19]), `Θέλω να [δεν] αργώ.` (spot ex[20]), plus the «типичная ошибка» paragraph and `Μην αργείς!` in ex[13].
Problem: `να μην αργώ` is answered from memory by the third time.
Fix (in place): ex[8] `{ kind: "gap", prompt: "Προσπαθώ να ___ ξεχνάω τις λέξεις. — не", answer: "μην", hint: "не (после να)" }`; ex[20] `{ kind: "spot", el: "Προσπαθούμε να [δεν] μιλάμε ρωσικά στο μάθημα.", fix: "Προσπαθούμε να μην μιλάμε ρωσικά στο μάθημα.", ru: "Мы стараемся не говорить по-русски на уроке.", explain: "После να отрицание — μην" }`.

**l17 s[3] ex[19] — nit — the extra tile «προσπαθεί» gives a grammatical sentence; «στο μάθημα» can move**
Current: `{ kind: "build", ru: "Я стараюсь не опаздывать на урок.", answer: "Προσπαθώ να μην αργώ στο μάθημα.", extra: ["δεν", "προσπαθεί"] },`
Problem: `Προσπαθεί να μην αργώ στο μάθημα` is grammatical (wrong only for the Russian), against the build rule; `Στο μάθημα προσπαθώ να μην αργώ` is a second order.
Fix: `extra: ["δεν", "μη"]` (`να μη αργώ` and `να δεν αργώ` are both ungrammatical).

**l17 s[2] — nit — table lacks `ξεκινούμε`, which ex[10] accepts**
Current (table row as rendered; source punctuation not copied): `εμείς | γράφουμε | ξεκινάμε | προσπαθούμε | ερχόμαστε`
Fix: `"ξεκινάμε / ξεκινούμε"`, in line with the 1st sg., 3rd sg. and 3rd pl. cells that show both.

**l17 s[2] — nit — «ударение на третьем слоге от конца» against a table of two-syllable forms**
Current: `Прошедшее чаще всего узнаётся по окончанию -α (мы: -αμε) и ударению на третьем слоге от конца, иногда с ε- в начале: έφαγα, αγόρασα, πήγαμε.`
Problem: seven of the eleven past forms in the table right below (πήγα, είδα, ήρθα, είπα, πήρα, είχα, ήπια) have two syllables.
Fix: `…и ударению как можно дальше от конца (на третьем слоге, если он есть), иногда с ε- или η- в начале: έφαγα, αγόρασα, πήγαμε, ήρθα.`

**l17 s[4] model — nit (uncertain) — «και με λάθη»**
Current: `Όταν η δασκάλα ρωτάει, απαντάω πάντα, και με λάθη.`
Problem: understandable, but «даже с ошибками» is normally `ακόμα και με λάθη` (ακόμα taught in e3-l13).
Fix: `"Όταν η δασκάλα ρωτάει, απαντάω πάντα, ακόμα και με λάθη."`

### e4-l18

**l18 s[2] text[1] — error — «τρίτος όροφος» translated as «третий этаж»**
Current (line 1739): `{ el: "Από: Πάφος. Μένει: Λάρνακα, οδός Ερμού 30, τρίτος όροφος.", ru: "Откуда: Пафос. Живёт: Ларнака, улица Эрму, 30, третий этаж." },`
Problem: l16 teaches that ο δεύτερος όροφος is «по-русски третий», and the same lesson (l18 s[6] line 8) writes «на первом этаже (по-русски на втором)». Here the Russian line gives the floor a number without saying whose count it is (forbidden by LESSON_PROMPT «Floors»). A learner who trusts the Russian unlearns l16.
Fix:
```ts
{ el: "Από: Πάφος. Μένει: Λάρνακα, οδός Ερμού 30, τρίτος όροφος.", ru: "Откуда: Пафос. Живёт: Ларнака, улица Эрму, 30, третий этаж по греческому счёту (по-русски четвёртый)." },
```

**l18 s[0] text[3], text[6] — weak — an invitation to a future event written in the bare present; Russian line changes the tense**
Current (line 1716): `{ el: "Έχουμε μουσική, φαγητό και γλυκά από όλες τις χώρες των μαθητών μας. Η τάξη του κυρίου Μιχάλη έχει ελληνικά τραγούδια για εσάς.", ru: "У нас музыка, еда и сладости из всех стран наших учеников. Группа господина Михалиса приготовила для вас греческие песни." },`
Current (line 1719): `{ el: "Μην ξεχνάτε: το πάρκιγκ της σχολής είναι κλειστό το Σάββατο.", ru: "Не забывайте: парковка школы в субботу закрыта." },`
Problem: LESSON_PROMPT «Do not avoid θα»: a fact on a named future day in a notice takes θα + state. A real invitation says Θα έχουμε… / θα είναι κλειστό; the official sample invitation is full of θα (θα φάμε, θα το μάθετε). «έχει … τραγούδια» is rendered «приготовила» (past) in Russian.
Fix:
```ts
{ el: "Θα έχουμε μουσική, φαγητό και γλυκά από όλες τις χώρες των μαθητών μας. Η τάξη του κυρίου Μιχάλη έχει ελληνικά τραγούδια για εσάς.", ru: "Будет музыка, еда и сладости из всех стран наших учеников. У группы господина Михалиса для вас греческие песни." },
{ el: "Μην ξεχνάτε: το πάρκιγκ της σχολής θα είναι κλειστό το Σάββατο.", ru: "Не забывайте: парковка школы в субботу будет закрыта." },
```
and in s[1] ex[3], ex[4] (statements; text only, answers unchanged):
```ts
{ kind: "choose", question: "Στη γιορτή θα έχει φαγητό από τις χώρες των μαθητών.", options: ["Σωστό", "Λάθος", "Το κείμενο δεν το λέει"], answer: "Σωστό" },
{ kind: "choose", question: "Το Σάββατο το πάρκιγκ της σχολής θα είναι ανοιχτό.", options: ["Σωστό", "Λάθος", "Το κείμενο δεν το λέει"], answer: "Λάθος" },
```
(current lines 1729–1730: `question: "Στη γιορτή υπάρχει φαγητό από τις χώρες των μαθητών."` and `question: "Το Σάββατο το πάρκιγκ της σχολής είναι ανοιχτό."`; neither has an `explain`).

**l18 s[1] — weak — no statement in the form the real paper uses (θα γίνει, θα πάνε)**
Current (line 1724): `title: "Верно или неверно? На экзамене задание звучит так: «Διαβάστε το κείμενο και σημειώστε ΣΩΣΤΟ ή ΛΑΘΟΣ». Вариантов там два; третий здесь — для тренировки внимания",`
Problem: five of the seven statements of the official task are «Η βάφτιση θα γίνει…», «…θα ακούσουν…», «…δεν θα πάνε για φαγητό». All six statements here are present-tense near-copies of the text. θα γίνει is on the LESSON_PROMPT recognition list but appears nowhere in l17–l20.
Fix: gloss it in the title and append two items at the end of the step:
```ts
title: "Верно или неверно? На экзамене задание звучит так: «Διαβάστε το κείμενο και σημειώστε ΣΩΣΤΟ ή ΛΑΘΟΣ». Вариантов там два; третий здесь — для тренировки внимания. В утверждениях часто стоит θα γίνει — «состоится, будет»",
// appended after ex[5]:
{ kind: "choose", question: "Η γιορτή θα γίνει τον Μάρτιο.", options: ["Σωστό", "Λάθος", "Το κείμενο δεν το λέει"], answer: "Σωστό" },
{ kind: "choose", question: "Η απάντηση πρέπει να είναι στη σχολή μέχρι το Σάββατο.", options: ["Σωστό", "Λάθος", "Το κείμενο δεν το λέει"], answer: "Λάθος", explain: "μέχρι την Τετάρτη 4 Μαρτίου" },
```

**l18 s[7] ex[0]–ex[3] — weak — listening questions in Russian in an exam-format lesson**
Current (lines 1809–1812):
`{ kind: "choose", question: "В какие дни занятие для женщин?", options: ["Во вторник и четверг", "В понедельник и среду", "Каждый день"], answer: "Во вторник и четверг" },`
`{ kind: "choose", question: "Сколько стоит первое занятие?", options: ["Бесплатно", "Пять евро", "Сорок пять евро"], answer: "Бесплатно" },`
`{ kind: "choose", question: "Что нужно взять с собой?", options: ["Обувь и воду", "Паспорт", "Полотенце и ключи"], answer: "Обувь и воду" },`
`{ kind: "choose", question: "Откуда госпожа Деспина знает Павла?", options: ["Он её сосед", "Он её ученик", "Он работает в спортзале"], answer: "Он её сосед" },`
Problem: LESSON_PROMPT «Exam-format lessons»: questions and options in Greek. The reading parts of this lesson obey it, the listening part does not; on the real paper the learner reads Greek options while the recording plays. «Паспорт», «Полотенце и ключи» are not from the text.
Fix (in place, all words taught):
```ts
{ kind: "choose", question: "Ποιες μέρες είναι το μάθημα για γυναίκες;", options: ["Τρίτη και Πέμπτη", "Δευτέρα και Τετάρτη", "Κάθε μέρα"], answer: "Τρίτη και Πέμπτη" },
{ kind: "choose", question: "Το πρώτο μάθημα…", options: ["είναι δωρεάν", "κάνει πέντε ευρώ", "κάνει σαράντα πέντε ευρώ"], answer: "είναι δωρεάν" },
{ kind: "choose", question: "Τι χρειάζεται η κυρία Δέσποινα για το μάθημα;", options: ["Παπούτσια και νερό", "Σαράντα πέντε ευρώ", "Τίποτα"], answer: "Παπούτσια και νερό" },
{ kind: "choose", question: "Ο Πάβελ είναι…", options: ["γείτονας της κυρίας Δέσποινας", "γυμναστής στο «Ήλιος»", "δάσκαλος της Ίρας"], answer: "γείτονας της κυρίας Δέσποινας" },
```

### e4-l19

**l19 s[1] ex[10] — trap — «А ты как?» rejects Πώς είσαι; and Κι εσύ τι κάνεις;**
Current (line 1888): `{ kind: "translate", ru: "А ты как? Жду твоего ответа.", answer: "Εσύ τι κάνεις; Περιμένω την απάντησή σου.", accept: ["Τι κάνεις εσύ; Περιμένω την απάντησή σου.", "Εσύ τι κάνεις; Περιμένω την απάντηση σου.", "Τι κάνεις; Περιμένω την απάντησή σου."] },`
Problem: e1 taught «Как ты?» → `Πώς είσαι;` as the main answer (accept Τι κάνεις;), and LESSON_PROMPT names exactly this pair. «А ты…» is also Κι εσύ / Και εσύ.
Checked: `Εσύ πώς είσαι; Περιμένω την απάντησή σου.` wrong · `Πώς είσαι; Περιμένω την απάντησή σου.` wrong · `Κι εσύ τι κάνεις; Περιμένω την απάντησή σου.` wrong · `Και εσύ τι κάνεις; …` wrong.
Fix:
```ts
{ kind: "translate", ru: "А ты как? Жду твоего ответа.", answer: "Εσύ τι κάνεις; Περιμένω την απάντησή σου.", accept: ["Τι κάνεις; Περιμένω την απάντησή σου.", "Κι εσύ τι κάνεις; Περιμένω την απάντησή σου.", "Και εσύ τι κάνεις; Περιμένω την απάντησή σου.", "Εσύ πώς είσαι; Περιμένω την απάντησή σου.", "Πώς είσαι; Περιμένω την απάντησή σου.", "Κι εσύ πώς είσαι; Περιμένω την απάντησή σου.", "Και εσύ πώς είσαι; Περιμένω την απάντησή σου."] },
```
(`Τι κάνεις εσύ;` is automatic; the `απάντηση σου` entry is dropped, see the next-but-one issue.)

**l19 s[1] ex[9] — trap — accept list covers only part of its own combinations; the other clause order is rejected**
Current (line 1887): `{ kind: "translate", ru: "Я живу рядом с морем, в маленькой квартире.", answer: "Μένω κοντά στη θάλασσα, σε ένα μικρό διαμέρισμα.", accept: ["Ζω κοντά στη θάλασσα, σε ένα μικρό διαμέρισμα.", "Μένω δίπλα στη θάλασσα, σε ένα μικρό διαμέρισμα.", "Ζω δίπλα στη θάλασσα, σε ένα μικρό διαμέρισμα.", "Μένω κοντά στη θάλασσα, σε μικρό διαμέρισμα."] },`
Checked: `Ζω κοντά στη θάλασσα, σε μικρό διαμέρισμα.` wrong · `Μένω δίπλα στη θάλασσα, σε μικρό διαμέρισμα.` wrong · `Μένω σε ένα μικρό διαμέρισμα κοντά στη θάλασσα.` wrong (an equally natural Greek order).
Fix:
```ts
{ kind: "translate", ru: "Я живу рядом с морем, в маленькой квартире.", answer: "Μένω κοντά στη θάλασσα, σε ένα μικρό διαμέρισμα.", accept: ["Ζω κοντά στη θάλασσα, σε ένα μικρό διαμέρισμα.", "Μένω δίπλα στη θάλασσα, σε ένα μικρό διαμέρισμα.", "Ζω δίπλα στη θάλασσα, σε ένα μικρό διαμέρισμα.", "Μένω κοντά στη θάλασσα, σε μικρό διαμέρισμα.", "Ζω κοντά στη θάλασσα, σε μικρό διαμέρισμα.", "Μένω δίπλα στη θάλασσα, σε μικρό διαμέρισμα.", "Ζω δίπλα στη θάλασσα, σε μικρό διαμέρισμα.", "Μένω σε ένα μικρό διαμέρισμα κοντά στη θάλασσα.", "Ζω σε ένα μικρό διαμέρισμα κοντά στη θάλασσα.", "Μένω σε ένα μικρό διαμέρισμα δίπλα στη θάλασσα.", "Ζω σε ένα μικρό διαμέρισμα δίπλα στη θάλασσα.", "Μένω σε μικρό διαμέρισμα κοντά στη θάλασσα.", "Ζω σε μικρό διαμέρισμα κοντά στη θάλασσα."] },
```

**l19 s[1] ex[6], ex[10]; s[3] ex[9] — error — `accept` turns a missing enclitic accent into a fully correct answer, and does so inconsistently**
Current (line 1884): `{ kind: "gap", prompt: "Περιμένω την ___ σου. — ответ", answer: "απάντησή", accept: ["απάντηση"], hint: "ответ (перед σου — второе ударение)" },`
Current (in line 1888): `"Εσύ τι κάνεις; Περιμένω την απάντηση σου."`
Current (in line 1926): `"Η οικογένεια μου έχει τέσσερα μέλη."`
Problem: without these entries checkAnswer already returns `accent` and the app says «Почти: проверь ударение» and lets the learner fix it; that is the right behaviour for the one spelling rule this lesson drills (the hint of ex[6] even names it). With them `απάντηση σου` is marked right, while in the same steps the dictation `Πόσα μέλη έχει η οικογένεια σας;` and `Στην οικογένεια μου είμαστε τέσσερις.` come back `accent`. On the exam `η οικογένεια μου` is a spelling mistake.
Checked: l19 s[3] ex[3] `Πόσα μέλη έχει η οικογένεια σας;` accent · s[3] ex[9] `Στην οικογένεια μου είμαστε τέσσερις.` accent · s[1] ex[6] `απάντηση` correct.
Fix: delete the three entries (`accept: ["απάντηση"]` removed from ex[6]; the two strings removed from the lists).

**l19 s[3] ex[8] — trap — τώρα after the verb accepted with one conjunction/verb pair only**
Current (line 1925): `{ kind: "translate", ru: "Я из России, однако сейчас живу в Ларнаке.", answer: "Είμαι από τη Ρωσία, όμως τώρα ζω στη Λάρνακα.", accept: ["Είμαι από τη Ρωσία, όμως τώρα μένω στη Λάρνακα.", "Είμαι από τη Ρωσία, αλλά τώρα ζω στη Λάρνακα.", "Είμαι από τη Ρωσία, αλλά τώρα μένω στη Λάρνακα.", "Είμαι από τη Ρωσία, τώρα όμως ζω στη Λάρνακα.", "Είμαι από τη Ρωσία, τώρα όμως μένω στη Λάρνακα.", "Είμαι από τη Ρωσία, όμως ζω τώρα στη Λάρνακα."] },`
Checked: `…, όμως μένω τώρα στη Λάρνακα.` wrong · `…, αλλά ζω τώρα στη Λάρνακα.` wrong · `…, αλλά μένω τώρα στη Λάρνακα.` wrong.
Fix: add `"Είμαι από τη Ρωσία, όμως μένω τώρα στη Λάρνακα.", "Είμαι από τη Ρωσία, αλλά ζω τώρα στη Λάρνακα.", "Είμαι από τη Ρωσία, αλλά μένω τώρα στη Λάρνακα."` to `accept`.

**l19 s[3] ex[9] — trap — «четыре человека»: άτομα accepted in one order only**
Current (line 1926): `{ kind: "translate", ru: "В моей семье четыре человека.", answer: "Η οικογένειά μου έχει τέσσερα μέλη.", accept: ["Η οικογένεια μου έχει τέσσερα μέλη.", "Η οικογένειά μου έχει τέσσερα άτομα.", "Στην οικογένειά μου είμαστε τέσσερις.", "Είμαστε τέσσερις στην οικογένειά μου.", "Στην οικογένειά μου είμαστε τέσσερα άτομα."] },`
Checked: `Είμαστε τέσσερα άτομα στην οικογένειά μου.` wrong · `Στην οικογένειά μου είμαστε τέσσερα μέλη.` wrong.
Fix:
```ts
accept: ["Η οικογένειά μου έχει τέσσερα άτομα.", "Στην οικογένειά μου είμαστε τέσσερις.", "Είμαστε τέσσερις στην οικογένειά μου.", "Στην οικογένειά μου είμαστε τέσσερα άτομα.", "Είμαστε τέσσερα άτομα στην οικογένειά μου.", "Στην οικογένειά μου είμαστε τέσσερα μέλη."]
```

**l19 s[3] ex[10], ex[11] — trap — fronted and end variants exist for one verb / one phrasing only**
Current (line 1927): `{ kind: "translate", ru: "Я учу греческий, потому что живу на Кипре.", answer: "Μαθαίνω ελληνικά, επειδή ζω στην Κύπρο.", accept: ["Μαθαίνω ελληνικά, γιατί ζω στην Κύπρο.", "Μαθαίνω ελληνικά, επειδή μένω στην Κύπρο.", "Μαθαίνω ελληνικά, γιατί μένω στην Κύπρο.", "Επειδή ζω στην Κύπρο, μαθαίνω ελληνικά."] },`
Current (line 1928): `{ kind: "translate", ru: "В свободное время мне нравится ходить пешком.", answer: "Στον ελεύθερο χρόνο μου μου αρέσει να περπατάω.", accept: ["Στον ελεύθερο χρόνο μου αρέσει να περπατάω.", "Στον ελεύθερο μου χρόνο μου αρέσει να περπατάω.", "Τις ελεύθερες ώρες μου μου αρέσει να περπατάω.", "Στον ελεύθερο χρόνο μου μου αρέσει να περπατώ.", "Μου αρέσει να περπατάω στον ελεύθερο χρόνο μου."] },`
Checked: `Επειδή μένω στην Κύπρο, μαθαίνω ελληνικά.` wrong · `Μου αρέσει να περπατάω στον ελεύθερο μου χρόνο.` wrong · `Τις ελεύθερες ώρες μου αρέσει να περπατάω.` wrong (one μου, accepted for χρόνο but not for ώρες).
Fix: add `"Επειδή μένω στην Κύπρο, μαθαίνω ελληνικά."` to ex[10]; add `"Μου αρέσει να περπατάω στον ελεύθερο μου χρόνο.", "Τις ελεύθερες ώρες μου αρέσει να περπατάω.", "Μου αρέσει να περπατάω τις ελεύθερες ώρες μου."` to ex[11]. The entry `"…να περπατώ."` is redundant (automatic doublet) and can go.

**l19 s[0] text[12] — weak — the model exam message ends the way the exam forbids**
Current (line 1871): `{ el: "Φιλιά, Ίρα", ru: "Целую, Ира" },`
Problem: the official task prints the closing «Η νέα σου φίλη/Ο νέος σου φίλος (Μη γράψεις το όνομά σου. Γράψε άλλο όνομα!)», and the essay s[5] demands exactly that. The model, announced as «как на экзамене», closes with «Φιλιά» to a man met on the internet and with the writer's own name. The learner copies models.
Fix:
```ts
{ el: "Η νέα σου φίλη, Νατάσα", ru: "Твоя новая подруга Наташа (на экзамене подписываются не своим именем — Ира так и сделала)" },
```
(`Νατάσα` must be added to `NAMES` in the validator only if it is ever typed; it is not.) s[1] ex[3] still matches.

**l19 s[7] speak — weak — the oral part is not the one the paper has**
Current (line 1977): `"Пробная устная часть в школе «Альфа». Экзаменатор говорит с тобой на «вы». Сначала вопросы о тебе. Потом описание: на экзамене дают картинку (η εικόνα) и спрашивают: Τι βλέπετε στην εικόνα; Πού είναι οι άνθρωποι; Τι κάνουν; Здесь вместо картинки опиши свою комнату или свою улицу. В конце ролевая игра: вместе с одноклассницей вы планируете вечеринку на день рождения друга.",`
Problem, against a1_oral.txt: (1) the examiner's picture questions are «Πού βρίσκονται;», «Πώς νιώθουν;», «Πώς είναι ντυμένα;», then questions that turn to the candidate («Εσείς πηγαίνετε συχνά για καφέ;»); βρίσκονται and νιώθουν are never shown in the course. (2) Part 1 has «Σε ποια πόλη μένετε;» and the follow-up «Ποιες; Γιατί τις μάθατε;» (an aorist, never glossed). (3) The second part also has six personal questions the lessons never rehearse: «Είναι μακριά η δουλειά σας από το σπίτι; Πώς πηγαίνετε εκεί;», «Όταν είστε στο σπίτι σας, τι σας αρέσει να κάνετε;», «Πόσα δωμάτια έχει το σπίτι σας; Τι έπιπλα έχετε…», «Τι ρούχα σας αρέσει να φοράτε τον χειμώνα;», «Σας αρέσει το θέατρο ή ο κινηματογράφος; Γιατί;», «Σας αρέσει να κάνετε γυμναστική;». Four of the six are answerable with taught language. (4) The role-play is between the two candidates, from a card written in Greek in the εσείς form; the «birthday» card is about your own party («Κάνετε ένα πάρτι για τα γενέθλιά σας… για τους φίλους που θα καλέσετε, για τα ψώνια που θα κάνετε»).
Fix (scenario; and the matching change in `aiRole`: replace `Часть 2: просит описать комнату или улицу ученика (Τι υπάρχει στο δωμάτιό σας; Τι υπάρχει στον δρόμο σας;) и задаёт два уточняющих вопроса.` — check it occurs once — as below):
```ts
scenario: "Пробная устная часть в школе «Альфа». Экзаменатор говорит с тобой на «вы». Сначала вопросы о тебе. Потом вопросы на тему и описание: на экзамене дают картинку (η εικόνα) и спрашивают: Τι βλέπετε στην εικόνα; Πού βρίσκονται; (= Πού είναι;) Τι κάνουν; Πώς νιώθουν; (как они себя чувствуют?) — а потом о тебе самом. Здесь вместо картинки опиши свою комнату или свою улицу. В конце ролевая игра: на экзамене её играют два кандидата по карточке на греческом; здесь вместе с одноклассницей ты планируешь вечеринку на свой день рождения.",
// in aiRole:
"Часть 1: по одному задаёт вопросы Πώς λέγεστε; Από πού είστε; Σε ποια πόλη μένετε; Τι δουλειά κάνετε; Πόσα μέλη έχει η οικογένειά σας; Γιατί μαθαίνετε ελληνικά; Ξέρετε άλλες ξένες γλώσσες; Ποιες; Πώς περνάτε τις ελεύθερες ώρες σας; Часть 2: задаёт два вопроса из списка (Είναι μακριά η δουλειά σας από το σπίτι; Πώς πηγαίνετε εκεί; · Όταν είστε στο σπίτι σας, τι σας αρέσει να κάνετε; · Πόσα δωμάτια έχει το σπίτι σας; · Σας αρέσει να κάνετε γυμναστική;), потом просит описать комнату или улицу ученика (Τι υπάρχει στο δωμάτιό σας; Τι υπάρχει στον δρόμο σας;) и задаёт два уточняющих вопроса."
```
and in Часть 3 of `aiRole` replace `вечеринку на день рождения друга` with `вечеринку на день рождения ученика` (the phrase occurs twice in the file: in this step's `scenario` and in its `aiRole`; both are in l19 s[7]).
Also append to the dialogue s[2] (lines are safe to edit) after line 11, so the follow-up is heard once:
```ts
{ who: "Εξετάστρια", el: "Γιατί τα μάθατε;", ru: "Почему вы его выучили (μάθατε — прошедшее от μαθαίνω)?" },
{ who: "Κάτια", el: "Επειδή στη δουλειά μου έχουμε πολλούς τουρίστες.", ru: "Потому что у меня на работе много туристов." },
```
(`τουρίστες` is in no epoch so far; if a glossed transparent word is not wanted, write `…έχουμε πολλούς πελάτες από άλλες χώρες`.) Note: s[3] ex[0]–ex[5] do not depend on line numbers.

**l19 s[0] title (or l18 s[0] title) — weak — the pass rule and the timing are never told**
Current (line 1857): `title: "Письмо на экзамене — два текста: записка (около 50 слов) и сообщение (60–70 слов) с готовым началом. Вот как их написали Катя и Ира",`
Problem: l17 says each part gives 25 points and nothing else. The guide (odigos.txt): the certificate needs at least 60 % in **each** of the four parts (15 of 25); failing one part fails the exam. Times: reading 30 min (4 tasks, 21 items), listening 25 min (4 recordings, each twice, 23 items), writing 40 min (12 + 13 points), speaking 10–12 min in pairs. A learner who is strong in reading and writes 30 words fails; this is the single most useful fact about the exam and it is missing. Nothing in l18–l20 is timed either.
Fix:
```ts
title: "Письмо на экзамене — два текста за 40 минут: записка или список (около 50 слов, 12 баллов) и сообщение (60–70 слов, 13 баллов) с готовым началом. Чтобы сдать, нужно набрать не меньше 60 % в каждой из четырёх частей — 15 баллов из 25. Вот как такие тексты написали Катя и Ира",
```
and in l18 s[0]:
Current (line 1711): `title: "Чтение, задание 1: приглашение. На экзамене к такому тексту дают утверждения «верно / неверно»",`
```ts
title: "Чтение, задание 1: приглашение. На экзамене в чтении четыре задания на 30 минут; к такому тексту дают утверждения «верно / неверно»",
```

**l19 s[4] requirements[3] — nit — Greek `;` inside a Greek phrase reads as a question mark; Pavel lives alone**
Current (line 1942): `"Чего нет и где магазин: Δεν έχουμε …; το μαγαζί του κυρίου Γιάννη είναι απέναντι",`
Fix: `"Чего нет и где магазин: Δεν έχω … · Το μαγαζί του κυρίου Γιάννη είναι απέναντι",`

### e4-l20

**l20 s[0] text[1] (+ s[1] ex[4]) — error + weak — «τρίτο όροφο» = «на третьем этаже»; a future-day duration in the bare present**
Current (line 2005): `{ el: "Την Τρίτη 3 Μαρτίου δεν θα έχουμε νερό από τις 9 το πρωί μέχρι τη μία το μεσημέρι: ο τεχνικός δουλεύει στον τρίτο όροφο.", ru: "Во вторник, 3 марта, воды не будет с 9 утра до 1 часа дня: мастер работает на третьем этаже." },`
Problem: same floor error as l18 (l16 teaches the opposite). And «ο τεχνικός δουλεύει» inside a θα sentence about next Tuesday reads «is working now»; the rule «Do not avoid θα» (θα + duration) applies, as the next line of the same notice does (δεν θα δουλεύει όλη μέρα).
Fix:
```ts
{ el: "Την Τρίτη 3 Μαρτίου δεν θα έχουμε νερό από τις 9 το πρωί μέχρι τη μία το μεσημέρι: ο τεχνικός θα δουλεύει στον τρίτο όροφο.", ru: "Во вторник, 3 марта, воды не будет с 9 утра до 1 часа дня: мастер будет работать на третьем этаже по греческому счёту (по-русски на четвёртом)." },
```
and in s[1] ex[4] change the option and the answer together (the string `Ο τεχνικός δουλεύει στον τρίτο όροφο` occurs twice in that item, as option and as answer):
```ts
{ kind: "choose", question: "Γιατί δεν θα έχουμε νερό την Τρίτη;", options: ["Ο τεχνικός θα δουλεύει στον τρίτο όροφο", "Το ασανσέρ δεν θα δουλεύει", "Η ιδιοκτήτρια δεν θα είναι εδώ"], answer: "Ο τεχνικός θα δουλεύει στον τρίτο όροφο" },
```

**l20 s[2] lines 4 and 10 — weak — predictions with είμαι in the bare present**
Current (line 2037): `{ who: "Κώστας", el: "Κανένα πρόβλημα: στις δέκα είμαστε ήδη στο βουνό. Τηλεφωνείς από το χιόνι!", ru: "Никаких проблем: в десять мы уже в горах. Позвонишь прямо со снега!" },`
Current (line 2043): `{ who: "Κώστας", el: "Στις έξι το απόγευμα είμαστε σπίτι. Κυριακή, εφτά η ώρα, στο πάρκιγκ. Μην αργείς!", ru: "В шесть вечера мы дома. Воскресенье, семь часов, на парковке. Не опаздывай!" },`
Problem: θα + είμαι is taught, allowed and what a Greek says here; LESSON_PROMPT lists exactly this («do not predict in the present», «Do not avoid θα … θα + state»).
Fix:
```ts
{ who: "Κώστας", el: "Κανένα πρόβλημα: στις δέκα θα είμαστε ήδη στο βουνό. Τηλεφωνείς από το χιόνι!", ru: "Никаких проблем: в десять мы уже будем в горах. Позвонишь прямо со снега!" },
{ who: "Κώστας", el: "Στις έξι το απόγευμα θα είμαστε σπίτι. Κυριακή, εφτά η ώρα, στο πάρκιγκ. Μην αργείς!", ru: "В шесть вечера будем дома. Воскресенье, семь часов, на парковке. Не опаздывай!" },
```
(s[3] ex[6] «γυρίζουν στις ___ το απόγευμα» still matches.)

**l20 s[5] requirements[5] — weak — the requirement the learner copies breaks the same rule**
Current (line 2096): `"Когда ты дома: Τη Δευτέρα είμαι στο σπίτι …",`
Fix: `"Когда ты дома: Τη Δευτέρα θα είμαι στο σπίτι …",`

**l20 s[3] ex[0]–ex[3] — weak — the test's listening questions are in Russian; notes ask only for numbers**
Current (lines 2051–2054):
`{ kind: "choose", question: "С кем Костас едет на Троодос?", options: ["С Реной и детьми", "С коллегами", "Один"], answer: "С Реной и детьми" },`
`{ kind: "choose", question: "Почему Павел сначала сомневается?", options: ["В десять он звонит родителям", "У него нет тёплой куртки", "В воскресенье он работает"], answer: "В десять он звонит родителям" },`
`{ kind: "choose", question: "Что нужно взять с собой?", options: ["Тёплую куртку и хорошую обувь", "Еду на весь день", "Ничего"], answer: "Тёплую куртку и хорошую обувь" },`
`{ kind: "choose", question: "Где они встречаются?", options: ["На парковке", "У кафе «Таласса»", "На площади"], answer: "На парковке" },`
Problem: LESSON_PROMPT «Exam-format lessons» (Greek questions and options; notes ask for words as well as numbers). This is the A1 test.
Fix:
```ts
{ kind: "choose", question: "Ο Κώστας πηγαίνει στο Τρόοδος…", options: ["με τη Ρένα και τα παιδιά", "με τους γονείς του", "μόνο με τον Πάβελ"], answer: "με τη Ρένα και τα παιδιά" },
{ kind: "choose", question: "Τι κάνει ο Πάβελ κάθε Κυριακή στις δέκα;", options: ["Τηλεφωνεί στους γονείς του", "Δουλεύει στο σπίτι", "Έχει μάθημα ελληνικών"], answer: "Τηλεφωνεί στους γονείς του" },
{ kind: "choose", question: "Τι χρειάζεται ο Πάβελ για την εκδρομή;", options: ["Ζεστό μπουφάν και καλά παπούτσια", "Φαγητό για όλη τη μέρα", "Γλυκά για τον δρόμο"], answer: "Ζεστό μπουφάν και καλά παπούτσια" },
{ kind: "choose", question: "Πού περιμένει ο Κώστας τον Πάβελ την Κυριακή;", options: ["Στο πάρκιγκ", "Στην καφετέρια «Θάλασσα»", "Στην ταβέρνα"], answer: "Στο πάρκιγκ" },
// appended at the end of the step (after ex[7]):
{ kind: "gap", prompt: "Σημειώστε: η Ρένα έχει ___ για τον δρόμο.", answer: "γλυκά", hint: "слово из разговора" },
{ kind: "gap", prompt: "Σημειώστε: στο Τρόοδος αυτή την εβδομάδα ___ κάθε μέρα.", answer: "χιονίζει", hint: "погода: одно слово" },
```

**l20 s[4] ex[5] — trap — κι before a vowel and είσαστε rejected**
Current (line 2070): `{ kind: "translate", ru: "Как вас зовут и откуда вы?", answer: "Πώς λέγεστε και από πού είστε;", accept: ["Πώς σας λένε και από πού είστε;", "Πώς λέγεστε; Από πού είστε;", "Πώς σας λένε; Από πού είστε;"] },`
Problem: accept policy 5 (`κι` for `και` before a vowel) and the gap rule (`είστε` / `είσαστε`, taught in e1).
Checked: `Πώς λέγεστε κι από πού είστε;` wrong · `Πώς σας λένε κι από πού είστε;` wrong · `Πώς λέγεστε και από πού είσαστε;` wrong.
Fix: add `"Πώς λέγεστε κι από πού είστε;", "Πώς σας λένε κι από πού είστε;"` here; better, make both automatic in checkAnswer (see «Code»).

**l20 s[0] title — weak — «пробный экзамен» is a fifth of the paper, and nobody says so**
Current (line 2002): `title: "Часть 1. Чтение: объявление в подъезде. Этот тест проверяет формат экзамена и всё, что ты уже умеешь; в настоящих текстах A1 больше прошедшего и будущего времени — они впереди, в разделах 5 и 6",`
Problem: reading here is one text with 7 items and listening one dialogue with 4 + 3 items; the paper has four texts (21 items, 30 min) and four recordings (23 items, 25 min). The curriculum calls l20 «пробный экзамен A1» and the goal «подтвердить уровень A1». A learner who passes this test has not yet sat anything of exam length or exam tense load, and the title half-admits it for the tenses only.
Fix (text only; a real full-length mock belongs in epoch 5, after the aorist):
```ts
title: "Часть 1. Чтение: объявление в подъезде. Этот тест короче экзамена: там в чтении четыре текста на 30 минут и в аудировании четыре записи на 25 минут, а в текстах больше прошедшего и будущего времени — они впереди, в разделах 5 и 6. Здесь проверяем формат и всё, что ты уже умеешь",
```
and change `can` of l20 in curriculum.ts from «подтвердить уровень A1» to «проверить себя в формате A1» (the lesson's own `goal` already says «проверить себя»).

**l20 s[4] ex[18] — nit — Katya's party of 15 February narrated in the present in a March test**
Current (line 2083): `{ kind: "gap", prompt: "Мини-текст (2/3). Στο πάρτι της έρχονται ___ φίλοι. — много", answer: "πολλοί", hint: "πολύς: м. р., мн. ч., кто?" },`
Fix: `prompt: "Мини-текст (2/3). Κάθε χρόνο στο πάρτι της έρχονται ___ φίλοι. — много"` (a habit; no past needed).

**l20 s[7] aiRole — nit — part 1 question differs from the paper's wording**
Current (in line 2119): `Πού μένετε;`
Fix: `Σε ποια πόλη μένετε;` (the paper's question; ποια πόλη is taught). The string `Πού μένετε;` also occurs in lines 301 and 444 (other lessons): replace only inside line 2119.



## Cross-lesson consistency

Checked across all twenty lessons and found consistent: every date with its weekday (Mon 5 Jan, Wed 7 Jan, Fri 16 Jan, Mon 19 Jan, Thu 12 Feb, Sun 15 Feb, Sun 22 Feb, Mon 23 Feb, Sat 28 Feb, Tue 3 Mar, Wed 4 Mar, Thu 5 Mar, Sat 7 Mar, Wed 25 Mar, Wed 1 Apr, Easter 12 Apr, Mon 7 Sep 2026); all phone numbers; the bank's hours and office; the trip (10:00, 12 €, back 19:00); Ira's six months of Greek in January against «επτά μήνες» in l18 and two months in Cyprus in l19; Pavel's family of four and his Sunday call at 10:00.

Two points do not line up:

**l04 s[2] line 10 — error — gym opening hour** (listed under l04): e3-l14 says the gym opens at 6:00.

**l19 s[0] — nit — the hot-water technician comes a month after the letter**
Current: `Αύριο το πρωί στις έντεκα έρχεται ο τεχνικός για το ζεστό νερό. Θα είσαι στο σπίτι;`
Problem: Eleni's letter about two days without hot water is l10 (late January); Katya's note is an exam model set around early March. A reader who remembers l10 wonders why the heater is still broken. Harmless for the exam task.
Fix: keep it, or make it a new fault with a taught word: `Αύριο το πρωί στις έντεκα έρχεται ο τεχνικός για το ίντερνετ. Θα είσαι στο σπίτι;` with `ru: "Завтра утром в одиннадцать придёт мастер по интернету. Ты будешь дома?"`. If changed, check s[1] of l19 for a question that names the hot water.

Also worth one decision: «The people» says Eleni «teaches in the evening» and l10 says `δουλεύω το απόγευμα`. Lessons start at 18:30, so both are true; pick one word for the epoch.

## Exam readiness (l18–l20 against the official series-A sample and the 2022 guide)

What matches: four parts × 25 points (l17); texts and genres of reading tasks 1–3 (invitation with Σωστό/Λάθος; profile card with sentence halves; friend's letter with a/b/c); «the recording plays twice»; note-taking with words and numbers (l18 s[9]); both writing tasks, with the right lengths (≈50 and 60–70 words), the given opening «Αγαπητέ Γιάννη, Σου στέλνω αυτό το μήνυμα…», the closing «Η νέα σου φίλη/Ο νέος σου φίλος» and «Μη γράψεις το όνομά σου»; the to-do-list variant of task 1 with a given title and first item (l19 s[6] mirrors «Η δίαιτά μου. Κάθε πρωί πίνω…» exactly); the oral part 1 questions (seven of the paper's eight are verbatim); pairs, 10–12 minutes; role-play topics (weekend trip: car against another transport; birthday party) are the paper's own two.

What is misrepresented or missing (most important first):

1. **Pass rule and timing**: not stated anywhere (60 % in each part = 15/25, one failed part fails all; 30 / 25 / 40 / 10–12 min). No task in l18–l20 is timed. See the l19 s[0] issue.
2. **Scale**: the l20 «test» has 1 reading text and 1 recording; the paper has 4 + 4 (21 + 23 items). The first full-length paper the learner sits will be the real one, unless they are sent to the official sample. Recommend one sentence in l20 pointing to the official series-A sample (greek-language.gr/certification) as homework under the clock, and a full mock in epoch 5.
3. **Tense load of the real texts**. The sample contains, in tasks the learner must answer: θα γίνει, θα βαφτίσουν, θα ακούσουν, θα πάνε, θα φάμε, θα μάθετε (reading 1), αγοράσαμε, θα σου πω, θα το δεις, Έλα να το δεις, πώς να έρθεις (reading 3), Πρόσεξε, Θα δεις, Δες, Περνάς μόνο αν δεν έρχεται τίποτε (reading 4), Δεν κατάλαβες; είχε, να βάλεις, να φτιάξω, Διαλέξτε, Μην αγοράσετε, Πάρτε, Βάλτε, προσέξτε (listening). l17's recognition table plus l18 s[4]–s[5] cover πήγαμε / είδαμε / φάγαμε / αγοράσαμε / θα είμαστε / θα έρθεις. Not shown once in l17–l20: **θα γίνει**, **θα πω / είπα**, **να + aorist stem** (να έρθεις, να βάλεις), plural imperatives beyond the four rubric verbs (πάρτε is in l03; βάλτε, προσέξτε are not). The l20 title is honest about this; l18 should at least carry θα γίνει (fix above).
4. **Reading task 4** (match the sentences of directions to six pictures; two pictures unused) has no counterpart; Maria's directions in l18 s[4] and ex[3] of s[5] are the nearest thing. The exercise kinds cannot do pictures; say in the s[4] title that the paper adds a picture task with directions (στρίβεις δεξιά, προχωράς ίσια, στα πρώτα φανάρια).
5. **Listening tasks 1 and 2** (tick the right photos; tick a table «which ingredient for which recipe») are not mentioned. Only a/b/c and notes are practised. One sentence in the l18 s[6] title would do: «…в двух заданиях из четырёх нужно отмечать картинки и клетки таблицы».
6. **Listening questions in Russian** in both l18 and l20 (fixes above), against the course's own exam-format rule. In the reading parts the questions are Greek: good.
7. **Rubric register**. The paper addresses the candidate as εσείς in reading, listening and writing part 1 (Διαβάστε, σημειώστε, Θα ακούσετε δύο (2) φορές, Ακούστε προσεκτικά, κρατάτε σύντομες σημειώσεις, Θέλετε να κάνετε δίαιτα… Γράφετε σε ένα χαρτί…), but as **εσύ in writing part 2** («Γνωρίζεις έναν καινούριο φίλο στο διαδίκτυο. Θέλεις να σε γνωρίσει καλύτερα. Του στέλνεις ένα μήνυμα με λίγα λόγια για σένα.»), and the oral role cards are in εσείς. The lessons show four rubric verbs (διαβάστε, ακούστε, γράψτε, σημειώστε in l17) and two fragments of rubrics. The learner never reads one complete rubric. The words that carry the instruction are untaught: **όπως στο παράδειγμα**, **ΠΡΟΣΕΞΤΕ**, **οι σωστές απαντήσεις είναι ΕΠΤΑ (7) χωρίς το παράδειγμα**, **Υπάρχουν δύο φράσεις που δεν πρέπει να χρησιμοποιήσετε**, **βρείτε τη συνέχειά τους**, **(50 λέξεις)**, **ΓΥΡΙΣΤΕ ΣΕΛΙΔΑ**. Recommend one short reading in l18 or l19 (append a step at the end of l18: a `reading` «Как читать задания» with 5–6 rubric lines and Russian glosses, plus a `practice` of 4 `choose`). This is the largest «first time in the exam room» gap after the tenses.
8. **Writing part 2 content**: the paper asks for «λίγα λόγια για σένα» to someone who does not know you. Ira's model never says who she is (name is forbidden, but origin, age, job are expected). The requirements of l19 s[5] also skip «откуда ты / сколько тебе лет». Add to l19 s[5] requirements: `"Кто ты: Είμαι από …, είμαι … χρονών"` (append at the end of the array; essay requirements are not positional keys, but appending is safest).
9. **Oral**: picture questions and the second-part topic questions differ from the lesson (fix above); words of the oral paper not in the course: βρίσκονται, νιώθουν, ντυμένα, έπιπλα, υπνοδωμάτιο, ρούχα, θέατρο, κινηματογράφος, χόμπι, ζώα, συχνά/συνήθως (check), αποτελείται. The LESSON_PROMPT debt list for epoch 5 already names most of them; the exam is «in May», after epoch 4, so they arrive late for anyone who sits it straight after l20.
10. **Vocabulary of the sample not in the course** (beyond the debt list): η βάφτιση, το προσκλητήριο, ο νονός, το διαδίκτυο, η γραμματέας, ψηλός (check), φοράω, τα γυαλιά, το καπέλο, η εξοχή, τα φανάρια, η συνταγή, το αλεύρι, το αλάτι (check), το χαλί, η κουρτίνα, ο πίνακας, το στρώμα, η δίαιτα. Not a defect of l18–l20, but «последний раздел перед экзаменом A1» overstates readiness; the honest wording is that A1 can be sat after epoch 5 or 6.

Verdict on readiness: the format knowledge is accurate where it is given and the writing preparation is genuinely exam-shaped; the reading and listening preparation is one notch easier and four times shorter than the paper, and the lessons do not tell the learner that.

## Tense rules: every να / όταν / αν / θα / μην clause

No typed answer, build, spot or listen in the epoch needs a form the learner does not have. The clauses that break the prompt's rules are all in texts and are listed under their lessons: l09 s[2] line 10, l14 s[2] line 4, l17 s[1] line 9, l18 s[0] text[3] and text[6], l20 s[0] text[1], l20 s[2] lines 4 and 10, l20 s[5] requirement 5. One typed imperative: the l03 listen `πάρτε`. The full walk by unit:

**l01–l05.** No violation. Every clause checked: `μου αρέσει να παίζω / κολυμπάω / χορεύω / περπατάω / πηγαίνω / δουλεύω` (habit, general), `θέλω να μιλάω με τους γείτονες` (habit), `μπορώ να δουλεύω κάθε πρωί` (frequency), `να είστε εδώ στις εφτά παρά τέταρτο` (να + είμαι), `Την Κυριακή θα έχει ήλιο`, `θα έχω την κιθάρα μαζί μου` (θα + state). Bare presents are arrangements (`σου τη δίνω μετά το μάθημα`, `για τα φλαμίνγκο έρχομαι`, `ρωτάς εσύ την Ίρα;`): fine. No όταν / αν / μην in these lessons. Recognition-only forms: `πάρε, πάρτε, έλα, ελάτε, καλώς ήρθες / ήρθατε` — all glossed and in the l03 table; the only typed one is the listen above.

**l06–l10.**
- No `να`, `όταν`, `αν`, `θα` or `μην` clause occurs in these five lessons, so nothing needs an untaught form.
- Bare present for another time: l08 s[1] line 10 `Την Τετάρτη πίνω τον καφέ μου νωρίς!` (an arrangement with an action verb: allowed); l09 s[0] `Η κάρτα σας έρχεται στο σπίτι σας σε δέκα μέρες` (a standing procedure: fine); l09 s[2] line 10 `Δεν περιμένετε στην ουρά` (should be `Δεν θα περιμένετε`, listed above).
- Imperatives before l17, each inside a phrase heard whole and glossed: `Έλα μέσα`, `Έλα, πάρε ένα γλυκό` (l06), `Έλα την Τετάρτη` (l08), `Ελάτε` (l09). None is typed. `πάρε` is the only one not met before; its Russian line («бери») carries it.

**l11–l15.**
Every clause was checked; all are licensed except the two notes below.

- όταν + present, habit/general: l12 lines 0, 4, 5 (×2), 7, 8, 11; grammar table; model; l14 s[0] line 9; l15 line 5; speak role (`όταν έχετε ελεύθερο χρόνο`). OK.
- αν + present: `Αν θέλετε, πάμε` (l12 line 6, state of one-stem verb), `Αν έχω χρόνο`, `Αν είσαι ελεύθερος`, `Αν οδηγείτε, δεν πρέπει να το ξεχνάτε` (general rule), `Αν έχετε ελεύθερο χρόνο, ελάτε` (l15). OK.
- να + present: `δεν πρέπει να το ξεχνάτε` (general rule), `Να είστε εκεί στις δέκα παρά τέταρτο` (να + είμαι). OK.
- θα: `Την Κυριακή θα έχει ήλιο` (state on a named day). OK.
- Bare present that should be θα under «Do not avoid θα»: l14 s[2] line 4 `Στη Λεμεσό είμαστε στις έντεκα` (reported above, weak). Borderline, not reported as issues: l14 s[2] line 5 `Στο καρναβάλι υπάρχει πολύς κόσμος` (reads as a general truth; `θα έχει πολύ κόσμο` would be the prediction) and line 6 `το βράδυ κάνει κρύο` (general truth).
- Untaught forms for recognition: imperatives `Ελάτε` (l12 line 11, l15 line 6) — fixed phrase, glossed; never typed. No aorist or perfective future in l11–l15.

**l16–l17.**
- l16: no να / όταν / αν / θα. `Με βοηθάς στις σκάλες;` is the present-tense request the rules ask for. OK.
- l17 violation: `Και αν δεν καταλαβαίνω μια ερώτηση;` (s[1] line 9), see above.
- l17 licensed: `να μιλάω ελληνικά κάθε μέρα` (habit marker); `Προσπαθώ να μιλάω ελληνικά` (ex[11], habit, no marker but natural); `να μην αργώ (στο μάθημα)` (general habit); `να μην μιλάω ρωσικά στο μάθημα` (habit); `όταν μιλάω γρήγορα, κάνω πολλά λάθη` and `Όταν η δασκάλα ρωτάει, απαντάω πάντα` (habits); `Μην απαντάτε / Μην μιλάτε / μην ξεχνάτε / Μην αργείς` (standing rules; `Προσπαθείτε πάντα!` is the regular imperfective imperative, identical to the indicative, glossed).
- No bare present that should be θα / να.
- Recognition: aorist and future only in the grammar paragraph, the «Сейчас / Было / Будет» table and choose ex[15]–[16]; all glossed; none typed, built, spotted or dictated.

**l18–l20.**
Bare present that should be θα + state/duration (all reported above):
- l18 s[0] text[3] `Έχουμε μουσική…`, text[6] `είναι κλειστό το Σάββατο`
- l20 s[0] text[1] `ο τεχνικός δουλεύει στον τρίτο όροφο` (+ s[1] ex[4] option)
- l20 s[2] line 4 `στις δέκα είμαστε ήδη στο βουνό`, line 10 `Στις έξι το απόγευμα είμαστε σπίτι`
- l20 s[5] requirement `Τη Δευτέρα είμαι στο σπίτι …`

Licensed, no action: `να ξυπνάει νωρίς` (habit, with αρέσει), `αν δεν έχεις χρόνο` (state), `Όταν έχει ήλιο, παίζω βόλεϊ` (habit), `Μου αρέσει να χορεύω και να πηγαίνω σινεμά`, `να περπατάω`, `να έχετε πάντα το κλειδί σας` (να + έχω, πάντα), `Προσπαθώ να μιλάω …`, `Όταν πίνω καφέ, …`, `Όταν κάνει ζέστη, πηγαίνω…`, `θα είμαστε όλοι στο σπίτι`, `δεν θα δουλεύω μία εβδομάδα` (duration), `Θα είσαι στο σπίτι;`, `δεν θα έχουμε νερό από τις 9 … μέχρι τη μία`, `δεν θα δουλεύει όλη μέρα`, `Μην ξεχνάτε`, `Μην αργείς` (present prohibitions; `μην ξεχνάς τα κλειδιά σου` in Katya's note is read as a standing reminder, acceptable).
Present for arrangements with action verbs (correct by the rule): `πηγαίνουμε εκδρομή`, `ξεκινάτε`, `γυρίζουμε`, `Τρώμε σε μια ταβέρνα`, `έρχεται ο τεχνικός`, `Γυρίζω στις …`.
Needs a form the learner does not have: none typed. `Θα έρθεις` (glossed) and `Πάρε …` / `Έλα …` (taught as fixed forms in l03) are the only perfective forms, and none is a typed answer.

## Systemic observations

1. **`accept` lists are written as a list of single deviations, not as a product.** This is the largest source of traps in the epoch. When a sentence has two free slots (verb × article, conjunction × adverb position, `υπάρχει` / `έχει` × place first or last), the combinations are missing. Either rewrite the Russian so that one slot is free, or list the product.
2. **The enclitic second accent is treated three ways.** Strict in l01, l08, l10; switched off by `accept` in l03, l09, l13, l17, l19; and in l19 both ways inside one step. Strict is right: the checker's «accent» verdict already gives the soft «почти, проверь ударение» feedback and lets the learner retry.
3. **Policy point 6 (time phrase first or last) and verb–subject order after a fronted time phrase** are applied in some lessons and not in l13, the lesson about dates.
4. **Third-person and second-clause pronouns** («он продаёт», «…, я остаюсь дома») are not automatic in `checkAnswer` and are listed in one position only.
5. **`build` still has movable parts**: a place phrase with `είναι` and an indefinite or definite subject gives a second order in three items.
6. **The same sentence asked several times in one step** (l16: «Где выход?» three times and the floor sentence twice; l17: `να μην αργώ` four times; l14: the carnival sentence as build and spot). The learner answers from short-term memory.
7. **Lists carry dead entries** that `checkAnswer` already covers (`Μιλώ…`, `καμιά`, `…περπατώ`, `Εγώ λέγομαι…`) while real variants are missing. They hide which variants were thought through.
8. **Spellings from the street**: `ανοικτός` (on every shop door in Larnaca) and `πάρκινγκ` (the dictionary spelling) are rejected.
9. **Practice weight**: l09 is light for a practice day (three translates, no transformation item); l14 has no transformation item; l17, the «all verb types» lesson, drills only three verbs and never an -ομαι form. Appends are proposed under each lesson.
10. **What is good and should stay**: the texts have reasons, imperfections and local facts; untaught words stay within three per text and are glossed; recognition-only past and future forms are glossed everywhere and never typed; the l20 language part covers all eleven core lessons and has the mini-cloze; the writing preparation of l19 mirrors the official tasks closely.

## Recommended changes to LESSON_PROMPT.md

- **`accept` policy, new point:** «If two listed variants change different parts of the sentence, list their combinations too. More than two free slots: rewrite the Russian.»
- **`accept` policy, new point:** «Never list a form without the enclitic second accent, or any other spelling the lesson calls a mistake. The checker answers "accent" and the learner retries.» This replaces the advice to move the possessive out of a gap prompt.
- **`accept` policy, point 6:** add «after a fronted time phrase also accept verb–subject order (`Την πρώτη Απριλίου είναι κλειστή η σχολή`)».
- **`accept` policy, point 1:** add «a 3rd-person pronoun is listed at the start as well as mid-sentence; a 1st-person pronoun after a subordinate clause or a vocative is listed by hand».
- **`accept` policy:** «a deck word with the same Russian gloss as the lesson's new word (`το πακέτο` / `το δέμα`) goes to `accept`; after a lesson teaches a plural-by-default noun (`οι σκάλες`), accept it in that lesson's translations».
- **`build`:** extend «a place phrase with υπάρχει / έχει» to «with είναι too (`Κάποιος είναι στην πόρτα` = `Στην πόρτα είναι κάποιος`; `Είναι η τέταρτη πόρτα αριστερά` = `Η τέταρτη πόρτα είναι αριστερά`)».
- **`gap`:** «the hint may show the lemma only when the answer is a different form of it»; «a typed answer with ΐ or ϊ carries the typing instruction in its hint».
- **«υπάρχει»:** extend the rule to answer keys: no gap keyed `υπάρχει` before a definite noun phrase.
- **Practice steps:** «within one step no sentence is asked twice in different exercise kinds».
- **Exam-format lessons:** «Greek questions and options in the listening `choose` items too»; «state the pass rule (60 % in each part) and the minutes of each part»; «a model for an exam task ends the way the paper demands (Η νέα σου φίλη + another name)»; «show at least one complete rubric with `όπως στο παράδειγμα` and `ΠΡΟΣΕΞΤΕ`»; make `θα γίνει` required, not merely allowed, in exam-format true/false statements.
- **«Local facts» / «The people»:** record the gym's hours (Mon–Fri 6:00–23:00, Sat 8:00–20:00, e3-l14) beside Ira's shift.
- **Where the prompt's rule is pedagogically wrong or too narrow:** (1) the rule that recognition-only forms are never in `listen` is right, but l03 breaks it with a form its own table teaches; decide that table forms of fixed imperatives (`έλα`, `πάρε`, `ελάτε`, `πάρτε`) stay recognition-only. (2) «The last epoch before the A1 exam» overstates readiness: after epoch 4 the learner knows the format, not the tense load or the vocabulary of the real paper (`θα` + perfective, aorist, `να` + aorist stem, plural imperatives). Say in the curriculum summary and in l20 that A1 can be sat with confidence after epoch 5 or 6, and plan a full-length timed mock there. (3) The 18–25 exercise limit for practice lessons is exceeded by l14 (27) with no harm; the rule that matters, a transformation item, is the one that is missed.

## Recommended code changes

`src/lib/greek.ts`, `DOUBLETS` (each with a case in `scripts/check-answers.mjs`; all verified as rejected today):

- `κι` = `και` before a vowel: `[/(^| )κι (?=[αεηιουωάέήίόύώ])/g, "$1και "]` (l03 listen, l04 s[1] ex[8], l19 s[1] ex[10], l20 s[4] ex[5])
- `είσαστε` = `είστε`: `[/(^| )είσαστε(?= |$)/g, "$1είστε"]` (l09 s[3] ex[14], l20 s[4] ex[5])
- `ανοικτ` = `ανοιχτ`: `[/ανοικτ/g, "ανοιχτ"]` (l07 ex[6], ex[12], l09 ex[14])
- `εάν` = `αν`: `[/(^| )εάν(?= |$)/g, "$1αν"]` (l12 ex[10])
- `πάρκινγκ` = `πάρκιγκ`: `[/πάρκινγκ/g, "πάρκιγκ"]` (l16 ex[9], ex[17])
- `ακόμη` = `ακόμα`, `εταιρία` = `εταιρεία`
- optional: `ημέρα` / `ημέρες` = `μέρα` / `μέρες` with a word boundary, so that `καλημέρα` is untouched

`normalizeAnswer`: drop an apostrophe after a single letter (`σ' αυτόν` = `σ αυτόν`), or keep apostrophe forms out of `answer` and `accept` altogether.

`withPronounVariants`, optional: allow the 1st/2nd-person pronoun right after a leading vocative or a comma-initial subordinate clause (`Κυρία Μαρία, εσείς μιλάτε…`, `Όταν βρέχει, εγώ μένω σπίτι`).

`GreekInput.tsx`:

- The desktop hint line says «`:` после ι — ϊ». Add «после ί — ΐ (Μαΐου)»: nothing tells the learner today how to produce the stressed form, and `Μαϊου` comes back as «accent».
- The on-screen keypad has no digits, while eight gaps in l14, l18 and l20 say «словом или цифрами». The word can always be typed, so nothing is blocked; either add a digit row behind a «123» key or drop «или цифрами» for keypad users.
- There is no way to type an apostrophe on a physical keyboard (`'` arms the accent) or on the keypad.

Lesson UI: `hintMet` (`LessonBlock.tsx`) is a substring test, so the l12 hint `"αν "` is ticked by `όταν ` and the l06 hint `"αλλ"` by `αλλά`. A word-boundary test fixes both.

Validator (`scripts/validate-program.mjs`), optional: warn when an `accept` entry differs from `answer` only by a missing accent, and when two exercises of one step share all but one token.


## Status: applied

Verified in the main session and applied with one patch script (all anchors matched). After the fixes: typecheck clean, `validate:program` 0 warnings (80 lessons, 1531 exercises), `test:answers` 62/62, build and `smoke -- e4` open all 20 lessons.

Applied as proposed: all 10 errors (two floor translations, the gym hour, the l15 `υπάρχει` key, six `accept` entries without the second accent — one of them added by the main session in the first round), the 36 traps, the tense slips in l09, l14, l17, l18 and l20, the Greek listening questions in l18 and l20, the pass rule and timing, the model signature in l19, the oral questions of the paper in the l19 `aiRole`, and most nits.

In code rather than by hand:

- `checkAnswer`: `κι` = `και` before a vowel, `είσαστε`, `εάν`, `ακόμη`, `ανοικτός`, `πάρκινγκ`, `εταιρία`; an apostrophe is ignored (`σ' αυτόν` = `σ αυτόν`, which is what the app's input can type). Seven new cases in `scripts/check-answers.mjs`.
- Write hints (`hintMet`): a check that starts with a space matches only at a word start; l06 and l12 hints use it.
- `GreekInput` hint line now says «: после ί — ΐ».
- `curriculum.ts`: l20 `can` is «проверить себя в формате экзамена A1»; the epoch summary no longer promises a mock exam.
- `docs/LESSON_PROMPT.md`: the `accept`, build, gap, hint and exam-format rules from this review.

Deviations:

- **l18 rubrics**: added as a new reading + practice pair at the end of l18 (six real rubric lines with glosses, four choose items), with a pointer to the official sample paper as timed homework.
- **l18 `s[7] ex[3]`**: option «γυμναστής στον «Ήλιο»» (accusative of the gym's name).
- **l19 `s[1] ex[10]`** and **l04 `s[1] ex[8]`**, **l09 `ex[14]`**, **l12 `ex[10]`**, **l20 `s[4] ex[5]`**: `κι`, `είσαστε` and `εάν` variants are not listed, because the checker now takes them.
- **l19 follow-up line**: «πελάτες από άλλες χώρες», not the untaught `τουρίστες`.
- **l09 appends**: two of the three proposed items (the `πολλούς` gap repeats l08 and l20).
- **l13 `ex[15]`**: dead `καμιά` entries left in place (harmless); the two missing orders added.

Not applied:

- Digit row on the app keypad, typing an apostrophe, pronoun after a vocative or subordinate clause in `withPronounVariants`, validator warnings for accent-only `accept` entries: left as open items.
- l04 `κυρία Μαρία` → another name, l14 appended transformation gap, l14 `explain` on a translate, l15 «набережная» wording, l19 technician (hot water → internet), l16 `ex[1]` / `ex[10]` / `ex[19]` repetition of «Πού είναι η έξοδος;»: minor; left.
- A full-length timed mock: belongs in epoch 5, as the reviewer says.
