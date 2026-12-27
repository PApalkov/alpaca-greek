# Epoch 4 «Η ζωή μου στην Κύπρο» (A1.4): quality audit, "slop or teacher-made?"

Reviewer role: senior teacher of Greek as a foreign language for Russian-speaking adults, Ελληνομάθεια A1–A2 examiner. Independent read of `src/program/epoch4.ts` (20 lessons, 448 exercises, about 4 200 words of Greek text), lesson by lesson. The four earlier reviews were skimmed only to avoid repeating them (they cover errors, `accept` traps, the spot template, sentences repeated inside one step, the role-plays). This audit asks a different question: authenticity, usefulness, pedagogy, texts.

Not done: no `accept` list was tested, nothing was run in the app, no repo file was changed. Proposed replacements are text in place or appends at the end of a step; each new typed item still needs the usual `accept` pass and a check against the validator.

Locations are lesson id plus quoted text. "Sure" and "suspect" are marked.

## (a) Verdict

1. **This is not AI slop.** The texts and the grammar explanations read as the work of a teacher who knows Larnaca and knows what Russian speakers get wrong. The exercise layer is the weak part: it is correct but partly template-made.
2. The section has a plot with causes and consequences (Ira arrives, reads the gym's advert, is interviewed, works there, and κυρία Δέσποινα phones the gym; the landlady wants a bank transfer, Anna explains, the bank rejects the bill in the landlady's name). Slop does not do that.
3. What is machine-like: a quarter of all gaps ask for the Greek of a Russian word printed next to the blank; the test re-asks core items almost word for word; typed production never goes beyond one short clause, even in the unit that teaches complex sentences.
4. Usefulness is high (bank account, rent, night kiosk, post office, name days, dates, exam format), with a few real-life holes: `η τουαλέτα` and `το ταμείο` are in the deck and in no lesson of sections 1–5, `ανοίγω λογαριασμό` and `Πόσο καιρό…;` are never said.
5. Scores (1–10): **authenticity 8 · usefulness 8 · pedagogy 7 · texts 9**. Grades: 10 A, 10 B, 0 C.

## (b) The 10 worst concrete problems

### 1. e4-l11: the lesson about `που` hardly makes the learner build a `που` clause (sure)

Of 8 gaps, 6 are vocabulary: `Τον ___ πουλάει χαρταετούς`, `Ο κύριος Γιάννης ___ ψωμί και γάλα`, `Το Πάσχα τρώμε ___ αβγά`, `Η ___ είναι μικρή`, `Οι άνθρωποι είναι το πιο ___ πράγμα`, `Ιανουάριος, Φεβρουάριος, ___, Απρίλιος`. The only gap on the point is `Ο άνθρωπος ___ ξέρει όλους…` with the hint «который», which is answered without thinking. There is no sentence-combining item, the standard exercise for relative clauses, although the grammar table itself is built as «Два предложения → Одно».

Replace in place (same positions, kind changes from `gap` to `translate`):

- `{ kind: "gap", prompt: "Η ___ είναι μικρή. — жизнь", … }` (the same sentence is also a `listen` two items later) →
  `{ kind: "translate", ru: "Соедини в одно предложение с που: «Αγοράζω ψωμί στον φούρνο. Ο φούρνος είναι στη γωνία.»", answer: "Αγοράζω ψωμί στον φούρνο που είναι στη γωνία." }`
- `{ kind: "gap", prompt: "Ιανουάριος, Φεβρουάριος, ___, Απρίλιος", … }` →
  `{ kind: "translate", ru: "Соедини в одно предложение с που: «Ο Πάβελ έχει έναν αδερφό. Ο αδερφός του ζει στη Ρωσία.»", answer: "Ο Πάβελ έχει έναν αδερφό που ζει στη Ρωσία.", accept: ["Ο Πάβελ έχει έναν αδερφό που μένει στη Ρωσία."] }`
- Append at the end of the step (object clause): `{ kind: "translate", ru: "Соедини в одно предложение с που: «Διαβάζω ένα βιβλίο. Το βιβλίο είναι δύσκολο.»", answer: "Το βιβλίο που διαβάζω είναι δύσκολο." }`

### 2. e4-l20, part 3: the test re-asks core items word for word (sure)

Seven of the twenty items are the core lessons' own sentences, so the test measures memory of the item, not the rule:

| l20 item | Where the learner already typed it |
| --- | --- |
| `Καλημέρα, ___ Γιάννη! Τι κάνετε;` | l03 `Καλημέρα, ___ Γιάννη!` |
| `Αυτό το σπίτι είναι καινούριο, αλλά ___ το σπίτι είναι παλιό.` | l06 `Αυτό το χωριό είναι κοντά, αλλά ___ το χωριό είναι μακριά.` |
| `Η τράπεζα έχει ___ πελάτες το πρωί.` | l08 `Η τράπεζα έχει ___ πελάτες.` |
| `___ κάνει ζέστη, πηγαίνω στη θάλασσα.` | l12 table and spot, the same sentence |
| `το γράμμα → πολλά ___` | l16, identical |
| `___ αργείς στο μάθημα!` | l17 `Μην αργείς!`, `να μην αργώ στο μάθημα` |
| `Εσύ [απαντείς] πάντα σωστά.` | l17 `Εσύ ___ πάντα σωστά!` |

Replace in place (answers and positions unchanged):

- `___ Αντρέα, είστε στο γραφείο αύριο; — господин` (answer `Κύριε`)
- `Αυτό το κουτί είναι για σένα και ___ το μεγάλο είναι για την Κάτια. — та (большая)` (answer `εκείνο`)
- `Η Ίρα έχει ___ μαθητές στο γυμναστήριο. — много` (answer `πολλούς`)
- `___ τηλεφωνώ στους γονείς μου, μιλάμε μία ώρα. — когда` (answer `Όταν`)
- `Στο κινητό μου έχω δέκα καινούρια ___. — сообщений` (answer `μηνύματα`, hint «το μήνυμα: мн. ч.»)
- `___ ξεχνάς το διαβατήριό σου! — не (запрет)` (answer `Μην`)
- spot `Γιατί δεν [απαντείς] στο τηλέφωνο;` → fix `Γιατί δεν απαντάς στο τηλέφωνο;`, ru «Почему ты не отвечаешь на звонки?»

