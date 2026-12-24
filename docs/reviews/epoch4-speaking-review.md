# Epoch 4 (A1.4): review of the 15 closing role-plays («Разговор»)

Scope: the last `speak` step of e4-l01–l04, l06–l09, l11–l14 and l16–l18 in `src/program/epoch4.ts`, and nothing else. Method: I read the rules in `docs/LESSON_PROMPT.md` («The closing role-play…», «The people», «Language rules»), `speakPrompt` and `SpeakStep`; checked every Greek token of each scene by script against all non-speak text of epochs 1–3 plus epoch 4 up to and including that lesson, then by hand; played each scene twice (a learner who follows the goals, a learner who deviates); compared partner, plot and complication with the titles and scenarios of all 60 role-plays of epochs 1–3 (and the full roles where a scene looked close) and with the task role-plays of epochs 4–5; checked dates against the 2026 calendar and facts against «The people» and epoch 5. Every `Current:` block below was matched by script against exactly one line of the file, and the link length after each replacement was measured with the real `speakPrompt` (limit 8000).

## Verdict

The set is good and usable: the Greek is correct and natural almost everywhere, nothing is above the level, every scene ends, registers are consistent, dates and facts hold. Six scenes need no change at all. There is **one real language error** (l01: `να δουλεύετε` for one Saturday evening, against the project's own `να` rule) and **four scenes where a learner who follows the goals makes the next scripted AI line pointless** (l03, l04, l12, l14). The rest is polish: three places where the screen hands over what the learner should produce or find out, one scene that repeats the skeleton of e2-l01, and three wordings.

### Top 5

1. **l01, `να δουλεύετε` + `για το Σάββατο το βράδυ`.** A bounded occasion with `να` + present is exactly what «Language rules» forbids (a native says `να δουλέψετε`). Making the job a weekly one (`για κάθε Σάββατο βράδυ`) makes the same line correct.
2. **Two turns in one statement goal (l03 goals[1], l12 goals[0], l14 goals[2]).** The goal prints two sentences in a row; the second one answers the AI's *next* question. A learner who reads the goal aloud says both, and the AI, bound to its closed list, then asks «Πότε σας πονάει το κεφάλι;» / «Τι τρώτε σε αυτή τη γιορτή;» about what it has just heard. In l03 the AI's double question («Δεν είστε από την Κύπρο, ε; Μιλάτε αγγλικά;») also has no answer to its first half in any goal.
3. **l04: the AI answers a question before it is asked, and the complication is free.** «Είμαι πωλήτρια εδώ και είκοσι χρόνια.» gives the tenure that goals[1] then makes the learner ask for («Εδώ και πόσα …;»). The refusal to tell her age costs the learner nothing: no goal says what to do with it.
4. **l13 repeats e2-l01.** Phone call with the owner of a place to stay or eat + booking + «the owner repeats the value wrong, correct it» is the same triple as «Столик на вечер». A different obstacle (no room on the first night) also makes the learner produce a second pair of dates instead of one word.
5. **The screen gives away the point (l03 goals[3], l07 scenario, l17 goals[0]).** `κύριε Αντώνη` is printed in goal 4 while goal 1 asks for exactly that vocative; the scenario of l07 says the pharmacy is far while goal 2 asks «Είναι μακριά;»; `Μην αργείς!` is printed whole in the lesson that teaches `μην`.

### Counts

| Severity | Count | Definition |
| --- | --- | --- |
| error | 1 | Wrong Greek or a fact error, or a hard rule of `LESSON_PROMPT.md` broken in the language |
| trap | 4 | A learner who follows the goals breaks the scene: a scripted line loses its trigger or asks what was just said |
| weak | 5 | The scene works but teaches less than it should: an answer given away, a complication without cost, a repeated skeleton |
| nit | 3 | Wording |

13 issues, 16 replacement pairs.

Changes proposed: **l01, l03, l04, l07, l08, l12, l13, l14, l17**. No change needed: **l02, l06, l09, l11, l16, l18**.

Link length after the replacements (now → after): l01 7800 → 7785, l03 7841 → 7823, l04 7810 → 7806, l07 7747 → 7795, l08 7802 → 7880, l12 7852 → 7891, l13 7850 → 7799, l14 7846 → 7882, l17 7766 → 7871. All under 8000.

### The points the author flagged

1. **l08 «Μου στέλνετε τον λογαριασμό σας;», «Και αυτόν τον μήνα;», εσύ / εσείς.** The request is fine: «στείλε μου τον λογαριασμό σου» is what Greeks say for account details, and in this scene `λογαριασμός` has only meant the bank account. The polite present question is the right form. The asymmetric register (an older landlady says εσύ, the tenant εσείς to «κυρία Ανδρούλα») is natural and contradicts nothing: she addresses Pavel nowhere else in epochs 4–5 (her notice in l20 is to all tenants, plural). «Και αυτόν τον μήνα;» is grammatical and a native would understand it, but for an A1 ear on the phone it is a bare time phrase with a question mark; I propose the full question (nit, below).
2. **l09.** «ένα συμβόλαιο χρειάζεται μισή ώρα» is natural (χρειάζεται / θέλει + time). «Θέλω συμβόλαιο για το κινητό μου» is fine. The skeleton (papers → not today → tomorrow) is that of the lesson's listening, but the place, the partner and the obstacle differ (time, not a missing paper), the Wednesday early closing is a true local fact, and the learner asks the questions here. Not a copy. No change.
3. **l03.** A pharmacist who has just been congratulated by name by a stranger and answers «Πώς λέγεστε;» is ordinary Cyprus; keep it. «Εσείς από πού είστε;» is a real question, but only if the learner has said where they are from, which no goal prompted (fixed below). «Μπράβο!» after a bare «Όχι» is slightly odd but harmless, and after the prompted «Ναι, αλλά θέλω να μιλάω ελληνικά» it is exactly right. No change. 17 January 2026 is a Saturday, Saint Anthony's day; pharmacies are open on Saturday morning and the AI says «Καλημέρα σας!». Correct.
4. **l04.** The tone is right: the scenario warns that one question will not be answered, and «Την ηλικία μου; Αυτό δεν το λέω!» is playful, with correct clitic doubling. The list form «на вопросы: …» works because the goals fix the order; the AI only has to match a question to its answer. Two real problems are below (tenure given away; the refusal costs nothing).
5. **l13.** «Σας τηλεφωνώ από την Αγία Νάπα» without a business name is fine: the scenario says who is calling. «Από την πρώτη μέχρι τις τρεις Μαΐου» is correct (την πρώτη, τις τρεις). τρεις → δεκατρείς is a believable and truly false mishearing. 1 May 2026 is a Friday, so 1–3 May is the long weekend. The problem is variety, not language (below).
6. **l11.** «για ένα παιδί που είναι έξι χρονών» is heavier than «για ένα παιδί έξι χρονών» but correct, and it is the lesson's structure: keep. The scene shares «two items, two prices, choose» with l06, but the language target and the complication differ (deixis and the wrong box there; a relative clause and the shopkeeper's opinion here). Acceptable; see the systemic note on shops. κύριος Γιάννης says εσύ and is addressed with εσείς in e4-l03 and e3-l07 as well: consistent.
7. **l01.** A taverna owner in Larnaca offering Saturday work to a foreign customer who speaks Greek is believable, and it is a fresh complication. The offer has the aspect error (below).
8. **l12 «Αν όμως σας πονάει κάθε μέρα, ελάτε ξανά».** Correct and within the lesson's rule: `κάθε μέρα` makes it a habit, so the present is what Greek uses; no perfective is hiding here. «Αν δεν έχετε χρόνο το βράδυ» is `αν` + a present state of έχω. Both are fine.
9. **l02 and e5-l05.** No contradiction. Pavel says in the l02 dialogue that he plays football only on the computer; in e5-l05 Nikos «ждал тебя на футбол», and the learner did not come. That is the same running joke two months later, not a fact reversed.
10. **l17.** «Τη Δευτέρα ξεκινάω μαθήματα» is the present for an arrangement, which «Language rules» allows and Greek prefers. An Englishman with a Cypriot wife is a good partner for a conversation club. If he is meant to last, he needs a line in «The people» (see the end).
11. **l14.** «Εκεί χιονίζει όλο τον χρόνο, ε;» is natural and adapts to the learner (it names no country), and «Όχι! Τον χειμώνα …, όμως το καλοκαίρι …» is reachable for any country with a winter. Κατακλυσμός as her favourite feast contradicts nothing in epoch 5 (the fair in e5-l20) and suits a Larnaca woman; record it.
12. **l18.** δύο → δέκα is believable and false, and a miscounted group of friends is new among the mishearings. 23:00 and the car park by the sea are plausible and contradict nothing in the invitation, e4-l20 or epoch 5; record both.
13. **Forms and words.** All regular and from taught paradigms: σερβιτόρο (ο σερβιτόρος, e1-l04), παίζεις, χαρταετό, περπατάτε, νομίζετε, φέρνετε, Κατακλυσμός (accusative in the l14 reading), and, in my fix for l08, πληρώνεις. Text-only words are safe where used: συμβόλαιο and χαρταετός are glossed in the scenario; ισόγειο is in the l16 reading and grammar note; ηλικία has been known since e1-l20 and is in the l04 form; μαγείρισσα is in the l01 grammar table; Καθαρά Δευτέρα is in l11, l12 and l13. «Εδώ και πόσα χρόνια …;» is good Greek, but the question is modelled nowhere in epoch 4 outside the speak steps (see the systemic notes).
14. **11 of 15 with εσείς from the AI.** Defensible in the epoch that teaches the polite plural and prepares an exam conducted in it. The cost is on the other side: the learner says εσύ in only two scenes (l02, l17), and part 3 of the oral exam is εσύ with another candidate. No change now; rebalance in the next epochs.

