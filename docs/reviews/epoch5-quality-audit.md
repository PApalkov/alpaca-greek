# Epoch 5 «Χθες» (A2.1): quality audit — slop or teacher-made?

Scope: `src/program/epoch5.ts`, all 20 lessons, read in full. The three earlier reviews (`epoch5-review.md`, `epoch5-review-2.md`, `epoch5-speaking-review.md`) looked for errors; this one asks whether the lessons are worth a learner's evening. Findings already settled there (aspect of Russian prompts, `accept` gaps, exam facts, `Δεν έφαγα ποτέ φλαούνες`) are not repeated.

Limits of this audit: naturalness judgements are one reviewer's ear, not a native-informant check; lesson timing is estimated from counts, not measured; the lessons were read, not played through TTS or the app. "Sure" and "suspect" are marked on every finding.

## (a) Verdict

**Not slop. This reads as the work of a competent teacher with a plan**, with a handful of machine habits left in the exercises and in the plotting.

- The texts have people who want something, consequences that carry across lessons (the surprise party in l13 is paid off in Katya's diary in l14; the internet fault in l14 becomes the phone call in l15 and the landlady reference in l19), and real Cyprus (Ανάσταση outside the church, φλαούνες, 200 guests as "a small wedding", a village near Famagusta and the 2003 visit).
- The grammar notes name the mistakes Russian speakers really make (ρώτησα / ζήτησα, δεν είχε / δεν ήταν, γέννησα / γεννήθηκα, την είπα / της είπα with the Cypriot `είπα της`). A template generator does not produce these.
- The slop that remains is in the mechanics: 28 of 51 `spot` items test nothing or only a person swap, the essay tasks are eight-point checklists that dictate the text, four "trip" texts share one skeleton, and every writer has the same witty voice.

| Authenticity of the Greek | Usefulness | Pedagogy | Texts as texts |
|---|---|---|---|
| **8 / 10** | **8 / 10** | **7 / 10** | **8 / 10** |

Grades: **14 A, 6 B, 0 C.**

## (b) The ten worst concrete problems

Every fix changes text in place or appends at the end of a step. No exercise is inserted, deleted or reordered.

### 1. More than half of the find-the-mistake items test nothing (sure)

Of 51 `spot` items, 18 are correct sentences and 10 are a first-person verb glued to a named subject (`Ο τεχνικός [πήγα]`, `Ο παππούς του [πέθανα]`, `Τα παιδιά [ήπιε]`). That is 28 of 51. A correct sentence is a legitimate item once per lesson; three lessons have two (l02, l08, l18), and l18's explanation is literally «Всё верно». Meanwhile the "typical mistake" the grammar step warns about is often never tested.

Replace in place:

- **l02, practice, second `spot`** `Τα παιδιά έπαιξαν ποδόσφαιρο.` (correct) →
  `el: "Τα παιδιά [έπαισαν] ποδόσφαιρο."`, `fix: "Τα παιδιά έπαιξαν ποδόσφαιρο."`, `explain: "παίζω — один из глаголов на -ζω с -ξα: έπαιξαν"`
  (the grammar step names `έπαισα` as the typical mistake and nothing tests it).
- **l08, practice, second `spot`** `Το πρωινό ήταν πολύ καλό.` (correct, and the item before it is also a correct `ήταν` sentence) →
  `el: "Χθες [είμαι] στη Λεμεσό όλη μέρα."`, `fix: "Χθες ήμουν στη Λεμεσό όλη μέρα."`, `ru: "Вчера я весь день был в Лимасоле."`, `explain: "Рядом с χθες — прошедшее: ήμουν"`
  (this is the first typical mistake in the grammar step; it has no exercise).
- **l18, practice, third `spot`** `Η Λάρνακα είναι μια πολύ παλιά πόλη.` / «Всё верно» →
  `el: "[Στο] 1974 έγινε πόλεμος."`, `fix: "Το 1974 έγινε πόλεμος."`, `ru: "В 1974 году была война."`, `explain: "Перед годом — το, без предлога"`
- **l16, practice, third `spot`** `Ο παππούς του [πέθανα] πριν από δέκα χρόνια.` →
  `el: "Πού [γνώρισες με] τη Μαρία;"`, `fix: "Πού γνώρισες τη Μαρία;"`, `ru: "Где ты познакомился с Марией?"`, `explain: "γνωρίζω + кого, без предлога: «познакомился с Марией» — γνώρισα τη Μαρία"`
  (the calque of «познакомился с» is the real error here; the person swap is not).

### 2. «Μπορώ να έχω μια έκπτωση;» is English, not Greek (sure)

**l15, `speak`, last goal:** `Попросить скидку: Μπορώ να έχω μια έκπτωση;` — a word-for-word "Can I have a discount?". The collocation is κάνω έκπτωση.
→ `Попросить скидку: Μπορείτε να μου κάνετε μια έκπτωση;`

### 3. Traffic and being late: the two things a Larnaca learner says every week are missing (sure)

**l15, reading:** `Στον δρόμο είχε πολλά αυτοκίνητα, και έφτασα στο αεροδρόμιο στις οκτώ και μισή.` Nobody says "the road had many cars". And `άργησα` occurs once in the whole section, as a cell in the l07 table, although l01's dialogue is about being late and l15's essay opens with an apology.

- Text → `Στον δρόμο είχε πολλή κίνηση, και έφτασα στο αεροδρόμιο στις οκτώ και μισή.` / `На дороге были пробки (η κίνηση — движение, пробки), и в аэропорт я приехал в полдевятого.`
- Append at the end of the l15 `practice` step:
  `{ kind: "translate", ru: "Прости, что опоздал: были пробки.", answer: "Συγγνώμη που άργησα: είχε κίνηση.", accept: ["Συγγνώμη που άργησα: είχε πολλή κίνηση.", "Συγγνώμη που άργησα, είχε κίνηση.", "Συγγνώμη που άργησα, είχε πολλή κίνηση."] }`
- The validator's taught-before-typed check will probably want `η κίνηση` in l15's `extraWords` (`tr: "и ки́ниси"`, `ru: "движение; пробки"`). Check before applying.

### 4. The same trip is written four times (sure)

l03 (Troodos), l04 (Limassol), l05 (Paphos), l10 (Paphos again) share one skeleton: left at X → arrived → walked → `μπήκαμε σε μια μικρή ταβέρνα` → returned `κουρασμένοι` → `περάσαμε τέλεια`. Counts in the file: `μικρή ταβέρνα` 6, `κουρασμέν-` 12, `τέλεια` 10, Paphos 15, the Tombs of the Kings in both l05 and l10. By l10 the learner is reading a text he has already read.

Cheapest in-place fix, in l05 (the model letter), so that l10 keeps the Tombs:

- `Την Κυριακή το πρωί είδαμε τους Τάφους των Βασιλέων. Είναι ένα πολύ όμορφο μέρος, δίπλα στη θάλασσα.` →
  `Την Κυριακή το πρωί πήγαμε στο κάστρο, δίπλα στο λιμάνι. Είναι μικρό, αλλά από πάνω είδαμε όλη την πόλη.` / `В воскресенье утром мы сходили в крепость (το κάστρο) у порта. Она маленькая, но сверху мы увидели весь город.`
- l05 `practice`, second `choose`, option `Στους Τάφους των Βασιλέων` → `Στο κάστρο`.

### 5. Essay tasks are checklists that write the essay for the learner (sure)

l05, l10, l15 and l20-4б each have eight requirements, most of them a sentence frame (`Πήγαμε με … Φύγαμε στις … και φτάσαμε στις …`, `Μείναμε σε … Το δωμάτιο ήταν … και είχε …`). A learner who obeys produces the model with other nouns; the exam gives three or four content points and no frames. `requirements` is only rendered and passed to the AI prompt (`LessonBlock.tsx`), so it is safe to edit.

**l05 `essay.requirements`** → five items:

```
"Письмо другу: Γεια σου, Άννα! в начале, Φιλιά или Τα λέμε и имя в конце",
"Расскажи о двух днях по порядку и назови время: το Σάββατο το πρωί, την Κυριακή το απόγευμα",
"Минимум восемь глаголов в аористе, среди них πήγα и είδα",
"Одна подробность, которой нет в образце: погода, цена, что тебя удивило или не понравилось",
"В конце спроси Анну о её выходных",
```

Do the same to l10 and l15 (keep: opening and closing, order of events, the grammar demand, one free detail, a question back).

### 6. l17 practises copying words, and the one real rule has no exercise (sure)

Four of the seven gaps in l17 are "type the new word whose Russian is given" (`αρχή`, `τέλος`, `τελευταία`, `Τότε`). The step's most useful note — the two Greek translations of «через» (μετά από / σε) — and the genitive after στην αρχή / στο τέλος get one `spot` between them.

- Gap 4 `Στην ___ είχαμε μόνο έξι μαθητές. — в начале` →
  `prompt: "Στην αρχή ___ είχαμε μόνο έξι μαθητές. — в начале года (η χρονιά)"`, `answer: "της χρονιάς"`, `hint: "чего? — родительный"`
- Gap 6 `Η ___ εβδομάδα μαθημάτων είναι τον Ιούλιο. — последняя` →
  `prompt: "Η σχολή άνοιξε το 2016, και ___ δύο χρόνια μετακόμισε στο κέντρο. — через два года"`, `answer: "μετά από"`, `accept: ["μετά", "ύστερα από"]`, `hint: "«через» в рассказе о прошлом"`

### 7. Translations with no situation (sure)

Twelve `translate` answers are three words or fewer; l12 has three in a row: «Ира испугалась.», «Я очень обрадовался.», «Мы сели за стол.». They check a form, not a sentence anyone needs.

- l12 `Ира испугалась.` → `ru: "Машина не завелась, и Ира испугалась."`, `answer: "Το αυτοκίνητο δεν ξεκίνησε, και η Ίρα φοβήθηκε."`, `accept: ["Το αυτοκίνητο δεν ξεκίνησε και η Ίρα φοβήθηκε."]`
- l12 `Я очень обрадовался.` → `ru: "Я очень обрадовался, что ты пришёл."`, `answer: "Χάρηκα πολύ που ήρθες."`, `accept: ["Χάρηκα πάρα πολύ που ήρθες.", "Πολύ χάρηκα που ήρθες."]` (this also gives `Χαίρομαι που …` from the grammar step its only production).

### 8. Two stories in a row end on the same joke (sure)

l07: `Και η Ψιψίνα; Η Ψιψίνα ήπιε το γάλα της και δεν είπε ούτε «ευχαριστώ».` l09: `Και ο σκύλος; Ο σκύλος πήρε ένα λουκάνικο. Τα βρήκε πρώτος!` The "And X? X did…" closer appears eight times in the section; here it is the same animal punchline twice.

- l09 → `Ο σκύλος πήρε κι αυτός ένα λουκάνικο: τα βρήκε πρώτος!` / `Собака тоже получила колбаску: она ведь нашла их первой!`

### 9. l08 is three lessons in one (sure about the load, in-place fix is partial)

Fifteen new items (eight deck words, seven past forms) and a grammar step that teaches the past of είμαι and έχω, impersonal είχε against ήταν, ήθελα / ήξερα / μπορούσα, πριν από, πέρσι / φέτος, το άτομο and η θέα. The longest paragraph can be cut without losing the rule:

- Block «Безличное έχει…» → `Безличное έχει («есть, имеется») в прошедшем — είχε: Είχε πολύ κόσμο — «было много народу». Русское «не было чего-то» (воды, мест, времени) — это δεν είχε, не δεν ήταν: Δεν είχε ζεστό νερό. А когда известного человека или предмета не было на месте — είμαι: Η Κάτια δεν ήταν στο σπίτι`

The structural fix (two lessons) is not available; see rule 3 in (f).

### 10. «Δεν έχω ίντερνετ τρεις μέρες» ignores what epoch 4 taught (sure)

**l15, `speak`, first goal.** `εδώ και` was the grammar point of e4-l01 and appears once in this whole section. A state that started in the past and still holds is exactly its job.
→ `Назвать себя и адрес и сказать, в чём проблема: Δεν έχω ίντερνετ εδώ και τρεις μέρες`

### Suspect (my ear; confirm before changing)

- **l02 dialogue** `Πρώτα αγόρασα το μικρό μέγεθος` and **l02 speak** `Ορίστε ένα πιο μεγάλο μέγεθος`. Correct, and μέγεθος is on labels; in a shop, for trousers and shoes, people say νούμερο (`πιο μικρό νούμερο`, `ένα νούμερο μεγαλύτερο`). e3 uses νούμερο once.
- **l08 reading** `Οι υπάλληλοι ήταν ευγενικοί` — hotel reviews say `Το προσωπικό ήταν πολύ ευγενικό`. Changing it touches the `listen` item that quotes it.
- **l09 voicemail** `αύριο το πρωί ψάχνει πάλι` and **l01 speak** `Σε μία εβδομάδα το έχεις πάλι` — the present standing in for a future the section avoids. Sayable, slightly flat. l14 and l20 already gloss `θα είσαι`, `θα είναι`, so the avoidance is not consistent.
- **l12 reading** `Προσπάθησα τρεις φορές: τίποτα.` — the sixth «…: τίποτα!» of the section; `Προσπάθησα τρεις φορές, αλλά δεν ξεκίνησε.` breaks the tic.

## (c) The twenty lessons

| id | Judgement | Grade | Main fix |
|---|---|---|---|
| l01 | Two friends ribbing each other about a late arrival and an unpaid coffee; the aorist appears because the talk needs it. Grammar step is long (11 blocks) but each block is used. | A | None needed; `άργησα` would belong here (see problem 3) |
| l02 | A chat with a reason (where is my dictionary?) and a shop exchange that a learner will really have. | A | Second correct `spot` → `[έπαισαν]` (problem 1); νούμερο (suspect) |
| l03 | Good school-newspaper piece; the irregular aorists are the right eight. Thirteen new items is the upper limit. | A | None |
| l04 | Sofia's post and Despina's «με πας εσύ στην εκκλησία» are alive; the two texts are different genres, as they should be. | A | Two person-swap `spot`s are the weak part |
| l05 | Model letter is correct and dull: the third trip text in three lessons. Essay is a checklist. | B | Castle instead of the Tombs; five requirements (problems 4, 5) |
| l06 | The best dialogue for irregular verbs I could ask for: the joke he did not get, «Κερνάει το μαγαζί!», the wallet. | A | None |
| l07 | A real story with a beginning and an end; ρωτάω / ζητάω is the right trap for Russians. | A | None |
| l08 | Hotel reviews are a clever genre for ήταν / είχε, and δεν είχε / δεν ήταν is taught well. Overloaded; two filler `spot`s. | B | `spot` → `Χθες [είμαι]…`; shorten the είχε block (problems 1, 9) |
| l09 | The red suitcase is the funniest text of the section; the school voicemail is exactly what a parent or neighbour hears. | A | Ending (problem 8) |
| l10 | Charming postcard, but Paphos, the Tombs and the «Αφροδίτη» for the third time; essay repeats l05. | B | Trim requirements as in l05 |
| l11 | Easter dialogue is culturally right and the coffee-machine story works. The step bundles seven adverbs, three new aorists and clitic position. | B | None in place; see rule 3 |
| l12 | Ira's no-petrol morning is a good story for -ηκα. Three bare translations. | A | Problem 7 |
| l13 | The surprise party: every clitic in it is there because the speakers need it. The Cypriot `είπα της` note is a teacher's note. | A | None |
| l14 | A diary that pays off l13 and a landlady's voicemail. The most realistic listening in the section. | A | None |
| l15 | «Κανένας δεν είπε τίποτα, αλλά όλοι με είδαν» is how people write. The ISP call is a task the learner will face. | A | κίνηση, άργησα, έκπτωση, εδώ και (problems 2, 3, 10) |
| l16 | Nikos's biography: warm, exam-relevant (the oral asks exactly this), γέννησα / γεννήθηκα. | A | `spot` → `[γνώρισες με]` (problem 1) |
| l17 | The poster is a fair genre and the exam vocabulary (δίνω / περνάω εξετάσεις) is needed. Practice is word-copying; η δεκαετία is not an A2 word. | B | Problem 6 |
| l18 | Accurate and local, but the least needed lesson: ανεξάρτητος, αιώνας, φιλόσοφος for a learner who cannot yet say he was stuck in traffic. Weakest practice step. | B | `spot` → `[Στο] 1974` (problem 1) |
| l19 | Despina's life is the best text in the course so far; the post-exam phone call tells the learner what the exam feels like. | A | None |
| l20 | An honest test: says what the real exam has and does not have, uses a three-way true/false, ends on a text that needs everything. | A | None |

## (d) Recurring machine habits, with counts

1. **Low-value `spot` items: 28 of 51** (18 correct sentences, 10 person swaps). See problem 1.
2. **Lost and found as the default plot: 10 times** — dictionary (l02), wallet (l06), cat and umbrella (l07), jacket (l09), book (l11), car keys (l15), parents, wallet and bag (l20). `κάτω από ένα τραπέζι` is where things turn up three times.
3. **One trip skeleton, four texts** (l03, l04, l05, l10). See problem 4.
4. **One voice.** Giorgos, Ira, Sofia, Katya and Pavel all write in the same clipped, colon-heavy, self-mocking style, and nearly every text ends on a joke. «…: τίποτα!» 6 times; the rhetorical «Και …; …» closer 8 times. A 72-year-old, an airport worker and a teacher should not sound alike. This is the clearest remaining sign of a single author who is not a person.
5. **Essay requirements as sentence frames: 4 essays, 8 points each.** See problem 5.
6. **Vocabulary-copy gaps** (Russian cue = the answer word, no form to choose): about 20 of 128 gaps; five in l17.
7. **Earlier grammar is not recycled.** In 20 lessons: `πρέπει να` 0, `μπορώ να` 0, `υπάρχει` 0, `κάποιος` 0, `εδώ και` 1, `όταν` 2, comparatives 3. The cause is deliberate (no να + aorist stem yet), but one-stem verbs allow it (`πρέπει να είμαι`, `μπορώ να περιμένω`, `πρέπει να πάω`), and a learner who meets none of this for a month loses it.
8. **Length.** A core lesson is 12–15 new items, a 13–17-line text, a 10–11-block grammar step, 18 strictly typed exercises, a `write` and a role-play. That is nearer 55 minutes than 35–45 (suspect: estimated, not timed).

What is **not** here, and usually is in generated courses: sentences without sense («the cat is on the table»), one frame with five nouns swapped, explanations that restate the title, distractors that are absurd, characters who contradict themselves. I looked for each and did not find them.

## (e) What is good and must be kept

- **Continuity that pays off.** l13 → l14 (party), l14 → l15 → l19 (internet), l07 → l10 → l14 (Ψιψίνα), l04 → l10 → l12 (Ira's car). The learner reads on to find out what happened.
- **The role-play situations**: exchange without a receipt, the post office without the slip, a courier for the previous tenant, the landlady and the noise, the ISP, the doctor asking what you ate. This is the real life of a foreigner in Larnaca, and each has one complication.
- **The "typical mistake" blocks.** They are specific to Russian speakers and mostly true.
- **Listening as voicemail** (l09, l14) and as a phone call (l19, l20): the genres a learner actually has to understand without seeing a face.
- **l19's biography of κυρία Δέσποινα.** It is history taught through a person, and it does more for 1974 than the whole of l18.
- **The comprehension distractors**: always a detail from the text about someone else, never nonsense.
- **The Russian.** Short, adult, correct terminology, no bureaucratic phrasing. I have no finding against it.
- **l20's honesty about the exam** (what the real paper has, what this test adds).

## (f) Rules for the authoring guide

1. **`spot`:** at most one correct sentence per step, and its explanation must name the trap it resists. No person-swap errors with a named subject. At least one `spot` per core lesson must be the lesson's own «типичная ошибка».
2. **Every rule gets a production.** Before finishing a core lesson, list the claims of the grammar step (each table, each «типичная ошибка», each usage note) and point to the exercise that makes the learner produce it. A note with no exercise is cut or gets one.
3. **Load cap.** A core lesson has one grammar point and at most 12 new items, counting irregular forms listed in `extraWords`. Adverbs, time expressions and a second verb group go to the next lesson or to a practice day.
4. **Plot ledger for the epoch.** Before writing, list each text's event in one line. No event type (lost object, trip, oversleeping) more than twice per epoch; no place or sight as the setting of two model texts; no closing device used in two texts running.
5. **Voices.** Each recurring writer gets two fixed habits in «The people» (Despina: long sentences, proverbs, no jokes about herself; Giorgos: dry, factual; Katya: exclamations) and texts are checked against them. Not every text ends on a joke.
6. **Essays:** at most five requirements: form (opening, closing), two or three content points, one grammar demand, one free detail that is not in the model. No sentence frames in requirements.
7. **`translate` has a situation:** at least five Greek words, or a two-part exchange. A bare subject + verb is a `gap`, not a translation.
8. **Recycle on purpose, and prefer the word people use.** Each epoch names three grammar points of the previous two epochs, and each appears at least five times in texts and three times in typed answers. When a paraphrase from known words competes with the everyday word (`πολλά αυτοκίνητα` / `κίνηση`, `μέγεθος` / `νούμερο`), teach the everyday word with a gloss.

## What was applied

Applied on 27 December 2026 to `src/program/epoch5.ts` only. About fifty changes in place (text lines, exercises, essay requirements, one grammar block, one new word) and 12 exercises appended at the end of their steps (383 → 395 exercises); no lesson, step or exercise was inserted, deleted or reordered, and no grammar `topic` / `also` was touched. `npm run typecheck`, `npm run validate:program` (no error or warning for an `e5-` lesson) and `npm run test:answers` pass. `build` and `smoke` were not run here.

All ten «worst problems» are applied, and every «main fix» of the lesson table. Three of them differ from the audit's wording; the reason is given in the line.

### Applied, by lesson

- **e5-l02** — second correct `spot` → `[έπαισαν]` (problem 1). Copy-gap `βροχή` → `Χθες ___ όλη μέρα. Και σήμερα πάλι βροχή!` (answer `έβρεξε`).
- **e5-l03** — `spot` `Ο Πάβελ και ο Κώστας [βγήκε]` → `Χθες το βράδυ [έβλεψα] μια ταινία` (the step's own typical mistake). Bare translate «Я видел снег» → «На Троодосе я видел снег».
- **e5-l04** — both person-swap `spot`s replaced: `η Ίρα [αγοράσε]` (stress, e5-l01) and `Στον δρόμο [έβρεσε]` (-σα for -ξα, e5-l02).
- **e5-l05** — the Tombs of the Kings → the castle by the harbour (problem 4), and the `choose` option with it; `γυρίσαμε σπίτι κουρασμένοι` → `γυρίσαμε σπίτι στις πέντε`; essay requirements 8 → 5, the audit's text (problem 5).
- **e5-l06** — `spot` `Τα παιδιά [ήπιε]` → `Το είπα [τη] Μαρία` (the rule «кому — σε» had no exercise). Bare translate «Мы взяли такси» → «Мы взяли такси и вернулись домой».
- **e5-l07** — copy-gap `ζώο` → `το ζώο → … όλα τα ___` (answer `ζώα`). Appended: translate «Прости, я опоздал: автобус не пришёл» (`Συγγνώμη, άργησα: …`), so `άργησα` is produced in the lesson that teaches it (problem 3).
- **e5-l08** — the «Безличное έχει…» block shortened to the audit's text (problem 9); second correct `spot` → `Προχθές [είμαι] στο σπίτι όλη μέρα` (problem 1; not `Χθες [είμαι] στη Λεμεσό`, which is the sentence of the step's first gap).
- **e5-l09** — ending → `Ο σκύλος πήρε κι αυτός ένα λουκάνικο: τα βρήκε πρώτος!` (problem 8); `Δουλεύω … εδώ και δέκα χρόνια` in the first line; `spot` `Τα παιδιά [έφαγε]` → `[Περπάτησαμε] δύο ώρες…` (stress shift).
- **e5-l10** — essay requirements 8 → 5, no sentence frames (problem 5); copy-gap `θέα` → `…αλλά ___ θέα στη θάλασσα` (answer `είχε`). Appended: translate «Недалеко от гостиницы есть хорошая таверна?» (`Υπάρχει …;`).
- **e5-l11** — `spot` `Ο Πάβελ δεν [μπήκα]` → `Ο Πάβελ [ποτέ οδήγησε] στην Κύπρο` (the step's typical mistake, single negation). New word `η κίνηση` in `extraWords`; Nikos's line about the technician → `Άργησε μία ώρα: «είχε πολλή κίνηση», είπε.` Appended: translate «Я не опоздал: пробок совсем не было» (`Δεν άργησα: δεν είχε καθόλου κίνηση.`).
- **e5-l12** — three bare translates given a situation (problem 7): «Машина не завелась, и Ира испугалась», «Я очень обрадовался, что ты пришёл» (`Χάρηκα πολύ που ήρθες`), «В восемь мы сели за стол». Text line `Η δουλειά μου αρχίζει στις επτά!` → `Στις επτά πρέπει να είμαι στο γυμναστήριο!` Appended: translate of that sentence (`πρέπει να είμαι`).
- **e5-l14** — `spot` `Ο τεχνικός [πήγα]` → `Η κυρία Ανδρούλα [πήρε με] τηλέφωνο` (clitic after the verb). Voicemail: `Κάποιος πρέπει να είναι εκεί.` added inside the existing line. Appended: translate «Завтра утром кто-то должен быть дома».
- **e5-l15** — text → `Στον δρόμο είχε πολλή κίνηση, και άργησα: έφτασα…` (problem 3); `speak` goals → `Δεν έχω ίντερνετ εδώ και τρεις μέρες` (problem 10) and `Μπορείτε να μου κάνετε μια έκπτωση;` (problem 2), with two Russian phrases of the same role-play shortened so that it did not grow; essay requirements 8 → 5 (problem 5). Appended: three translates — «Прости, что опоздал: были пробки», «У меня уже три дня нет интернета» (`εδώ και`), «Я не могу ждать: в девять мне нужно быть на работе» (`μπορώ να`, `πρέπει να`).
- **e5-l16** — `spot` `[πέθανα]` → `Πού [γνώρισες με] τη Μαρία;` (problem 1); the step's correct `spot` is now `Ο παππούς του πέθανε πριν από δέκα χρόνια`, so that the new word `πέθανε` keeps an exercise. First line of the dialogue → `Μπορώ να σου κάνω πέντε ερωτήσεις;` Appended: translate «Можно задать тебе вопрос?».
- **e5-l17** — gap 4 → `Στην αρχή ___ …` (answer `της χρονιάς`), gap 6 → `… και ___ δύο χρόνια μετακόμισε στο κέντρο` (answer `μετά από`) (problem 6); poster line → `εδώ και τριάντα χρόνια!`
- **e5-l18** — «Всё верно» `spot` → `[Στο] 1974 έγινε πόλεμος` (problem 1); copy-gap `λιμάνι` → `…το μεγαλύτερο λιμάνι ___` (answer `της χώρας`); text → `Στο κέντρο της πόλης υπάρχει ένας δρόμος με το όνομά του.` Appended: translate «В Ларнаке есть очень старая церковь» (`υπάρχει`).
- **e5-l19** — `spot` `Ο Πάβελ [φοβήθηκα]` → `Η κοπέλα δεν [του] ρώτησε τίποτα` (τον ρώτησα / του είπα, next to the existing `[τον] είπε`). Appended to the first practice: translate «Она живёт в Ларнаке уже пятьдесят лет» (`εδώ και`).
- **e5-l20** — `spot` `τα παιδιά [κοιμήθηκε]` → `[Ρώτησα] έναν καφέ και ένα νερό` (ρωτάω / ζητάω was not in the test); essay 4б requirements 8 → 5. Appended to part 3: translate «Я не могу пойти на праздник: мне нужно быть на работе до двенадцати».

### Counts after the changes

- `spot`: no person swap with a named subject is left (10 replaced); a correct sentence appears at most once per step (18 → 15).
- Earlier grammar, typed answers / text lines: `πρέπει να` 4 / 2, `μπορώ να` 3 / 1, `υπάρχει` 2 / 1, `εδώ και` 2 / 2 and one role-play goal, `κάποιος` 1 / 1. Every `να` is followed by a one-stem verb (είμαι, κάνω, πάω, περιμένω), as the guide requires before section 6.
- `άργησα` / `άργησε`: typed in l07, l11, l15, read in l11 and l15. `η κίνηση`: taught in l11, used in l11 and l15.
- Essays with eight requirements: 4 → 0.

### Different from the audit's wording

- **`η κίνηση` is taught in e5-l11, not e5-l15.** The validator rejects new words in a lesson without a `words` step, and a step cannot be added to a written lesson. l11 has nine new items and a line where traffic is natural; l15 then uses the word as a known one.
- **`άργησα` is not in e5-l01** (the lesson table suggests it): aorists in -ησα are taught in l07. It is produced in l07, l11 and l15 instead.
- **e5-l08 `spot`** uses `Προχθές [είμαι] στο σπίτι`, see above.

### Skipped, with the reason

- **Overloaded lessons** (l08: fifteen new items; l11: seven adverbs, three aorists and clitic position; l03 and l12: thirteen items each; a core lesson nearer 55 minutes than 35–45): cutting them deletes steps or exercises. Only the l08 paragraph was shortened.
- **Lost-and-found as the default plot** (10 times) and **one voice for every writer**: a rewrite of the texts, not an in-place fix. Only the l09 ending and the l05 trip were changed.
- **`η δεκαετία` in e5-l17** («not an A2 word»): it is a typed answer and in the poster's closing line; removing it means deleting an exercise.
- **e5-l18 as «the least needed lesson»**: a curriculum decision.
- **The other vocabulary-copy gaps** (about fifteen: l02 `απόδειξη`, the four adverb gaps of l11, l16 `διακοπές`, l17 `τέλος` and `Τότε`, l18 `χιλιάδες`) and **the other short translates** (`Τι είπατε;`, `Πέρασα τέλεια!`, `Γεννήθηκα στη Ρωσία.`): left; they are phrases the learner does need, and I had no replacement I was sure of.
- **The trip skeleton in l03, l04 and l10**: only l05 was changed, as the audit proposes; l10 keeps the Tombs.

### Left for the owner (the audit's «suspect» items, not applied)

- e5-l02 `μέγεθος` → `νούμερο` (dialogue, write model and the role-play).
- e5-l08 `Οι υπάλληλοι ήταν ευγενικοί` → `Το προσωπικό ήταν πολύ ευγενικό` (touches a `listen` item).
- e5-l09 `αύριο το πρωί ψάχνει πάλι` and e5-l01 `Σε μία εβδομάδα το έχεις πάλι`: the present for a future.
- e5-l12 `Προσπάθησα τρεις φορές: τίποτα.` → `…, αλλά δεν ξεκίνησε.`
- Whether l08 and l11 are split when the section is next reworked (rule 3 of part (f)).

### Changes needed in other files (not made)

- `docs/LESSON_PROMPT.md`, «The people», epoch 5 facts: Anna and her son saw the harbour and the castle in Paphos on 21–22 March (not the Tombs of the Kings); the technician was an hour late to «Θάλασσα» on 15 April because of traffic. In «Vocabulary debt for epoch 6»: `το κάστρο` (glossed in e5-l05, not taught); `η κίνηση` is now taught (e5-l11). The line that practice lessons may have «at most 5 `extraWords`» contradicts the validator, which wants a `words` step for any new word.
- `src/program/curriculum.ts`: the e5-l11 entry, if it lists the lesson's words, gains `η κίνηση`.
- `src/data/words.json`: `η κίνηση` and `το κάστρο` are not in the deck (optional).
- `scripts/validate-program.mjs`: nothing is required (no new name). A gap: the «new word is used in an exercise» check does not see the plural of a three-letter noun (`ζώα` for `το ζώο`), although the taught-before-typed check does.
- `src/lib/greek.ts`: nothing; `άργησα` is already in `PAST_FORMS`.
- The «Грамматика» tab: the e5-l08 rule lost the sentence «Никого не было — Δεν είχε κανέναν / Δεν ήταν κανένας»; the `accept` lists still take both. Read the «Прошедшее» page once as a whole.
