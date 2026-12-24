# Epoch 2 (A1.2): review of the 16 closing role-plays («Разговор»)

Reviewer: independent, as a teacher of Modern Greek to Russian speakers and an Ελληνομάθεια A1/A2 oral examiner. Scope: the `speak` step that now ends e2-l01–l04, l06–l09, l11–l14, l16–l19, read against epochs 1–2, «The people», the spec section in `docs/LESSON_PROMPT.md` and `speakPrompt` in `src/program/aiPrompts.ts`. `npm run validate:program` passes (all 16 links fit). Every Greek token of the 16 steps was checked by script against the committed text of epochs 1–2 up to the lesson in question, then every phrase by hand.

## Verdict

Good work, releasable after two real fixes and a handful of small ones. The Greek is correct Standard Modern Greek throughout: I found no error of stress, article, case, agreement or register, and εσύ / εσείς is consistent inside every scene and right for the partner. The level control holds: every word the AI says and every word the learner needs is taught by that lesson. The only forms never printed before (τελειώνετε, τελειώνουμε in l01; πληρώνετε in l06, l09, l11) follow the -ω, -εις, -ει, -ουμε, -ετε, -ουν endings taught in e1-l06 and practised since (Μπορείτε, Τι θέλετε), and πληρώνουμε is typed in e2-l09. Facts match «The people» and epochs 3–5 (the gym hours in l16 are exactly those of «Ήλιος» in e3-l14; Sofia's Sundays in Limassol match e2-l09; Katya's free Sunday and "no fish" match).

What is wrong is scene logic, not language: two scenes where the prescribed learner line does not fit what the AI has just said, and eight where a question is artificial, a line has no trigger, or the scene repeats an earlier one.

### Top 5