## Issues by lesson

### e4-l01 «Хозяин таверны»

**1. error · `aiRole`.** «Εγώ ψάχνω σερβιτόρο ή σερβιτόρα για το Σάββατο το βράδυ. Θέλετε να δουλεύετε εδώ;» One Saturday evening is a bounded occasion; with it Greek needs `να δουλέψετε`, and «Language rules» says that a bounded occasion (`το Σάββατο`) never follows `να` + present. With `κάθε Σάββατο βράδυ` the job is a habit and `να δουλεύετε` is the correct aspect. «Τα λέμε το Σάββατο!» stays true.

Current:
```ts
aiRole: "хозяин таверны. Обращается на «вы». Только настоящее время. По порядку: «Καλησπέρα σας! Μένετε στη Λάρνακα;» → «Και τι δουλειά κάνετε;» → «Ωραία! Εγώ ψάχνω σερβιτόρο ή σερβιτόρα για το Σάββατο το βράδυ. Θέλετε να δουλεύετε εδώ;» → на отказ: «Εντάξει, καταλαβαίνω!»; на согласие: «Τέλεια! Τα λέμε το Σάββατο!» → на вопрос о таверне: «Εδώ και είκοσι χρόνια! Η γυναίκα μου είναι η μαγείρισσα.» → «Καλή όρεξη!»",
```
Replace with:
```ts
aiRole: "хозяин таверны. Обращается на «вы». Только настоящее время. По порядку: «Καλησπέρα σας! Μένετε στη Λάρνακα;» → «Και τι δουλειά κάνετε;» → «Ωραία! Εγώ ψάχνω σερβιτόρο ή σερβιτόρα για κάθε Σάββατο βράδυ. Θέλετε να δουλεύετε εδώ;» → на отказ: «Εντάξει, καταλαβαίνω!»; на согласие: «Τέλεια! Τα λέμε το Σάββατο!» → на вопрос о таверне: «Εδώ και είκοσι χρόνια! Η γυναίκα μου είναι η μαγείρισσα.» → «Καλή όρεξη!»",
```

