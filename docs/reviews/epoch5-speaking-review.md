# Epoch 5 «Χθες» (A2.1): review of the 16 closing role-plays

Scope: the last `speak` step of lessons l01–l04, l06–l09, l11–l14, l16–l19 in `src/program/epoch5.ts`, and nothing else. Method: every Greek token of each `aiRole` and of each goal was checked by script against all non-`speak` text of epochs 1–4 and of epoch 5 up to and including that lesson, and the unseen ones were checked by hand; each scene was then played twice from the prompt that `speakPrompt` really sends (once following the goals, once deviating), with the learner's screen limited to what `SpeakStep` shows; facts were checked against «The people», the lesson texts of epoch 5 and the closing role-plays of epochs 1–4. Every proposed replacement was applied to a scratch copy of the file and the link length was measured with the app's own `speakPrompt`. Earlier reviews in `docs/reviews/` were not read.

## Verdict

The set is good and can ship after small fixes. I found no error in the Greek: stress, augment, clitic order, agreement and register are right in all 16 scenes, εσύ / εσείς is consistent inside every scene and matches the earlier lessons, and nothing above the lesson's level is said by the AI or required from the learner, with one exception (a Russian word in l06 that pushes the learner to an untaught Greek one). The facts agree with «The people» and with the epoch 5 texts, including the history in l18.

What is weak is not the language but the amount of language the learner has to produce. In eight goals the aorist or clitic forms that the lesson has just taught are printed in full and the gap is a noun the scenario has already given, so the learner reads the sentence aloud. Three scenes also leave the AI without a line after one of the learner's answers, which in voice mode means it will either repeat itself or say its next line before the learner has asked the question.

### Top 5

1. **l06, trap.** The scenario says «таблетка»; the word the learner needs then is το χάπι, which the course has not taught. The doctor's lines say φάρμακο, and the scenario should too.
2. **l01, l03, l16, weak.** After the learner's third answer the AI has no line until the learner asks a question. In voice mode the AI must speak after every turn, so it will repeat its last question or jump to the answer nobody asked for. One short reaction line in each scene closes the hole.
3. **Eight goals hand over the lesson's forms** (l01, l02, l04, l07, l12, l13, l14, l16). The fix is the same everywhere: print the nouns, leave the verb or clitic as the gap. The form is usually the one the AI has just said in the second person, so the learner makes the step έκανες → έκανα that the lesson is about.
4. **l04, weak.** «η μουσική ήρθε από άλλο διαμέρισμα»: for music that went on until two a native speaker says ερχόταν, which is not taught yet. The same thought in taught words: «οι γείτονες άκουσαν μουσική από άλλο διαμέρισμα».
5. **l16, weak.** A learner who answers «Ναι, παντρεύτηκα» still gets the line about the unmarried children, and the goal «отшутиться: Ευχαριστώ, αλλά …» then has nothing to answer. The goal needs a condition.

### Counts

| Severity | Count | Definition |
| --- | --- | --- |
| error | 0 | Wrong Greek, a wrong fact, or a line that contradicts the course |
| trap | 1 | Correct on paper, but a learner who follows the screen is led to an untaught word or a dead end |
| weak | 13 | Works, but teaches less than it could or is not what a native speaker would say |
| nit | 6 | Small wording points; three have a fix, three are notes without a change |

The 13 weak points are: eight goals that hand over the answer, three scenes with a missing AI line, one unnatural line (l04) and one branch that does not close (l16).

Lessons with proposed changes (10): l01, l02, l03, l04, l06, l07, l12, l13, l14, l16.
Lessons that need no change (6): l08, l09, l11, l17, l18, l19.

### The points the author flagged