### 3. Typed production stays tiny, even in the unit about complex sentences (sure)

About a dozen of the 111 `translate` and `build` answers have two clauses, and the longest has 9 words. Average length of a `translate` answer: l01 5.5 words, l12 («Όταν, αν, ότι, όμως») 4.3 words with a maximum of 6 (`Νομίζω ότι δουλεύει σήμερα`), l14 (the practice day of that unit) 4.8. The practice days l04, l09 and l14 are easier to type than the core lessons before them, against the authoring rule «practice days must feel like the hardest days of the week». The cause is the 8-word cap on `translate` in A1 together with the growth of `accept` lists. `build` has no such problem.

Append at the end of the l12 practice step:

- `{ kind: "translate", ru: "Когда у меня есть время, я звоню родителям.", answer: "Όταν έχω χρόνο, τηλεφωνώ στους γονείς μου.", accept: ["Τηλεφωνώ στους γονείς μου όταν έχω χρόνο.", "Όταν έχω χρόνο, παίρνω τηλέφωνο τους γονείς μου."] }`
- `{ kind: "build", ru: "Я думаю, что Катя не придёт, потому что в субботу она работает допоздна.", answer: "Νομίζω ότι η Κάτια δεν έρχεται, επειδή το Σάββατο δουλεύει μέχρι αργά.", extra: ["τι", "όταν"] }`

Append at the end of the second l14 practice step:

- `{ kind: "build", ru: "Автобус уходит в десять, однако нужно быть там без четверти десять.", answer: "Το λεωφορείο φεύγει στις δέκα, όμως πρέπει να είμαστε εκεί στις δέκα παρά τέταρτο.", extra: ["ότι", "είμαι"] }`

### 4. A quarter of the gaps are word recall with the answer's meaning printed twice (sure)

About 43 of 165 gaps print the Russian word and ask for its one Greek equivalent, unchanged; in 19 of them the word is a plain noun and the hint repeats the gloss: `Το ___ της Ίρας: γυμνάστρια. — профессия` (hint «профессия»), `Ο ___ κλείνει νωρίς το Σάββατο. — пекарня` (hint «пекарня»), `Πληρώνω το ___ κάθε μήνα`, `Το αυτοκίνητο είναι στο ___. — парковка`, `Η ___ του Πάβελ: τριάντα πέντε χρονών. — возраст`, `Οι ___ είναι τον Μάιο`. For the function words of l12 (`Όταν`, `Αν`, `ότι`, `όμως`) the Russian gloss removes the only decision the lesson teaches. Three gaps are bare month chains (`Απρίλιος, ___, Ιούνιος`), seven are conversions with no sentence (`το δέμα → δύο ___`), and the gap «уже (столько времени): два слова» → `εδώ και` appears four times with the same hint (l01, l04, l10, l20).

Replace in place, as examples of the repair:

- l12 `Νομίζω ___ είναι ακριβό. — что` → `Δεν ξέρω ___ ώρα γυρίζει η Ίρα, αλλά νομίζω ότι γυρίζει αργά.` with `options: ["τι", "ότι", "που"]`, answer `τι`, hint «вопрос внутри фразы или союз?»
- l12 `Απρίλιος, ___, Ιούνιος` → `Τον ___ έχουμε τις εξετάσεις για το Α1. — в мае` (answer `Μάιο`, hint «ο Μάιος: когда?»)
- l13 `Σεπτέμβριος, ___, Νοέμβριος` → `Στις είκοσι οκτώ ___ είναι γιορτή. — октября` (answer `Οκτωβρίου`, hint «ο Οκτώβριος: после числа»)
- l16 `ο πελάτης → πολλοί ___` → `Το Σάββατο η ταβέρνα έχει πολλούς ___. — клиентов` (answer `πελάτες`)
- l01 `Το ___ της Ίρας: γυμνάστρια. — профессия` → `— Ποιο είναι το ___ σου; — Είμαι γυμνάστρια.` (answer `επάγγελμά`, hint «профессия; перед σου — второе ударение»)

### 5. e4-l16: a lesson about signs in a building without the signs people look for (sure for the gap, suspect for «λιφτ»)

The goal is «понять извещение и таблички в здании». `η τουαλέτα` (deck day 71) and `το ταμείο` (deck day 54) appear in no lesson of sections 1–5. The real signs are in capitals and in the formal word: a learner who knows `το ασανσέρ` still does not recognise ΑΝΕΛΚΥΣΤΗΡΑΣ on the door.

- Reading, edit the line `Τα δέματα είναι στον δεύτερο όροφο, γραφείο 5. Τα γράμματα είναι στο ισόγειο.` → `Τα δέματα είναι στον δεύτερο όροφο, γραφείο 5. Τα γράμματα, το ταμείο και οι τουαλέτες είναι στο ισόγειο.` (ru: «… Письма, касса и туалеты — на нижнем этаже (το ισόγειο).»)
- Add `"το ταμείο"` and `"η τουαλέτα"` to `words` of the lesson.
- Append a `p` block at the end of the grammar step: «На дверях пишут заглавными буквами и книжными словами: ΕΙΣΟΔΟΣ, ΕΞΟΔΟΣ, ΑΝΕΛΚΥΣΤΗΡΑΣ (то же, что το ασανσέρ), ΤΟΥΑΛΕΤΕΣ или WC, ΤΑΜΕΙΟ, ΑΝΟΙΚΤΟ, ΚΛΕΙΣΤΟ, ΩΘΗΣΑΤΕ — от себя, ΕΛΞΑΤΕ или ΣΥΡΑΤΕ — на себя»
- Append: `{ kind: "translate", ru: "Простите, где туалет?", answer: "Συγγνώμη, πού είναι η τουαλέτα;", accept: ["Συγγνώμη, πού είναι οι τουαλέτες;", "Πού είναι η τουαλέτα;", "Πού είναι οι τουαλέτες;"] }`
- Suspect, for the owner to confirm on the street: in Cyprus many people say `το λιφτ`.