**2. nit · `scenario`.** «кем работаешь и сколько лет» reads as «и сколько тебе лет»; the scene never asks the age.

Current:
```ts
scenario: "Вечер, ты ужинаешь в маленькой таверне. Хозяин подсаживается поговорить: скажи, давно ли ты живёшь в Ларнаке, кем работаешь и сколько лет. Узнай, давно ли у него таверна. С ним на «вы». Осложнение: у него к тебе неожиданное предложение.",
```
Replace with:
```ts
scenario: "Вечер, ты ужинаешь в маленькой таверне. Хозяин подсаживается поговорить: скажи, давно ли ты живёшь в Ларнаке, кем и как давно работаешь. Узнай, давно ли у него таверна. С ним на «вы». Осложнение: у него к тебе неожиданное предложение.",
```

Otherwise the scene is sound: four questions, four turns, both answers to the offer have a line.

### e4-l02 «Никос зовёт на футбол»

No change needed. Saturday and «Αύριο στις τέσσερις;» agree; Nikos is at «Θάλασσα» on Saturday mornings and free on Sundays; football with friends on Sundays matches e5-l16. The refusal costs the learner two goals. `να` is used only after `μου αρέσει`.

### e4-l03 «Именины аптекаря»

**3. trap · `goals[1]`.** The goal prints «Λέγομαι … Ναι, αλλά θέλω να μιλάω …» as one turn, but the AI's «Χαίρω πολύ! Δεν είστε από την Κύπρο, ε; Μιλάτε αγγλικά;» comes between the two sentences. Read aloud in one go, «Ναι, αλλά…» answers a question nobody has asked yet. And the first half of the AI's double question has no answer in any goal, although goal 4 («Εσείς από πού …;») presupposes that the learner has said where they are from.