1. **l01 «Σε μία εβδομάδα το έχεις πάλι.»** Correct and idiomatic. The present of έχω for a promise is everyday Greek («Σε δέκα λεπτά το έχετε»). Keep.
2. **l02 «Τότε το βλέπω στον υπολογιστή… Ναι: Σάββατο, σαράντα ευρώ.»** Plausible: a shop can find a card payment by day and amount. Keep. **«Έχετε ένα πιο μεγάλο μέγεθος;»** is fine. **«Ορίστε το πιο μεγάλο μέγεθος»** is not quite: since e4-l11 the learner knows article + πιο as «самый», so the line says "here is the biggest size". Change το to ένα (fix below).
3. **l04 «Ο κύριος από τον πρώτο όροφο.»** Natural, and it fits the building (the learner's flat is on the second floor). **«η μουσική ήρθε από άλλο διαμέρισμα»**: change, see Top 5. **Κυρία Ανδρούλα phoning again**: not a repeat. e4-l08 is about the rent and a deadline; this is an accusation and an alibi. Note only that the task role-play of the next lesson (e5-l05, Nikos is sure he saw you on Saturday) is also an alibi for Saturday; the partner and the facts differ, and I would leave both.
4. **l06 «Και τι τρώω σήμερα;»** Good: the present is how Greek asks "so what do I do now" («Και τώρα τι κάνω;»), and it avoids να φάω. **«Δεν είναι καλό να παίρνετε φάρμακα από φίλους!»** Correct: να + present for a habit, taught. **A second doctor**: e4-l12 is a recurring headache and advice the learner rejects, in the present; this is one evening told in the aorist. Not a repeat.
5. **l07, would the clerk give in?** Yes, and it does not contradict e4-l16. The notice states the rule, the clerk states the same rule first, and she bends it only because her colleague promised. That is how a counter works. Keep. The scene even agrees with the building of e4-l16 (parcels on the second floor, the lift on the right). What I would note is that l02 and l07 have the same skeleton: «Δυστυχώς, χωρίς … δεν …ουμε …», the learner cites a fact, the official gives in. See «Systemic observations».
6. **l09 ζητήσαμε** for ordering is natural («ζητήσαμε ψάρι και μας έφεραν…»). **«το ψάρι τελείωσε»** is exactly what a waiter says. **«Σε ποιον το είπατε;»** is natural for "who took your order". Keep all three.
7. **l11.** Little aorist is right for this lesson: its subject is πια / ποτέ / τίποτα / καθόλου, and the scene makes the learner say all four. It is not a third copy: in e2-l04 the learner looks for Nikos, in e3-l11 a friend looks for Nikos, here a courier wants to leave a parcel and the learner refuses. **Σπύρος** occurs nowhere else in epochs 1–5 or in `examA1.ts`. Keep.
8. **l12 «Φοβήθηκα!»** Fine (τρόμαξα is commoner, and untaught). **«δεν κάνεις άλλη γυμναστική»** is the natural present-as-order. **Two Russians speaking Greek**: the course has done this since e1-l13, and Katya and Pavel write to each other in Greek in this epoch's own dialogues. No note is needed.
9. **l13.** It is close to the lesson's dialogue (the staircase, «του το είπα», «Έρχεται …»), but the partner, the event and the complication are new, and the learner has to turn the dialogue's masculine clitics into feminine ones, which is the right exercise. The doubling «Την Ελένη τη συνάντησα», «Την Κάτια δεν την είδα» is correct, with the right τη / την, and both doubling and two clitics are taught in this lesson's grammar. Goal 1 may stay whole as the model if goal 2 is opened (fix below).
10. **l16 matchmaking**: see Top 5. **«σπούδασα … / δεν σπούδασα»** is fine, and «Σπουδάσατε;» alone is natural for "did you go to university". «Παντρευτήκατε;» is well chosen: it avoids the gendered παντρεμένος / παντρεμένη.
11. **l17 «Και πώς ήταν η αρχή; Δύσκολη;»** Natural. **«Πότε τελειώνετε το κείμενο;»** Natural. **The false A2 guess**: it is false for Pavel (A1 in May) and for a learner who has sat nothing, and the goal gives both replies. Nobody who studies A2.1 here sat A2 in May. Keep.
12. **l18 history.** All four facts are right at this level and match the lesson's text word for word: British rule 1878–1960 (strictly, administration from 1878 and annexation in 1914; «ήταν της Αγγλίας» is the lesson's own simplification), independence in 1960, Larnaca airport opened in 1975 after the war, more than a million people on the whole island. **1878 aloud**: οκτακόσια is taught in l17's grammar, so the year can be said. **«Και το αεροδρόμιο; Είναι καινούριο;»** is a fair question from someone who landed there two days ago. Keep.
13. **l19.** The forgotten number is a small complication, but it costs the learner a sentence with two clitics (σου το στέλνω), and that is enough for a practice lesson. **«θέλει ένα διαμέρισμα της κυρίας Ανδρούλας»** is correct and understandable; a native speaker would add να νοικιάσει, which is not taught. Keep.
14. **l03 «Θάλασσα» on a Saturday evening.** No text says it closes when Nikos leaves at 16:00. It is open at five (e2-l04), has music in the evening (e2-l08), people eat there in the evening (e1-l14) and the name-day party there starts at eight (e5-l14). **«Έλα!»** as the caller's first word is what Anna says in e5-l06. Keep both.
15. **Regular persons never printed before.** All are regular forms of verbs whose aorist the lesson or an earlier one teaches, and all are correct: τελείωσες, έμεινες, άκουσαν, άκουσε, γύρισες, πήρατε, ζητήσαμε, άφησε, κοιμήθηκες, κάθισες, κοιμήθηκε, μεγαλώσατε, σπουδάσατε, μετακομίσατε, αρχίσατε, μετακόμισες, μετακομίζει, δίνουμε, τελειώνετε, and the genitive της κυρίας Ανδρούλας. The script found two more that the list missed, both regular: μεγάλες and βαλίτσες (l08).

