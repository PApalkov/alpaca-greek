# Epoch 5 «Χθες» (A2.1): independent review

Reviewer role: teacher of Modern Greek to Russian speakers, Ελληνομάθεια A1/A2 examiner.
Scope: `src/program/epoch5.ts`, all 20 lessons, read as the learner and then as an editor. Checked against `docs/LESSON_PROMPT.md`, epochs 1–4, `src/lib/greek.ts`, `src/grammar/questions.ts`, the deck and the official exam guide (2022). `docs/reviews/` was not read.
Tools: `npm run validate:program` (OK), `npm run test:answers` (94 passed), and my own read-only scripts that load `checkAnswer` and `EPOCH_5` through Vite. Every trap below marked **verified** was typed into `checkAnswer` against the item's real `answer` + `accept`.

Locations are `lNN s[n] ex[n]`, 0-based (`s` = index in `steps`, `ex` = index in `exercises`; for texts `line[n]` / `text[n]`).

## Verdict

A strong epoch, close to release, not there yet.

What is good, and I checked it rather than assumed it:

- **No wrong aorist form anywhere.** Every form, stress and augment in the tables, texts, answers, `accept` lists and models is correct (διάβασα / διαβάσαμε, έφτασα / φτάσαμε, ήπιαμε, καταλάβαμε, σηκωθήκαμε, παντρευτήκαμε, γεννηθήκατε, άφησα, κάλεσα, έχτισαν, έζησε, πέθανε …). The deliberately wrong forms sit only in `spot` brackets, `build` extras and «типичная ошибка».
- **Nothing requires the imperfect or θα / να + aorist stem.** All seven `να` clauses are να + one-stem verb or a general statement; `θα` appears twice, both `θα είναι` (l20). ήθελα / ήξερα / μπορούσα are taught as ready-made words, which is how good textbooks do it.
- **The calendar holds.** 14 March 2026 is a Saturday, 14 April a Tuesday, 16 April a Thursday, 20–21 May Wednesday–Thursday, Orthodox Easter is 12 April and Kataklysmos Monday is 1 June. Katya's shifts, Nikos's hours, Pavel's lessons and Ira's classes match «The people» in every text but one (l12).
- **Texts are real and varied**: school newspaper, chat, social post with comments, hotel reviews, airport story, voicemail, postcard, homework, diary, poster, guest booklet, biography, newspaper article. Κυρία Δέσποινα's biography (l19) is the best text of the course so far, historically accurate and neutral.
- Practice lessons carry weight (199–234-word readings, 25 exercises each); the test covers all twelve core lessons and has the mini-cloze.

What blocks release:

### Top 5

1. **Six of the thirteen `build` items are traps.** `BuildView` compares the tiles with the single `answer` string, and l08, l12, l16, l17, l18 have a movable phrase that gives a second natural order, while l13 has an extra tile (`εμένα`) that makes a correct sentence. The rule is in LESSON_PROMPT already; it was not applied.
2. **The checker contradicts lesson 13.** `dropNu` turns the clitic `τον` into `το`, so `Το συνάντησα στη σκάλα` is marked **correct** for `Τον συνάντησα στη σκάλα` (verified) in the lesson that teaches τον / το. And three standard spellings are marked wrong: `για αυτό` (l07), `μπύρα` (l06), `έκτισαν` (l18) (all verified).
3. **l12 contradicts a local fact that LESSON_PROMPT names explicitly**: the gym «Ήλιος» opens at 6:00 (e3-l14); 7:00 is Ira's shift. The story has it open at seven with Ira unlocking the door. The same text is ambiguous about which morning it is, and gap ex[1] disagrees with the Russian line.
4. **Three grammar claims are false as written**, each contradicted inside the epoch: l08 «не было чего-то — δεν είχε, не δεν ήταν» (l09 has `Δίπλα της δεν ήταν κανένας`, and its translate rejects `δεν είχε κανέναν`); l07 «всегда не меньше трёх слогов, έ- не нужно» (l16 teaches `έζησα`); l11's model sentence `δεν το ξέχασα ποτέ` is said by a man who has just forgotten it.
5. **An exam fact and a tense-of-«через»**: l20 tells the learner that A2 writing lasts 40 minutes; the official guide's table says **45** (its A2 sample page says 40, so the guide disagrees with itself and the statement cannot stand unqualified). And «через час / через год» in a past narrative is rendered with `σε` twice (l15 `Σε μία ώρα τα είδα`, l16 `Σε έναν χρόνο μετακόμισε`) one lesson before l17 teaches `μετά από έναν χρόνο` for exactly that.

## Counts by severity

| Severity | Count | Meaning |
|---|---|---|
| error | 3 | wrong fact, or the checker accepts the error the lesson teaches against |
| trap | 21 | a correct answer is marked wrong, or a `build` / `spot` has a second correct reading |
| weak | 18 | grammar note untrue or insufficient, unnatural line, continuity, exam ambiguity |
| nit | 28 | polish |

Lessons 1–3 (flagged as having had less self-review): I read them with the same care. They are clean: one weak grammar sentence in l01, nits in l02–l03, no traps I could produce beyond word-order variants that are already listed.

## The author's flagged lines: verdicts