Current:
```ts
"Назвать себя и ответить про английский: Λέγομαι … Ναι, αλλά θέλω να μιλάω …",
```
Replace with:
```ts
"Назвать себя: Λέγομαι … Потом ответить: Είμαι από … Ναι, αλλά θέλω να μιλάω …",
```

**4. weak · `goals[3]`.** `κύριε Αντώνη` is printed here, while goal 1 («Καλημέρα σας, κύριε …!») asks the learner to form exactly this vocative from the name on the badge. It is the grammar point of the lesson.

Current:
```ts
"Спросить: Εσείς από πού …, κύριε Αντώνη;",
```
Replace with:
```ts
"Спросить: Εσείς από πού …, κύριε …;",
```

### e4-l04 «Анкета для урока»

**5. trap · `aiRole`.** The answer about work already contains the tenure, and goals[1] then makes the learner ask «Εδώ και πόσα …;» («The AI does not give away what a goal asks for»). Split the answer.

Current:
```ts
aiRole: "женщина в кафе. Обращается на «вы». Только настоящее время. По порядку: «Καλημέρα σας!» → на просьбу: «Βέβαια! Σας ακούω.» → на вопросы: об имени «Λέγομαι Χρυστάλλα Παύλου.», о работе «Είμαι πωλήτρια εδώ και είκοσι χρόνια.», о возрасте «Την ηλικία μου; Αυτό δεν το λέω!», о языках «Δύο: αγγλικά και λίγα ρωσικά.», о досуге «Μου αρέσει να χορεύω.» → «Και εσείς; Τι δουλειά κάνετε;» → «Ωραία! Γεια σας!»",
```
Replace with:
```ts
aiRole: "женщина в кафе. Обращается на «вы». Только настоящее время. По порядку: «Καλημέρα σας!» → на просьбу: «Βέβαια! Σας ακούω.» → на вопросы: об имени «Λέγομαι Χρυστάλλα Παύλου.», о работе «Είμαι πωλήτρια.», о стаже «Εδώ και είκοσι χρόνια.», о возрасте «Την ηλικία μου; Αυτό δεν το λέω!», о языках «Δύο: αγγλικά και λίγα ρωσικά.», о досуге «Μου αρέσει να χορεύω.» → «Και εσείς; Τι δουλειά κάνετε;» → «Ωραία! Γεια σας!»",
```