## Issues by lesson

### l01 «Книга ещё не дочитана»

**weak · `aiRole`.** After the learner's answer about the evening the AI has no line: the next one waits for «Πότε το θέλεις;». A learner who stops after the goal leaves the AI with nothing to say, and it will repeat «Και το βράδυ δεν διάβασες;» or say «Σήμερα! …» unasked. A reaction line fixes it. Length after both changes: 7614.

Current:
```ts
aiRole: "Ρένα, соседка. Обращается на «ты». Настоящее время и аорист. По порядку: «Καλησπέρα! Διάβασες το βιβλίο μου;» → «Δεν το τελείωσες; Τι έκανες χθες όλη μέρα;» → «Και το βράδυ δεν διάβασες;» → на вопрос, когда нужна книга: «Σήμερα! Αύριο το δίνω σε μια φίλη μου.» → когда книга отдана: «Ευχαριστώ! Σε μία εβδομάδα το έχεις πάλι.» → «Καληνύχτα!»",
```
Replace with:
```ts
aiRole: "Ρένα, соседка. Обращается на «ты». Настоящее время и аорист. По порядку: «Καλησπέρα! Διάβασες το βιβλίο μου;» → «Δεν το τελείωσες; Τι έκανες χθες όλη μέρα;» → «Και το βράδυ δεν διάβασες;» → «Α, καταλαβαίνω.» → на вопрос, когда нужна книга: «Σήμερα! Αύριο το δίνω σε μια φίλη μου.» → когда книга отдана: «Ευχαριστώ! Σε μία εβδομάδα το έχεις πάλι.» → «Καληνύχτα!»",
```

**weak · `goals[1]`.** All four aorists of the first aorist lesson are printed; the learner adds three clock times. Leave two as gaps: τελείωσα (just produced in goal 1) and ψώνισα (the scenario says «потом супермаркет»).

Current:
```ts
"Про вчерашний день: Άρχισα τη δουλειά στις … και τελείωσα στις … Μετά ψώνισα και γύρισα σπίτι στις …",
```
Replace with:
```ts
"Про вчерашний день: Άρχισα τη δουλειά στις … και … στις … Μετά … και γύρισα σπίτι στις …",
```

### l02 «Обмен без чека»

**nit · `aiRole`.** «το πιο μεγάλο μέγεθος» reads as the superlative the learner knows from e4-l11. Length after both changes: 7722.