| Lesson | Line | Verdict |
|---|---|---|
| l12 | `το αυτοκίνητο δεν ξεκίνησε` | **Keep.** `δεν πήρε μπρος` is the idiom, but `δεν ξεκίνησε / δεν ξεκινάει` is everyday Greek for a car and uses a taught verb. |
| l12 | `Τι λέω στον κύριο Σταύρο;` | **Keep**, add `τώρα`. The deliberative present (`Και τώρα τι κάνω;`, `Τι του λέω τώρα;`) is idiomatic; with `τώρα` it stops looking like an avoided future. |
| l11 | `Στη Ρωσία δεν έφαγα ποτέ φλαούνες` | **Keep.** A closed period (his life in Russia), so the aorist is right, not a substitute for the perfect. |
| l11 | `δεν το ξέχασα ποτέ` | **Change** (weak). The aorist is fine in itself; the problem is logic: Nikos has just admitted he forgot. Greek would need the pluperfect here. See l11. |
| l13 | dialect note (Cyprus `είπα της`, northern Greece `την είπα`) | **Keep.** Both facts are true (Cypriot enclisis after the verb; northern accusative for the indirect object) and useful for someone living in Larnaca. |
| l13 | `άλλαξα μέρα με μια συνάδελφο` | **Keep.** `άλλαξα βάρδια` is the trade word, `άλλαξα μέρα` is what people say; `μια συνάδελφο` is the correct feminine. |
| l16 | `Σε έναν χρόνο μετακόμισε στη Λάρνακα` | **Change** to `Μετά από έναν χρόνο` (weak). `σε έναν χρόνο` reads «за год / within a year»; tolerable, but it is the meaning l17 assigns to `μετά από`. |
| l16 | `Ο παππούς έζησε εκεί όλη του τη ζωή` | **Keep.** Idiomatic, including the word order `όλη του τη ζωή`. |
| l08 | `εξήντα ευρώ τη νύχτα` | **Keep** (`τη βραδιά` is the alternative; both are used). |
| l08 | `είχε πολύ θόρυβο από τον δρόμο` | **Keep.** Natural. |
| l08 | `Ήθελα να κάνω μπάνιο, αλλά δεν μπορούσα` | **Keep.** Natural; `δεν μπόρεσα` would also do, `δεν μπορούσα` is the better choice with a state (no hot water). |
| l08 | ήθελα / ήξερα / μπορούσα before the imperfect | **Right decision.** Without them no past narrative is possible. One addition: the note gives the paradigm of ήθελα only; add `μπορούσα, μπορούσες, μπορούσε, μπορούσαμε, μπορούσατε, μπορούσαν` and `ξέραμε` (nit). The μπόρεσα / μπορούσα sentence is enough for now. |
| l09 | `Δίπλα της δεν ήταν κανένας` | **Keep the line**, fix the l08 rule that forbids it and the l09 translate (trap). |
| l09 | `μια βαλίτσα δεν μένει ποτέ μόνη της στο αεροδρόμιο` | **Keep.** A dry official's joke; grammatical and natural. |
| l09 | `αύριο το πρωί ψάχνει πάλι` | **Keep.** Reported arrangement in the present; allowed by the course's own rule and natural in a voicemail. |
| l07 | `χτύπησε την πόρτα του Πάβελ` (+ `στην πόρτα`) | **Keep both.** |
| l07 | `δεν είπε ούτε «ευχαριστώ»` | **Keep.** Exactly how it is said. |
| l06 | `σουβλάκι κοτόπουλο` | **Keep.** Menu Greek. |
| l06 | `«Κερνάει το μαγαζί!»` | **Keep.** A waitress says it on the house's behalf. |
| l06 | `στην ταβέρνα της Μαρίας` | **Keep**, friends say it of the place where she works. Record in «The people» that Maria does not own it, so no later text builds on ownership. |
| l14 | `είναι για καλό` | **Keep.** |
| l14 | `έβαλε μουσική` | **Keep.** |
| l14 | `φάγαμε την τούρτα που έμεινε` | **Keep.** |
| l15 | `Σε μία ώρα τα είδα` | **Change** to `Μετά από μία ώρα τα είδα` (weak). |
| l15 | `Συγγνώμη που δεν ήρθα` | **Keep.** The standard formula. |
| l17 | `έδωσαν εξετάσεις για το Α2. Πέρασαν όλοι!` | **Keep.** The δίνω / περνάω note in the grammar is correct and needed. |
| l18 | facts | See l18. Correct: Agios Lazaros (late 9th c.), 1878–1960, airport 1975 (8 February), EU 2004, euro 2008, island population over a million (whole island about 1.3 m), millions of tourists (about 4 m a year). «Ten thousand years» is the usual round figure. «Three thousand years» is on the low side for the Mycenaean arrival (3200–3400 years) but acceptable as a round number. **Not safe:** «the ancient Greeks built Kition» (weak, see l18). `η Κύπρος ήταν της Αγγλίας` is plain and neutral (Greeks say Αγγλοκρατία): keep. `από τότε το νησί έχει δύο μέρη` is neutral in tone and accurate; slightly childlike Greek (nit). |
| l19 | κυρία Δέσποινα's dates | **Consistent.** Born 1953 and 72 in May 2026 means a birthday between June and December (record that). Married June 1974, war «a month later» (20 July 1974): correct. Shop 1980 + 35 years = 2015. Village visit 2003: the crossings opened in April 2003, a fine detail. Husband died eight years ago (2018). |
| l20 | Kataklysmos dates | Monday 1 June 2026 is right (50 days after 12 April), banks and schools closed: right. **Verify** «the fair ends on Monday evening»: the Larnaca fair normally runs about six days, into the middle of the following week (weak, see l20). |
| l20 | exam facts | Four parts, 25 points each: correct. Reading 30 min / 4 tasks: correct. Listening 25 min: correct. Speaking in pairs: correct (A2: 12 minutes). A2 writing part 1, 80–100 words: correct (guide, A2 sample). **Writing 40 minutes: the guide's table says 45** (error, see l20). |

## Issues by lesson

### l01 «Τι έκανες χθες;»

- **weak · s[2] last `p` block.** Current: `…И не ищи отдельную форму для «читал»: о вчерашнем дне по-гречески рассказывают аористом`. For a Russian speaker this reads as «несовершенного вида в прошедшем нет», and the first thing they will produce is `Κάθε μέρα πήγα στη θάλασσα`. The imperfect comes in epoch 6; the note must fence the aorist off from habits now.
  ```ts
  { kind: "p", text: "Типичная ошибка: оставить ударение на месте (αγοράσα, διαβάσα вместо αγόρασα, διάβασα) или сохранить έ- во множественном числе (εκάναμε вместо κάναμε). О том, что было один раз (вчера, в субботу, утром), рассказывают аористом — и «читал», и «прочитал». Для «обычно читал, каждый день ходил» в греческом есть другое время (раздел 6): пока не ставь аорист рядом с κάθε μέρα и πάντα" },
  ```
- **nit · `extraWords[0].tr`** `"хтэс"` is the transcription of χτες. The deck writes θ, ð, γ (`каθо́лу`, `ðи́о`, `аγора́зо`); see «Systemic» for the whole list.

### l02 «Αγόρασα, έγραψα»

- **nit · s[1] line[3] and write model[1].** `το μαγαζί έχει έκπτωση` is understood, but a shop «has sales» in the plural: `το μαγαζί έχει εκπτώσεις`. The gap and the word card can stay singular (`με έκπτωση`, `μια έκπτωση`).
  ```ts
  { who: "Πάβελ", el: "Και εδώ. Αλλά το μαγαζί έχει εκπτώσεις: τα παπούτσια κάνουν πενήντα ευρώ και όχι ογδόντα.", ru: "И здесь. Зато в магазине скидки: ботинки стоят пятьдесят евро, а не восемьдесят." },
  // model[1]
  "Το μαγαζί έχει εκπτώσεις, αλλά ξόδεψα ενενήντα ευρώ.",
  ```
  Optional: the singular stays correct on the word card and in `με έκπτωση`.

### l03 «Πήγα, ήρθα, είδα»

- **nit · write model[4].** `Στις έξι ήρθα σπίτι πολύ κουρασμένος.` → `Στις έξι γύρισα σπίτι πολύ κουρασμένος.` («вернулся домой» is γύρισα; the reading itself says `μπήκα στο σπίτι μου`).
- **nit · `extraWords` transcriptions:** `"и́рта"` → `"и́рθа"`, `"и́да"` → `"и́ðа"`, `"вги́ка"` → `"вγи́ка"`, `"э́фига, фи́гамэ"` → `"э́фиγа, фи́γаме"`.

### l04 Practice: the weekend

No findings. The post is consistent with l02 (rain in Larnaca, Pavel's trousers, Eleni's guitar) and with Anna's Sunday walk.

### l05 «Το Σαββατοκύριακό μου»