**6. weak · `goals[2]` and `scenario`.** The complication costs nothing: after «Αυτό δεν το λέω!» the learner just reads the next question. A person who has asked a stranger her age and been refused apologises; say so in the goal. To pay for the added words, the scenario loses «Объясни, зачем спрашиваешь.», which goal 1 («Объяснить: …») already says.

Current:
```ts
"Возраст, языки, досуг: Πόσων χρονών …; Πόσες ξένες γλώσσες …; Τι σας αρέσει να …;",
```
Replace with:
```ts
"Возраст (на отказ извинись), языки, досуг: Πόσων χρονών …; Πόσες ξένες γλώσσες …; Τι σας αρέσει να …;",
```

Current:
```ts
scenario: "Задание от Элени: расспросить на «вы» незнакомого человека — имя и фамилия, профессия и стаж, возраст, языки, досуг. Ты в «Талассе», рядом сидит женщина. Объясни, зачем спрашиваешь. Осложнение: на один вопрос она не ответит.",
```
Replace with:
```ts
scenario: "Задание от Элени: расспросить на «вы» незнакомого человека — имя и фамилия, профессия и стаж, возраст, языки, досуг. Ты в «Талассе», рядом сидит женщина. Осложнение: на один вопрос она не ответит.",
```

**7. nit · `goals[0]`.** The learner announces five questions and asks six (name, job, tenure, age, languages, leisure).

Current:
```ts
"Объяснить: Καλημέρα σας! Μαθαίνω ελληνικά και έχω πέντε … για το μάθημα. Μπορώ;",
```
Replace with:
```ts
"Объяснить: Καλημέρα σας! Μαθαίνω ελληνικά και έχω έξι … για το μάθημα. Μπορώ;",
```

### e4-l06 «Коробка сладостей»

No change needed. αυτό / εκείνο are right for both speakers (the small box is on the counter between them, the big one far from both), the wrong box is a real obstacle with a reachable answer, and the scenario places both things for a voice-only scene. The only blemish is two AI lines in a row («Α, εκείνο! Συγγνώμη!» → «Ορίστε! …») with nothing for the learner to say between them; a «Κανένα πρόβλημα!» fills it by itself.

### e4-l07 «Ночью у киоска»

**8. weak · `scenario`.** «Осложнение: аптека не рядом» tells the learner the answer to goal 2's «Είναι μακριά;» before the scene starts.

Current:
```ts
scenario: "Суббота, одиннадцать вечера. У тебя болит голова, а дома нет ни лекарства, ни хлеба. Ты у киоска: узнай, есть ли сейчас открытая аптека, купи хлеб и воду. С продавцом на «вы». Осложнение: аптека не рядом — узнай, на чём туда доехать.",
```
Replace with:
```ts
scenario: "Суббота, одиннадцать вечера. У тебя болит голова, а дома нет ни лекарства, ни хлеба. Ты у киоска: узнай, есть ли сейчас открытая аптека, купи хлеб и воду. С продавцом на «вы». Осложнение: с аптекой не всё просто — узнай, как до неё добраться.",
```

The scene continues the lesson's dialogue (Ira's headache, no bread, Saturday night) with a new partner, which the rules allow. The facts are sensible: an hour on foot from the centre to the airport area, no night buses, taxis at the square.

### e4-l08 «Звонит хозяйка квартиры»

**9. nit · `aiRole`.** «Και αυτόν τον μήνα;» is elliptical: on the phone, at A1, it is a time phrase with rising intonation. The full question costs three words, all taught, and goal 3 («Αυτόν τον μήνα πληρώνω με …») then answers it word for word.