Current:
```ts
aiRole: "продавец в магазине одежды. Обращается на «вы». Настоящее время и аорист. По порядку: «Καλημέρα σας! Τι θέλετε;» → «Βέβαια. Έχετε την απόδειξη;» → «Δυστυχώς, χωρίς απόδειξη δεν αλλάζουμε ρούχα.» → на слова о карте: «Με κάρτα; Τότε το βλέπω στον υπολογιστή… Ναι: Σάββατο, σαράντα ευρώ. Ορίστε το πιο μεγάλο μέγεθος.» → на вопрос о скидках: «Μέχρι το Σάββατο.» → «Καλή σας μέρα!»",
```
Replace with:
```ts
aiRole: "продавец в магазине одежды. Обращается на «вы». Настоящее время и аорист. По порядку: «Καλημέρα σας! Τι θέλετε;» → «Βέβαια. Έχετε την απόδειξη;» → «Δυστυχώς, χωρίς απόδειξη δεν αλλάζουμε ρούχα.» → на слова о карте: «Με κάρτα; Τότε το βλέπω στον υπολογιστή… Ναι: Σάββατο, σαράντα ευρώ. Ορίστε ένα πιο μεγάλο μέγεθος.» → на вопрос о скидках: «Μέχρι το Σάββατο.» → «Καλή σας μέρα!»",
```

**weak · `goals[1]`.** Both verbs of the lesson (-ξα) are printed and the gap is συρτάρια, a word seen once. Turn it round: print the noun, leave the verbs. The scenario gives the content («всё обыскано, все ящики открыты»).

Current:
```ts
"Про чек: Δεν την έχω. Έψαξα σε όλο το σπίτι, άνοιξα όλα τα …",
```
Replace with:
```ts
"Про чек: Δεν την έχω. … σε όλο το σπίτι, … όλα τα συρτάρια.",
```

### l03 «Где ты? Я тебя жду!»

**weak · `aiRole`.** The same hole as in l01: nothing for the AI to say after the learner's account. «Έλα τώρα εδώ!» also gives the learner a reason to ask where the taverna is. Length after both changes: 7623.

Current:
```ts
aiRole: "Κώστας, сосед, звонит. Обращается на «ты». Настоящее время и аорист. По порядку: «Έλα! Εγώ ήρθα στην ταβέρνα στις επτά και σε περιμένω ακόμα!» → «Στην καφετέρια; Δεν είδες το μήνυμά μου;» → «Ωχ! Και έμεινες εκεί πολλή ώρα;» → на вопрос, где таверна: «Στο Μακένζι, δίπλα στη θάλασσα. Η Ρένα και τα παιδιά ήρθαν ήδη.» → «Ωραία! Σε περιμένουμε!»",
```
Replace with:
```ts
aiRole: "Κώστας, сосед, звонит. Обращается на «ты». Настоящее время и аорист. По порядку: «Έλα! Εγώ ήρθα στην ταβέρνα στις επτά και σε περιμένω ακόμα!» → «Στην καφετέρια; Δεν είδες το μήνυμά μου;» → «Ωχ! Και έμεινες εκεί πολλή ώρα;» → «Συγγνώμη! Έλα τώρα εδώ!» → на вопрос, где таверна: «Στο Μακένζι, δίπλα στη θάλασσα. Η Ρένα και τα παιδιά ήρθαν ήδη.» → «Ωραία! Σε περιμένουμε!»",
```

**nit · `goals[2]`.** Goal 1 says πήγα for this walk to the café and goal 3 says ήρθα for the same walk. Neither speaker is at the café now and Kostas never was, so πήγα is the verb; ήρθα stays for Kostas («ήρθα στην ταβέρνα») and for «Έρχομαι σε … λεπτά», where it is right.

Current:
```ts
"Рассказать: Ήρθα στις …, μπήκα μέσα, έμεινα … ώρα, δεν σε είδα και …",
```
Replace with:
```ts
"Рассказать: Πήγα στις …, μπήκα μέσα, έμεινα … ώρα, δεν σε είδα και …",
```

### l04 «Музыка до двух ночи?»

**weak · `aiRole`.** See Top 5. The new line reuses her own first sentence, so every word is taught. Length after both changes: 7856.

