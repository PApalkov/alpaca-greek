# Section 2 (A1.2 «Η μέρα μου»): quality audit — slop or teacher-made?

Scope: `src/program/epoch2.ts`, all 20 lessons, read line by line. This is not an error review (see `epoch2-review.md` and `epoch2-speaking-review.md`; their findings are not repeated here). The question is whether the section reads like the work of a senior teacher and is really useful to a Russian speaker living in Larnaca.

Nothing in the repo was changed. Every fix below edits text in place or appends at the end of a step; none inserts, deletes or reorders lessons, steps or exercises.

Counts marked "script" come from two throwaway regex scripts over the file; they are approximate where noted.

## (a) Verdict

**Not slop. The texts and the design are teacher-made; the practice layer is a template filled in competently, and it is the weak half.**

- The 20 texts are the strongest part: real situations, one running story, local facts, people who stay themselves. A teacher with 20 years would sign most of them.
- The Greek is natural in roughly 290 of 297 text lines. I found 8 lines that are textbook-robot or translationese, and none that is wrong.
- The typed practice is correct but uniform: the same skeleton in all 12 core lessons, sentences of 3–6 words from lesson 1 to lesson 18, and about half of the translate and build answers are lines the learner has just read.
- Usefulness has real holes at the till and in flat hunting: the learner finishes the section without «ρέστα», «ψιλά», «Με κάρτα», «ενοικιάζεται» or «υπνοδωμάτιο», although three lesson goals promise exactly those situations.
- The Russian of the explanations is short, adult and correct. The grammar notes name real learner errors.

| Criterion | Score |
|---|---|
| Greek authenticity | 8 / 10 |
| Usefulness | 7 / 10 |
| Pedagogy | 6 / 10 |
| Texts as texts | 9 / 10 |

Grades: **A × 10, B × 10, C × 0.**

## (b) The 10 worst concrete problems

Each has a confidence label. "Sure" means I would mark it in a colleague's lesson without checking. "Suspect" means a native informant or the owner should confirm.

### 1. Core practice is one template, short, and half of it is recall of the text (sure)

All 12 core lessons have the same practice step in the same order: 6–7 `gap`, 5 `translate`, 2 `listen`, 1 `build`, 2 `spot`. The prompt mandates the mix, so this is a design outcome, not carelessness. The effect on the learner is still mechanical:

- Translate and build answers average 3.3–5.6 words per lesson and do not grow: 3.8 words in l01, 4.2 in l18 (script).
- 29 of the 56 single-line translate and build answers checked share most of their wording with a line of the same lesson's text (script). In l03 it is 3 of 3, in l08 4 of 6, in l18 5 of 6.
- So the learner is mostly asked to remember the dialogue, not to move the form to a new situation.

Example, e2-l08 practice, items 7–11: «Мне нравится солнце», «Тебе нравится Ларнака?» (a dialogue line), «Я не люблю жару» (a dialogue line), «Нам нравятся прогулки вечером», «Мне нравится тишина» (a dialogue line). Meanwhile the rule «Про других — σε + имя: Στην Ελένη αρέσει η Λάρνακα» from the same lesson's grammar step has **no exercise at all**, in l08 or in l09.

Fix in place (e2-l08, same positions):

- item 8: `ru: "Тебе нравится Ларнака?"` → `ru: "Никосу нравится его работа."`, `answer: "Στον Νίκο αρέσει η δουλειά του."`, `accept: ["Του Νίκου του αρέσει η δουλειά του.", "Η δουλειά του αρέσει στον Νίκο."]`
- item 11: `ru: "Мне нравится тишина."` → `ru: "Детям Софии не нравятся овощи, а мне нравятся."`, `answer: "Στα παιδιά της Σοφίας δεν αρέσουν τα λαχανικά, αλλά εμένα μου αρέσουν."` (if the genitive «της Σοφίας» is too early, use `"Софии не нравится жара, а мне нравится."` → `"Στη Σοφία δεν αρέσει η ζέστη, αλλά εμένα μου αρέσει."`)

The same treatment is needed in l01, l03, l12 and l18: keep one or two items that recall the text and turn the rest into transfer. Then append two longer items (7–8 words, two clauses with αλλά or επειδή) at the end of each core practice from l11 on.

### 2. The learner cannot talk about change, although two goals promise it (sure)

- e2-l09 goal: «…на слух понять разговор у прилавка и сдачу».
- e2-l10 goal: «…решить проблему со сдачей», and the role-play goal «Решить проблему со сдачей с 50 €».

«Τα ρέστα» and «ψιλά» appear nowhere in sections 1–4 and are not in the card deck. In l09 the change is handed over with a bare «Ορίστε: σαράντα ευρώ και ογδόντα λεπτά». In the l10 market role-play the learner has no words for the problem the scenario sets.

Fix (dialogue lines and goals are safe to edit):

