# Epoch 3 (A1.3): review of the 16 closing role-plays («Разговор»)

Scope: the last step (`kind: "speak"`) of lessons l01–l04, l06–l09, l11–l14 and l16–l19 in `src/program/epoch3.ts`, and nothing else. Method: I read the rules («The closing role-play…», «The people»), `speakPrompt` and `SpeakStep`, then every closing role-play of epochs 1–2 for repeats. Every Greek token of the 16 steps was checked by script against the text of epochs 1–2 and of epoch 3 up to that lesson (earlier role-plays excluded), then by hand. Each scene was played twice in my head: as a learner who follows the goals literally, and as one who deviates. Facts were checked against «The people», the other lessons of epoch 3 and, where a later fact could clash, epochs 4–5. Link lengths were recomputed for every proposed replacement. The bus fare and ride time in l06 were checked with one web search (third-party guides only, see the sources at the end). `npm run validate:program` passes before the changes.

## Verdict

The set is good and close to release quality. I found **no grammatical error in any Greek line**: stress, articles, cases, agreement and register are right in all 16 scenes, εσύ / εσείς never mix inside a scene, and nothing the AI says or the learner must say needs an aorist or a perfective stem. The complications vary well (4 of 16 are a mishearing or a wrong guess, each different), 8 scenes have a stranger who says εσείς, and none copies the partner, plot and complication of an earlier closing role-play.

What is wrong is scene logic and facts, not language: one contradiction with another lesson of the same epoch, four places where a learner who does exactly what the screen says ends up with an untaught form, a wrong form or a broken exchange, and two scenes whose set-up is artificial. Eight scenes need a change (11 issues, all small edits); eight need none.

### Top 5

1. **l06**: the bus to Limassol takes «μία ώρα», but l17 says Anna drives it in one hour and that the car is faster than the bus. In the same scene the complication does nothing: the driver solves it himself in the same breath, so the learner never has to react.
2. **l02**: «возраст придумай» + `Είναι … και … χρονών`. A learner who picks 3 or 4 (or 13, 14) needs τριών / τεσσάρων χρονών, which the course teaches nowhere (0 occurrences in epochs 1–5).
3. **l11**: one goal holds both the answer «Ναι, το έχω» and the offer to text Nikos. Read aloud as written, the offer comes before the stranger's «Ωχ! Το κινητό μου δεν το έχω», so the complication arrives after its own solution.
4. **l19**: on Friday evening Anna, who left her bank in Larnaca a few hours earlier, asks «Τι καιρό κάνει εκεί;» to choose tomorrow's clothes. Moved to Saturday morning the same lines become natural, and the present tense becomes the right tense.
5. **l07 and l08**: «например минус двадцать» lets the learner pick −3 or −10, and then «Τρεις βαθμούς; Α, κάνει ζέστη!» is nonsense; `στη …` next to the visible «κυρία Σοφία» invites *στη κυρία Σοφία.

### Counts

| Severity | Count | Definition |
|---|---|---|
| error | 1 | Wrong Greek, or a statement that contradicts another lesson or «The people» |
| trap | 4 | The scene works only if the learner happens to choose well; following the screen leads to an untaught form, a wrong form or a broken exchange |
| weak | 2 | Works, but the set-up is artificial or the complication asks nothing of the learner |
| nit | 4 | Small gain in naturalness or clarity; safe to skip |

With proposed changes (8): l02, l04, l06, l07, l08, l11, l17, l19. No change needed (8): l01, l03, l09, l12, l13, l14, l16, l18.

Link lengths after the replacements (limit 8000): l02 7888 (was 7942), l04 7976 (7949), l06 7954 (7441), l07 7869 (7920), l08 7899 (7890), l11 7665 (7589), l17 7906 (7900), l19 7808 (7766). The three tight scenes: l02 and l07 get shorter; l04 grows by 27 and still fits. If the owner wants no growth in l04 at all, skip that nit.

### The points the author flagged