Current:
```ts
aiRole: "κυρία Ανδρούλα, хозяйка квартиры, звонит. Обращается на «ты». Настоящее время и аорист. По порядку: «Καλημέρα! Η Ανδρούλα είμαι. Το Σάββατο το βράδυ οι γείτονες άκουσαν μουσική από το διαμέρισμά σου μέχρι τις δύο!» → «Στη Λεμεσό; Και πότε γύρισες;» → «Και ποιος έμεινε στο διαμέρισμα;» → «Τότε η μουσική ήρθε από άλλο διαμέρισμα. Συγγνώμη!» → на вопрос, кто слышал: «Ο κύριος από τον πρώτο όροφο.» → «Καλή εβδομάδα!»",
```
Replace with:
```ts
aiRole: "κυρία Ανδρούλα, хозяйка квартиры, звонит. Обращается на «ты». Настоящее время и аорист. По порядку: «Καλημέρα! Η Ανδρούλα είμαι. Το Σάββατο το βράδυ οι γείτονες άκουσαν μουσική από το διαμέρισμά σου μέχρι τις δύο!» → «Στη Λεμεσό; Και πότε γύρισες;» → «Και ποιος έμεινε στο διαμέρισμα;» → «Τότε οι γείτονες άκουσαν μουσική από άλλο διαμέρισμα. Συγγνώμη!» → на вопрос, кто слышал: «Ο κύριος από τον πρώτο όροφο.» → «Καλή εβδομάδα!»",
```

**weak · `goals[1]`.** She has just asked «Και πότε γύρισες;»; let the learner make γύρισα.

Current:
```ts
"Про возвращение: Γύρισα την … στις …",
```
Replace with:
```ts
"Про возвращение: … την Κυριακή στις …",
```

### l06 «Болит живот»

**trap · `scenario`.** «Таблетка» sends the learner to το χάπι, which no lesson teaches; the goal's gap «πήρα ένα …» wants φάρμακο, and the doctor then asks «Ποιο φάρμακο;». Length after the change: 7782.

Current:
```ts
scenario: "Утро. С вечера болит живот; ты у врача (на «вы»). Вчера в таверне: у тебя рыба, вода и одно пиво, у друзей курица. Утром — таблетка от подруги, названия не знаешь. Спроси, что сегодня есть. Осложнение: врач хочет знать, что это за лекарство.",
```
Replace with:
```ts
scenario: "Утро. С вечера болит живот; ты у врача (на «вы»). Вчера в таверне: у тебя рыба, вода и одно пиво, у друзей курица. Утром — лекарство от подруги, названия не знаешь. Спроси, что сегодня есть. Осложнение: врач хочет знать, что это за лекарство.",
```

Everything else in the scene is sound. The doctor's question about the friends does real work (they ate chicken, so the fish is the suspect), and each of his two double questions has both answers in a goal.

### l07 «На почте: а где извещение?»

**nit · `goals[0]`.** At a post office counter «Έχω ένα δέμα» is what a customer says who wants to send one, and the courier of l11 says the same sentence when he delivers. «Ήρθα για ένα δέμα» is unambiguous and uses the aorist. Length after both changes: 7432.

Current:
```ts
"Начать: Έχω ένα δέμα. Ορίστε το … μου.",
```
Replace with:
```ts
"Начать: Ήρθα για ένα δέμα. Ορίστε το … μου.",
```

**weak · `goals[2]`.** The three -ησα forms of the lesson are all printed and the gap is «το διαβατήριο», which goal 1 has already used. Print the noun and leave ρώτησα and απάντησε.

Current:
```ts
"Сослаться на звонок: Χθες τηλεφώνησα εδώ και ρώτησα. Ένας κύριος απάντησε ότι χρειάζομαι μόνο …",
```
Replace with:
```ts
"Сослаться на звонок: Χθες τηλεφώνησα εδώ και … Ένας κύριος … ότι χρειάζομαι μόνο το διαβατήριο.",
```

### l08 «Какая там гостиница?»

No change. The frame «και στο …» rightly forces το ισόγειο (taught in e4-l16) for the Russian «первый этаж».

### l09 «Где наша рыба?»

No change. This is the fourth waiter of the course (e2-l06, e2-l12, e3-l12), but the plot and the complication are new.

### l11 «Он здесь больше не живёт»

No change to the scene.

**nit, note only.** «Τον είδατε ποτέ;» (and «Είχες ποτέ προβλήματα;» in l19) use ποτέ as "ever". The l11 grammar teaches only δεν … ποτέ and says that δεν is obligatory. The lines are natural and the learner's answer does not depend on the difference, so I would keep them and add one sentence to the l11 grammar: «В вопросе без δεν слово ποτέ значит «когда-нибудь»: Τον είδες ποτέ;».

### l12 «В спортзале стало нехорошо»