### 6. e4-l08–l10: three lessons about a bank account and nobody says «открыть счёт» (sure)

The collocation is `ανοίγω λογαριασμό`; `ανοίγω` is known since section 3. Instead the unit has `Θέλω έναν λογαριασμό, παρακαλώ` (l09, also a `listen` and a goal in l10) and `Θέλετε έναν λογαριασμό στην τράπεζά μας;`, which sound like ordering a coffee. Review 1 called the first one a nit; as a matter of usefulness it is more than that, because the clerk's first question will contain `να ανοίξετε`.

- l08 dialogue: `Τι χρειάζομαι;` → `Πώς ανοίγω λογαριασμό; Τι χρειάζομαι;` (ru: «Как открыть счёт? Что мне нужно?»). Present tense, all taught.
- l09 memo, first line: `Θέλετε έναν λογαριασμό στην τράπεζά μας; Είναι εύκολο!` → `Θέλετε να ανοίξετε λογαριασμό στην τράπεζά μας; Είναι εύκολο!` (ru: «Хотите открыть (να ανοίξετε) счёт в нашем банке? Это легко!»). A glossed fixed phrase in a reading line, not typed.
- l09 dialogue and its `listen` can stay as they are.

### 7. e4-l01: the question every Cypriot asks, «Πόσο καιρό είσαι εδώ;», is never taught (sure)

The lesson drills `Εδώ και πόσα χρόνια είσαι γυμνάστρια;`, which is correct and a little heavy. `Πόσο καιρό` occurs in no lesson of sections 1–5, yet it is the first thing a taxi driver, a neighbour or the examiner says.

- Append a `p` block at the end of the l01 grammar step: «Короче спрашивают так: Πόσο καιρό είσαι στην Κύπρο; Πόσο καιρό μαθαίνετε ελληνικά; — «Давно ты на Кипре? Давно учите греческий?» Здесь ο καιρός — не погода, а время. Ответ тот же: Εδώ και δύο χρόνια»
- Append at the end of the practice step: `{ kind: "listen", el: "Πόσο καιρό είσαι στην Κύπρο;", ru: "Давно ты на Кипре?" }`
- l04 listening, optional: `Μαθαίνετε πολλά χρόνια;` → `Μαθαίνετε πολύ καιρό;` (ru unchanged).

### 8. `υπάρχει` where Greeks say `έχει`: the calque of Russian «есть» (sure about the tendency; every line below is grammatical)

`υπάρχ-` occurs 17 times in the texts after l07 taught it. l07 itself says «в разговоре говорят с έχει», and then the section's speech and private notes keep the bookish verb. It is right in the bank memo and the exam rubric; in a phone call, a letter to friends or a note on the fridge it is stiff.

- l07: `Το καλοκαίρι υπάρχουν πολλοί άνθρωποι στο Μακένζι, όλη τη νύχτα.` → `Το καλοκαίρι το Μακένζι έχει πολύ κόσμο, όλη τη νύχτα.`
- l15: `Όταν πηγαίνω στη δουλειά μου στη Λάρνακα, υπάρχουν πάντα πολλά αυτοκίνητα στον δρόμο.` → `Όταν πηγαίνω στη δουλειά μου στη Λάρνακα, ο δρόμος έχει πάντα πολλή κίνηση.` (ru: «… на дороге всегда пробки (η κίνηση)»). `η κίνηση` is the word a person in Cyprus needs for this.
- l15: `Δίπλα στη θάλασσα υπάρχει ένας μεγάλος δρόμος για βόλτα` → `Δίπλα στη θάλασσα είναι ο Μόλος, ένας μεγάλος δρόμος για βόλτα` (ru: «У моря — Молос, длинная набережная для прогулок»). The promenade has a name; a Limassol resident uses it.
- l19 note: `Στο ψυγείο υπάρχει σαλάτα και λίγο κρέας για σένα.` → `Στο ψυγείο έχει σαλάτα και λίγο κρέας για σένα.`; in the gap after it swap `answer: "υπάρχει", accept: ["έχει"]` to `answer: "έχει", accept: ["υπάρχει"]`.
- l20: `Τέλεια! Υπάρχει ακόμα χιόνι;` → `Τέλεια! Έχει ακόμα χιόνι;`

### 9. Three lessons carry more than one sitting can hold (sure)

- **l02** teaches five things in one grammar step (11 blocks): `μου αρέσει να`, `παίζω` without a preposition, `περνάω`, the two classes of verbs in -ώ (`προτιμώ` / `οδηγώ`), `προτιμώ … από`, `τηλεφωνώ σε`. The -ώ classes are the hard part and get three gaps and one spot.
- **l17** is «all verbs of the present» + four particles + `μην` + recognition of the past and the future with a 12-row table + exam commands: 12 blocks, one of them a paragraph of about 140 words, then 27 exercises.
- **l19** has two model texts, 27 exercises, three essays (50 + 65 + 50 words) and a three-part oral: at least 90 minutes, not 35–45.

Nothing can be moved (progress is positional). In place:

- l19 `goal`: add at the start «Урок на два дня: сегодня образцы и записка, завтра сообщение, список и устная часть.»
- l17, split the block that starts «Только узнавать.» into two `p` blocks at the same place (tenses; exam commands), so that the topic page does not show one wall of text.
- l02, append at the end of the practice step two items on the -ώ classes: `{ kind: "gap", prompt: "Εσύ ___ στη μαμά σου κάθε μέρα; — звонишь", answer: "τηλεφωνείς", hint: "звонить: ты" }` and `{ kind: "gap", prompt: "Τα παιδιά ___ το παγωτό από τη σαλάτα. — предпочитают", answer: "προτιμούν", accept: ["προτιμάνε"], hint: "предпочитать: они" }` (check that `το παγωτό` is taught; otherwise `το σινεμά από τη βόλτα`).

### 10. Lines nobody says, and exercise sentences with no reason to exist (marked one by one)