No findings. (Observation, not an issue: 100–120 words after three lessons of aorist is above the real A2 task, 80–100. It is the curriculum's choice; see «LESSON_PROMPT».)

### l06 «Έφαγα, ήπια, είπα»

- **trap (verified) · s[3] ex[7].** `Έφαγα κοτόπουλο και ήπια μπύρα.` → wrong (not even «accent»). `μπύρα` is the spelling on most bottles and menus in Cyprus. Belongs in `checkAnswer` (see «Systemic»), not in this item.
- **weak · s[1] line[13].** `Το πρωί ήρθε ένας κύριος και το πήρε.` Maria works 17:00–24:00 and sleeps in the morning; she cannot have handed the wallet over «in the morning».
  ```ts
  { who: "Πάβελ", el: "Το έδωσα στη Μαρία. Την Κυριακή το βράδυ ήρθε ένας κύριος και το πήρε. Και ξέρεις τι έδωσε στη Μαρία; Ένα κουτί γλυκά!", ru: "Отдал Марии. В воскресенье вечером пришёл какой-то господин и забрал его. И знаешь, что он дал Марии? Коробку сладостей!" },
  ```
- **nit · `extraWords` transcriptions:** `"э́фага, фа́гамэ"` → `"э́фаγа, фа́γаме"`, `"э́доса, до́самэ"` → `"э́ðоса, ðо́саме"`.

### l07 «Μίλησα, ρώτησα»

- **trap (verified) · s[3] ex[11].** `Έβρεξε, για αυτό η γάτα ήρθε αμέσως.` → wrong. `για αυτό` is the full form of the lesson's new word and equally standard. Belongs in `checkAnswer`.
- **weak · s[2], `p` after the μιλάω table.** Current: `В этих формах всегда не меньше трёх слогов, поэтому έ- не нужно…`. False: `ζω → έζησα`, taught in l16 of this epoch.
  ```ts
  { kind: "p", text: "В этих формах почти всегда не меньше трёх слогов, поэтому έ- не нужно. Исключение — совсем короткие глаголы: ζω → έζησα (урок 16). Окончания обычные: -α, -ες, -ε, -αμε, -ατε, -αν" },
  ```
- **nit · s[4] model.** Nikos is phoned «in the evening» about an umbrella in the café and «then asked Sofia», who drinks her coffee there in the morning. Harmless; `Το άλλο πρωί ρώτησε τη Σοφία…` would make it true to the people.

### l08 «Ήμουν, είχα»

- **weak · s[2], third `p`.** Current ending: `Русское «не было чего-то» — это δεν είχε, не δεν ήταν`. Too broad: the next lesson's text has `Δίπλα της δεν ήταν κανένας`, l20 has `Το πορτοφόλι δεν ήταν εκεί`, l14 `Η Ελένη και η Κάτια δεν ήταν στο σπίτι`. The rule is about existence of things, not about a known thing or person being absent.
  ```ts
  { kind: "p", text: "Безличное έχει («есть, имеется») в прошедшем — είχε: Είχε πολύ κόσμο — «было много народу». Δεν είχε ζεστό νερό — «не было горячей воды». Русское «не было чего-то» (воды, мест, времени, парковки) — это δεν είχε, не δεν ήταν. Но если речь о том, что кто-то или что-то известное не находилось на месте, это είμαι: Η Κάτια δεν ήταν στο σπίτι. Το πορτοφόλι δεν ήταν εκεί. «Никого не было» можно сказать обоими способами: Δεν είχε κανέναν / Δεν ήταν κανένας" },
  ```
- **trap · s[3] ex[15] build.** `Πού ήσουν χθες το βράδυ;` — `Χθες το βράδυ πού ήσουν;` is equally natural, and LESSON_PROMPT bans a build with a movable time adverbial. Replace in place with a sentence that has one order and drills ήξερα (which the practice otherwise types only once):
  ```ts
  { kind: "build", ru: "Я не знал твой адрес.", answer: "Δεν ήξερα τη διεύθυνσή σου.", extra: ["ήξερες", "ξέρα"] },
  ```
- **nit · s[2], ήθελα block.** Add the other two paradigms: `μπορούσα, μπορούσες, μπορούσε, μπορούσαμε, μπορούσατε, μπορούσαν; ήξερα … ξέραμε, ξέρατε, ήξεραν`.
- **nit · s[4] model[0].** `Πέρσι τον Ιούλιο ήμουν τρεις μέρες στην Πάφο με έναν φίλο μου.` A trip to Paphos in July 2025 is a new fact about Pavel (he came to Cyprus in 2025; «The people» does not say when), and in l10 nobody knows he has been to Paphos. Either record it or make the model neutral: `Πέρσι τον Οκτώβριο ήμουν τρεις μέρες στη Λεμεσό με έναν φίλο μου.`
- **nit · s[3] ex[0], ex[1], ex[3], ex[8], ex[12].** `ήμουνα`, `ήτανε`, `ήσαστε`, `ήμαστε`, `προχτές` are automatic in `checkAnswer` (checked by script); the hand-listed copies can go.

### l09 Practice: a story

- **trap (verified) · s[1] ex[11].** «Рядом с чемоданом никого не было.» rejects `Δίπλα στη βαλίτσα δεν είχε κανέναν.` and `Δεν είχε κανέναν δίπλα στη βαλίτσα.` — the very construction l08 tells the learner to use for «не было».
  ```ts
  { kind: "translate", ru: "Рядом с чемоданом никого не было.", answer: "Δίπλα στη βαλίτσα δεν ήταν κανένας.", accept: ["Δίπλα στη βαλίτσα δεν ήταν κανείς.", "Δεν ήταν κανένας δίπλα στη βαλίτσα.", "Δεν ήταν κανείς δίπλα στη βαλίτσα.", "Κανένας δεν ήταν δίπλα στη βαλίτσα.", "Κανείς δεν ήταν δίπλα στη βαλίτσα.", "Δίπλα στη βαλίτσα δεν είχε κανέναν.", "Δεν είχε κανέναν δίπλα στη βαλίτσα."] },
  ```
- **nit · s[0] text[11].** `Ο σκύλος πήρε ένα λουκάνικο. Το βρήκε πρώτος!` The dog found the sausages (plural), not the one he was given: `Τα βρήκε πρώτος!` (ru: «Он ведь нашёл их первым!»).
- **nit · s[1] ex[4].** The question `Πού ήταν ο κύριος με τη βαλίτσα;` is answered by `Πήγε για έναν καφέ`, and «ο κύριος με τη βαλίτσα» can be confused with «έναν κύριο με δύο παιδιά».
  ```ts
  { kind: "choose", question: "Γιατί δεν ήταν ο κύριος δίπλα στη βαλίτσα του;", options: ["Επειδή πήγε για έναν καφέ", "Επειδή ήταν ήδη στο αεροπλάνο", "Επειδή έψαξε τον γιο του"], answer: "Επειδή πήγε για έναν καφέ" },
  ```
- **nit · s[0].** Four glossed untaught words in one text (ο σκύλος, τα λουκάνικα, η πτήση, μόνη της); the limit is three. `ο σκύλος` is a deck word (day 207) and appears five times: teach it (see debt list).

### l10 «Ένα ταξίδι»

- **nit · s[3] speak.** The AI's planted mistake is `Μείνατε κι εσείς στο ξενοδοχείο κοντά στο λιμάνι;`. The learner can only answer with the hotel's name: nothing says whether «Αφροδίτη» is by the harbour, and Anna's own hotel in l05 was `κοντά στη θάλασσα`, with no harbour and no name. A mistake about a fact the learner holds is easier to correct in Greek:
  ```ts
  scenario:
    "Среда, вечер. Ты вернулся из Пафоса, куда ездил на Пасху с Ирой и Катей на Ириной машине. Звонит Анна: она была в Пафосе в марте с сыном и хочет знать всё. Она уверена, что вы ездили на автобусе и что ты, конечно, не купался.",
  // in aiRole, replace the sentence about the mistake:
  "… Один раз ошибается (Πήγατε με το λεωφορείο, σωστά;) и ждёт поправки. …"
  ```
- **nit · s[0] text[3].** `Το δωμάτιό μας είναι μικρό` — one room for Ira, Katya and Pavel. `Τα δωμάτιά μας είναι μικρά, αλλά καθαρά, και έχουν θέα στη θάλασσα.` (gap ex[4] `Το δωμάτιό μας έχει ___` can stay as a separate sentence).

### l11 «Δεν πήγα»

- **weak · s[1] line[12] and the grammar table.** `Δεν έβαλα! Κάθε πρωί βάζω, και δεν το ξέχασα ποτέ.` He forgot it yesterday; «I never forgot it» in the aorist contradicts the sentence before it (Greek needs `δεν το είχα ξεχάσει ποτέ`, not taught).
  ```ts
  { who: "Νίκος", el: "Δεν έβαλα! Κάθε πρωί βάζω: πρώτη φορά το ξέχασα. Πλήρωσα είκοσι ευρώ για ένα ποτήρι νερό.", ru: "Не налил! Каждое утро наливаю — и вот впервые забыл. Заплатил двадцать евро за стакан воды." },
  // s[2] table, first row
  ["δεν … ποτέ", "никогда не", "Δεν έφαγα ποτέ φλαούνες."],
  // s[2] last p
  { kind: "p", text: "Типичная ошибка: одно отрицание, как в английском (Ποτέ έφαγα φλαούνες вместо Δεν έφαγα ποτέ φλαούνες), и ακόμα вместо πια: Δεν παίζει ακόμα — «он ещё не играет», Δεν παίζει πια — «он больше не играет»" },
  ```
- **weak · s[3] ex[2] and ex[16].** The same sentence twice in one step: gap `Δεν το έστειλα ___.` and the correct-sentence spot `Δεν το έστειλα ακόμα.` (found by script). Change the spot in place:
  ```ts
  { kind: "spot", el: "Δεν το διάβασα ακόμα.", fix: "Δεν το διάβασα ακόμα.", ru: "Я её ещё не читал.", explain: "δεν + το + глагол + ακόμα: всё верно" },
  ```
- **trap (verified) · s[3] ex[11].** «Я оставил сумку в машине.» rejects `Άφησα την τσάντα στο αυτοκίνητό μου.` while it accepts `την τσάντα μου`. Add: `"Άφησα την τσάντα στο αυτοκίνητό μου."`, `"Άφησα την τσάντα μου στο αυτοκίνητό μου."`.
- **weak · s[4] model[3].** `Χθες άφησα το κινητό μου στο γραφείο` — Pavel works from home and has no office. → `Χθες άφησα το κινητό μου στο σπίτι και δεν τηλεφώνησα στη μητέρα μου.`

### l12 «Σηκώθηκα, κάθισα»

- **error · s[1] text[5] and text[7].** `«Το γυμναστήριο ανοίγει στις επτά!…»` and `Τρεις πελάτες ήταν ήδη μπροστά στην πόρτα. Είπα «συγγνώμη» και άνοιξα.` The gym opens at 6:00 Monday–Friday (e3-l14: `από τις έξι το πρωί μέχρι τις έντεκα το βράδυ`); LESSON_PROMPT, «Local fact», says in so many words that 7:00 is Ira's shift and not the opening hour.
- **weak · s[1] text[2] vs s[3] ex[1].** `Την Πέμπτη όμως κοιμήθηκα αργά. Το πρωί…` — went to bed late on Thursday, so the bad morning is Friday; but gap ex[1] says `Την Πέμπτη η Ίρα σηκώθηκε αργά`. A learner will also read `κοιμήθηκα αργά` as «проспала». Pin the days.
  ```ts
  { el: "Την Τετάρτη το βράδυ όμως κοιμήθηκα αργά. Την Πέμπτη το πρωί δεν άκουσα το ξυπνητήρι. Ξύπνησα στις έξι και είκοσι!", ru: "Но в среду вечером я легла поздно. В четверг утром я не услышала будильник. Проснулась в шесть двадцать!" },
  { el: "Φοβήθηκα: «Η δουλειά μου αρχίζει στις επτά! Τι λέω τώρα στον κύριο Σταύρο;»", ru: "Я испугалась: «Моя смена начинается в семь! Что я теперь скажу господину Ставросу?»" },
  { el: "Τρεις πελάτες ήταν ήδη εκεί. Είπα «συγγνώμη» και άρχισα αμέσως τη δουλειά.", ru: "Три клиента уже были там. Я сказала «извините» и сразу взялась за работу." },
  ```
  The listen item ex[12] (`Το πρωί δεν άκουσα το ξυπνητήρι.`) is still a substring of the new line.
- **trap · s[3] ex[14] build.** `Η Ίρα σηκώθηκε και ντύθηκε γρήγορα.` — `…και γρήγορα ντύθηκε` follows the Russian word order exactly («и быстро оделась») and is grammatical. No adverb:
  ```ts
  { kind: "build", ru: "Ира встала, оделась и вышла из дома.", answer: "Η Ίρα σηκώθηκε, ντύθηκε και βγήκε από το σπίτι.", extra: ["σηκώθηκα", "ντύθηκες"] },
  ```
- **nit · s[3] ex[3], ex[10].** `Κάθησα`, `Καθήσαμε` are automatic in `checkAnswer`.

### l13 «Τον είδα χθες»

- **error (checker, verified) · s[3] ex[7].** `Το συνάντησα στη σκάλα.` → **correct**. `dropNu` treats the clitic `τον` as the article and drops its ν before σ. This is the mistake the lesson exists to prevent. Fix in `checkAnswer` (see «Systemic»); until then the item cannot test what it claims.
- **trap · s[3] ex[14] build.** Extra tile `εμένα` gives `Γιατί δεν μου το είπες εμένα;` — correct Greek for the same Russian sentence, marked wrong.
  ```ts
  { kind: "build", ru: "Почему ты мне этого не сказал?", answer: "Γιατί δεν μου το είπες;", extra: ["με", "είπεις"] },
  ```
- **trap (verified) · s[3] ex[8].** Two listed variants change different parts, their combination is missing (LESSON_PROMPT, `accept` rule (a)), and `ένα μυστικό` is rejected. Add:
  ```ts
  "Το είπες σε αυτή; — Όχι, αυτό είναι μυστικό.", "Το είπες σε αυτήν; — Όχι, αυτό είναι μυστικό.", "Της το είπες; — Όχι, είναι ένα μυστικό."
  ```
- **trap (verified) · s[3] ex[9].** «Я отправил ему сообщение.» rejects `Του έστειλα το μήνυμα.` (Russian has no article; the dialogue of l11 says `έστειλες το μήνυμα`). Add it.
- **weak · s[4] model[2].** `Το βράδυ τον κάλεσα στο σπίτι μου.` On that Thursday evening Kostas, Pavel and everyone else are at Eleni's surprise party in «Θάλασσα» (l13 dialogue, l14 diary). → `Το Σάββατο τον κάλεσα στο σπίτι μου.`

### l14 Practice: a diary

- **trap (verified) · s[1] ex[12].** `Την Κυριακή σχεδόν τίποτα δεν έκανα.` → wrong, although l11 ex[10] accepts the same order (`Σχεδόν τίποτα δεν φάγαμε.`). Level the lists: add `"Την Κυριακή σχεδόν τίποτα δεν έκανα."`.
- **nit · s[2] text[5].** `Είσαι στο σπίτι αύριο το πρωί;` — LESSON_PROMPT gives `Θα είσαι στο σπίτι;` as the model for exactly this («do not avoid θα where it is allowed»). → `Θα είσαι στο σπίτι αύριο το πρωί;`
- **nit · s[0] text[4].** `Πρώτα η Ελένη δεν κατάλαβε τίποτα.` For «at first» Greek says `Στην αρχή` (taught in l17). Fine to leave; better: `Στην αρχή η Ελένη δεν κατάλαβε τίποτα` with gap ex[8] changed to match.

### l15 «Μια δύσκολη μέρα»

- **weak · s[0] text[7].** `Σε μία ώρα τα είδα: ήταν μέσα στο αυτοκίνητο!` `σε μία ώρα` with a past verb means «за час»; «через час (спустя)» is `μετά από μία ώρα`.
  ```ts
  { el: "Μετά από μία ώρα τα είδα: ήταν μέσα στο αυτοκίνητο! Τηλεφώνησα στη γυναίκα μου από το τηλέφωνο ενός συναδέλφου, και ήρθε με τα άλλα κλειδιά.", ru: "Через час я их увидел: они были внутри машины! Я позвонил жене с телефона коллеги, и она приехала со вторыми ключами." },
  ```
- **trap (verified) · s[1] ex[6].** «У меня был очень трудный день.» rejects `Είχα πολύ δύσκολη μέρα.` (natural without the article after πολύ). Add `accept: ["Είχα πολύ δύσκολη μέρα."]`.
- **nit · s[0] text[2], text[4].** Giorgos lives near the airport, gets up at seven and arrives at half past eight. `έφτασα στο αεροδρόμιο στις οκτώ` is enough of a lateness.

### l16 «Πότε γεννήθηκες;»

- **trap · s[3] ex[15] spot.** `[Γέννησα] στη Μόσχα.` is a grammatical sentence («я родила в Москве»), true for some learners. LESSON_PROMPT: the bracketed part must be wrong in every reading. With a male subject no reading survives:
  ```ts
  { kind: "spot", el: "Ο Νίκος [γέννησε] στη Λάρνακα.", fix: "Ο Νίκος γεννήθηκε στη Λάρνακα.", ru: "Никос родился в Ларнаке.", explain: "«Родился» — γεννήθηκε; γέννησε — «родила»" },
  ```
- **trap · s[3] ex[14] build.** `Ήρθε για διακοπές με μια φίλη της.` = `Ήρθε με μια φίλη της για διακοπές.` Two prepositional phrases swap freely.
  ```ts
  { kind: "build", ru: "Никос не окончил университет.", answer: "Ο Νίκος δεν τελείωσε το πανεπιστήμιο.", extra: ["τελείωσα", "τον"] },
  ```
- **trap (verified) · s[3] ex[11].** «Его дедушка прожил всю жизнь в Ларнаке.» rejects `έμεινε`, which l03's table glosses as «остался, пробыл, жил». Add `"Ο παππούς του έμεινε όλη του τη ζωή στη Λάρνακα."`, `"Ο παππούς του έμεινε όλη τη ζωή του στη Λάρνακα."`, `"Ο παππούς του έμεινε στη Λάρνακα όλη του τη ζωή."`.
- **weak · s[1] line[13].** `Σε έναν χρόνο μετακόμισε στη Λάρνακα.` → `Μετά από έναν χρόνο μετακόμισε στη Λάρνακα.` (see l15, l17).
- **nit · s[2].** `παντρεύομαι — без предлога: Ο Νίκος παντρεύτηκε τη Μαρία`. Both exist: `παντρεύτηκε τη Μαρία` and `παντρεύτηκε με τη Μαρία`. Say «без предлога или с με».
- **nit · s[4] model[3].** `Δούλεψα σε μια μεγάλη εταιρεία.` Pavel still works for a big company (e4-l01); the aorist says he no longer does. `Μετά άρχισα δουλειά σε μια μεγάλη εταιρεία.`

### l17 «Πριν από δέκα χρόνια»

- **trap · s[3] ex[14] build.** `Η σχολή άνοιξε τον Μάρτιο του 2016.` The lesson's own reading has the other order (`Τον Μάρτιο του 2016 η σχολή άνοιξε…`).
  ```ts
  { kind: "build", ru: "Когда вы переехали в центр?", answer: "Πότε μετακομίσατε στο κέντρο;", extra: ["μετακόμισατε", "στον"] },
  ```
- **trap (verified) · s[3] ex[11].** «В последний раз я видел его в мае.» lists five orders and rejects `Τον Μάιο τον είδα τελευταία φορά.`, `Τον Μάιο τον είδα για τελευταία φορά.`, `Τον είδα την τελευταία φορά τον Μάιο.` Add them.
- **weak · s[2].** The table gives `μετά από έναν χρόνο — через год, год спустя`, but e3-l06 taught `σε είκοσι λεπτά — через двадцать минут`. A Russian has one «через» for both; the note must separate them. Append to the grammar step:
  ```ts
  { kind: "p", text: "У русского «через» два греческих перевода. В рассказе о прошлом, «спустя»: μετά από έναν χρόνο μετακόμισε — «через год она переехала». О будущем и о том, сколько времени заняло дело: σε μία ώρα — «через час (приду)», φτάσαμε σε μία ώρα — «доехали за час»" },
  ```
- **weak · s[4] model[4].** `Πριν από έναν μήνα έδωσα εξετάσεις για το Α1.` The exam is in May; «a month ago» puts this lesson at the end of June, after l20's Kataklysmos (29 May – 1 June) and after l19, where the exam has only just happened. → `Τον Μάιο έδωσα εξετάσεις για το Α1.` (the hint «Πριν από … / Στο τέλος …» still ticks on model[5]).
- **weak · `extraWords`.** `η χρονιά` is explained in a grammar note, used twice in the reading, in two exercise prompts and in the write model, but is not a word of the lesson. Append:
  ```ts
  { el: "η χρονιά", tr: "и хронья́", ru: "год (как прожитый отрезок)", example: { el: "Ήταν μια δύσκολη χρονιά.", ru: "Это был трудный год." } },
  ```
- **nit · s[1] text[1] and s[2] first `ex`.** The Russian already says «открыла свои двери»; the Greek idiom is plural too: `η σχολή άνοιξε τις πόρτες της`.
- **nit · `extraWords` transcriptions:** `"ди́о хилья́дэс"` → `"ðи́о хилья́ðес"`, `"и дэкаэти́а"` → `"и ðекаэти́а"`.
- **nit · continuity.** κύριος Μιχάλης «joined in 2018» here and has a class at «Άλφα» in e4-l17, but e3-l01 lists a κύριος Μιχάλης among the teachers of the primary school by Agios Lazaros. Two people with one name; say so in «The people».

### l18 «Η ιστορία της Κύπρου»

- **weak · s[1] text[2].** `…έχτισαν πόλεις. Μία από αυτές ήταν το Κίτιο.` Kition as a Greek foundation is contested; it is best known as a Phoenician city-kingdom (Zeno himself is usually described as of Phoenician descent). A guest booklet would not commit to this, and the course should not teach it as a fact.
  ```ts
  { el: "Οι αρχαίοι Έλληνες ήρθαν στο νησί πριν από τρεις χιλιάδες χρόνια και έχτισαν πόλεις. Μία πολύ παλιά πόλη του νησιού ήταν το Κίτιο. Σήμερα τη λέμε Λάρνακα.", ru: "Древние греки пришли на остров три тысячи лет назад и построили города. Одним из очень древних городов острова был Китион. Сегодня мы называем его Ларнакой." },
  ```
- **trap (verified) · s[3] ex[0].** `έκτισαν` → wrong. `κτίζω` is the formal twin of `χτίζω` and the usual spelling on Cypriot signs. Belongs in `checkAnswer`.
- **trap · s[3] ex[14] build.** `Μετά τον πόλεμο η πόλη μεγάλωσε πολύ.` = `Η πόλη μεγάλωσε πολύ μετά τον πόλεμο.` Also the extra tile `"ο πόλεμος"` is two words on one tile.
  ```ts
  { kind: "build", ru: "У Ларнаки очень большая история.", answer: "Η Λάρνακα έχει πολύ μεγάλη ιστορία.", extra: ["μεγάλο", "ιστορίας"] },
  ```
- **trap (verified) · s[3] ex[9].** Three movable parts (κάθε χρόνο, εδώ, subject): five orders listed, and `Πολλοί τουρίστες έρχονται κάθε χρόνο εδώ.`, `Εδώ έρχονται πολλοί τουρίστες κάθε χρόνο.`, `Εδώ κάθε χρόνο έρχονται πολλοί τουρίστες.` are rejected. Remove one slot:
  ```ts
  { kind: "translate", ru: "Каждый год приезжает много туристов.", answer: "Κάθε χρόνο έρχονται πολλοί τουρίστες.", accept: ["Κάθε χρόνο πολλοί τουρίστες έρχονται.", "Πολλοί τουρίστες έρχονται κάθε χρόνο.", "Έρχονται πολλοί τουρίστες κάθε χρόνο."] },
  ```
- **trap (verified) · s[3] ex[10].** `Η ιστορία της αρχαίας Ελλάδας μου αρέσει.` → wrong (`accept` policy, point 10). Add `accept: ["Η ιστορία της αρχαίας Ελλάδας μου αρέσει.", "Εμένα μου αρέσει η ιστορία της αρχαίας Ελλάδας."]`.
- **weak · `extraWords`.** `το εκατομμύριο` is in the reading, a grammar table, a gap prompt and the write model, glossed but not taught. Append:
  ```ts
  { el: "το εκατομμύριο", tr: "то экатоми́рьо", ru: "миллион", example: { el: "Το νησί έχει ένα εκατομμύριο κατοίκους.", ru: "На острове миллион жителей." } },
  ```
- **nit · s[1] text[9].** `το 2008 πήρε το ευρώ` — Greeks say `μπήκε στο ευρώ`: `Το 2004 η Κύπρος μπήκε στην Ευρωπαϊκή Ένωση και το 2008 στο ευρώ.` (the first `ex` of the grammar and the opening `p` list `πήρε`; drop it there).
- **nit · s[1] text[7].** `από τότε το νησί έχει δύο μέρη` → `από τότε το νησί είναι χωρισμένο σε δύο μέρη` with «(χωρισμένο — разделён)» in the Russian line. Tone stays neutral.

### l19 Practice: epoch 5

- **nit · s[0] text[5].** `«Όλη η Λάρνακα αγόρασε ρούχα από μένα»` — thirty-five years of customers is the imperfect's job (`αγόραζε`); the aorist is defensible as a summary. `«Όλη η Λάρνακα πέρασε από το μαγαζί μου»` says it in the aorist without strain.
- No other findings. Dates and ages check out (see the table above).

### l20 «Τεστ A2.1»

- **error · s[0] `title`.** `…письмо (40 минут)…` for A2. Official guide 2022, table «Παραγωγή γραπτού λόγου»: `Α1 2 40 λεπτά · Α2 2 45 λεπτά`; speaking `Α2 … 12 λεπτά`. The guide's A2 sample page prints «Διάρκεια: 40 λεπτά», so the two places disagree; LESSON_PROMPT requires every exam statement to be in the guide. Check the current A2 sample paper's cover and state that number; until then:
  ```ts
  title: "Часть 1. Чтение: статья из городской газеты. На экзамене A2 те же четыре части, что и на A1: чтение (30 минут, четыре задания), аудирование (25 минут), письмо (45 минут по таблице официального руководства) и говорение в паре (12 минут); каждая даёт 25 баллов. Чтобы сдать, нужно набрать не меньше 15 из 25 в каждой части. Этот тест короче: один текст и одна запись вместо четырёх. Тексты на экзамене длиннее, и в них много прошедшего времени — как здесь",
  ```
  (The pass rule and «how this differs from the paper» are both required by LESSON_PROMPT for exam-format lessons and are missing now. Verify the 15-of-25 rule for A2 in the guide before publishing it.)
- **weak · s[0] text[3] vs s[1] ex[5].** `Το βράδυ είχε μουσική μέχρι τις δώδεκα` — which evening? The statement `Το Σάββατο η μουσική τελείωσε στις δώδεκα` is marked Σωστό, but a careful reader can answer «Το κείμενο δεν το λέει». → `Το Σάββατο το βράδυ είχε μουσική μέχρι τις δώδεκα, και ο κόσμος χόρεψε στον δρόμο.` (This also lifts the reading from 149 to 151 words; the A2 minimum in LESSON_PROMPT is 150.)
- **weak · s[0] text[6].** `Η γιορτή τελειώνει τη Δευτέρα το βράδυ.` A checkable local fact: the Larnaca fair usually runs about six days, to the Wednesday after Kataklysmos Monday. Keep it vague:
  ```ts
  { el: "Η Δευτέρα είναι η μεγάλη μέρα της γιορτής. Τη Δευτέρα οι τράπεζες και τα σχολεία θα είναι κλειστά, αλλά τα μαγαζιά στην παραλία θα είναι ανοιχτά μέχρι αργά.", ru: "Понедельник — главный день праздника. В понедельник банки и школы будут закрыты, но лавки на набережной будут открыты допоздна." },
  ```
  and change «to Monday 1 June» in «The people» to «from Friday 29 May; Kataklysmos Monday is 1 June».
- **trap (verified) · s[4] ex[10].** «Где ты родился и где вырос?» rejects `Πού γεννήθηκες και μεγάλωσες;`. Add it to `accept`.
- **nit · s[4] ex[15] build.** `Δεν μου είπε τίποτα.` — `Τίποτα δεν μου είπε.` is grammatical (emphatic). Low risk; `Δεν μου το είπε ακόμα`-type sentences have the same problem, so leave it or swap for `Δεν μου έδωσε το βιβλίο.`
- **nit · s[1].** The three options Σωστό / Λάθος / Το κείμενο δεν το λέει are shuffled on every render (`exerciseItem` shuffles `choose` options). For true / false items a fixed order reads better; that is a small change in `src/program/index.ts`, not in the content.

## Systemic observations

### Variants that belong in `checkAnswer`, not in `accept`

1. **`dropNu` and the clitic `τον` (error).** `Το συνάντησα` is accepted for `Τον συνάντησα`; the same will happen to every `Τον ρώτησα / Τον βοήθησα / Δεν τον φοβήθηκα` in later epochs. `dropNu` should leave `τον` alone when the next word is a verb form (the checker already builds verb forms from the deck and `PAST_FORMS`; it needs the 3rd persons too), or when `τον` follows `δεν / να / θα / μην`. Test cases: `["Το συνάντησα στη σκάλα.", ["Τον συνάντησα στη σκάλα."], "wrong"]`, `["Δεν το ρώτησα.", ["Δεν τον ρώτησα."], "wrong"]`, and the existing `Το χειμώνα…` must stay correct.
2. **`για αυτό` = `γι' αυτό`** (after apostrophes are stripped: `για αυτ` → `γι αυτ`). Also `για αυτόν / αυτήν`.
3. **`μπύρα` = `μπίρα`.**
4. **`κτίζω` = `χτίζω`** (`κτίζ` → `χτίζ`, `κτισ` → `χτισ`, with and without the augment).
5. **`πως` = `ότι`** as a conjunction. It is listed by hand in l08 ex[11], l09 s[3] ex[7], l14 s[3] ex[7] and missing wherever else ότι appears in a translate. Unaccented `πως` after a verb of saying is safe to canonise.
6. **Years and numbers as digits or words.** Each year item now lists a few orders with the year spelled out and misses the rest (verified on l18 s[3] ex[8]: `Το χίλια εννιακόσια εβδομήντα τέσσερα έγινε πόλεμος.` is wrong while `Το 1974 έγινε πόλεμος.` is listed; a year in words against a digit answer is wrong everywhere). One number-normalising step in `checkAnswer` (digits ↔ words, 1–2999, including `εικοσιπέντε` beside `είκοσι πέντε`) removes this whole class and closes the open item «Dictation with numbers».
7. **3rd-person subject pronoun** (`Αυτή χτύπησε…`, `Αυτός είπε…`, `Το 1980 αυτοί άνοιξαν…`): not automatic (verified: `Αυτή χτύπησε την πόρτα.` is wrong against `Χτύπησε την πόρτα.`), so it depends on each hand-written list. Since `PAST_FORMS` already derives the other persons, deriving `-ε` / `-αν` and offering `αυτός / αυτή / αυτοί / αυτές` the same way as 1st / 2nd person would level the epoch.
8. **Redundant entries** (45 by script: each is already accepted without being listed) that LESSON_PROMPT says not to list: `-ανε` forms (l01 s[3] ex[6]; l03 s[3] ex[1], ex[5]; l04 s[1] ex[10]; l07 s[3] ex[3]; l09 s[1] ex[8], ex[12]; l12 s[3] ex[2]; l14 s[3] ex[7]; l16 s[3] ex[4]; l17 s[3] ex[10]; l18 s[3] ex[0], ex[11]; l19 s[1] ex[9], ex[12], s[3] ex[6], ex[7]; l20 s[4] ex[3], ex[17]), `ήμουνα / ήτανε / ήσαστε / ήμαστε / προχτές` (l08 s[3]; l10 s[1] ex[5]), `Κάθησα / Καθήσαμε` (l12 s[3] ex[3], ex[10]), pronoun copies with `εσείς` (l10 s[1] ex[8]). Harmless, but they hide which entries are doing real work.

### Build

Six of thirteen builds fail the course's own rule, always for the same reason: the sentence was taken from the text with its time, place or manner phrase. In a past-tense epoch almost every natural sentence has one. Practical rule for the author: a build is either (a) negation + clitics + verb (`Γιατί δεν μου το είπες;`, `Δεν ήξερα τη διεύθυνσή σου.`), (b) subject + verb + one object, or (c) a wh-question without an adverbial. A validator check is cheap: warn when a `build` answer contains a time word (`χθες, σήμερα, αύριο, πρωί, βράδυ, τώρα, μετά, πριν, πάντα`, a weekday, a month, a 4-digit year) or two `σε / με / για / από` phrases.

### Spot

Every practice step has three spots and exactly one of them is correct. After a few lessons the learner counts instead of reading. LESSON_PROMPT allows a step with none; use it, and occasionally two.

### Transcriptions

The deck writes θ, ð and γ (`каθо́лу`, `ðи́но`, `аγора́зо`) and mostly `е`. Epoch 5's `extraWords` write т / д / г and `э` in about a dozen cards (listed per lesson above: l01, l03, l06, l16 `"мэгало́но"` → `"меγало́но"`, l17). A learner who relies on `tr` gets «ирта» for ήρθα.

### Aspect

The epoch never puts an aorist next to a habit marker, which is right. Two places lean on the «complexive» aorist where a Greek ear expects the imperfect (l19 `αγόρασε ρούχα από μένα` over 35 years; l08 `το παράθυρο ήταν πάνω από το πάρκιγκ` is fine). Once l01 says plainly that «каждый день ходил» is a different tense, the learner is protected.

### Curriculum overlap created by this epoch

Epoch 5 now teaches things that later plans still list as new: double negation with ποτέ / τίποτα / κανένας / καθόλου (e6 «Κανείς δεν ήρθε»), the passive aorist of frequent verbs (e7 «Έγινε, χάρηκα»), and two clitics before the verb (e7 «Μου το έδωσε»). Those three core slots should be re-planned as extension lessons (πουθενά / ούτε, χάθηκα / βρέθηκα / the true passive, clitics with the imperative and the future) before epoch 6 is written.

## Recommended changes to `docs/LESSON_PROMPT.md`

1. **Build (add to the two existing paragraphs):** «Also movable: two prepositional phrases after one verb (`για διακοπές` / `με μια φίλη της`), a fronted time or place phrase with any verb (`Τον Μάρτιο του 2016 …`, `Μετά τον πόλεμο …`), and a time adverbial in a wh-question (`Πού ήσουν χθες το βράδυ;` = `Χθες το βράδυ πού ήσουν;`). A strong pronoun (`εμένα`, `εσένα`) is never an extra tile: clitic doubling makes it grammatical. An extra tile is one word.»
2. **Spot:** «`γέννησα`, `έμαθα` (taught), `πέρασα` and other transitive / intransitive pairs are grammatical with no object: `[Γέννησα] στη Μόσχα` is a correct sentence. Give the sentence a subject that excludes the other reading.»
3. **«Через» in the past:** «`σε` + time with a past verb means how long it took (`φτάσαμε σε μία ώρα`, `ήρθαν σε τρία λεπτά`). ‘An hour later, a year later’ is `μετά από μία ώρα`, `μετά από έναν χρόνο`.»
4. **Aorist + ποτέ:** «Allowed for a closed period (`Στη Ρωσία δεν έφαγα ποτέ…`) and for life experience. Not for ‘never before now’ right after the event has happened (`το ξέχασα… δεν το ξέχασα ποτέ`): that is the pluperfect.»
5. **`δεν είχε` / `δεν ήταν`:** «`δεν είχε` for existence of things; `δεν ήταν` for a known person or thing not being somewhere; for ‘nobody was there’ both, and both go in `accept`.»
6. **Grammar notes, «всегда» again:** the l07 claim about three syllables failed on a verb taught nine lessons later. Add to the existing rule: «check every ‘всегда’ against the verbs of the whole epoch plan, not only of the lesson».
7. **Exam facts:** the guide gives A2 writing as 45 minutes in its table and 40 on its sample page, and A2 speaking as 12 minutes. Record which figure the current A2 sample paper prints, and add the A2 line (30 / 25 / 40 or 45 / 12) next to the A1 one so that epochs 6–8 quote one source.
8. **Write models and new facts:** «A model in Pavel's voice may not invent a trip, a job or a date (l08: Paphos in July 2025; l11: an office; l17: two weeks in a hotel, the exam ‘a month ago’). Either the fact is in ‘The people’ or the model uses one that is.» If the l17 hotel fact stays, add it to «The people».
9. **Words used in a write model or an exercise prompt** must be in `words` / `extraWords` even when a grammar note explains them (`η χρονιά`, `το εκατομμύριο`). The validator checks typed answers only; it could also check write models.
10. **«The people», additions and corrections:** κυρία Δέσποινα's birthday falls between June and December (born 1953, still 72 in May 2026); Nikos turns 36 on 6 December 2025 if his age is ever stated again; «η ταβέρνα της Μαρίας» means where she works, she does not own it; there are two κύριος Μιχάλης (primary school, e3-l01; «Άλφα», e4-l17 and e5-l17), or rename one; Kataklysmos: «from Friday 29 May; the Monday is 1 June» without an end date; l12 as corrected (Ira's shift starts at 7:00, the gym is open from 6:00).
11. **Vocabulary debt for epoch 6.** Still unpaid from the epoch 4 list: `το τρένο`, `το θέατρο`, `τα μαλλιά`, `η εικόνα`, `εργάζομαι`, `τα έπιπλα`, `το υπνοδωμάτιο`, `η γυμναστική`, `το βόλεϊ`, `το ισόγειο`, `η Καθαρά Δευτέρα`, `ο ένοικος`. New, used in epoch 5 texts with a gloss and never taught: `ο σκύλος` (5 uses), `το κείμενο`, `η πτήση`, `μόνος μου / μόνη της`, `κερνάω` (4 uses, three lessons), `λοιπόν`, `ο θόρυβος`, `η λίμνη`, `χαλασμένος`, `ύστερα` / `έπειτα` (accepted in l05, taught nowhere).
12. **A rule I would change.** «Essay length from the curriculum» gives 100–120 and 110–130 words in l05, l10, l15, above the real A2 task (80–100) and after three to nine lessons of a new tense. Longer is not harder in the useful way: the learner pads. I would set the task essays of an A2 epoch to the exam's 80–100 words and spend the difference on a second, shorter text in another register (a note, a complaint), which is what the paper's part 2 asks for.