Current:
```ts
aiRole: "κυρία Ανδρούλα, хозяйка квартиры. Обращается на «ты». Только настоящее время. По порядку: «Καλημέρα! Η Ανδρούλα είμαι. Τώρα δεν θέλω μετρητά: θέλω το ενοίκιο στον λογαριασμό μου, στην τράπεζα.» → «Πόσο χρόνο χρειάζεσαι; Μία εβδομάδα είναι αρκετή;» → «Εντάξει, δεκαπέντε μέρες. Και αυτόν τον μήνα;» → на наличные: «Εντάξει, αλλά μόνο αυτόν τον μήνα!» → на просьбу о счёте: «Βέβαια, σου στέλνω ένα μήνυμα.» → «Γεια σου!»",
```
Replace with:
```ts
aiRole: "κυρία Ανδρούλα, хозяйка квартиры. Обращается на «ты». Только настоящее время. По порядку: «Καλημέρα! Η Ανδρούλα είμαι. Τώρα δεν θέλω μετρητά: θέλω το ενοίκιο στον λογαριασμό μου, στην τράπεζα.» → «Πόσο χρόνο χρειάζεσαι; Μία εβδομάδα είναι αρκετή;» → «Εντάξει, δεκαπέντε μέρες. Και αυτόν τον μήνα πώς πληρώνεις;» → на наличные: «Εντάξει, αλλά μόνο αυτόν τον μήνα!» → на просьбу о счёте: «Βέβαια, σου στέλνω ένα μήνυμα.» → «Γεια σου!»",
```

Everything else stands: one turn per goal, the short deadline costs a sentence, the number is given in the scenario, and the call is consistent with the l08 dialogue, where Pavel already knows her demand.

### e4-l09 «Салон связи закрывается»

No change needed. Wednesday 13:50 with «Κλείνουμε σε δέκα λεπτά» and «το απόγευμα είμαστε κλειστά» is a true Larnaca Wednesday; Thursday until six is right. The time in goal 4 is free, and only «στις έξι» would be wrong; the closing line survives it.

### e4-l11 «Змей для маленькой девочки»

No change needed. The age is fixed in the scenario (έξι χρονών), the two kites are placed for a voice-only scene, the Greek is correct, and the scene ends whichever kite the learner takes. The complication is mild (his opinion changes the choice, not the number of sentences), which is fine once in an epoch.

### e4-l12 «У врача: болит голова»

**10. trap · `goals[0]`.** «Με πονάει συχνά το … Όταν δουλεύω …» answers two AI lines, «Τι έχετε;» and «Πότε σας πονάει το κεφάλι;». A learner who says both sentences at once is then asked when the head hurts.

Current:
```ts
"Сказать, что болит и когда: Με πονάει συχνά το … Όταν δουλεύω …",
```
Replace with:
```ts
"Сказать, что болит: Με πονάει συχνά το … Потом — когда: Όταν δουλεύω …",
```

The Greek of this scene is the best of the set: `να περπατάτε` with `κάθε βράδυ`, `αν` with a present state and with a habit, a doctor's advice that the learner really has to argue with.

### e4-l13 «Комната на майские праздники»

**11. weak · `scenario`, `aiRole`, `goals[1]`.** The scene works as written, but it is e2-l01 «Столик на вечер» with other nouns: the owner on the phone, a booking, «repeats the value wrong, correct it». It is also one of two number mishearings late in the epoch (with l18). A different obstacle, no room on the first night, keeps the dates, the price and the birthday, and makes the learner produce a second range (`από τις δύο μέχρι τις τρεις`) next to `από την πρώτη`: the contrast the lesson teaches. The birthday on the second explains why the new dates are still worth it. `ελεύθερο` is from e4-l02.

Current:
```ts
scenario: "Первое мая — праздник. Ты едешь с другом или подругой в Айя-Напу с первого по третье мая: второго у него (у неё) день рождения. Тебе звонит хозяйка гостевого дома (на «вы»). Назови даты, узнай цену. Осложнение: даты записали неверно.",
```
Replace with:
```ts
scenario: "Первое мая — праздник. Ты едешь с другом или подругой в Айя-Напу с первого по третье мая: второго у него (у неё) день рождения. Тебе звонит хозяйка гостевого дома (на «вы»). Назови даты, узнай цену. Осложнение: на первую ночь комнаты нет.",
```