- e2-l09 mini-market, Eleni: `"Ε… έχω μόνο πενήντα ευρώ. Συγγνώμη."` → `"Ε… δεν έχω ψιλά, έχω μόνο πενήντα ευρώ. Συγγνώμη."` (ru: «Э… мелочи нет, у меня только пятьдесят евро. Извините.»)
- e2-l09 mini-market, seller: `"Δεν πειράζει. Ορίστε: σαράντα ευρώ και ογδόντα λεπτά."` → `"Δεν πειράζει. Ορίστε τα ρέστα σας: σαράντα ευρώ και ογδόντα λεπτά."` (ru: «Ничего страшного. Вот ваша сдача: сорок евро восемьдесят.»)
- the second `listen` of that step, in place: `"Ορίστε τα ρέστα σας: σαράντα ευρώ και ογδόντα λεπτά."`
- e2-l10 role-play goal: `"Решить проблему со сдачей с 50 €"` → `"Решить проблему со сдачей: Δεν έχω ψιλά, έχω μόνο πενήντα ευρώ. Έχετε ρέστα;"`
- add `τα ρέστα` (сдача) and `τα ψιλά` (мелочь) to the `extraWords` of e2-l06, where prices are taught, and use them once in its write model: `"Στη λαϊκή πληρώνω με λεφτά και παίρνω ρέστα."`

### 3. «Πληρώνω με κάρτα.» is not what you say at the till (sure)

e2-l06 dialogue: `Πάβελ: "Πληρώνω με κάρτα."` It returns as a `listen`, in the write model («Πληρώνω πάντα με κάρτα» — that one is fine, it states a habit), and as the learner's goal line in the role-plays of l06 and l09 («Заплатить: Πληρώνω με …»).

As an announcement at the counter it is a textbook sentence. A customer says «Με κάρτα, παρακαλώ» or asks «Μπορώ με κάρτα;», and the cashier asks «Με κάρτα ή μετρητά;». The learner already has μπορώ from l01, so the natural line costs nothing.

Fix:

- l06 dialogue: `"Πληρώνω με κάρτα."` → `"Μπορώ με κάρτα;"` (ru: «Картой можно?»); the seller's `"Ορίστε. Καλή δουλειά με τον καινούριο υπολογιστή!"` → `"Βέβαια. Με γεια!"` is optional. «Με γεια» is the standard wish for a new purchase and would be a real gift to the learner, but βέβαια is only taught in l17, so `"Ναι, ναι. Ορίστε. Με γεια τον υπολογιστή!"` is the safe version.
- l06 second `listen`, in place: `"Μπορώ με κάρτα;"`
- l06 and l09 role-play goals: `"Заплатить: Πληρώνω με …"` → `"Заплатить: Με κάρτα, παρακαλώ. / Μπορώ με κάρτα;"`

### 4. The flat adverts in e2-l14 are prose, not adverts, and miss the words on every sign in Larnaca (sure)

The three ads read like a narrator describing flats: «Ψάχνετε σπίτι στη Λάρνακα; Ορίστε τρία διαμερίσματα αυτή την εβδομάδα», «Η θάλασσα είναι πέντε λεπτά από εδώ» (an advert has no «εδώ»). A learner who opens a Cypriot listings site, or reads the sign on a balcony, sees ΕΝΟΙΚΙΑΖΕΤΑΙ, «2 υπνοδωμάτια», «επιπλωμένο». None of the three words occurs in sections 1–4. The section teaches only «κρεβατοκάμαρα», which is spoken Greek and fine in the dialogues, but it is not the word of the genre this lesson claims to teach.

Fix (reading lines are safe to edit; the typed answers keep «κρεβατοκάμαρες»):

- line 1: `"Διαμερίσματα στη Λάρνακα"` → `"Ενοικιάζονται διαμερίσματα στη Λάρνακα"` (ru: «Сдаются квартиры в Ларнаке»)
- line 2: `"Ψάχνετε σπίτι στη Λάρνακα; Ορίστε τρία διαμερίσματα αυτή την εβδομάδα."` → `"Ψάχνετε σπίτι; Τρία διαμερίσματα αυτή την εβδομάδα."`
- ad 1: `"Ήσυχο, με καινούριο καναπέ και τραπέζι. Η θάλασσα είναι πέντε λεπτά από εδώ."` → `"Ήσυχο, με καινούριο καναπέ και τραπέζι. Πέντε λεπτά από τη θάλασσα."`
- ad 2: `"Δύο κρεβατοκάμαρες, μεγάλο σαλόνι…"` → `"Δύο υπνοδωμάτια (κρεβατοκάμαρες), μεγάλο σαλόνι…"` with the Russian line «Две спальни (в объявлениях пишут υπνοδωμάτιο)…»
- append one `choose` at the end of the comprehension step: «Что значит ΕΝΟΙΚΙΑΖΕΤΑΙ на балконе дома?» → «Сдаётся» / «Продаётся» / «Закрыто».

### 5. «Το μεγάλο μπαλκόνι είναι μπροστά στη θάλασσα» does not mean «балкон выходит на море» (sure that the pair is wrong; the replacement is standard)

e2-l14 ad 2: `"Το μεγάλο μπαλκόνι είναι μπροστά στη θάλασσα: καφές με ήλιο κάθε πρωί!"` and the typed item `ru: "Большой балкон выходит на море."` → `answer: "Το μεγάλο μπαλκόνι είναι μπροστά στη θάλασσα."`

A flat can be «μπροστά στη θάλασσα»; a balcony «βλέπει στη θάλασσα» or «έχει θέα στη θάλασσα». The sentence was bent to drill «μπροστά σε». The learner knows βλέπω from section 1, and e2-l15 already uses «βλέπουμε τη θάλασσα».

Fix:

- reading: → `"Το μεγάλο μπαλκόνι βλέπει στη θάλασσα: καφές με ήλιο κάθε πρωί!"`
- the translate item, in place: `answer: "Το μεγάλο μπαλκόνι βλέπει στη θάλασσα."`, `accept: ["Το μεγάλο μπαλκόνι βλέπει θάλασσα.", "Το μεγάλο μπαλκόνι βλέπει τη θάλασσα.", "Από το μεγάλο μπαλκόνι βλέπουμε τη θάλασσα."]`, with `explain: "О балконе и окне говорят βλέπει: «смотрит» на море"`
- the gap `"Και ένα μεγάλο μπαλκόνι ___ στη θάλασσα. — перед"` → `"Ψάχνω ένα διαμέρισμα ___ στη θάλασσα. — перед, у самого"` (answer unchanged: μπροστά).

### 6. The e2-l15 role-play asks for things the learner has no words for (sure)

Scenario: «…в ней нет стиральной машины, а залог — за два месяца». Goals: «Узнать, что нет стиральной машины, и попросить решение или скидку». «Πλυντήριο» is nowhere in sections 1–3. «Η εγγύηση» appears only inside the AI's role description, which the learner does not use as a phrase list. «Έκπτωση» occurred once, unglossed in the word list, in the l06 dialogue. The goal is real and useful; the lesson does not deliver the means.

Also in this lesson: `"Το ενοίκιο κάνει εξακόσια ευρώ τον μήνα"` (model letter) and the goal `"Πόσο κάνει το ενοίκιο;"`. Rent «είναι», it does not «κάνει» (a thing in a shop does). Suspect as an error, sure as a preference: every landlord will say «Το ενοίκιο είναι…».

Fix:

- model letter: → `"Το ενοίκιο είναι εξακόσια ευρώ τον μήνα και πληρώνουμε μισά μισά με την Κάτια."`
- goals, in place:
  - `"Спросить цену: Πόσο κάνει το ενοίκιο;"` → `"Спросить цену: Πόσο είναι το ενοίκιο;"`
  - `"Узнать, что нет стиральной машины, и попросить решение или скидку"` → `"Спросить про стиральную машину (το πλυντήριο) и попросить скидку: Έχει πλυντήριο; Χωρίς πλυντήριο, εξακόσια πενήντα;"`
- add `το πλυντήριο` and `η εγγύηση` (залог) to the scenario text in Greek, since a task lesson has no word list.

### 7. e2-l13 practice is nine «the cat is on the table» sentences (sure)

The text of this lesson is excellent: a note to the neighbour who will water the plants. The practice forgets the situation. Nine of the 16 items are bare location statements nobody has a reason to say:

- `"Το κινητό είναι ___ στο κρεβάτι. — на"`
- `"Ο υπολογιστής είναι δίπλα ___ πόρτα."`
- `"Сумка под столом." → "Η τσάντα είναι κάτω από το τραπέζι."`
- `"Кровать рядом с окном." → "Το κρεβάτι είναι δίπλα στο παράθυρο."`
- `"Τα λουλούδια είναι [δίπλα η] πόρτα."`

Six of the seven gaps have a one-word function answer (στο, από, πίσω, πάνω, στην, μέσα), so the learner fills them without reading the sentence.

Fix in place: make each one half of an exchange, which is how these words are used.

- gap 4: → `"Πού είναι το κινητό μου; — Εκεί, ___ στο κρεβάτι. — на"` (πάνω)
- gap 5: → `"Ψάχνω την τσάντα μου. — Είναι δίπλα ___ πόρτα."` (στην)
- translate 11: `ru: "Сумка под столом."` → `ru: "Ищешь сумку? Она под столом на кухне."`, `answer: "Ψάχνεις την τσάντα; Είναι κάτω από το τραπέζι, στην κουζίνα."`, `accept` with «την τσάντα σου» and «στην κουζίνα, κάτω από το τραπέζι»
- build: `ru: "Кровать рядом с окном."` → `ru: "Ключ в ящике, рядом с холодильником."`, `answer: "Το κλειδί είναι μέσα στο συρτάρι, δίπλα στο ψυγείο."`, `extra: ["στον", "συρτάρια"]`

### 8. e2-l06 drills one frame nine times and gives two dictations for the one skill that matters (sure)

Nine of 16 items are «X κάνει / κοστίζει N ευρώ» with the noun and number swapped (Ο υπολογιστής, Η τσάντα ×3, Το κινητό, Ο καφές ×2…). In a shop the learner's problem is not producing a price; it is catching «δεκατέσσερα και ενενήντα» at speed. The lesson has two `listen` items, one of them «Πληρώνω με κάρτα».

One line of the dialogue is also Russian-shaped: `"Θέλω έναν φτηνό, για πεντακόσια, εξακόσια ευρώ."` («за пятьсот»). Suspect; natural and within the learner's words: `"Θέλω έναν φτηνό, μέχρι εξακόσια ευρώ."` (ru: «Мне нужен недорогой, евро до шестисот.»)

Fix:

- change two frame items in place into questions a customer asks:
  - `"Сумка стоит девяносто евро."` → `ru: "Сколько стоит эта сумка? Девяносто? Она очень дорогая."`, `answer: "Πόσο κάνει αυτή η τσάντα; Ενενήντα; Είναι πολύ ακριβή."`
  - `"Компьютер стоит тысячу евро."` → `ru: "У вас есть недорогой компьютер, до пятисот евро?"`, `answer: "Έχετε έναν φτηνό υπολογιστή, μέχρι πεντακόσια ευρώ;"`