1. **l17, trap.** The "mishearing" line «Αύριο; Αύριο δεν μπορείς, σωστά;» is a true statement, so the goal's «Όχι, μεθαύριο!» is the wrong answer to it (the right one is «Ναι, σωστά»). The complication does not work. A real mishearing is needed: «Αύριο; Ωραία! Τα λέμε αύριο!».
2. **l03, trap.** The scene opens "Вечер, ты приезжаешь", and then the hostess asks «Και το βράδυ; Τι ώρα έρχεστε;». It is the evening and the learner has just arrived: nobody can tell which evening is meant. It must be «αύριο το βράδυ», in the line and in the goal.
3. **l17, weak.** Partner and skeleton repeat epoch 1's closing role-play of e1-l18 «Планы с Йоргосом»: Giorgos, plans for tomorrow, the cinema, «Και μετά πάμε για φαγητό;». Give the call to Αντρέας, who has not been a partner in epoch 2.
4. **l14 and l09, weak: questions nobody would ask.** In l14 the learner stands inside the flat moving furniture and asks «Πόσα δωμάτια έχει το διαμέρισμά σας;» (and the answer is a lasting fact about Kostas and Rena's flat that is not in «The people»). In l09 the learner asks a fishmonger whether *he* likes small fish. Both exist only to fit a question or the lesson's grammar in; both have a natural replacement inside the level.
5. **l04, weak.** The scene is close to a quiz on the lesson's own reading: «Την Κυριακή ο Νίκος δεν δουλεύει» and «Ο Νίκος τελειώνει στις τέσσερις» are printed (and typed) in «Один день Никоса» two steps earlier, and the learner is sent to ask exactly that. Asking about Saturday instead makes the question real (the answer is first given in e2-l16).

### Counts

| Severity | Count |
| --- | --- |
| error (wrong Greek, wrong fact, untaught language) | 0 |
| trap (the learner following the goals is led into a wrong or impossible answer) | 2 |
| weak (works, but artificial, untriggered, or a repeat) | 8 |
| nit | 14 |

Changes are proposed for l01, l03, l04, l06, l08, l09, l11, l14, l17, l18, l19. No change for l02, l07, l12, l13, l16.

### The points the author flagged

| Point | Ruling |
| --- | --- |
| l01 «Τι ώρα τελειώνετε;» for closing time | Acceptable. A Greek says «Τι ώρα κλείνετε;» or «Μέχρι τι ώρα είστε ανοιχτά;», but neither κλείνω nor ανοιχτός is taught anywhere in epochs 1–2, and «Τι ώρα τελειώνετε;» is what one really says to people at work. Keep. |
| l01 «Μπορούμε σήμερα το βράδυ;» for a booking | Acceptable. It is elliptical, but after «Είμαστε τρεις» on the phone to a taverna it is understood, the lesson's own dialogue uses «Μπορείς σήμερα το απόγευμα;» the same way, and e2-l14 has Pavel say «Μπορούμε σήμερα το απόγευμα;» to the agent. The natural line needs τραπέζι, which comes in l11. Keep. |
| l06 «Δεν έχουμε κρέας!» for "we had no meat" | Acceptable as a present-tense workaround for «Δεν πήραμε κρέας»; said at the table over the bill it reads as "there is no meat on our table". It sounds more natural with what *is* on the table after it: «Έχουμε μόνο ψάρι, σαλάτες και κρασί» (μόνο: e1-l18, l19). Added to the goal below. |
| l09 generic singular «το μεγάλο ψάρι / το μικρό», «ένα κιλό ψάρι, το μικρό» | Acceptable. Fish as a mass noun in the singular is real market Greek («μικρό ψάρι για τηγάνι», «δύο κιλά ψάρι»), and the plural would need neuter plural adjectives, which are l12. «Ένα κιλό μικρό ψάρι» is smoother than «ένα κιλό ψάρι, το μικρό»; the new goal leaves the word order to the learner. |
| l13 «Και εκεί δεν είναι…» | Correct colloquial Greek for "not there either" (και + negation, as in «κι εγώ δεν ξέρω»); «Ούτε εκεί» is the textbook form but ούτε is not taught. Keep. |
| l14 «Και τώρα πού;» | Understandable; «Τότε πού;» is the more natural reaction, and τότε is taught (e1-l09, e2-l06, l07). Changed below together with the other l14 fix. |
| l16 «Από τι ώρα είστε εδώ το πρωί;» | Acceptable workaround for «Τι ώρα ανοίγετε;» (untaught). The answer «είμαστε εδώ από τις έξι το πρωί» is what staff say. Keep; revisit when ανοίγω / ανοιχτός is taught. |
| l12 «Είστε με φίλους;» | Acceptable. «Σας περιμένουν;» is what a waiter says, but περιμένουν in that sense plus the clitic is harder than the scene needs. Keep. |
| l03 «Πίνουμε καφέ στις έξι;» | Good, natural Greek: the present as a proposal is exactly how it is said. Keep. |
| τελειώνετε, τελειώνουμε, πληρώνετε | Derivable from the paradigm of e1-l06; fine. |
| l04 «Αύριο έρχεται στις οκτώ» against «works 7:45–16:00» | The role-play is right and «The people» should change. The reading of e2-l04 («Στις οκτώ παρά τέταρτο φεύγουν μαζί») is taught text with a typed answer (`Ο Νίκος φεύγει από το σπίτι στις οκτώ παρά τέταρτο.`); epochs 3–5 never print a start time for Nikos, and e3 only says he walks ten minutes. Change «The people» to: "leaves home at 7:45 with his daughter, at «Θάλασσα» from about 8:00, works until 16:00", and the daughter's school to "from about 8:00 to 14:00". |

## Issues per lesson

### e2-l01 «Столик на вечер»

Level, Greek, facts, register: clean. The mishearing of the hour is clear and correctable; the scene ends with «Τα λέμε το βράδυ!».

- **nit.** Goals 1 and 3 are whole sentences to read aloud, against the spec («the Greek opening the learner needs, not the whole sentence»). Goal 3 may stay whole: τελειώνετε is a form the learner has never seen. Goal 1 can be an opening, since the scenario already says "вы втроём" and "сегодня вечером".

Current:
```ts
          goals: [
            "Сказать, чего вы хотите: Καλησπέρα σας! Είμαστε τρεις. Μπορούμε σήμερα το βράδυ;",
            "Назвать время и поправить его: Στις … και μισή / παρά τέταρτο. Όχι, στις …!",
            "Спросить, до скольки они работают: Τι ώρα τελειώνετε;",
          ],
```
Replace with:
```ts
          goals: [
            "Сказать, сколько вас и на когда: Καλησπέρα σας! Είμαστε … Μπορούμε σήμερα …;",
            "Назвать время и поправить его: Στις … και μισή / παρά τέταρτο. Όχι, στις …!",
            "Спросить, до скольки они работают: Τι ώρα τελειώνετε;",
          ],
```

Drift: the model has to invent the wrong hour. «с другим часом» is enough; it will keep «και μισή» because the line template is «Στις …;».

### e2-l02 «Час русского с Софией»

No change. «Θέλω να μιλάμε…» rests on θέλω να from e1-l18; «Την Κυριακή είμαστε πάντα στη Λεμεσό» matches e2-l09; the mother from Russia matches «The people». The self-cancelled first offer is a good, different complication. Both questions («Πότε δουλεύεις;», «Εσύ πότε μπορείς;») have goals, and the learner's question has its answer.

### e2-l03 «Комната в горной деревне»

- **trap.** «Και το βράδυ; Τι ώρα έρχεστε;» after a scenario that begins "Вечер, ты приезжаешь": the learner is already there, in the evening. Make it tomorrow evening in the line and in goal 3 (αύριο: e1-l18).
- **weak.** After «Μπορείτε στις επτά;» the role has no line that settles the coffee: the hostess jumps to the evening whatever the learner answers, and a learner who proposes another time gets no reaction. One word («Εντάξει.») closes the branch.

Current:
```ts
aiRole: "пожилая хозяйка гостевого дома в деревне. Обращается на «вы». Только настоящее время. По порядку: «Καλησπέρα σας! Τι ώρα ξυπνάτε το πρωί;» → «Εγώ ξυπνάω στις πέντε. Πίνουμε καφέ στις έξι;» → на просьбу попозже: «Φεύγω στις επτά και μισή. Μπορείτε στις επτά;» → «Και το βράδυ; Τι ώρα έρχεστε;» → на вопрос, когда она ложится: «Νωρίς, στις εννιά. Δεν πειράζει: ορίστε το κλειδί σας.» → «Καληνύχτα σας!»",
```
Replace with:
```ts
aiRole: "пожилая хозяйка гостевого дома в деревне. Обращается на «вы». Только настоящее время. По порядку: «Καλησπέρα σας! Τι ώρα ξυπνάτε το πρωί;» → «Εγώ ξυπνάω στις πέντε. Πίνουμε καφέ στις έξι;» → на просьбу попозже: «Φεύγω στις επτά και μισή. Μπορείτε στις επτά;» → когда время названо: «Εντάξει. Και αύριο το βράδυ; Τι ώρα έρχεστε;» → на вопрос, когда она ложится: «Νωρίς, στις εννιά. Δεν πειράζει: ορίστε το κλειδί σας.» → «Καληνύχτα σας!»",
```

Current:
```ts
          goals: [
            "Сказать, когда встаёшь: Συνήθως ξυπνάω στις …",
            "Попросить кофе попозже: Συγγνώμη, στις έξι κοιμάμαι! Μπορείτε στις …;",
            "Сказать, когда придёшь вечером, и спросить её: Έρχομαι αργά, στις … Εσείς τι ώρα κοιμάστε;",
          ],
```
Replace with:
```ts
          goals: [
            "Сказать, когда встаёшь: Συνήθως ξυπνάω στις …",
            "Попросить кофе попозже: Συγγνώμη, στις έξι κοιμάμαι! Μπορείτε στις …;",
            "Сказать, когда придёшь завтра вечером, и спросить её: Αύριο έρχομαι αργά, στις … Εσείς τι ώρα κοιμάστε;",
          ],
```

Everything else is good: the "too early" complication is reactable with «Μπορείτε στις …;», and «Δεν πειράζει: ορίστε το κλειδί σας» is a neat, logical ending.

### e2-l04 «Где Никос?»

- **weak.** Close to a quiz on the lesson's reading (see Top 5). «Την Κυριακή δεν δουλεύει ποτέ» repeats a sentence the learner has just read and typed. Saturday is a real question: the reading does not say, and e2-l16 and l20 later confirm «Το Σάββατο … μέχρι τις τέσσερις». The off-the-point answer stays as it is: it is the only complication of that type in the epoch and it is reactable.
- **nit (no change).** Goals 1 and 2 are whole sentences, and `aiRole` quotes the learner's line («на «Πού είναι ο Νίκος;»»). Acceptable in a practice lesson at this point of the course.
- **Fact:** «Αύριο έρχεται στις οκτώ» is consistent with the reading; fix «The people» (see the table above).

Current:
```ts
scenario: "Будний день, пять вечера. Ты заходишь в «Талассу» к Никосу, но там только новая официантка. Узнай, где он, когда придёт завтра и работает ли в воскресенье. Вы на «вы». Осложнение: на один вопрос она отвечает невпопад — спроси ещё раз.",
```
Replace with:
```ts
scenario: "Будний день, пять вечера. Ты заходишь в «Талассу» к Никосу, но там только новая официантка. Узнай, где он, когда придёт завтра и работает ли в субботу. Вы на «вы». Осложнение: на один вопрос она отвечает невпопад — спроси ещё раз.",
```

Current:
```ts
aiRole: "новая официантка в кафе «Θάλασσα». Обращается на «вы». Только настоящее время. По порядку: «Καλησπέρα σας! Τι θέλετε;» → на «Πού είναι ο Νίκος;»: «Δεν είναι εδώ. Είναι στο σπίτι με την κόρη του.» → на вопрос о завтра сначала невпопад: «Τελειώνει στις τέσσερις.», потом: «Α, συγγνώμη! Αύριο έρχεται στις οκτώ.» → о воскресенье: «Όχι, την Κυριακή δεν δουλεύει ποτέ.» → «Εσείς τι ώρα έρχεστε αύριο;» → «Εντάξει. Γεια σας!»",
```
Replace with:
```ts
aiRole: "новая официантка в кафе «Θάλασσα». Обращается на «вы». Только настоящее время. По порядку: «Καλησπέρα σας! Τι θέλετε;» → на «Πού είναι ο Νίκος;»: «Δεν είναι εδώ. Είναι στο σπίτι με την κόρη του.» → на вопрос о завтра сначала невпопад: «Τελειώνει στις τέσσερις.», потом: «Α, συγγνώμη! Αύριο έρχεται στις οκτώ.» → о субботе: «Ναι, το Σάββατο δουλεύει πάντα μέχρι τις τέσσερις.» → «Εσείς τι ώρα έρχεστε αύριο;» → «Εντάξει. Γεια σας!»",
```

Current:
```ts
          goals: [
            "Спросить о Никосе: Πού είναι ο Νίκος; Τι ώρα έρχεται αύριο;",
            "Переспросить: Συγγνώμη, τι ώρα έρχεται;",
            "Спросить о воскресенье: Δουλεύει την …;",
            "Сказать, когда зайдёшь: Αύριο έρχομαι στις …",
          ],
```
Replace with:
```ts
          goals: [
            "Спросить о Никосе: Πού είναι ο Νίκος; Τι ώρα έρχεται αύριο;",
            "Переспросить: Συγγνώμη, τι ώρα έρχεται;",
            "Спросить о субботе: Δουλεύει το …;",
            "Сказать, когда зайдёшь: Αύριο έρχομαι στις …",
          ],
```

### e2-l06 «Счёт в таверне»

The arithmetic is right (90 + 25 + 50 + 20 = 185; 165 without the meat), all numbers are taught, λογαριασμός and «Τον λογαριασμό, παρακαλώ» are from e1-l05, κρέας and νόστιμο from e1-l09. A wrong item on the bill is a good complication of a new type.

- **weak.** The waiter opens with a question («Είναι νόστιμο το φαγητό;») that no goal answers: the first thing the learner hears is a line they were not prepared for, and the first goal tells them to say something else.
- **nit.** «Δεν έχουμε κρέας!» (see the table): add what is on the table.

Current:
```ts
          goals: [
            "Попросить счёт: Τον λογαριασμό, παρακαλώ.",
            "Спросить цены: Πόσο κάνει το ψάρι; Πόσο κάνουν …;",
            "Заметить лишнее: Συγγνώμη, κρέας; Δεν έχουμε κρέας!",
            "Заплатить: Πληρώνω με …",
          ],
```
Replace with:
```ts
          goals: [
            "Ответить и попросить счёт: Ναι, πολύ! Τον λογαριασμό, παρακαλώ.",
            "Спросить цены: Πόσο κάνει το ψάρι; Πόσο κάνουν …;",
            "Заметить лишнее: Συγγνώμη, κρέας; Δεν έχουμε κρέας! Έχουμε μόνο …",
            "Заплатить: Πληρώνω με …",
          ],
```

Drift: four prices in one line is the hardest listening of the 16. «числа называет медленно» is the right brake; keep it.

### e2-l07 «Элени в супермаркете»

No change. «Η τσάντα μου είναι μικρή» is a natural way round the untaught "heavy". Quantities follow the lesson's rule (έξι μπουκάλια νερό, δύο κιλά πατάτες).

- **nit.** «δύο κιλά πατάτες και έξι αβγά» is word for word Maria's line in the lesson's dialogue, and «Τίποτα άλλο;», «Το μικρό … ή το μεγάλο;» come from it too. Another partner makes it legal under the spec, but it is the closest of the 16 to its own dialogue.
- **nit.** The small bag is the device of epoch 1's e1-l19 («η τσάντα μας είναι πολύ μικρή»).

### e2-l08 «Туристка на Финикудес»

- **nit.** The scenario says the tourist asks what is good in Larnaca; her first line asks whether the learner likes Larnaca. The learner prepares for the wrong question.
- **nit (no change).** The last third (good ice cream at «Θάλασσα», music in the evening) is the end of the lesson's own dialogue with another partner.

Current:
```ts
scenario: "Вечер, набережная Финикудес. Туристка из Афин спрашивает, что хорошего в Ларнаке. Посоветуй сначала пляж, потом то, что нравится тебе вечером; в «Талассе» хорошее мороженое и вечером музыка. Вы на «вы». Осложнение: первый совет ей не подходит.",
```
Replace with:
```ts
scenario: "Вечер, набережная Финикудес. С тобой заговаривает туристка из Афин: нравится ли тебе Ларнака и что здесь хорошего. Посоветуй сначала пляж, потом то, что нравится тебе вечером; в «Талассе» хорошее мороженое и вечером музыка. Вы на «вы». Осложнение: первый совет ей не подходит.",
```

«Εμένα μου αρέσει πολύ» is correct emphatic Greek; the learner has met Εμένα only on its own, which is enough to understand it.

### e2-l09 «В рыбной лавке»

- **weak.** «Спроси продавца, нравится ли ему мелкая рыба» — nobody asks a fishmonger that; it is there to practise αρέσει. Turned round it is natural: the seller recommends («Σας αρέσει το μικρό ψάρι; Είναι πολύ νόστιμο.») and the learner answers with μου αρέσει / δεν μου αρέσει, which is the production the lesson wants anyway. The learner still asks two questions (the price, the total).
- **nit.** Third scene of the epoch that ends «Πληρώνετε με κάρτα;» (l06, l09, l11). Harmless, but in l11 it could go.

Current:
```ts
scenario: "Суббота, рыбная лавка у порта: вечером у тебя гости. Узнай цены, спроси продавца, нравится ли ему мелкая рыба, выбери и заплати. Вы на «вы». Осложнение: он неправильно расслышал, сколько тебе нужно, — поправь.",
```
Replace with:
```ts
scenario: "Суббота, рыбная лавка у порта: вечером у тебя гости. Узнай цены, ответь продавцу, нравится ли тебе мелкая рыба, выбери и заплати. Вы на «вы». Осложнение: он неправильно расслышал, сколько тебе нужно, — поправь.",
```

Current:
```ts
aiRole: "продавец рыбы у порта. Обращается на «вы». Только настоящее время; сумму считает сам. По порядку: «Καλημέρα σας! Τι θέλετε;» → о ценах: «Το μεγάλο ψάρι κάνει είκοσι ευρώ το κιλό, το μικρό δώδεκα.» → на вопрос, нравится ли ему мелкая: «Ναι, μου αρέσει πολύ: είναι πολύ νόστιμο.» → переспрашивает с другим количеством: «… κιλά;» → на «Πόσο κάνει;» называет сумму → «Πληρώνετε με κάρτα;» → «Ορίστε. Γεια σας!»",
```
Replace with:
```ts
aiRole: "продавец рыбы у порта. Обращается на «вы». Только настоящее время; сумму считает сам. По порядку: «Καλημέρα σας! Τι θέλετε;» → о ценах: «Το μεγάλο ψάρι κάνει είκοσι ευρώ το κιλό, το μικρό δώδεκα.» → «Σας αρέσει το μικρό ψάρι; Είναι πολύ νόστιμο.» → переспрашивает с другим количеством: «… κιλά;» → на «Πόσο κάνει;» называет сумму → «Πληρώνετε με κάρτα;» → «Ορίστε. Γεια σας!»",
```

Current:
```ts
          goals: [
            "Спросить цену: Πόσο κάνει το ψάρι;",
            "Спросить его: Σας αρέσει το μικρό ψάρι;",
            "Купить и поправить его: Μισό κιλό / Ένα κιλό ψάρι, το … Όχι, …!",
            "Узнать сумму и заплатить: Πόσο κάνει; Πληρώνω με …",
          ],
```
Replace with:
```ts
          goals: [
            "Спросить цену: Πόσο κάνει το ψάρι;",
            "Ответить ему: Ναι, μου αρέσει … / Όχι, δεν μου αρέσει …",
            "Купить и поправить его: Μισό κιλό / Ένα κιλό … ψάρι. Όχι, …!",
            "Узнать сумму и заплатить: Πόσο κάνει; Πληρώνω με …",
          ],
```

Drift: the total is the one free line of the scene. All possible totals (6, 10, 12, 20 €) are taught numbers, and «сумму считает сам» covers it. The template «… κιλά;» forces a plural, so the wrong quantity is always two or more: good.

### e2-l11 «Диван для гостиной»

- **weak.** The learner wants a *new* sofa and goes to a second-hand furniture shop, where the seller then has a new one. Make it a furniture shop with both.
- **nit.** The seller offers the table, the learner asks whether it is new, and then nothing: no goal decides about the table.

Current:
```ts
scenario: "Тебе нужен маленький новый диван в гостиную и стол. Ты в магазине подержанной мебели: узнай, что есть и сколько стоит, и выбери. Вы на «вы». Осложнение: именно такого дивана нет — выбирай.",
```
Replace with:
```ts
scenario: "Тебе нужен маленький новый диван в гостиную и стол. Ты в мебельном магазине, там и новая, и старая мебель: узнай, что есть и сколько стоит, и выбери. Вы на «вы». Осложнение: именно такого дивана нет — выбирай.",
```

Current:
```ts
aiRole: "продавец в магазине подержанной мебели. Обращается на «вы». Только настоящее время; о цвете и доставке не говорит. По порядку: «Καλημέρα σας! Τι θέλετε;» → «Έχουμε έναν μικρό καναπέ, αλλά είναι πολύ παλιός. Ο καινούριος καναπές είναι μεγάλος.» → о ценах: «Ο παλιός κάνει ογδόντα ευρώ, ο καινούριος τριακόσια.» → «Έχουμε και ένα ωραίο μικρό τραπέζι με δύο καρέκλες: εξήντα ευρώ.» → на вопрос, новый ли стол: «Όχι, είναι παλιό, αλλά πολύ καλό.» → «Πληρώνετε με κάρτα;» → «Ευχαριστώ! Γεια σας!»",
```
Replace with:
```ts
aiRole: "продавец в мебельном магазине. Обращается на «вы». Только настоящее время; о цвете и доставке не говорит. По порядку: «Καλημέρα σας! Τι θέλετε;» → «Έχουμε έναν μικρό καναπέ, αλλά είναι πολύ παλιός. Ο καινούριος καναπές είναι μεγάλος.» → о ценах: «Ο παλιός κάνει ογδόντα ευρώ, ο καινούριος τριακόσια.» → «Έχουμε και ένα ωραίο μικρό τραπέζι με δύο καρέκλες: εξήντα ευρώ.» → на вопрос, новый ли стол: «Όχι, είναι παλιό, αλλά πολύ καλό.» → «Πληρώνετε με κάρτα;» → «Ευχαριστώ! Γεια σας!»",
```

Current:
```ts
          goals: [
            "Сказать, что ищешь: Θέλω έναν … καναπέ για το σαλόνι.",
            "Спросить цены и выбрать: Πόσο κάνει ο …; Παίρνω τον …",
            "Спросить про стол: Το τραπέζι είναι καινούριο;",
          ],
```
Replace with:
```ts
          goals: [
            "Сказать, что ищешь: Θέλω έναν … καναπέ για το σαλόνι.",
            "Спросить цены и выбрать: Πόσο κάνει ο …; Παίρνω τον …",
            "Спросить про стол и решить: Το τραπέζι είναι καινούριο; Παίρνω και …",
          ],
```

The Greek is exactly the lesson's grammar (έναν μικρό καναπέ / ο παλιός / τον καινούριο), and "the thing you want does not exist, choose" is a good complication.

### e2-l12 «Где мои друзья?»

No change. The couple is the mirror image of Kostas and Rena in the dialogue (he short and blond, she tall and dark), so every adjective has to be re-gendered: well designed. The waiter's wrong guess is half right, which makes the correction («Όχι, δεν έχουν παιδιά!») meaningful. άντρας and γυναίκα are from e1-l13.

- **nit.** «Εκεί, στο μεγάλο τραπέζι.» leans on pointing; «στο μεγάλο τραπέζι» carries it, so it passes.

### e2-l13 «Где мои очки?»

No change. γυαλιά, κλειδιά are from e1-l16; all six prepositions are this lesson's. "Not where you say" is a good complication, and the drawer is a pleasant ending.

- **nit.** Goal 1 ends «Είναι …;» and it is not obvious what goes there (στην καφετέρια).
- **nit.** «Μέχρι τι ώρα είσαι εκεί;» asks what Pavel knows (four o'clock, e2-l04). Fine for a learner who plays themself.
- Not a copy of e1-l16 «Забытая сумка» (also a lost thing in a café), because the language is different; but it is the second lost-property scene in a café.

### e2-l14 «Куда поставить стол?»

- **weak.** «Πόσα δωμάτια έχει το διαμέρισμά σας;» is asked by someone standing in the flat, and «Τρία: το σαλόνι και δύο κρεβατοκάμαρες» is a lasting fact that «The people» does not have. A helper who has just put the table where Rena did not want it asks when she is back: «Τι ώρα έρχεται η Ρένα;».
- **nit.** «Και τώρα πού;» → «Τότε πού;».

Current:
```ts
aiRole: "Κώστας, новый сосед; его жена — Ρένα. Обращается на «ты». Только настоящее время. По порядку: «Πού θέλει η Ρένα τον καναπέ;» → «Και το μεγάλο τραπέζι;» → «Στην κουζίνα; Όχι, η κουζίνα είναι πολύ μικρή! Και τώρα πού;» → «Ωραία. Και τα λουλούδια;» → на вопрос о комнатах: «Τρία: το σαλόνι και δύο κρεβατοκάμαρες.» → «Ευχαριστώ πολύ! Θέλεις έναν καφέ;»",
```
Replace with:
```ts
aiRole: "Κώστας, новый сосед; его жена — Ρένα. Обращается на «ты». Только настоящее время. По порядку: «Πού θέλει η Ρένα τον καναπέ;» → «Και το μεγάλο τραπέζι;» → «Στην κουζίνα; Όχι, η κουζίνα είναι πολύ μικρή! Τότε πού;» → «Ωραία. Και τα λουλούδια;» → на вопрос, когда придёт Рена: «Στις έξι.» → «Ευχαριστώ πολύ! Θέλεις έναν καφέ;»",
```

Current:
```ts
          goals: [
            "Сказать, куда диван и стол: Στο σαλόνι, μπροστά … Στην κουζίνα, δίπλα …",
            "Предложить столу другое место: Στο σαλόνι, δίπλα … / πίσω από …",
            "Сказать про цветы и спросить: Στο μπαλκόνι. Πόσα δωμάτια έχει το διαμέρισμά σας;",
          ],
```
Replace with:
```ts
          goals: [
            "Сказать, куда диван и стол: Στο σαλόνι, μπροστά … Στην κουζίνα, δίπλα …",
            "Предложить столу другое место: Στο σαλόνι, δίπλα … / πίσω από …",
            "Сказать про цветы и спросить, когда придёт Рена: Στο μπαλκόνι. Τι ώρα έρχεται …;",
          ],
```

The scenario carries three facts in the order they are needed; that is the right way to do a voice-only scene with objects.

### e2-l16 «Записываешься в спортзал»

No change. θα έρχομαι for a repeated future action is the one place where θα + present is also what the real exam wants. The hours equal those of «Ήλιος» in e3-l14 (Mon–Fri from 6, Saturday from 8, Sunday closed), so the scene quietly prepares that reading. «Από τι ώρα είστε εδώ το πρωί;»: see the table.

### e2-l17 «Йоргос зовёт в кино»

- **trap.** The mishearing line is true (see Top 5).
- **weak.** Repeat of e1-l18's role-play (see Top 5). Αντρέας is a neighbour the learner knows (e1-l19), works in a bank and is home by five (e2-l03), so an evening film fits.

Current:
```ts
title: "Йоргос зовёт в кино",
```
Replace with:
```ts
title: "Андреас зовёт в кино",
```

Current:
```ts
scenario: "Тебе звонит Йоргос и зовёт в кино завтра вечером. Завтра ты не можешь: объясни почему и предложи послезавтра. Узнай, во сколько фильм. Осложнение: он не расслышал день — поправь.",
```
Replace with:
```ts
scenario: "Тебе звонит сосед Андреас и зовёт в кино завтра вечером. Завтра ты не можешь: объясни почему и предложи послезавтра. Узнай, во сколько фильм. Осложнение: он не расслышал день — поправь.",
```

Current:
```ts
aiRole: "Γιώργος, приятель, друг Никоса. Обращается на «ты». Только настоящее время. По порядку: «Γεια σου! Πάμε στο σινεμά αύριο το βράδυ; Έχει μια καλή ταινία.» → не расслышал: «Αύριο; Αύριο δεν μπορείς, σωστά;» → «Α, μεθαύριο! Βέβαια, γιατί όχι!» → на «Τι ώρα;»: «Η ταινία είναι στις οκτώ.» → «Και μετά πάμε για φαγητό;» → «Έγινε! Τα λέμε μεθαύριο!»",
```
Replace with:
```ts
aiRole: "Αντρέας, сосед, муж Софии. Обращается на «ты». Только настоящее время. По порядку: «Γεια σου! Πάμε στο σινεμά αύριο το βράδυ; Έχει μια καλή ταινία.» → не расслышал день: «Αύριο; Ωραία! Τα λέμε αύριο!» → после поправки: «Α, μεθαύριο! Βέβαια, γιατί όχι!» → на «Τι ώρα;»: «Η ταινία είναι στις οκτώ.» → «Και μετά πάμε για φαγητό;» → «Έγινε! Τα λέμε μεθαύριο!»",
```

The goals stay. All three answers to «Και μετά πάμε για φαγητό;» end with «Έγινε! Τα λέμε μεθαύριο!», so every branch closes. No gendered adjective is needed (the refusal uses έχω μάθημα / δουλεύω, not κουρασμένος): right for a learner of either sex.

### e2-l18 «Новые соседи в гостях»

- **weak.** «Ευχαριστώ! Η σαλάτα είναι πολύ νόστιμη.» comes in the order before the learner has offered anything; said "по порядку" it answers «Καθίστε …» and makes goal 3 («Πάρτε …») pointless. It needs its trigger.

Current:
```ts
aiRole: "Ρένα, новая соседка, пришла с мужем Костасом; говорит за двоих, ученику — «ты». Только настоящее время. По порядку: «Γεια σου! Εδώ είμαστε!» → «Καλώς σε βρήκαμε! Συγγνώμη, δεν έχουμε δώρο: τα μαγαζιά είναι κλειστά σήμερα!» → «Τι ωραίο σπίτι! Πού καθόμαστε;» → «Ευχαριστώ! Η σαλάτα είναι πολύ νόστιμη.» → на вопрос, что налить: «Λίγο κρασί, ευχαριστώ.» → на тост: «Στην υγειά μας!»",
```
Replace with:
```ts
aiRole: "Ρένα, новая соседка, пришла с мужем Костасом; говорит за двоих, ученику — «ты». Только настоящее время. По порядку: «Γεια σου! Εδώ είμαστε!» → «Καλώς σε βρήκαμε! Συγγνώμη, δεν έχουμε δώρο: τα μαγαζιά είναι κλειστά σήμερα!» → «Τι ωραίο σπίτι! Πού καθόμαστε;» → на угощение: «Ευχαριστώ! Η σαλάτα είναι πολύ νόστιμη.» → на вопрос, что налить: «Λίγο κρασί, ευχαριστώ.» → на тост: «Στην υγειά μας!»",
```

Everything else is right: Rena answers «Καλώς σε βρήκαμε!» and speaks εσύ while the learner must use the plural imperatives to two people, which is the lesson's typical mistake turned into the task. "Shops are closed on Saturday afternoon" is the Cyprus fact the course teaches. The situation is the lesson's dialogue with other guests and no present; acceptable.

### e2-l19 «Позови Катю к Анне»

The best-placed scene of the 16: it continues the lesson's listening text (Anna's call) with a new partner instead of copying it. Facts hold (Katya is free on Sunday, does not eat fish, κουρασμένη is feminine).

- **nit.** Goal 1 «η Άννα θα έχει …» does not tell the learner what is missing. The phrase from the listening text is «φίλους για φαγητό».

Current:
```ts
          goals: [
            "Позвать и назвать время: Την Κυριακή η Άννα θα έχει … Έλα κι εσύ! Στις …",
            "Уговорить: Έλα! Θα έχει και …",
            "Договориться, что принести: Φέρνουμε … Παίρνεις εσύ το γλυκό;",
          ],
```
Replace with:
```ts
          goals: [
            "Позвать и назвать время: Την Κυριακή η Άννα θα έχει φίλους για … Έλα κι εσύ! Στις …",
            "Уговорить: Έλα! Θα έχει και …",
            "Договориться, что принести: Φέρνουμε … Παίρνεις εσύ το γλυκό;",
          ],
```

## Systemic observations

- **Level control works.** A closed list of lines after «По порядку:» plus explicit "does not ask about X" is enough; I see no line where a voice model is invited to improvise beyond numbers and the learner's own words. The free spots are: the wrong hour (l01), the echo of the learner's day and time (l02), the wrong quantity and the total (l09). All are numbers or repetitions.
- **Where a model will drift.** (1) Conditional lines («на вопрос …») when the learner forgets to ask: the prompt says "in that order", so the model will either wait or say the answer unasked. Not harmful. (2) The A1 help rule ("say the Greek phrase I need, then its meaning in Russian") is the main door to off-list Greek; it is needed, leave it. (3) Lines that must come only after a learner action and are not marked so (l18 before this fix).
- **Goals as sentences.** About a third of the goals give the whole sentence (l01, l02, l04, l17). At A1.2, five lessons after zero, that is defensible, but the spec says openings. Either relax the spec for lessons 1–5 of an epoch or cut them.
- **Variety.** Partners: tavern owner, Sofia, guesthouse hostess, waitress, waiter, Eleni, tourist, fishmonger, furniture seller, waiter, Nikos, Kostas, gym clerk, Giorgos (Andreas after the fix), Rena, Katya. Five phone calls, four shops or bills, eight εσείς scenes. Complications: three mishearings (l01 hour, l09 quantity, l17 day), none alike, well under the limit of half; the rest are all different. Three scenes end «Πληρώνετε με κάρτα;».
- **Repeats across epochs.** The spec forbids copying the lesson's dialogue and the epoch's task role-plays, but says nothing about the closing role-plays of earlier epochs. l17 repeated e1-l18; l07 reuses e1-l19's small bag; l13 is a second lost-property call to a café after e1-l16.
- **Russian.** Natural, «ты» throughout, no gendered form addressed to the learner. «Вы на «вы».» is clear but reads oddly nine times; «С ним / с ней на «вы».» would be better Russian. Not worth sixteen edits.
- **Workarounds to retire later.** «Τι ώρα τελειώνετε;» (l01) and «Από τι ώρα είστε εδώ;» (l16) stand in for κλείνω / ανοίγω / ανοιχτός; «Δεν έχουμε κρέας» (l06) for the aorist. When those are taught, later role-plays should use the real phrases.

## Recommended changes to the spec («The closing role-play…» in `docs/LESSON_PROMPT.md`)

1. **A mishearing must be false.** Add to «One small complication»: "the AI's mistaken line states something wrong, so that the learner's «Όχι, …» is the true answer; a line that ends in «…, σωστά;» and is correct is not a complication."
2. **Check the clock of the scene.** Add to «Voice only» or as its own bullet: "the scenario fixes the time of day; every το πρωί / το βράδυ / αύριο in the lines is read against it."
3. **Questions go both ways.** Extend «Every line has its trigger»: "a question the AI asks, the first line included, needs a goal that answers it."
4. **Reactive lines are marked.** "A line that only makes sense after something the learner does (an offer, a correction, a seat) is introduced by its trigger («на угощение:»), never left bare in the sequence."
5. **The learner's question is a real one.** Extend «A situation, not a quiz»: "the learner does not ask what they can see in the scene or what the lesson's text has just told them."
6. **Not a copy, across epochs.** Extend «Not a copy»: "nor of a closing role-play of an earlier epoch: not the same partner with the same topic. List the earlier titles before writing."
7. **Facts.** "A line that states a new lasting fact about a person from «The people» (the rooms of a flat, opening hours of a named place) is either taken from a later epoch's text or added to «The people»."
8. **«The people», Νίκος:** replace "works 7:45–16:00" with "leaves home at 7:45 with his daughter, at «Θάλασσα» from about 8:00, works until 16:00", and the school hours with "about 8:00–14:00".
9. Point the last bullet («Reviewed like an epoch») at this review as well.

## Status: applied

- **Lessons:** all 21 field replacements applied as written, by a script that matched each «Current» block exactly once (both traps, the eight weak points and the nits that came with a replacement).
- **«The people»:** Nikos leaves home at 7:45 and is at «Θάλασσα» from about 8:00 until 16:00, Saturdays included.
- **Spec:** the scene-logic rules are in «The closing role-play…» in `docs/LESSON_PROMPT.md`.
- **Not done:** turning the remaining whole-sentence goals into openings; varying the three scenes that end «Πληρώνετε με κάρτα;»; a live run in voice mode.