Current:
```ts
aiRole: "хозяйка гостевого дома, звонит. Обращается на «вы». Только настоящее время. По порядку: «Καλημέρα σας! Σας τηλεφωνώ από την Αγία Νάπα. Ψάχνετε δωμάτιο για τον Μάιο, σωστά; Πότε έρχεστε;» → неверно повторяет: «Από την πρώτη μέχρι τις δεκατρείς Μαΐου; Ωραία!» → после поправки: «Α, μέχρι τις τρεις!» → о цене: «Εβδομήντα ευρώ τη νύχτα.» → на слова о дне рождения: «Γενέθλια; Τότε το γλυκό είναι από μένα!» → «Σας περιμένω την πρώτη Μαΐου!»",
```
Replace with:
```ts
aiRole: "хозяйка гостевого дома, звонит. Обращается на «вы». Только настоящее время. По порядку: «Καλημέρα σας! Σας τηλεφωνώ από την Αγία Νάπα. Ψάχνετε δωμάτιο για τον Μάιο, σωστά; Πότε έρχεστε;» → «Την πρώτη δεν έχω ελεύθερο δωμάτιο. Έχω από τις δύο.» → на новые даты: «Ωραία!» → о цене: «Εβδομήντα ευρώ τη νύχτα.» → на слова о дне рождения: «Γενέθλια; Τότε το γλυκό είναι από μένα!» → «Σας περιμένω στις δύο Μαΐου!»",
```

Current:
```ts
"Поправить: Όχι, μέχρι τις …!",
```
Replace with:
```ts
"Согласиться: Εντάξει, από τις … μέχρι τις …",
```

If the author prefers to keep the mishearing, nothing in the current scene is wrong.

### e4-l14 «Расскажи о своей стране»

**12. trap · `goals[2]`.** «Η πιο σημαντική γιορτή είναι … Τρώμε …» is two turns: the AI's «Τι τρώτε σε αυτή τη γιορτή;» comes between them and becomes pointless if the learner has already said what they eat.

Current:
```ts
"О празднике и еде: Η πιο σημαντική γιορτή είναι … Τρώμε …",
```
Replace with:
```ts
"О празднике: Η πιο σημαντική γιορτή είναι … Потом о еде: Τρώμε …",
```

Note, no change: «a Cypriot neighbour has a wrong idea of the weather back home» was the complication of e3-l07 (κύριος Γιάννης, «Α, κάνει ζέστη!»). Partner and plot differ, so it is not a copy, but the motif is now used twice.

### e4-l16 «Квартира для друзей»

No change needed. The floor is a Greek ordinal said by the AI, never a Russian number; `να πάνε` is a one-stem verb; the obstacle costs a full sentence; the scene ends with «Ωραία, πάμε!». «узнай про этаж» in the scenario is not quite true (the agent volunteers the floor), but nothing depends on it.

### e4-l17 «Новичок в разговорном клубе»

**13. weak · `goals[0]`.** The lesson teaches `μην`, the scenario asks for «совет с μην», and the goal prints the whole sentence «Μην αργείς!»; goal 2 prints the second one up to the last word. Leave the verb to the learner (`αργώ` is known from e3-l08).

Current:
```ts
"Ответить и повторить медленно: Το μάθημα ξεκινάει στις … Μην αργείς!",
```
Replace with:
```ts
"Ответить, сказать «не опаздывай» и повторить медленно: Το μάθημα ξεκινάει στις … Μην …!",
```

Note, no change: advising a language learner and «Ένα λάθος δεν είναι …» were also e3-l13 (Sofia and her Russian). Partner and complication differ.

### e4-l18 «Праздник школы: ты придёшь?»

No change needed. The two questions are exactly what the invitation does not say, `θα είναι` is a state on a named future day and is announced in the role, «Φέρνετε κάτι…;» is the present for an arrangement, and «το Σάββατο» is right on any evening of that week.

## Systemic observations