- append three price dictations at the end of the step, said the way a cashier says them: `"Δεκατέσσερα και ενενήντα."`, `"Εκατόν εβδομήντα πέντε ευρώ."`, `"Τρία και εξήντα το κιλό."`

### 9. Lines written to display a form, not to say something (sure for the first two, suspect for the third)

- e2-l11, Eleni: `"Η κουζίνα είναι μικρή, αλλά έχει μεγάλο μπαλκόνι. Το πρωί πίνουμε καφέ στο μεγάλο μπαλκόνι."` Nobody repeats «μεγάλο μπαλκόνι» in the next breath. → `"Η κουζίνα είναι μικρή, αλλά έχει μεγάλο μπαλκόνι. Το πρωί πίνουμε εκεί τον καφέ μας."` (ru: «…По утрам пьём там кофе.») Katya's next line still shows «στο μικρό δωμάτιο» and «στη μεγάλη κρεβατοκάμαρα».
- e2-l18, Eleni and Nikos: `"Κι εγώ σου φέρνω ένα γλυκό από την Αθήνα!"` followed by `"Κι εγώ σου φέρνω ένα μπουκάλι κρασί από τη Λευκωσία."` Two guests speak the same sentence. Keep Eleni's; Nikos: → `"Κι εγώ, ένα μπουκάλι κρασί από τη Λευκωσία!"` (ru: «А я — бутылку вина из Никосии!»)
- e2-l12, Sofia and Pavel: `"Πώς είναι;"` → `"Ο Κώστας είναι ψηλός και μελαχρινός. Η Ρένα είναι κοντή και ξανθιά, πολύ νέα."` Asked what the new neighbours are like, a Greek answers about character first; height and hair colour come up when you identify someone. The role-play of the same lesson gets this right (the waiter looking for your friends). Suggested: Sofia `"Ο Κώστας… ένας ψηλός, μελαχρινός;"` (ru: «Костас… это такой высокий, тёмненький?»), Pavel `"Ναι, αυτός! Και η Ρένα είναι κοντή και ξανθιά, πολύ νέα."` «Πώς είναι;» stays in the grammar block and in the role-play.

### 10. The e2-l19 article has a brochure voice, and one fact needs checking (sure for the voice, suspect for the fact)

It is the one text in the section that could be about any town: `"Είστε καινούριοι στη Λάρνακα; Μια μέρα εδώ είναι ήσυχη και ωραία."` and the title `"Η Λάρνακα για καινούριους: μια μέρα στην πόλη"`. The rest of the article is concrete and good (the market, the prices, «πάρτε νερό μαζί σας»).

- title: → `"Καινούριοι στη Λάρνακα; Μια μέρα στην πόλη"`
- line 2: → `"Η Λάρνακα είναι μικρή και ήσυχη πόλη. Ορίστε μια μέρα εδώ."`

Fact to confirm with the owner: `"την Τετάρτη και το Σάββατο το απόγευμα τα μαγαζιά είναι κλειστά"` (also the premise of the l18 role-play, «τα μαγαζιά είναι κλειστά σήμερα» on a Saturday evening). Wednesday early closing of small shops is real. Saturday-afternoon closing is the older rule; as far as I know most shops in Larnaca now stay open on Saturday until evening and close on Sunday. If so, the true and more useful sentence is `"την Τετάρτη το απόγευμα και την Κυριακή πολλά μαγαζιά είναι κλειστά"`, and «The people» (which states the Saturday rule as a world fact) needs the same change.

### Smaller points, one line each

- e2-l09 comprehension item 2 (sure): «Почему в среду она идёт за хлебом рано?» — the text says she does the shopping in the morning, with no bread. → «Почему в среду она ходит за покупками утром?»
- e2-l02 grammar (sure): «В вопросе ποτέ значит "когда-нибудь": Τον είδες ποτέ;» uses a past tense and an object pronoun four sections early. Drop the example or the sentence.
- e2-l07 grammar (sure): the λίγο / πολύ paragraph is 60 words with a pointer to another tab's rule. → «λίγο γάλα, λίγο τυρί — "немного". Ответ "немного" — просто Λίγο». The same dangling pointer closes the e2-l11 grammar («Родительный падеж существительных — в теме…»).
- e2-l18 (suspect): `"Νίκο, πάρε τα ποτήρια από την κουζίνα"`. A host says «φέρε τα ποτήρια». φέρνω is this lesson's verb and φέρε is among the ten most frequent imperatives; a fourth row «принести: φέρε / φέρτε» in the table would be worth more than πάρε in this line.
- e2-l14 phone call (suspect): `"Μπορούμε σήμερα το απόγευμα;"` has no verb to carry «посмотреть». It works as ellipsis, but the learner cannot reuse it. Acceptable until «να δω» exists.
- e2-l20 (suspect): `"στη Μακένζι"`. In Larnaca the usual form is neuter, «στο Μακένζι».
- e2-l09 (suspect): half a kilo of halloumi for 4,50 € is cheap for Cyprus today.

## (c) All 20 lessons