- **l02 «βιβλίο με τραγούδια των Χριστουγέννων»**: keep. It is correct and in use (τα τραγούδια των Χριστουγέννων), and it is this lesson's own grammar. χριστουγεννιάτικα is the more common adjective but is not taught.
- **l02 «Γράφω τα ονόματα των παιδιών στα δώρα;»**: keep. The present as an offer is what Greek shops say (Σας το τυλίγω; Σας βάζω σακούλα;). The learner only has to understand it; every word is known.
- **l02 `Είναι … και … χρονών`**: a real trap, see l02 below. τριών / τεσσάρων are not taught anywhere in the course.
- **l06 «Το ταξίδι είναι μία ώρα» for «Πότε φτάνω;»**: the form of the answer is fine (the bus has not left, so the driver gives a duration). The duration is wrong, see l06. **4 €** agrees with the l06 write model («Το εισιτήριο κάνει τέσσερα ευρώ»), so I leave it; but current guides give 5 € since 1 April 2025, so both places should go to the owner's list of facts to confirm (see «Systemic observations»).
- **l07 «… βαθμούς; Α, κάνει ζέστη!»**: fine for 20 and above, absurd below about 15. Fixed by taking «например» out of the scenario, see l07. **Russia**: the lesson's own `write` task says «в твоём городе в России», so the scene is consistent with its lesson. It is a course-wide choice, not a defect of this step; see «Systemic observations».
- **l08 «δεν μπορώ να είμαι στο σχολείο της μικρής»**: correct and understandable, but «δεν μπορώ να πάω … Μπορείς να πας εσύ;» is the pair a Greek would say, uses a taught να-form and is shorter. Proposed as a nit.
- **l09 «Καλημέρα! Πού είσαι;»**: natural for a teacher phoning a late student; keep. (8:55 by taxi is before 9:00, so «σε περιμένουμε» does not contradict «ο οδηγός δεν περιμένει».)
- **l11 Ορέστης**: fine. The name is used nowhere else in epochs 1–5; an old friend from Nicosia fits Nikos's two brothers there and his two years at the university (e5-l16). Sundays off agrees with «The people» and e5-l16. Add him to the one-off names.
- **l12 «Μας φέρνετε τον κατάλογο με τα γλυκά;»**: right. φέρνω is the verb for a waiter; «μας δείχνετε τον κατάλογο» would be odd. δείχνω does not have to appear.
- **l14 «Γεια σου! Τι χρειάζεσαι;»**: a little direct, acceptable between neighbours who are friends, and it gives the learner χρειάζεσαι to answer with χρειάζομαι. **«τι πρέπει να κάνεις εκεί;»**: slightly grammar-driven, but Eleni does not have the keys and need not know the details. Keep both.
- **l16 «Βλέπω ένα … μπουφάν. Είστε εσείς;»**: fine on the phone (Εσείς είστε; is equally good). It is a question about a false guess, so «Όχι, το μπουφάν μου είναι …!» is the right reply, and it adapts to any colour the learner names.
- **l17 ταξίδι**: keep. εκδρομή is only glossed in e3-l09 and enters a word list in e4-l12; ταξίδι for an organised day trip is acceptable (l10 already uses it for the drive to Troodos). **Πάφος**: the learner hears «στην Πάφο» twice before having to say it; fine.
- **l18 «Με πονάει το κεφάλι και ο λαιμός»**: natural. With the verb first, Greek agrees with the nearest subject, and the lesson's own model sentence has the same form. Keep.
- **l19 Anna and her son on Saturday**: no clash with epochs 4–5 (her Sunday walks in Limassol, e4-l15; the Paphos weekend, e5-l05). The car and the hour's drive agree with l17. Only the time of the call needs changing, see l19.
- **Regular forms never printed before the lesson** (all from taught paradigms, all acceptable): l01 του Κώστα, της Ρένας; l08 Στέλνεις, να πας; l09 περιμένετε; l11 ξέρετε; l12 φέρνετε, δίνετε; l13 Γράφεις; l17 ταξίδια; l19 φτάνετε. Names: Ορέστη (like «Με λένε Λευτέρη», e1-l02), Πάφο, Τρόοδος (in l07, two lessons before the radio forecast of l09). Phrases built from taught words: Τι άλλο έχετε; Τι κρύο! Είστε εσείς; αυτό μπορώ, Τι χρειάζεσαι;
- **Words in no word list**: τότε (first in the e1-l09 dialogue, then often), μόνο (e1-l18, about 50 places), Τίποτα άλλο; (e2-l07 dialogue), Εμπρός; (e1-l14, e2-l01, e2-l14), Ωχ (e2-l01, e3-l07), «και τα δύο» (e1-l19 reading) are all glossed in earlier texts; acceptable. ίσως is in the word list of e2-l17.