**weak · `goals[1]`.** κοιμήθηκα and σηκώθηκα, the two model verbs of the lesson, are printed straight after the AI has said κοιμήθηκες and σηκώθηκες. Leave them as gaps; ντύθηκα and βγήκα stay as the frame. Length after the change: 7631.

Current:
```ts
"Про ночь: Όχι, κοιμήθηκα αργά, στις … Потом про утро: Σηκώθηκα στις …, ντύθηκα γρήγορα και βγήκα χωρίς …",
```
Replace with:
```ts
"Про ночь: Όχι, … αργά, στις … Потом про утро: … στις …, ντύθηκα γρήγορα και βγήκα χωρίς …",
```

### l13 «Приглашение передано?»

**weak · `goals[1]`.** Goal 1 is a full model of doubling and two clitics. Goal 2 should then make the learner supply the clitics: την, της, μου. Length after the change: 7866.

Current:
```ts
"Про Катю: Την Κάτια δεν την είδα. Της έστειλα …, αλλά δεν μου … ακόμα.",
```
Replace with:
```ts
"Про Катю: Την Κάτια δεν … είδα. … έστειλα μήνυμα, αλλά δεν … απάντησε ακόμα.",
```

### l14 «Как вела себя Псипсина?»

**weak · `goals[0]`.** Two whole sentences are printed and the learner adds καθόλου. The scenario already tells the story, so the goal can be a frame. Length after the change: 7767.

Current:
```ts
"По дням: Την Παρασκευή της έδωσα ψάρι και το έφαγε όλο. Χθες όμως δεν έφαγε …",
```
Replace with:
```ts
"По дням: Την Παρασκευή της έδωσα … και το έφαγε … Χθες όμως δεν …",
```

### l16 «На свадьбе»

**weak · `aiRole`.** No AI line after the answer about the move; see l01. Length after all three changes: 7851.

Current:
```ts
aiRole: "пожилой гость на свадьбе. Обращается на «вы». Настоящее, аорист, ήταν / είχε. По порядку: «Καλησπέρα σας! Πού γεννηθήκατε;» → «Και πού μεγαλώσατε; Σπουδάσατε;» → «Πότε μετακομίσατε στην Κύπρο;» → на вопрос: «Παντρεύτηκα πριν από σαράντα χρόνια, σε αυτό το χωριό. Ήρθαν χίλια άτομα!» → «Και εσείς; Παντρευτήκατε;» → «Έχω έναν γιο και μια κόρη: δεν παντρεύτηκαν ακόμα!» → «Στην υγειά σας!»",
```
Replace with:
```ts
aiRole: "пожилой гость на свадьбе. Обращается на «вы». Настоящее, аорист, ήταν / είχε. По порядку: «Καλησπέρα σας! Πού γεννηθήκατε;» → «Και πού μεγαλώσατε; Σπουδάσατε;» → «Πότε μετακομίσατε στην Κύπρο;» → «Α, ωραία!» → на вопрос: «Παντρεύτηκα πριν από σαράντα χρόνια, σε αυτό το χωριό. Ήρθαν χίλια άτομα!» → «Και εσείς; Παντρευτήκατε;» → «Έχω έναν γιο και μια κόρη: δεν παντρεύτηκαν ακόμα!» → «Στην υγειά σας!»",
```

**weak · `goals[1]`.** He has just asked «Πότε μετακομίσατε;»; let the learner make μετακόμισα.

Current:
```ts
"Про переезд: Μετακόμισα εδώ πέρσι / πριν από … χρόνια.",
```
Replace with:
```ts
"Про переезд: … εδώ πέρσι / πριν από … χρόνια.",
```

**weak · `goals[3]`.** See Top 5. The old man's line can stay for both answers: after «Ναι, παντρεύτηκα» it is a father's sigh, and the scene ends with the toast.

Current:
```ts
"Ответить: Όχι, δεν … ακόμα. / Ναι, παντρεύτηκα. Потом отшутиться: Ευχαριστώ, αλλά …",
```
Replace with:
```ts
"Ответить: Όχι, δεν … ακόμα. / Ναι, παντρεύτηκα. Потом, если он сватает, отшутиться: Ευχαριστώ, αλλά …",
```

### l17 «Вопросы господина Михалиса»

No change.

### l18 «Почему здесь ездят слева?»