| id | Judgment | Grade | Main fix |
|---|---|---|---|
| e2-l01 | A real call (broken laptop, two schedules that do not fit, «Έντεκα και σαράντα… ε, δώδεκα παρά είκοσι»). Clock practice is honest | A | Two of five translates are dialogue lines; swap one for a new situation |
| e2-l02 | The club form is a good genre and true to Pavel's week. Practice leans on one sentence: «Δεν πίνω ποτέ κρασί» appears six times in the lesson | B | Vary the ποτέ sentences; drop «Τον είδες ποτέ;» |
| e2-l03 | Best dialogue of the first unit: an apology for noisy children turns into two daily routines. Table and stress note are exactly what is needed | A | 3 of 3 single-line translates recall the text; add one about someone else |
| e2-l04 | Nikos's day and Anna's voice message both carry information the questions really test | A | None |
| e2-l05 | Katya's letter has a voice («ψάρι δεν τρώω ποτέ!»). The essay checklist is long but teachable | A | None |
| e2-l06 | Shop scene with a miscounted total is good; the paying line is not what people say; nine items are one frame | B | Problems 3 and 8 |
| e2-l07 | WhatsApp list with a price shock at the end. «Ένα κιλό ντομάτες» without genitive is the right warning for Russians | A | Cut the λίγο / πολύ paragraph to two lines |
| e2-l08 | Lively dialogue («Είμαι από τη Ρωσία!»). Practice is recall; «σε + имя» is explained and never practised | B | Problem 1 |
| e2-l09 | The strongest practice lesson: local shopping week, a counter dialogue with correct arithmetic | A | Add ρέστα and ψιλά (problem 2); fix «за хлебом» |
| e2-l10 | Sofia's message is real («Τα λεφτά το απόγευμα, εντάξει;»). The task promises a change problem without the words | B | Problem 2 |
| e2-l11 | Home tour with character (who got the good bed, 600 € a month). Adjective table is clear | A | The repeated «στο μεγάλο μπαλκόνι» (problem 9) |
| e2-l12 | Needed exam topic, but the dialogue is the textbook height-and-hair answer; one gap is a bare paradigm («ο γείτονας → οι ___») | B | Problem 9, third bullet |
| e2-l13 | Excellent text (the note about plants and keys), practice of isolated location statements | B | Problem 7 |
| e2-l14 | Right idea, wrong texture: the ads are prose and miss the real words of the genre | B | Problems 4 and 5 |
| e2-l15 | Eleni's letter is one of the best texts («…τον παλιό!»). The role-play needs words the learner lacks | B | Problem 6 |
| e2-l16 | «буду делать» = θα + present maps well onto Russian aspect, and the dialogue is honest about duration. Two gaps are just θα and δεν | B | Replace the two particle gaps with verb-form gaps in new sentences |
| e2-l17 | The most natural Greek in the section («Έγινε!», «Όχι ψάρι, ξέρεις!»); Katya's refusals match her work days | A | None |
| e2-l18 | Hospitality formulas a learner will use the same week. Formula recall is the right practice here | A | Nikos's twin line; consider φέρε |
| e2-l19 | The phone call is good; the article opens like a brochure | B | Problem 10 |
| e2-l20 | A fair test: 14 language items on 14 different points, change and totals add up | A | Check «στη Μακένζι» |

## (d) Recurring patterns, with counts

1. **One practice skeleton**: 12 of 12 core lessons (6–7 gap → 5 translate → 2 listen → 1 build → 2 spot, same order).
2. **No growth in sentence length**: translate and build answers average 3.3–5.6 words per core lesson; the longest answer in the section's core lessons is 9 words.
3. **Practice that recalls the text**: 29 of 56 single-line translate and build answers checked (about half).
4. **Dictation only of lines already read**: 35 of 36 `listen` items are verbatim text lines. Unseen listening exists only in the five `listenFirst` texts (l04, l09, l14, l19, l20); the 12 core lessons have none.
5. **Function-word gaps** (the answer is θα, δεν, να, an article or a bare preposition): 26 of 114 gaps; 6 of them in l13.
6. **One sentence reused across steps**: 8 sentences occur three or more times in one lesson by script; with the grammar blocks counted, «Δεν μου αρέσει η ζέστη» occurs 7 times in l08, «Δεν πίνω ποτέ κρασί» and its variants 6 times in l02, «Μου αρέσει η θάλασσα» 5 times in l08.
7. **Same frame, word swapped**: l06 (9 of 16 items), l13 (9 of 16).
8. **Lines written to show a form**: 8 of about 297 text lines (listed in problems 3, 5, 8, 9, 10).
9. **Goals larger than the means**: 3 lessons (l09 and l10 change, l15 washing machine and deposit), plus l14 for the genre's own vocabulary.
10. **Role-play complications of one kind**: all 16 closing role-plays carry «Осложнение:», and in 6 of them it is «the other person gets it wrong, correct them» (l01, l04, l06, l09, l12, l17). They are good singly; six in a row teaches one move.

What I looked for and did not find: invented cultural facts, wrong registers (τυ / εσείς is right throughout), over-explicit subject pronouns, padded explanations (two paragraphs only), characters contradicting themselves, self-presentation monologues, two texts of the same genre in a row.

## (e) What is really good and must be kept