## Issues by lesson

### l01 «Чья это сумка?»

No change. Each line has its trigger, the wrong first guess is set up by the scenario, του Κώστα and της Ρένας follow the table, and Eleni's small bag even agrees with e2-l07.

### l02 «Подарки детям друзей»

**1. trap, `scenario`.** «возраст придумай» with `Είναι … και … χρονών`: ages 3 and 4 need τριών and τεσσάρων χρονών (13 and 14 likewise), and the course never teaches these forms. Many learners will pick a small child. Give the ages in the scenario; the learner still has to produce the sentence. The link gets shorter overall with the goal changes below.

Current:
```ts
          scenario: "Декабрь, вечер, книжный магазин. Тебе нужны две книги в подарок детям друзей (возраст и имена придумай). Узнай, что есть и сколько стоит. С продавцом на «вы». Осложнение: нужная книга всего одна — спроси, что есть ещё.",
```
Replace with:
```ts
          scenario: "Декабрь, вечер, книжный магазин. Тебе нужны две книги в подарок детям друзей, пяти и семи лет (имена придумай). Узнай, что есть и сколько стоит. С продавцом на «вы». Осложнение: нужная книга всего одна — спроси, что есть ещё.",
```

**2. nit, `goals[1]`–`goals[3]`.** «Τι άλλο έχετε;» is printed on the same line as the ages, but its trigger («έχουμε μόνο ένα!») comes one turn later; read aloud as written, it is asked before anything has been offered. Regrouped by turn: ages; the two questions; the decision and the names. Same sentences, 87 link characters fewer.

Current:
```ts
            "Назвать возраст и спросить: Είναι … και … χρονών. Τι άλλο έχετε;",
```
Replace with:
```ts
            "Назвать возраст: Είναι … και … χρονών.",
```

Current:
```ts
            "Спросить цену и взять обе: Πόσο κάνουν; Παίρνω και τα δύο.",
```
Replace with:
```ts
            "Спросить: Τι άλλο έχετε; Πόσο κάνουν;",
```

Current:
```ts
            "Назвать имена: Τα ονόματα των παιδιών είναι … και …",
```
Replace with:
```ts
            "Взять обе и назвать имена: Παίρνω και τα δύο. Τα ονόματα των παιδιών είναι … και …",
```

### l03 «Турист ищет таверну»

No change. The wrong repetition is a false statement («… στη γωνία δεξιά. Εντάξει!»), so «Όχι, αριστερά!» is the right reply; the learner gives directions here, the reverse of the lesson dialogue and of the l05 task.

### l04 «Какой у тебя район?»