## What I would do first

1. Fix `dropNu` and add the three doublets (`για αυτό`, `μπύρα`, `κτίζω`) with test cases.
2. Replace the six builds and the `Γέννησα` spot.
3. Apply the l12 text fix, the three grammar-note fixes (l07, l08, l11) and the two `μετά από` lines.
4. Settle the A2 writing time against the current sample paper and rewrite the l20 title.
5. Add the `accept` entries, the two `extraWords`, the model corrections; then the nits.

None of this inserts, deletes or reorders a lesson, step or exercise: every change is in place, or an entry appended to an `accept` / `extraWords` array or to the end of a grammar step.

## Status: applied

Verified in the main session and applied with one patch script (backup kept in the session scratchpad).

- **Applied as proposed:** all 3 errors, all 21 traps and the 18 weak points: the six `build` replacements and the `εμένα` tile, the `Γέννησα` spot, the l12 story (shift at 7:00, Wednesday night / Thursday morning), the l07, l08 and l11 grammar notes, both `μετά από` lines and the «через» note in l17, the l11 repeated spot, every listed `accept` gap, `η χρονιά` and `το εκατομμύριο` as extra words, the model corrections (l08, l11, l13, l16, l17), l18 Kition wording and `μπήκε … στο ευρώ`, l20 Saturday music and the vague end of the fair, transcriptions.
- **Checker (`src/lib/greek.ts`, cases in `scripts/check-answers.mjs`):** the pronoun `τον` keeps its ν before a verb form or after δεν / να / θα / μην / ας; `για αυτό`, `μπύρα`, `κτίζω` and `πως` for `ότι` are automatic.
- **l20 title:** A2 writing is given as «40–45 минут: в официальном руководстве стоят обе цифры»; the pass rule, speaking time and the difference from the real paper are added.
- **Deviations:** l18 ex[9] keeps the old orders with `εδώ` in `accept` as well; l16 model became `Μετά το πανεπιστήμιο άρχισα να δουλεύω σε μια μεγάλη εταιρεία.`; l17 ex[11] also accepts `Τον Μάιο τον είδα την τελευταία φορά.`
- **Not applied:** the nits in l07 model, l10 (speak scenario, room), l14 `Πρώτα`, l15 times, l18 `έχει δύο μέρη`, l19, l20 build and option order; removal of the 45 redundant `accept` entries; the spot-count variation in this epoch.
- **Left open in code:** digits ↔ number words and the 3rd-person subject pronoun in `checkAnswer`; a validator warning for movable phrases in `build`.
- **Recorded in `docs/LESSON_PROMPT.md`:** the rules above, the vocabulary debt for epoch 6, the curriculum overlap with e6 / e7 and the A2 timings. Essay length (recommendation 12) is left for the owner to decide.