No change. The scene retells the lesson's text, but to someone who has a reason to ask and with the facts given in Russian, so it is production and not a memory test.

### l19 «Хорошая ли хозяйка?»

No change. Two notes without a fix. Andreas has known the learner since epoch 1, so «Εσύ πότε μετακόμισες εδώ;» is a question whose answer he roughly knows; a neighbour does forget the year, and I would leave it. The scene agrees with Androula's voice message in e5-l14 («τηλεφώνησα αμέσως στην εταιρεία»).

## Systemic observations

- **The Greek is clean.** No stress, augment, article, case or clitic mistake in 16 scenes; the only να clause («να παίρνετε») is the imperfective one the course teaches, and there is no θα, όταν or αν clause to check. The tense line of every role names tenses the lesson has reached; l08's line says «аорист» although the scene uses only ήταν / είχε, which does no harm with a closed list.
- **Goals print the form and leave the fact.** This is the one pattern worth changing in how these scenes are written. The lesson teaches a verb form, the scenario gives the facts in Russian, and the goal then prints the verb and leaves a fact as the gap. It should be the other way round at least once per scene.
- **A silent AI.** Where the learner's next move is a question, the AI line before it is conditional («на вопрос: …»). If the previous AI line was itself a question, the AI has nothing to say after the learner's answer. Thirteen scenes avoid this with a reaction («Α, τέλεια!», «Αμέσως!», «Α, συγγνώμη!»); l01, l03 and l16 do not.
- **One skeleton twice.** l02 and l07 are the same scene in two offices: «Δυστυχώς, χωρίς … δεν …», the learner cites a fact, the official gives in. Both work and I propose no change, but the next epoch should not have a third.
- **Cast and balance.** Nine of 16 scenes have a person from «The people»; the learner says εσύ in six; two are phone calls; in nine the AI says εσείς. The complications vary; only l02 and l07 share one.
- **Length.** All 16 links are under 8000 before and after the changes; the longest after the changes is l13 at 7866.
- **Outside the scope, seen while measuring:** the task and test role-plays of l05, l10, l15 and l20 are 9363–11864 characters, so their links open empty and the prompt has to be pasted. The validator does not warn about them.

## Recommended changes to docs/LESSON_PROMPT.md

Only what the document does not say yet.

- In «The closing role-play», after «Every line has its trigger»: **the AI speaks after every learner turn.** If the learner's next move is a question, the AI still needs an unconditional line before it (a reaction: «Α, καταλαβαίνω.», «Α, ωραία!»). Check by listing the scene as strict alternation AI → learner → AI.
- In the `goals` rule: **print the facts, leave the form.** At least one goal per scene leaves as the gap the verb or clitic the lesson teaches, best of all the one the AI has just said in another person; a goal whose only gap is a noun from the scenario is a sentence to read aloud.
- In «Turns and values»: **the Russian of the scenario must not name a thing whose Greek word is untaught** when the learner has to say it («таблетка» → το χάπι). Check each noun of the scenario that a goal's gap asks for.
- In «Answers and cast», motifs: «χωρίς X δεν …ουμε Y, then the official gives in» has been used twice in epoch 5 (l02, l07) and is not to be used again.
- In «The people», epoch 5 facts from these scenes: the previous tenant of Pavel's flat was a κύριος Σπύρος (one-off name, left no address); a gentleman lives on the first floor below Pavel; κυρία Ανδρούλα has another flat to let and a colleague of Αντρέας wants it from the end of the month; κυρία Δέσποινα spends a Friday-to-Sunday at her son's in Nicosia while Pavel feeds Ψιψίνα, who normally sleeps on her bed; κύριος Μιχάλης says εσείς to pupils and is writing a text about them.

## Status: applied

- **Lessons:** all 17 field replacements applied as written, by a script that matched each «Current» block exactly once.
- **Grammar note:** e5-l11 now says that ποτέ in a question without δεν means «когда-нибудь» (Τον είδες ποτέ;), added in place to the existing paragraph.
- **Spec:** the new rules are in «The closing role-play…» in `docs/LESSON_PROMPT.md` under «Alternation and gaps».
- **«The people»:** the epoch 5 role-play facts are recorded.
- **Not done:** the long task and test role-plays (l05, l10, l15, l20) still exceed the pre-filled link limit and open by copy and paste.