**3. nit, `goals[0]`.** The goal prints «Η γειτονιά μου είναι …» next to «Μένω …», so most learners say both in answer to the first question, with ήσυχη (the adjective of this lesson's reading). The woman's next line is then «Είναι ήσυχη η γειτονιά σας;». One word makes the goal two turns. (+27 link characters, total 7976.)

Current:
```ts
            "Сказать, где живёшь и какой район: Μένω στο κέντρο / κοντά σε … Η γειτονιά μου είναι …",
```
Replace with:
```ts
            "Сказать, где живёшь, потом какой район: Μένω στο κέντρο / κοντά σε … Η γειτονιά μου είναι …",
```

### l06 «Не тот автобус»

**4. error, `aiRole`.** «Το ταξίδι είναι μία ώρα» contradicts l17, where Anna says «Με το αυτοκίνητο είμαι στη δουλειά σε μία ώρα: είναι πιο γρήγορο από το λεωφορείο». The bus must take longer than the car. Guides give about 1 h 10 to 1 h 30 for the intercity bus; «μία ώρα και μισή» uses only taught words.

**5. weak, `scenario`, `aiRole`, `goals[1]`–`goals[3]`.** The complication asks nothing of the learner: the driver says «Όχι» and at once tells where and when the right bus leaves, and the goals go on as if nothing had happened. Split his line and let the learner ask for the right bus. The price question moves after it, and the last two questions share a goal, so there are still four goals. (Total 7954.)

Current:
```ts
          scenario: "Суббота, утро, остановка на Финикудес: ты едешь в Лимасол. Подходит автобус — спроси водителя, туда ли он идёт. Узнай, сколько стоит билет, когда ты приедешь и где выходить, чтобы попасть в центр. С ним на «вы». Осложнение: это не тот автобус.",
```
Replace with:
```ts
          scenario: "Суббота, утро, остановка на Финикудес: ты едешь в Лимасол. Подходит автобус — спроси водителя, туда ли он идёт. Узнай, сколько стоит билет, когда ты приедешь и где выходить, чтобы попасть в центр. С ним на «вы». Осложнение: это не тот автобус — спроси про свой.",
```

Current:
```ts
          aiRole: "водитель автобуса. Обращается на «вы». Только настоящее время. По порядку: «Καλημέρα σας!» → «Όχι, αυτό πάει στο αεροδρόμιο. Το λεωφορείο για τη Λεμεσό φεύγει από αυτή τη στάση σε είκοσι λεπτά.» → о билете: «Τέσσερα ευρώ.» → на вопрос, когда приедешь: «Το ταξίδι είναι μία ώρα.» → на вопрос, где выходить: «Για το κέντρο; Στη στάση δίπλα στη θάλασσα.» → «Καλό ταξίδι!»",
```
Replace with:
```ts
          aiRole: "водитель автобуса. Обращается на «вы». Только настоящее время. По порядку: «Καλημέρα σας!» → «Όχι, αυτό πάει στο αεροδρόμιο.» → про автобус в Лимасол: «Το λεωφορείο για τη Λεμεσό φεύγει από αυτή τη στάση σε είκοσι λεπτά.» → о билете: «Τέσσερα ευρώ.» → на вопрос, когда приедешь: «Το ταξίδι είναι μία ώρα και μισή.» → на вопрос, где выходить: «Για το κέντρο; Στη στάση δίπλα στη θάλασσα.» → «Καλό ταξίδι!»",
```

Current:
```ts
            "Узнать цену: Πόσο κάνει το … για τη Λεμεσό;",
```
Replace with:
```ts
            "Спросить про свой автобус: Και πότε φεύγει το λεωφορείο για …;",
```

Current:
```ts
            "Спросить, когда приедешь: Πότε φτάνω …;",
```
Replace with:
```ts
            "Узнать цену: Πόσο κάνει το …;",
```

Current:
```ts
            "Спросить, где выходить: Πού κατεβαίνω για …;",
```
Replace with:
```ts
            "Спросить, когда приедешь и где выходить: Πότε φτάνω …; Πού κατεβαίνω για …;",
```

### l07 «Какая зима в России?»

**6. trap, `scenario`.** «например минус двадцать» invites another number. With −3 or −10 the shopkeeper's line becomes «Τρεις βαθμούς; Α, κάνει ζέστη!», which is no mishearing but nonsense. Fix the number at twenty, where 20 °C is honestly warm for a Cypriot winter. (51 link characters fewer.)

Current:
```ts
          scenario: "Дождливое утро, ты покупаешь хлеб у господина Янниса (ему — «вы»). Он спрашивает о зиме в России: скажи, что у вас мороз, например минус двадцать, и снег. Спроси, бывает ли снег на Кипре. Осложнение: он слышит только число и думает, что у вас тепло, — поправь.",
```
Replace with:
```ts
          scenario: "Дождливое утро, ты покупаешь хлеб у господина Янниса (ему — «вы»). Он спрашивает о зиме в России: скажи, что у вас мороз, минус двадцать, и снег. Спроси, бывает ли снег на Кипре. Осложнение: он слышит только число и думает, что у вас тепло, — поправь.",
```

### l08 «Мария просит о помощи»

**7. trap, `goals[2]`.** The visible part of the role names «κυρία Σοφία», and the goal ends in `στη …`. A learner who fills the gap with what is on screen says *στη κυρία Σοφία (before κ the ν stays: στην κυρία). «στη δασκάλα της» is what one would say to a mother anyway.

Current:
```ts
            "Попросить: Στέλνεις ένα μήνυμα στη …;",
```
Replace with:
```ts
            "Попросить: Στέλνεις ένα μήνυμα στη … της;",
```

**8. nit, `aiRole`.** «δεν μπορώ να είμαι στο σχολείο» → «δεν μπορώ να πάω στο σχολείο», the natural partner of «Μπορείς να πας εσύ;» (see the ruling above). 12 link characters fewer.

Current:
```ts
          aiRole: "Μαρία, жена Никоса; учительница их дочки — κυρία Σοφία. Обращается на «ты». Только настоящее время. По порядку: «Γεια σου! Έχω ένα πρόβλημα: σήμερα στις δύο δεν μπορώ να είμαι στο σχολείο της μικρής. Μπορείς να πας εσύ;» → «Ευχαριστώ! Και μπορείς να είσαι με τη μικρή μέχρι τις τέσσερις;» → на предложение про «Θάλασσα»: «Στον Νίκο; Τέλεια!» → на просьбу о сообщении: «Ναι, στέλνω τώρα ένα μήνυμα στην κυρία Σοφία.» → «Ευχαριστώ πολύ! Τα λέμε!»",
```
Replace with:
```ts
          aiRole: "Μαρία, жена Никоса; учительница их дочки — κυρία Σοφία. Обращается на «ты». Только настоящее время. По порядку: «Γεια σου! Έχω ένα πρόβλημα: σήμερα στις δύο δεν μπορώ να πάω στο σχολείο της μικρής. Μπορείς να πας εσύ;» → «Ευχαριστώ! Και μπορείς να είσαι με τη μικρή μέχρι τις τέσσερις;» → на предложение про «Θάλασσα»: «Στον Νίκο; Τέλεια!» → на просьбу о сообщении: «Ναι, στέλνω τώρα ένα μήνυμα στην κυρία Σοφία.» → «Ευχαριστώ πολύ! Τα λέμε!»",
```

### l09 «Автобус не ждёт»

No change. All four goals have their triggers, «Μπορείτε να περιμένετε;» is a natural plural to the group, and the taxi solution is reachable. One note without a fix is under «Systemic observations» (fifteen minutes on foot from home).

### l11 «Кто-то ищет Никоса»

**9. trap, `goals[2]`.** The answer to «Έχετε το τηλέφωνό του;» and the offer to text Nikos stand in one goal. Said together, the offer comes before «Ωχ! Το κινητό μου δεν το έχω», and the stranger's complication follows its own solution. Mark the turn.

Current:
```ts
            "Ответить и предложить: Ναι, το έχω. Στέλνω εγώ ένα μήνυμα στον …;",
```
Replace with:
```ts
            "Ответить: Ναι, το έχω. После его «Ωχ!» предложить: Στέλνω εγώ ένα μήνυμα στον …;",
```

### l12 «В таверне не хватает ножа»

No change. «Ορίστε το μαχαίρι, το λεμόνι και το πιπέρι» carries the mistake by voice alone, and every request has its answer. The scene ends on the waiter's remark about ice cream with no goodbye; that is how a waiter leaves a table, so I would not add one.

### l13 «Совет Софии про русский»

No change. The best scene of the set: Eleni's ten rules turned round, with the learner as the expert.

### l14 «Ключи Рены»

No change. Tuesday 23 December, Katya at work until midnight and asleep until ten all agree with «The people»; every branch of the last goal ends with «Εντάξει! Τα λέμε αύριο!».

### l16 «Таксист тебя не видит»

No change. The wrong colour adapts to whatever the learner wears; every colour in the lesson's table is available to the learner.

### l17 «Пафос или Троодос?»

**10. nit, `aiRole`.** «Ποιο ταξίδι θέλετε; Γιατί;»: a travel agent does not ask a customer «Why?»; it is the one line in the set that sounds like an examiner. The last goal already tells the learner to explain. (+6 link characters, total 7906.)

Current:
```ts
          aiRole: "сотрудница турбюро. Обращается на «вы». Только настоящее время. По порядку: «Καλημέρα σας! Τι ψάχνετε;» → «Την Κυριακή έχουμε δύο ταξίδια: στην Πάφο και στο Τρόοδος.» → о цене: «Το ταξίδι στο Τρόοδος είναι πιο φτηνό: είκοσι ευρώ. Στην Πάφο κάνει τριάντα πέντε.» → о погоде: «Στο Τρόοδος κάνει κρύο και έχει χιόνι. Στην Πάφο ο καιρός είναι καλύτερος: είναι πιο ζεστός.» → «Ποιο ταξίδι θέλετε; Γιατί;» → «Ωραία! Φεύγουμε στις οκτώ το πρωί από τις Φοινικούδες. Καλό ταξίδι!»",
```
Replace with:
```ts
          aiRole: "сотрудница турбюро. Обращается на «вы». Только настоящее время. По порядку: «Καλημέρα σας! Τι ψάχνετε;» → «Την Κυριακή έχουμε δύο ταξίδια: στην Πάφο και στο Τρόοδος.» → о цене: «Το ταξίδι στο Τρόοδος είναι πιο φτηνό: είκοσι ευρώ. Στην Πάφο κάνει τριάντα πέντε.» → о погоде: «Στο Τρόοδος κάνει κρύο και έχει χιόνι. Στην Πάφο ο καιρός είναι καλύτερος: είναι πιο ζεστός.» → «Λοιπόν, ποιο ταξίδι θέλετε;» → «Ωραία! Φεύγουμε στις οκτώ το πρωί από τις Φοινικούδες. Καλό ταξίδι!»",
```

### l18 «Катя заболела»

No change. Wednesday evening after a missed lesson and work «αύριο το βράδυ» (Thursday) agree with Katya's timetable; 38,5 as «τριάντα οκτώ και μισό» is right.

### l19 «Анна едет в Ларнаку»

**11. weak, `scenario` and `aiRole`.** Anna works in Larnaca until 16:30 on weekdays. On Friday evening she has just come from there, yet asks what the weather is like «εκεί», and uses today's weather to choose tomorrow's clothes. On Saturday morning, from Limassol, the same question is exactly what one asks, and the present tense is correct. Three words change in the role, two in the scenario. (Total 7808.)

Current:
```ts
          scenario: "Пятница, вечер. Звонит Анна: завтра она с сыном приедет к тебе в Ларнаку. Сейчас здесь ветер и двенадцать градусов. Вы собирались гулять у моря. Узнай, как и во сколько они приедут. Осложнение: сын немного простужен — предложи другой план, в тепле.",
```
Replace with:
```ts
          scenario: "Суббота, утро. Звонит Анна: сегодня она с сыном приедет к тебе в Ларнаку. Сейчас здесь ветер и двенадцать градусов. Вы собирались гулять у моря. Узнай, как и во сколько они приедут. Осложнение: сын немного простужен — предложи другой план, в тепле.",
```

Current:
```ts
          aiRole: "Άννα, подруга, живёт в Лимасоле с сыном. Обращается на «ты». Только настоящее время. По порядку: «Γεια σου! Αύριο έρχομαι στη Λάρνακα με τον γιο μου! Τι καιρό κάνει εκεί;» → «Τότε τι ρούχα χρειαζόμαστε;» → «Ο γιος μου είναι λίγο άρρωστος: τον πονάει ο λαιμός. Πάμε στη θάλασσα;» → на новый план: «Ναι, αυτό είναι καλύτερο!» → на вопрос, как и когда: «Με το αυτοκίνητο. Φτάνουμε στις έντεκα.» → «Τα λέμε αύριο!»",
```
Replace with:
```ts
          aiRole: "Άννα, подруга, живёт в Лимасоле с сыном. Обращается на «ты». Только настоящее время. По порядку: «Καλημέρα! Σήμερα έρχομαι στη Λάρνακα με τον γιο μου! Τι καιρό κάνει εκεί;» → «Τότε τι ρούχα χρειαζόμαστε;» → «Ο γιος μου είναι λίγο άρρωστος: τον πονάει ο λαιμός. Πάμε στη θάλασσα;» → на новый план: «Ναι, αυτό είναι καλύτερο!» → на вопрос, как и когда: «Με το αυτοκίνητο. Φτάνουμε στις έντεκα.» → «Τα λέμε στις έντεκα!»",
```

## Systemic observations

- **A goal is read as one turn.** Three of the eleven issues (l02, l04, l11) have the same cause: two sentences that belong to different turns are printed in one goal, and the AI's line between them loses its trigger. The AI follows a fixed order, so it cannot repair this.
- **Free numbers were not tested over their range.** l02 (ages) and l07 (degrees) work for the value the author had in mind and fail for others.
- **A complication should cost the learner a sentence.** In l06 the AI both creates and removes the obstacle. In the other fifteen scenes the learner has to do something about it.
- **Five of the sixteen scenes are phone calls** (l08, l09, l16, l18, l19). Voice mode suits the phone, and each call differs in partner and plot, so I ask for no change; but a sixth would be too many.
- **Echoes of earlier epochs, all acceptable:** «отвечает невпопад — спроси ещё раз» is used for the third time (e1-l12, e2-l04, e3-l04), once per epoch; l07 has the frame of e1-l08 (an older shopkeeper chats while selling bread, ending «Ορίστε το ψωμί σου!») with another person and topic; l16 has the mechanism of e2-l12 (you describe, he matches the wrong person); l11 mirrors e2-l04 (someone looks for Nikos at «Θάλασσα»), with the learner now the one who knows.
- **l09, noted without a fix.** «До остановки пятнадцать минут пешком» from home does not fit Pavel's flat, which is five minutes from «Θάλασσα», and the stop is opposite it (l03 model, l04 reading, l09 programme). The scenario does not say the learner is Pavel, and every replacement place I tried (park, supermarket, gym) is either untaught or closed on Sunday, so I leave it. If the owner wants the canon strict, the scene needs another reason for being late, not another distance.
- **l07, Russia.** The scene and the lesson's `write` task both assume the learner is from Russia; many Russian speakers in Cyprus are not. If the owner wants this neutral, change the lesson and the scene together («у тебя на родине»); χώρα is not taught until l17, so the Greek question would need πόλη or «εκεί».
- **Open fact for the owner, l06:** the Larnaca–Limassol fare is 4 € in the l06 write model and in this scene. Third-party guides give 5 € single since 1 April 2025 and a ride of about 1 h 10 to 1 h 30; I could not open the operator's own page. Both places must change together or not at all.
- **Outside this review's scope, found on the way:** τριών / τεσσάρων χρονών are taught nowhere, so a learner aged 23, 24, 33 or 34 cannot give their own age correctly after e1-l11; a `p` line in that lesson's grammar would be a safe edit. And Μακένζι is feminine in e2-l20 («στη Μακένζι») but neuter in e4-l04 («στο Μακένζι»).

Sources for the bus facts: [whatsincyprus.com](https://whatsincyprus.com/blog/larnaca-to-limassol/), [buscyprus.com](https://buscyprus.com/bus/larnaca-limassol), [cyprusbus.app](https://cyprusbus.app/routes/larnaca-limassol/), [rome2rio.com](https://www.rome2rio.com/Bus/Larnaca/Limassol), [index.cy](https://index.cy/articles/public-transport-in-cyprus-guide/).

## Recommended changes to docs/LESSON_PROMPT.md

Only what is new for epoch 3.

In «The closing role-play of a core or practice lesson»:

- **One goal, one turn.** If an AI line must come between two of the learner's sentences (the complication, a counter-question), the sentences go into separate goals, or the goal marks the turn («потом», «после его «Ωχ!»»). Read each goal aloud in one breath and check that the AI's next line still makes sense.
- **The complication costs the learner a sentence.** The AI states the obstacle and stops; the way out is in a goal, not in the same AI line (not «Όχι, αυτό πάει στο αεροδρόμιο. Το λεωφορείο για τη Λεμεσό φεύγει…»).
- **Test every free value over its whole range.** Where the learner invents a number, an age or a colour, try the smallest and the largest sensible value against the AI's reaction and against the forms taught (ages 3 and 4 need τριών, τεσσάρων; «κάνει ζέστη» fails at 3 degrees). If the range is not safe, the scenario gives the value.
- **Check a gap against what is on screen.** A goal that ends in `στη …` / `στον …` must be right for every word the scenario or the visible part of the role offers for it (στην κυρία, not στη κυρία).
- **Nobody asks what they knew an hour ago.** Check each question against where the character was that day (Anna is in Larnaca every weekday until 16:30). A present-tense question about the weather is about now, so the scene happens on the day of the plan.
- **No bare «Γιατί;» from a stranger who serves the learner.** The explanation is the learner's goal, not the clerk's question.
- **Durations and prices are facts too.** Before writing a ride time or a fare, search the epoch for the same route (car and bus between the same towns must not take the same time when a text says one is faster).
- **At most a third of an epoch's closing role-plays are phone calls.**

In «The people»:

- One-off names used in epoch 3: add **ο Ορέστης**, an old friend of Nikos from Nicosia, who looks for him at «Θάλασσα» on a Sunday morning (e3-l11).
- Άννα: comes to Larnaca by car with her son on a Saturday in December (e3-l19).
- Pavel's flat is five minutes on foot from the bus stop on Φοινικούδες (the stop is opposite «Θάλασσα»): a scene that makes him late needs another reason than the distance from home.

In «Open items» of `CLAUDE.md`: add the Larnaca–Limassol fare (texts: 4 €; guides: 5 € since April 2025) in e3-l06 (write model and role-play).

## Status: applied

- **Lessons:** all 17 field replacements applied as written, by a script that matched each «Current» block exactly once.
- **Spec:** the eight new rules are in «The closing role-play…» in `docs/LESSON_PROMPT.md` under «Turns and values».
- **«The people»:** Ορέστης, Anna's Saturday visit, the bus and car times to Limassol, and the five minutes from Pavel's flat to the stop.
- **`CLAUDE.md`:** the Larnaca–Limassol fare is added to the facts to confirm with the owner.
- **Not done:** l09 (fifteen minutes on foot) and l07 (the learner is assumed to be from Russia) are left as the reviewer left them; τριών / τεσσάρων χρονών in e1-l11 and the gender of Μακένζι (e2-l20 vs e4-l04) are outside this batch.