- **One story across the section.** The laptop (l01 → l04 → l05 → l06), the Saturday dinner (l10 → l15 → l16 → l18), Sunday at the sea with Katya (l17 → l19). Katya's refusals in l17 match her shifts from l05; she still does not eat fish in l19. This is what a careful author does and a generator does not.
- **Genres from real life**: a voice message, a club form, a WhatsApp shopping list, a note for the neighbour, a letter to a sister, a school notice. Eleven genres in 20 lessons.
- **Local truth**: Φοινικούδες, Μακένζι, the Saturday λαϊκή, Wednesday early closing, 99 / 96 / 97 numbers, halloumi and κουλούρια, rents of 480–950 €.
- **Imperfections inside dialogues**: the seller who adds up wrong and corrects himself (l06), Maria who asks for bread and takes it back (l07), «Μεθαύριο ίσως… α, όχι» (l17). These make the lines sound heard, not written.
- **The «Типичная ошибка» block** in every grammar step names an error Russians really make (στη Δευτέρα, ένα κιλό ντομάτας, μου αρέσει τη θάλασσα, κάθω, θα δεν).
- **The Russian**: translations a person would say («Привет-привет!», «Тогда полкило!», «Мои дети тихими не бывают никогда»), short rules, no bureaucratic terms.
- **Practice lessons and the test**: two texts each with their own questions, arithmetic that works, distractors taken from the text.
- **Honest limits**: forward pointers such as «Будущее "сделаю один раз" — в разделе 6» tell the adult learner what is deliberately postponed.
- **Workload**: a core lesson (12 words, a 12-line text, one rule, 16 items, a short text of one's own, a role-play) fits 35–45 minutes. Practice lessons run closer to 50.

## (f) Rules for the authoring guide

1. **Transfer, not recall.** At most one third of a core lesson's translate and build answers may be a line of that lesson's text. The others move the form to another person, place or thing from earlier lessons.
2. **Sentences grow.** The last two translate items of every core practice combine the new point with one from the previous unit and have at least 7 words; from the third unit of an A1 section, at least one has two clauses (αλλά, επειδή, και).
3. **No orphan statements.** A sentence that states where something is, what someone looks like or what something costs must sit in an exchange: the prompt carries the question («Πού είναι το κινητό μου; — …»).
4. **Every rule in a grammar step gets an exercise in the same lesson.** A gap whose answer is a particle, an article or a bare preposition counts only if the choice is the rule itself; no more than two per practice.
5. **Listening on new material.** One of the two `listen` items is a new sentence made of the lesson's words, not a line of the text. A lesson that teaches numbers, prices, times or phone numbers has at least four number dictations.
6. **Situation audit before writing.** For each «Сможешь» goal, list the phrases both sides really say in that situation in Cyprus (the till: Με κάρτα ή μετρητά; ρέστα, ψιλά, σακούλα; a flat: ενοικιάζεται, υπνοδωμάτιο, επιπλωμένο, εγγύηση) and check each is in the lesson. A role-play may not require a word the learner was never given: put it in the goals in Greek with a gloss.
7. **Functional texts copy the real genre.** An advert, sign or notice is written the way it is printed in Cyprus (telegraphic, with the genre's own words, no «εδώ», no narrator). Spoken synonyms stay in the dialogues.
8. **No line exists to show a form.** If the target phrase would be repeated in the next breath, the second mention becomes εκεί or a pronoun; two characters never speak the same sentence frame in a row; outside the text, a sentence appears at most twice in a lesson.

## What was applied

Applied in `src/program/epoch2.ts` only (December 2026), by one script with unique anchors. Nothing was inserted, deleted or reordered: exercises were changed in place or appended at the end of a step; lesson ids, step counts, grammar `topic` / `also` are as before. `npm run typecheck`, `npm run validate:program` (no error or warning for an `e2-` lesson) and `npm run test:answers` pass. Build and smoke were not run here.

### Applied, by lesson

- **e2-l01**: translate «Во сколько ты заканчиваешь?» → «Во сколько Анна заканчивает сегодня?» (transfer to another person); the second dictation is now an unseen sentence without a clock time (`Σήμερα το απόγευμα δεν μπορούμε.`).
- **e2-l02**: grammar example `Τον είδες ποτέ;` → `Πας ποτέ στο σινεμά;` (present tense, no pronoun; the rule itself stays). «Δεν πίνω ποτέ κρασί» now stands only in the rule: the gap, the translate and the `spot` use three other sentences (Pavel at work, «Мы никогда не работаем в воскресенье», Katya and fish). Four vocabulary gaps that printed the answer's Russian word (κάθε, συχνά, Κυριακή, μέχρι) now make the learner work the word out of the sentence. First dictation is unseen and has no clock time. The `spot` explanation no longer says «ποτέ — всегда вместе с δεν», which the rule contradicts.
- **e2-l03**: two recall translates → Katya's morning (3rd person) and «Во сколько вы уходите утром?»; this also removes a sentence that was asked twice in the step (translate and dictation `Τι ώρα κοιμάσαι;`). Second dictation is unseen (`Το βράδυ καθόμαστε και διαβάζουμε ελληνικά.`).
- **e2-l06** (problems 2, 3, 8): `τα ρέστα` and `τα ψιλά` are new `extraWords`. The paying lines are now `Μπορώ με κάρτα;` — `Ναι, ναι! Όλοι πληρώνουν με κάρτα τώρα: εγώ δεν έχω ποτέ ψιλά για ρέστα!` — `Ορίστε η κάρτα μου.` — `Ευχαριστώ. Με γεια τον καινούριο υπολογιστή!`. The vocabulary note of the grammar step gives `Με κάρτα, παρακαλώ` / `Μπορώ με κάρτα;`, ρέστα, ψιλά and `Με γεια!`. Three frame gaps in a row are broken up (πληρώνουμε; a price after a discount; a price as an answer to a question). The two frame translates became «У вас есть дешёвый компьютер, до пятисот евро?» and «Эта сумка стоит девяносто евро? Она очень дорогая.» Dictations: an unseen price (`Χίλια εκατόν εβδομήντα πέντε ευρώ.`) and `Μπορώ με κάρτα;`. Appended: one translate with both new words (`Δεν έχω ψιλά. Έχετε ρέστα από πενήντα ευρώ;`). Write model ends `Πληρώνω πάντα με κάρτα: δεν έχω ποτέ ψιλά.` Role-play: the waiter no longer asks «Πληρώνετε με κάρτα;»; the learner asks `Μπορώ με …;` (the role-play is shorter than before).
- **e2-l07**: the λίγο / πολύ paragraph is cut to two lines; it keeps the warning `λίγη ζάχαρη`, so the false rule the first review removed does not come back.
- **e2-l08** (problem 1): «σε + имя» now has three exercises (gap `Στην Ελένη ___ πολύ οι Φοινικούδες`, translates «Никосу нравится его работа», «Элени нравится тишина, а Никосу — музыка») and a dictation (`Στα παιδιά αρέσει πολύ το παγωτό.`). `Εμένα` («И мне!») has a gap. The δεν gap and the two «Μου ___ …» gaps are replaced; «Я не люблю жару» became a two-clause transfer («Летом мне не нравится пляж: там много народу»). «Δεν μου αρέσει η ζέστη» and «Μου αρέσει η θάλασσα» are no longer typed answers.
- **e2-l09** (problem 2 and the smaller point): the counter dialogue has `δεν έχω ψιλά` and `Ορίστε τα ρέστα σας`; the second dictation is the change line; the comprehension question about Wednesday no longer mentions bread. Role-play: the learner asks `Μπορώ με …;` after the sum; the seller's «Πληρώνετε με κάρτα;» is gone (shorter than before).
- **e2-l10** (problem 2): the change goal gives the words (`Δεν έχω ψιλά, έχω μόνο πενήντα ευρώ. Έχετε ρέστα;`), the seller's role has her line (`Δεν έχω ρέστα. Έχετε ψιλά;`), and one preparation gap rehearses `ρέστα` in place of the bottle gap.
- **e2-l11** (problem 9): Eleni's line ends `Το πρωί πίνουμε εκεί τον καφέ μας.` The pointer to the genitive topic is removed from the grammar step. Second dictation is unseen. Appended: two longer translates (8 and 7 words, one with `στον μεγάλο καναπέ`).
- **e2-l12**: the bare paradigm gap is a transformation with its source sentence; «Костас высокий и темноволосый» became a two-clause contrast with his daughters; second dictation is unseen. Appended: `Πώς είναι ο καινούριος γείτονάς σου;` (the rule «Πώς είναι;» had no exercise) and two longer sentences (masculine against neuter plural; accusative plural).
- **e2-l13** (problem 7): all six gaps are halves of an exchange and vary the article (στην, στον) and the adverb; four translates are exchanges or two-clause sentences (10–12 words), one of them with the masculine accusative the rule names (`πίσω από τον καναπέ`); the build is a negative (`Το κλειδί δεν είναι μέσα στο συρτάρι.`), not the grammar example; the phone-number dictation is replaced by an unseen sentence.
- **e2-l14** (problems 4, 5): headline `Ενοικιάζονται διαμερίσματα στη Λάρνακα`, the narrator's «Ορίστε» and «από εδώ» are gone, ad 2 says `Δύο υπνοδωμάτια` (glossed in the Russian line, not by a bracket inside the advert), `Το μεγάλο μπαλκόνι βλέπει στη θάλασσα`. The translate and the gap follow (`βλέπει στη θάλασσα` with five accepted variants; `μπροστά` moved to «a flat on the seafront»). Appended: the `choose` about ΕΝΟΙΚΙΑΖΕΤΑΙ and one two-clause translate. Second dictation of the listening step is unseen, without a clock time.
- **e2-l15** (problem 6): `Το ενοίκιο είναι …` in the model letter, `Πόσο είναι το ενοίκιο;` in the goals; the scenario gives `το πλυντήριο`, and the goal gives the two sentences (`Έχει πλυντήριο; Χωρίς πλυντήριο, εξακόσια πενήντα;`). `η εγγύηση` stays where it was, in the landlord's role, which the learner sees: adding it to the scenario too made the chat link too long.
- **e2-l16**: the θα and δεν gaps are verb-form gaps in new sentences (`δεν θα δουλεύει`, `θα είστε`); two recall translates became a question in another person and a 12-word negative sentence; the second dictation is unseen and keeps `σωστά`. Appended: two longer translates (11 words, one with επειδή).
- **e2-l18** (problem 9): Nikos says `Κι εγώ, ένα μπουκάλι κρασί από τη Λευκωσία!`.
- **e2-l19** (problem 10): title `Καινούριοι στη Λάρνακα; Μια μέρα στην πόλη`, second line `Η Λάρνακα είναι μικρή και ήσυχη πόλη. Πώς είναι μια μέρα εδώ;` (I preferred a question to the proposed `Ορίστε μια μέρα εδώ`). The θα gap is a verb-form transformation; one dictation of the listening step is unseen.

### Beyond the audit (small, same spirit)

- **e2-l18**: the dictation `Πάρε τα ποτήρια από την κουζίνα.` was the same sentence as the build after it; it is now `Πάρτε ένα γλυκό, παιδιά!`.
- **e2-l20**: the last line of the listening text says `ορίστε τα ρέστα σου` (the word is taught now; the question about change was already there).
- **e2-l14**: ad 2 got calling hours (`μετά τις έξι το απόγευμα`) to keep the text at 120 words after the cuts; this also makes the old distractor «После шести» a detail of the text.
- **e2-l06**: two dialogue lines were added (the seller's remark about change and `Ορίστε η κάρτα μου.`), so that πληρώνω, ρέστα and ψιλά are in the text. The lesson now has 14 new items (11 deck words, 3 extra); the guide's limit is 12.

### Skipped, with the reason

- **Problem 8, three appended price dictations**: not appended. Dictation checks numbers as words, so «14,90» typed in digits is marked wrong, and the guide forbids prices in `listen` for that reason. One price dictation that was already there is now unseen. Needs the checker change listed below first.
- **Problem 1, «append two longer items from l11 on»**: done in l11, l12 and l16; in l13 the long sentences replace items in place; not done in l17 and l18 (formula lessons graded A, where the audit calls recall the right practice).
- **Problem 2, write model `Στη λαϊκή πληρώνω με λεφτά και παίρνω ρέστα`**: not used. `η λαϊκή` is taught two lessons later and «πληρώνω με λεφτά» is not what people say (`με μετρητά`, taught in e4-l08). The words are used in the dialogue, the write model and a translate.
- **Problem 3, `Βέβαια. Με γεια!`**: the safe version without βέβαια (taught in l17) was used.
- **Problem 4, `επιπλωμένο`**: not added. The advert text already has five glossed untaught words (όροφος, ασανσέρ, φοιτητές, ενοικιάζονται, υπνοδωμάτια).
- **Problem 6, `η έκπτωση` in the role-play**: the goal gives a counter-price instead; a task lesson has no word list.
- **Pattern 1 (one skeleton, same order)** and **pattern 10 (six «correct the other person» role-plays)**: order cannot change in a written section; the role-plays were not part of the fix list.
- **e2-l07, l17 dictations** still repeat text lines (lessons graded A, left as they are).

### Left for the owner or a native informant (the audit's «suspect» items, not applied)

- **e2-l06** `Θέλω έναν φτηνό, για πεντακόσια, εξακόσια ευρώ.` → `μέχρι εξακόσια ευρώ`. The new translate of the same lesson already teaches `μέχρι πεντακόσια ευρώ`, so the change would be consistent.
- **e2-l12** the «Πώς είναι;» exchange answered by height and hair (problem 9, third bullet): the dialogue is unchanged. This was the lesson's main fix.
- **e2-l18** `πάρε τα ποτήρια` → `φέρε τα ποτήρια` and a fourth row «φέρε / φέρτε» in the table.
- **e2-l14** `Μπορούμε σήμερα το απόγευμα;` (no verb for «посмотреть»).
- **e2-l20** `στη Μακένζι` → `στο Μακένζι`.
- **e2-l09** half a kilo of halloumi for 4,50 €.
- **e2-l19, e2-l18 role-play, «The people»**: shops closed on Saturday afternoon (the audit proposes Wednesday afternoon and Sunday).
- **e2-l15** `Το ενοίκιο κάνει` was marked «suspect as an error, sure as a preference»: applied, because the guide's blacklist already has it.

### Changes needed in other files (not made)

- `src/lib/greek.ts`, `checkAnswer`: accept digits for numbers in dictation (already an open item in `CLAUDE.md`). After that, append to the e2-l06 practice the price dictations the audit asks for (`Δεκατέσσερα και ενενήντα.`, `Τρία και εξήντα το κιλό.`).
- `docs/LESSON_PROMPT.md`: the `listen` rule («no prices, no clock times») contradicts audit rule 5 («a lesson that teaches numbers has at least four number dictations»); decide once the checker accepts digits. Vocabulary debt to record: `το πλυντήριο` (deck, day 71, taught nowhere), `η εγγύηση`, `το υπνοδωμάτιο`, `ενοικιάζεται`, `επιπλωμένο` are shown in section 2 with a gloss and should be taught in a housing lesson of a later section. «The people» needs no change: no lasting fact was added.
- `src/data/words.json`: `τα ρέστα` and `τα ψιλά` are not in the deck; they are `extraWords` of e2-l06. Add them to the deck only if the owner wants cards for them (then move them to `words`).
- `scripts/validate-program.mjs`: no new name is needed. It does not check task lessons' role-plays for the chat-link length; e2-l15 is now 60 characters under the limit.
- `src/program/curriculum.ts`: nothing has to change; the e2-l06 entry may mention «сдача, мелочь» if it lists vocabulary.