Texts:

- l12, last line (sure): `Ελάτε, τρώμε!` The present indicative does not work as «давайте есть». → `Ελάτε στο τραπέζι!` (ru: «Давайте к столу!»)
- l04 advert (sure): `Ψάχνουμε έναν άνθρωπο με εμπειρία` is «человека с опытом» word for word. → `Ψάχνουμε άτομο με εμπειρία` (ru: «Ищем человека (το άτομο — так пишут в объявлениях и анкетах) с опытом (η εμπειρία) …»). And `Πληρώνουμε 1.200 ευρώ τον μήνα.` → `Μισθός: 1.200 ευρώ τον μήνα.` (ru: «Зарплата (ο μισθός): 1 200 евро в месяц.»)
- l12, first line (suspect, grammar display): `όταν είναι Τσικνοπέμπτη, όλη η Κύπρος τρώει κρέας!` → `την Τσικνοπέμπτη όλη η Κύπρος τρώει κρέας!` The lesson has six other `όταν`.
- l06 (suspect, grammar display): `Και η μικρή μας κόρη θέλει το ίδιο κομμάτι, όχι άλλο!` The same piece as what? → `Και η μικρή μας κόρη θέλει κάθε χρόνο το ίδιο: το κομμάτι με το φλουρί!`
- l03 (suspect, register): `Αγαπητέ μου Γιάννη, χρόνια πολλά!` in the mouth of a neighbour in a shop is letter language; she would say `Γιάννη μου, χρόνια πολλά!`. If changed, `αγαπητός` needs another place in the text.
- l07 (suspect, fact): in Cyprus the night pharmacies usually close at 23:00 and are then on call by phone; the role-play at 23:00 sends the learner to one that «είναι ανοιχτό». The word on every pharmacy door, ΕΦΗΜΕΡΕΥΟΝΤΑ ΦΑΡΜΑΚΕΙΑ, is not mentioned.

Exercises (sure; about 9 of 448, a low rate):

- l01 `Повар — из Афин.` / `Ο μάγειρας είναι από την Αθήνα.` → ru «Наш повар не говорит по-русски.», answer `Ο μάγειράς μας δεν μιλάει ρωσικά.`, accept `Ο μάγειράς μας δεν μιλά ρωσικά.`
- l01 build `Η πωλήτρια δουλεύει σε ένα μαγαζί.` (a tautology) → ru «Я ищу работу продавщицей в магазине.», answer `Ψάχνω δουλειά ως πωλήτρια σε ένα μαγαζί.`, same `extra`.
- l03 `Τα αγγλικά είναι μια ___ γλώσσα για μένα.` → `Στη δουλειά μου χρειάζομαι δύο ___ γλώσσες. — иностранных` (answer `ξένες`, hint «иностранный: ж. р., мн. ч.»)
- l06 `Αυτό το χωριό είναι κοντά, αλλά ___ το χωριό είναι μακριά.` (nobody repeats the noun) → `Αυτό το κουτί είναι για σένα και ___ το μεγάλο είναι για την Κάτια. — та (большая)`; then use another sentence for the l20 item in problem 2, for example `Αυτός ο δρόμος είναι κλειστός. Πάμε από ___ τον δρόμο εκεί. — по той` (answer `εκείνον`).
- l13 `Η Πέμπτη είναι η ___ μέρα της εβδομάδας.` (the same frame as the gap before it) → `Το γραφείο 5 είναι η ___ πόρτα αριστερά. — пятая` (answer `πέμπτη`)
- Also weak, no replacement proposed: l03 `Η εκκλησία είναι δίπλα στην πλατεία.`, l06 `Η βασιλόπιτα είναι για την Πρωτοχρονιά.`, l08 `Στο τραπέζι είναι [πολύ] χαρτιά.`

Russian (sure): l07 «Здесь поблизости имеется какая-нибудь пекарня?» and l17 «Сколько членов в вашей семье?» are bent to force `υπάρχει` and `μέλη`. → «Тут рядом есть какая-нибудь пекарня? (с υπάρχει)» and «Сколько человек в вашей семье? (на «вы», со словом μέλη)».

## (c) The 20 lessons