- **Statement goals versus question goals.** A goal with two questions is safe: the learner waits for the answer. A goal with two statements is not, when the second is the answer to the AI's next scripted question. All three traps of this kind (l03, l12, l14) have that shape; the author did mark the turn in l16 («и ответить») and l17 («и повторить медленно»).
- **`να` in AI lines.** The only language error of the set is the one rule the author certainly knows, in the one place the validator and the typed-answer checks do not look.
- **The links have no slack.** All 15 are at 7750–7890 of 8000, so every fix had to be paid for elsewhere. A budget of about 7700 at writing time would leave room for a review.
- **Cast.** 11 of the 15 partners are strangers, 8 of the 15 scenes are a counter or a desk (pharmacy, sweets, kiosk, phone shop, kite, doctor, agency, school office), and the learner says εσύ in two scenes. Ira, the new character of the epoch, and Anna, Katya, Eleni and Giorgos appear in none. The scenes are individually good; as a set they under-use the people the learner knows.
- **Repeated props.** «Πάρτε ένα γλυκό» is offered in the l03 dialogue, the l03 role-play and the l06 role-play.
- **«Εδώ και πόσα χρόνια …;»** The learner must ask it in l01 and l04 (and hears it, or its month version, in the task role-plays of l05 and l15), but epoch 4 never shows this question in a dialogue, a grammar note or an exercise: the l01 grammar teaches only the statement. The goals print it, so the scenes work; one example line in the l01 grammar note (an in-place edit, safe for progress) would close the gap. Outside the scope of this review's replacements.
- **New lasting facts to record in «The people»** if the replacements are applied: κυρία Δέσποινα's favourite Cypriot feast is ο Κατακλυσμός (l14); the school party on 7 March ends at 23:00 and there is a big car park by the sea near the school (l18); κυρία Ανδρούλα says εσύ to her tenant (l08). One-off names now used and not to be reused: ο κύριος Αντώνης (pharmacist, from Limassol, thirty years in Larnaca, name day 17 January), η Χρυστάλλα Παύλου (saleswoman for twenty years, a customer of «Θάλασσα»), ο Τομ (English, Cypriot wife, starts at «Άλφα» on a Monday, lessons at 18:30). Tom is the only doubtful one: as written he joins the learner's own class, and he never appears again.

## Recommended changes to docs/LESSON_PROMPT.md

Only what the existing rules do not already say.

- Under «Turns and values», sharpen «One goal, one turn» with a test: *for every question in `aiRole`, find the learner sentence that answers it. If that sentence stands in a goal after another sentence, the goal starts it with «Потом …:». A goal may hold two questions; it may not hold two statements that answer two different AI lines.*
- *A line with two questions needs two answers in the goals*, or it is cut to one question.
- *An answer in `aiRole` must not contain the answer to the learner's next question* (job and tenure in one sentence).
- *A goal or the scenario never prints what another goal asks the learner to produce or find out*: the vocative of the partner's name, a whole `μην` sentence in the `μην` lesson, «аптека не рядом» before «Είναι μακριά;». When a goal announces a number of questions, count them.
- *The `να`, `θα`, `όταν` / `αν` rules apply to `aiRole` and `goals`*: list every such clause of the role-plays in the self-review, as for typed answers.
- *Variety across epochs*: keep a one-line register of every closing role-play (partner type · plot · complication) at the end of this file and check a new scene against it. Already used twice: «phone booking, the owner repeats the value wrong» (e2-l01, and e4-l13 unless replaced), «a neighbour's wrong idea of the weather back home» (e3-l07, e4-l14), «reassure a language learner about mistakes» (e3-l13, e4-l17).
- *Cast balance per epoch*: at least a third of the closing role-plays with a person from «The people», the epoch's new character in at least one, and the learner saying εσύ in at least a third.
- *Length budget*: aim at 7700 characters of link, not 8000, so that a review can add a word.

## Status: applied

- **Lessons:** all 16 field replacements applied as written, by a script that matched each «Current» block exactly once. That includes the optional l13 change (no room on the first night instead of a second number mishearing).
- **Spec:** the new rules are in «The closing role-play…» in `docs/LESSON_PROMPT.md` under «Answers and cast». The proposed register of all role-plays was reduced to a list of motifs already used twice.
- **«The people»:** the epoch 4 role-play facts and one-off names are recorded.
- **Grammar note:** the e4-l01 example now models the question («Εδώ και πόσα χρόνια είσαι γυμνάστρια; — Εδώ και έξι χρόνια.»), changed in place.
- **Not done:** rebalancing the cast of epoch 4 (11 of 15 partners are strangers).