| id | Judgment | Grade | Main fix |
| --- | --- | --- | --- |
| e4-l01 | Lively class scene (Ira's `γυμναστής… γυμνάστρια`, Katya who serves fish and does not eat it); practice thinner than the text, `Δουλεύω ως προγραμματιστής εδώ και δέκα χρόνια` appears five times | B | Problems 7 and 10; add `Πόσο καιρό` |
| e4-l02 | A real group chat with a plan and a joke (football «στον υπολογιστή»); the grammar step is two lessons | B | Problem 9: two more items on -είς / -άς |
| e4-l03 | Name day on 7 January, vocative taught through Pavel's own slip, the old–young εσύ / εσείς asymmetry explained: a teacher's lesson | A | `Γιάννη μου` (suspect); one filler gap |
| e4-l04 | Advert, form and an interview with a real clash of timetables; the best listening of the first unit | A | `άτομο`, `Μισθός` in the advert |
| e4-l05 | A sound model letter; the role-play repeats l04's complication (Monday and Wednesday 18:30), and the title `Το βιογραφικό μου` promises a CV while the lesson is a letter (ru «Письмо о себе») | B | Give the role-play another obstacle, for example the office is in Nicosia twice a week |
| e4-l06 | Βασιλόπιτα and the photos are a good frame; two lines exist only to show `ίδιος` and `άλλος`; one robot gap | B | Problem 10 |
| e4-l07 | The most useful lesson of the section: night, headache, kiosk; `κανένα` and `τίποτα` arise from need; Ira corrects herself | A | `έχει πολύ κόσμο`; mention ΕΦΗΜΕΡΕΥΟΝ |
| e4-l08 | Rent by transfer, what the bank wants, when the queue is short; `πολύ ερωτήσεις… πολλές` as the learner's own error | A | `Πώς ανοίγω λογαριασμό;` |
| e4-l09 | Memo plus the bill in the landlady's name: exactly what happens to foreigners in Cyprus | A | `να ανοίξετε` in the memo |
| e4-l10 | Letter about hot water, essay about the internet, bank errors in the role-play: all needed | A | None |
| e4-l11 | The portrait of κύριος Γιάννης is the best text of the section; the practice trains months and `πουλάω`, not `που` | B | Problem 1 |
| e4-l12 | Τσικνοπέμπτη with a voice («Όταν βρέχει, είμαστε έξω με ομπρέλα!»); the honest warning about `όταν` + future is expert work | A | Problems 3, 4, `Ελάτε στο τραπέζι!` |
| e4-l13 | A class calendar with the true Cyprus holidays of 2026 and the remark that Δευτέρα is «second»; tight practice | A | One duplicate frame |
| e4-l14 | An informative, warm text about Cyprus («Σιγά σιγά!»); the note-taking gaps are good; no transformation and no long sentence on a practice day | B | Problem 3 |
| e4-l15 | Useful model, but the premise is thin (why does Anna write to the class?) and the Greek is at its stiffest here; the essay is a checklist of eight grammar points | B | Problem 8; cut the requirements to five |
| e4-l16 | Good genres (notice, note on the lift, message); the plural review is mechanical and the signs are missing | B | Problems 4 and 5 |
| e4-l17 | The exam talk is real and kind (`ξεχνάω τη λέξη… να, πάλι!`); the grammar step is a reference chapter | B | Problem 9 |
| e4-l18 | Six short texts in six genres, faithful to the paper; the call to the gym closes Ira's story («Η Κύπρος είναι μικρή!») | A | None |
| e4-l19 | Katya's note and oral model sound like Katya (`πώς το λένε…`); the writing tasks mirror the exam | A | Say it is two sittings |
| e4-l20 | Notice in the stairwell and Kostas's call are fresh; part 3 is a replay of old items | B | Problem 2, `Έχει ακόμα χιόνι;` |

## (d) Recurring slop patterns, with counts

| Pattern | Count | Where |
| --- | --- | --- |
| Gap = Russian word printed, one Greek word asked, no form to choose | about 43 of 165 gaps; 19 are plain nouns whose hint repeats the gloss | every core lesson; worst l11, l12, l16, l17 |
| The same gap with the same hint across lessons | `εδώ και` ×4 (l01, l04, l10, l20); `κύριε` ×3 (l03, l04, l20) | |
| Series chains | 3 | l11, l12, l13 (months) |
| Conversions with no sentence | 7 | l01 ×2, l16 ×4, l20 ×1 |
| Test items that repeat a core item | 7 of 20 | l20 part 3 |
| Exercise sentences with no communicative sense | about 9 of 448 | l01, l03, l06, l08, l13 |
| Stiff `υπάρχει` in speech or private writing | 7 of 17 uses | l07, l14, l15 ×3, l19, l20 |
| Lines inserted to display the grammar | 3 | l06 ×1, l11 (`το μικρό μαγαζί που είναι στη γωνία`), l12 ×1 |
| Grammar steps of 10 or more blocks | 8 of 11 core lessons | l01, l02, l03, l07, l11, l12, l16, l17 |
| Typed answers with two clauses | about 12 of 111 `translate` and `build` items, none over 9 words | l10, l11, l12, l15, l19, l20 |
| A complication used twice | 1 | l04 and l05 (lessons clash with Monday and Wednesday evening) |

What is not there, and usually is in generated courses: interchangeable dialogues (none; no two texts share a frame, and the closing lines differ except «ο καφές είναι από μένα», which ends l08 and all but ends l15), self-presentation texts in a row (two in twenty), invented facts that contradict the cast (none found), empty explanations (none), absurd distractors in `choose` (none).

## (e) What is really good and must be kept

- **The plot.** Each unit is one story across core, practice and task lessons, and facts return later (Pavel's Sunday call at ten collides with Kostas's trip in l20; the hot water of l10 brings the technician into Katya's note in l19).
- **Errors made by the characters.** `κύριος… κύριε Γιάννη`, `πολύ ερωτήσεις… πολλές`, `δεν είναι κανένα… δεν υπάρχει τίποτα`, `γυμναστής… γυμνάστρια`. The learner meets the typical mistake inside the scene before the rule names it. This is the strongest teaching device of the section.
- **«Типичная ошибка» blocks.** They are specific to Russian speakers and true: `ποιος` for «который», `τι` for the conjunction «что», `πολύ άνθρωποι`, `δέκα χρονών` for a period, `αυτό κουτί` without the article.
- **Honest limits.** l12 says that `όταν` with a single future event needs a form from section 6 and asks the learner not to build it yet; l17 and l18 mark past and future as recognition only. A weaker author would teach a false rule.
- **Cyprus as it is.** 24-hour kiosks, the rent that must go through the bank, the bill in the landlady's name, driving on the left, ground floor against «первый этаж», Τσικνοπέμπτη, Κατακλυσμός, the real holiday calendar of 2026.
- **Genres.** Chat, advert, form, formal letter, bank memo, class calendar, voice message, post-office notice, note on the lift, invitation, profile card, radio advert, exam rubrics, note on the fridge, notice in the stairwell.
- **The Russian.** Lines are what a Russian would say («Кофе сегодня с меня», «А ты как?», «Ну ладно, один раз»). Explanations use «ты», short sentences and question-names for cases.
- **The exam lessons.** l18–l20 teach the format, the rubrics and the note-taking skill, and say plainly what the test does not cover.

## (f) Rules for the authoring guide

1. **Target quota.** In a core lesson at least 60 % of the typed items make the learner produce the lesson's grammar point, and at most three gaps are plain vocabulary recall. No series chains (months, numbers) and no conversion without a sentence.
2. **Do not print the word you ask for.** When the answer is a function word (όταν / πότε, ότι / τι / που, δεν / μην), the prompt gives no Russian equivalent of that word: the learner chooses from the context, with `options` if needed.
3. **Clause lessons need clause production.** A lesson on a conjunction or on `που` has at least three sentence-combining items («Соедини в одно предложение»), and at least two typed answers with two clauses. Long two-clause sentences (9–14 words) go into `build`, where no `accept` list is needed.
4. **Nothing is asked twice in an epoch.** A practice or test item never reuses the Greek sentence or the frame of an earlier item of the epoch. Add a validator check: the normalised full sentence of every typed item is unique within the epoch.
5. **The street check.** For every situation write down, before the lesson, the ten things a person in Cyprus sees and hears there: the signs in capitals, the clerk's first question, the collocation (`ανοίγω λογαριασμό`, `κλείνω ραντεβού`, `έχει κίνηση`, `Πόσο καιρό…;`). Each is in the text or glossed. Before an epoch is done, list the deck words below its day limit that no lesson has used (`η τουαλέτα`, `το ταμείο`).
6. **`έχει` in speech, `υπάρχει` on paper.** In dialogues, messages and notes «there is» is `έχει` (`έχει κόσμο`, `έχει ουρά`, `έχει κίνηση`); `υπάρχει` is for notices, forms and rubrics. A crowd is `πολύς κόσμος`, not `πολλοί άνθρωποι`.
7. **One point, one page.** A grammar step has at most seven blocks, one table for the point and at most one secondary note; vocabulary notes take two lines. A review lesson («все глаголы», «все существительные») is planned as two lessons in the curriculum.
8. **Count the minutes.** A text is 5 minutes, twenty exercises 20, a `write` 5, an essay 15, a closing role-play 5. A lesson that adds up to more than 50 is split in the plan. And a high-frequency chunk with untaught grammar (`Θέλω να ανοίξω…`, `Θα ήθελα…`) is given whole and glossed in a text rather than replaced by a calque built from taught forms.

## What was applied

Applied in `src/program/epoch4.ts` only (December 2026), by one script with unique anchors; no lesson, step or exercise was inserted, deleted or moved (changes are in place or appended at the end of a step). Every proposal was checked against «The people», the other lessons of the section and the taught vocabulary; all `accept` lists were written by the guide's policy and tested against `checkAnswer` for entries it already covers. After the edits: `npm run typecheck` passes, `npm run test:answers` passes, `npm run validate:program` has no error and one warning for section 4, which was there before (e4-l19, see below). `npm run build` and `npm run smoke` were not run.

### Applied, by lesson (70 fixes)

- **e4-l01** grammar: a `p` block on `Πόσο καιρό…;` appended (problem 7)
- **e4-l01** practice: appended a `translate` (`Πόσο καιρό είσαι στην Κύπρο;`) and a `listen` (`Πόσο καιρό μαθαίνετε ελληνικά;`)
- **e4-l01** gap `ο πωλητής → η ___` → a sentence (`Αυτός είναι πωλητής και αυτή είναι ___.`)
- **e4-l01** gap `ένας χρόνος → δέκα ___` → a sentence (`… μαθαίνω αγγλικά εδώ και δέκα ___!`)
- **e4-l01** gap `Το ___ της Ίρας…` → `— Ποιο είναι το ___ σου; — Είμαι γυμνάστρια.` (answer `επάγγελμά`, no Russian word printed)
- **e4-l01** translate `Δουλεύω ως προγραμματιστής εδώ και δέκα χρόνια` (the sentence stood five times in the lesson) → a new sentence, `Η φίλη μου δουλεύει ως σερβιτόρα εδώ και δύο χρόνια.`
- **e4-l01** translate «Повар — из Афин» → `Ο μάγειράς μας δεν μιλάει ρωσικά.`
- **e4-l01** build (the tautology) → `Η γυναίκα του ψάχνει δουλειά ως πωλήτρια.` The audit's sentence had two correct orders (`σε ένα μαγαζί` moves), so another one was written
- **e4-l02** practice: two transformation gaps on the -ώ classes appended (`τηλεφωνείς`, `προτιμούν`), with the source sentence instead of the Russian word (problem 9)
- **e4-l03** gap `μια ___ γλώσσα για μένα` → `Στη δουλειά μου χρειάζομαι δύο ___ γλώσσες.` (`ξένες`)
- **e4-l04** advert: `έναν άνθρωπο με εμπειρία` → `άτομο με εμπειρία`, glossed
- **e4-l04** advert: `Πληρώνουμε 1.200 ευρώ` → `Μισθός: 1.200 ευρώ τον μήνα.`, glossed
- **e4-l04** gap «фамилия» (gloss printed twice) → the form's own line, `Όνομα: Ίρα. ___: Σοκόλοβα.`
- **e4-l04** gap `εδώ και` (second of four identical ones) → a two-clause `translate`, 13 words: `Η Ίρα είναι γυμνάστρια εδώ και έξι χρόνια και ψάχνει δουλειά στη Λάρνακα.`
- **e4-l04** listening: `Μαθαίνετε πολλά χρόνια;` → `Μαθαίνετε πολύ καιρό;`
- **e4-l04** gap `κύριε` (second of three) → the vocative of the name (`κύριε ___! (ο Σταύρος)`)
- **e4-l05** task role-play: the obstacle no longer repeats e4-l04 (Monday and Wednesday 18:30); now the office is in Nicosia on Tuesday and Thursday at eight, and the learner negotiates one office day
- **e4-l06** gap `Αυτό το χωριό…, αλλά ___ το χωριό…` → `Αυτά τα γλυκά είναι για σήμερα και ___ στο κουτί είναι για τα παιδιά.` (`εκείνα`). The audit's sentence was not used here: it printed a `listen` item of the same step
- **e4-l06** gap «идёт снег» → a contrast without the Russian word (`… βρέχει, αλλά στο βουνό ___.`)
- **e4-l06** gap «кусок» → a plural to form (`Η βασιλόπιτα έχει δέκα ___`, `κομμάτια`)
- **e4-l07** dialogue: `υπάρχουν πολλοί άνθρωποι στο Μακένζι` → `το Μακένζι έχει πολύ κόσμο` (problem 8)
- **e4-l07** grammar: a `p` block on the sign ΕΦΗΜΕΡΕΥΟΝΤΑ ΦΑΡΜΑΚΕΙΑ appended (the word only; no claim about closing hours)
- **e4-l07** Russian prompt «Здесь поблизости имеется…» → «Тут рядом есть какая-нибудь пекарня?» (the existing `accept` list already has the `έχει` variants)
- **e4-l07** gap `Το περίπτερο είναι ___ όλη τη νύχτα` (it printed the answer of a later `translate`) → `Την Κυριακή τα μαγαζιά δεν είναι ___.` (`ανοιχτά`)
- **e4-l07** gap «пекарня» → a case form in a new sentence (`Το ψωμί από τον ___ …`, `φούρνο`)
- **e4-l08** dialogue: `Τι χρειάζομαι;` → `Πώς ανοίγω λογαριασμό; Τι χρειάζομαι;` (problem 6)
- **e4-l08** two recall gaps (`ενοίκιο`, `μετρητά`): the Russian word removed, new sentences
- **e4-l09** memo: `Θέλετε έναν λογαριασμό…` → `Θέλετε να ανοίξετε λογαριασμό στην τράπεζά μας;`, glossed
- **e4-l10** gap `εδώ και` (third of four) → the closing phrase of the letter, `Περιμένω το ___ σας.` (`μήνυμά`)
- **e4-l11** practice (problem 1): three sentence-combining items, two in place and one appended (`στον φούρνο που είναι στη γωνία`, `έναν αδερφό που ζει στη Ρωσία`, `που διαβάζω είναι δύσκολο`). They are `gap` items with the two source sentences in the prompt: a `translate` with Greek in `ru` gets a validator warning
- **e4-l11** gaps `που` and `Πού`: no Russian equivalent printed; the first one has `options: που / πού / ποιος`
- **e4-l11** gap «продаёт» → a `translate` that builds a `που` clause (`Ο γείτονας που πουλάει ψωμί και γάλα μαθαίνει ρωσικά.`)
- **e4-l11** gap `το πιο ___ πράγμα` (a line of the text) → `… οι άνθρωποι είναι πιο ___ από τα λεφτά.` (`σημαντικοί`)
- **e4-l11** gap `κόκκινα`: now carries `Τον Απρίλιο`, because the month chain is gone
- **e4-l11** reading: `το μικρό μαγαζί που είναι στη γωνία` → `το μικρό μαγαζί στη γωνία` (a line that only displayed the grammar). The lesson now has 9 items of 21 on `που` instead of 3 of 20
- **e4-l12** dialogue, last line: `Ελάτε, τρώμε!` → `Ελάτε στο τραπέζι!`
- **e4-l12** gap `Νομίζω ___ είναι ακριβό. — что` → `Δεν ξέρω ___ ώρα γυρίζει η Ίρα, αλλά νομίζω ότι γυρίζει αργά.` with `options: τι / ότι / που`
- **e4-l12** four function-word gaps (`Όταν`, `Αν`, `Πότε`, `όμως`): the Russian equivalent removed, new sentences for the first two; where a second word is also right it is in `accept` (`Αν` / `Όταν`, `Τι ώρα`)
- **e4-l12** month chain → `Τον ___ κάνει ήδη ζέστη, αλλά η θάλασσα είναι ακόμα κρύα. Τον Ιούνιο είναι τέλεια!` (the audit's sentence used `εξετάσεις`, taught in e4-l17)
- **e4-l12** appended `translate`: `Όταν έχω χρόνο, τηλεφωνώ στους γονείς μου.` (problem 3)
- **e4-l12** appended two-clause `build`, 8 tiles: `Νομίζω ότι δεν έρχεται, επειδή δουλεύει μέχρι αργά.`
- **e4-l13** gap `Η Πέμπτη είναι η ___ μέρα…` (same frame twice) → `Το γραφείο 5 είναι η ___ πόρτα αριστερά.`
- **e4-l13** month chain → `Στις είκοσι οκτώ ___ είναι γιορτή.` (`Οκτωβρίου`); `Σεπτέμβριο` moved into the first gap so that the word stays in an exercise
- **e4-l14** gap `που`: no Russian word, `options: που / ποιο / ότι`
- **e4-l14** gap «идёт снег» (third in the section) → a sentence-combining item (`Οι άνθρωποι ___ βλέπουν πρώτα τη Λάρνακα.`)
- **e4-l14** appended a 14-word `translate`: `Το λεωφορείο φεύγει στις δέκα, αλλά πρέπει να είμαστε εκεί στις δέκα παρά τέταρτο.` (the audit proposed it as a `build`; see «Skipped»)
- **e4-l14** appended a transformation gap (`Το εισιτήριο κάνει… → Δύο εισιτήρια ___ …`)
- **e4-l15** model: `υπάρχει ένας μεγάλος δρόμος για βόλτα` → `είναι ο Μόλος, ένας μεγάλος δρόμος για βόλτα`
- **e4-l15** model: `υπάρχουν πάντα πολλά αυτοκίνητα στον δρόμο` → `ο δρόμος έχει πάντα πολλή κίνηση`, glossed
- **e4-l15** model: `υπάρχει πολύς κόσμος` → `έχει πολύ κόσμο` (the third stiff `υπάρχει` of this letter)
- **e4-l15** essay: eight requirements → five, content first
- **e4-l16** reading: `Τα γράμματα, το ταμείο και οι τουαλέτες είναι στο ισόγειο.` (problem 5)
- **e4-l16** `words`: `το ταμείο`, `η τουαλέτα` and `το ισόγειο` added (all three are deck words; each is in the text and in an exercise)
- **e4-l16** grammar: a `p` block on the signs in capitals appended
- **e4-l16** appended `translate` «Простите, где туалет?»
- **e4-l16** four conversions without a sentence (`δέματα`, `γράμματα`, `πελάτες`, `προσκλήσεις`) → sentences
- **e4-l16** gap «парковка» → `— Πού πληρώνω; — Στο ___, δίπλα στην έξοδο.` (`ταμείο`)
- **e4-l16** two recall gaps (`ασανσέρ`, `είσοδος`): no Russian word; the second now asks for the form `είσοδο`
- **e4-l16** appended a two-clause `translate`, 12 words: `Το ασανσέρ δεν δουλεύει, αλλά η σκάλα είναι δεξιά από την έξοδο.`
- **e4-l16** `goal`: «касса, туалет» added to the list of signs
- **e4-l17** grammar: the 140-word block «Только узнавать» split in two; the part about exam commands now stands after the tense table
- **e4-l17** Russian prompt «Сколько членов в вашей семье?» → «Сколько человек в вашей семье? (на «вы», как спрашивают на экзамене)»; `Πόσοι είστε στην οικογένειά σας;` added to `accept`
- **e4-l17** three recall gaps (`ηλικία`, `απάντηση`, `εξετάσεις`): the Russian word removed, sentences that give the meaning
- **e4-l19** `goal`: «Урок на два дня…» added at the end (it must start with «Сможешь:»)
- **e4-l19** Katya's note: `Στο ψυγείο έχει σαλάτα…`; the gap after it now has `answer: "έχει", accept: ["υπάρχει"]`; the essay requirement says `Στο ψυγείο έχει …`
- **e4-l19** closing role-play: goals 1 and 2 merged (five goals → four; this removed a validator warning)
- **e4-l20** listening: `Υπάρχει ακόμα χιόνι;` → `Έχει ακόμα χιόνι;`
- **e4-l20** part 3 (problem 2): the seven items copied from core lessons replaced with new sentences (`Κύριε ___` with the vocative `Αντρέα`, `εκείνον`, `πολλούς ανθρώπους`, `Όταν τηλεφωνώ…`, `μηνύματα`, `Μην ξεχνάς το διαβατήριό σου!`, the spot `Γιατί δεν [απαντείς] στο τηλέφωνο;`). Every core lesson is still covered
- **e4-l20** gap `εδώ και` (fourth of four) → `χρονών` against `χρόνια` in one sentence
- **e4-l20** essay 4а: `υπάρχει χιόνι` → `έχει χιόνι`

### Skipped, with the reason

- **Long builds (problem 3).** The validator warns about a `build` of more than 9 tiles, and both proposed sentences had 12–14 tiles and a movable time phrase. e4-l12 got an 8-tile two-clause build, e4-l14 a typed `translate` of the same sentence.
- **Sentence combining as `translate`.** `ru` with Greek in it gets a validator warning; the items are `gap` with the source sentences in the prompt.
- **e4-l14** `Στο καρναβάλι υπάρχει πολύς κόσμος` (Eleni's voice message): left, because a `spot` and a `build` of the same step are built on the pair `υπάρχει πολύς κόσμος` / `έχει πολύ κόσμο`.
- **e4-l15** the thin premise (why Anna writes to the class): it needs a new model text and a new essay task, not an edit in place.
- **e4-l05** the title `Το βιογραφικό μου` against «Письмо о себе»: the title is also in `curriculum.ts`.
- **e4-l03** `Η εκκλησία είναι δίπλα στην πλατεία.`, **e4-l06** build `Η βασιλόπιτα είναι για την Πρωτοχρονιά.`, **e4-l08** spot `Στο τραπέζι είναι [πολύ] χαρτιά.`: weak, the audit gave no replacement, and each carries a new word of its lesson.
- **e4-l09** `Θέλω έναν λογαριασμό, παρακαλώ` (dialogue, `listen`, goal in e4-l10): the audit says it can stay.
- **e4-l15** role-play `το βράδυ δεν υπάρχει τίποτα!` and **e4-l18** `Υπάρχει ασανσέρ.`: not in the audit's list of seven.
- **Recall gaps in the lessons graded A** (e4-l03, l08 partly, l13) and the other items of e4-l17's 27 exercises: not touched beyond what is listed above.
- **Overloaded lessons** e4-l02, l17, l19: nothing cut (that would delete steps). e4-l02 and e4-l16 got more exercises, e4-l01, l07 and l16 one more grammar block each.

### Left for the owner

1. **e4-l16** `το λιφτ` beside `το ασανσέρ` (to confirm on the street).
2. **e4-l07** night pharmacies: the role-play at 23:00 sends the learner to one that «είναι ανοιχτό»; in Cyprus they usually close at 23:00 and are then on call.
3. **e4-l03** the register of `Αγαπητέ μου Γιάννη, χρόνια πολλά!` in a neighbour's mouth.
4. **e4-l12** first line `όταν είναι Τσικνοπέμπτη, όλη η Κύπρος τρώει κρέας!` and **e4-l06** `θέλει το ίδιο κομμάτι, όχι άλλο!`: both marked «suspect, grammar display» in the audit.
5. **e4-l04** the advert now glosses four untaught words (`το άτομο`, `η εμπειρία`, `ο μισθός`, `η αίτηση`); the guide allows three per text. Both new ones are what a real advert says.
6. **e4-l19** the validator still warns that the closing role-play is too long for a pre-filled chat link. It is the full three-part oral exam; the warning was there before the audit.
7. **Three lessons carry more than one sitting** (e4-l02, l17, l19): only a re-plan of the curriculum can fix it.

### Changes needed in other files

- `docs/LESSON_PROMPT.md`, vocabulary debt: remove `το ισόγειο` from the lists of words not taught (it is in `words` of e4-l16 now, with `το ταμείο` and `η τουαλέτα`).
- `docs/LESSON_PROMPT.md`, «The people», optional: Anna's Sunday walk with her son is on the Molos promenade in Limassol (e4-l15).
- `docs/LESSON_PROMPT.md`, rules from this audit: «long two-clause sentences go into `build`» contradicts the validator's limit of 9 tiles, and a sentence-combining item cannot be a `translate` (Greek in `ru`). Either state both in the guide or change `scripts/validate-program.mjs`.
- `src/program/curriculum.ts`: the entries of e4-l05 (title against content) and e4-l16 (the goal now names «касса, туалет»), if the plan should match.
- No name was added to a typed answer, so `NAMES` in `scripts/validate-program.mjs` needs nothing. No deck entry is needed: `η κίνηση` is not in the deck and is only glossed in a reading line.
