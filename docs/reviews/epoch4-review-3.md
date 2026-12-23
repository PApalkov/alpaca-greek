# Epoch 4 (A1.4 «Η ζωή μου στην Κύπρο»): independent review 3

Reviewer: Greek teacher / Ελληνομάθεια examiner role, independent read (earlier reviews not consulted).
Scope: `src/program/epoch4.ts`, 20 lessons, 448 exercises, read as the learner and then as an editor.
Method: every Greek line, table, model and `accept` entry read; 317 alternative answers run through `checkAnswer` (script with `npx tsx`, importing `src/lib/greek.ts` and the epoch); spot and build mechanics checked against `parseSpot`, `sentenceTiles` and `SpotView`; write-hint checks run through a copy of `hintMet`; all 13 weekday–date pairs checked against the 2026 calendar; exam facts checked against the official A1 sample paper (reading, listening, writing, speaking) and the KEG pass rule.
`npm run validate:program` and `npm run test:answers` pass.

Locations are `lNN s[n] ex[n]`, 0-based step and exercise indexes.

## Verdict

**Ready to ship after one small fix pass.** The Greek is clean: I found no error in any dialogue, reading, grammar table, example or model text, and no wrong `answer`. Dates, weekdays, phone numbers, prices and character facts agree with each other, with epochs 1–3 and with «The people». The exam lessons l18–l20 are faithful to the real A1 paper (4 × 25 points, 30 / 25 / 40 / 10–12 minutes, 12 + 13 points in writing, 60 % in each part, the list and the «Αγαπητέ Γιάννη, Σου στέλνω αυτό το μήνυμα…» tasks, the role-plays) and honest about what they do not cover.

What is left is on the exercise layer: one misspelled `accept` entry, a set of correct answers the checker still rejects, and two template habits (the spot run and repeated sentences) that make part of the practice mechanical.

### Top 5

1. **l19 s[3] ex[11]: two `accept` entries are misspelled** (`ελεύθερο μου χρόνο` without the second accent). A learner who types the correct `Στον ελεύθερό μου χρόνο…` gets «accent» and is sent to retry. The only error in the epoch.
2. **Spot is tapped, and in two items a different tap is also a correct repair.** l07 s[3] ex[17] `Υπάρχει [έναν φούρνο] στη γωνία`: tapping `Υπάρχει` (→ `Έχει έναν φούρνο`, which the same lesson teaches) is marked wrong. The two «missing word» spots (l02 ex[16], l07 ex[18]) have no single word to tap.
3. **The spot run is a template: two wrong sentences, then a correct one.** In 14 of the 16 steps that have spots, the correct sentence is the last of the run (epoch 3 had 4 correct sentences in 17 steps). By lesson 3 the learner answers the third one without reading it.
4. **The same sentence is asked two or three times in one step** in 9 lessons (l06: gap, listen and spot on `Αυτό το κουτί είναι για σένα`; l12: gap, translate and spot on `Όταν βρέχει, μένω σπίτι`; l08: all three spots repeat earlier items; l16: a gap prints the answer of a later translate). The prompt already forbids this («One sentence, one exercise»).
5. **27 tested traps remain**, most of three kinds: a synonym accepted in one lesson and not in another (`βρίσκεται`, `να πηγαίνω με τα πόδια`), verb–subject order after a fronted time phrase (prompt rule (c)), and combinations of two listed variants (rule (a)). Details per lesson below.

## Counts

| Severity | Count | Meaning |
| --- | --- | --- |
| error | 1 | wrong Greek on our side |
| trap | 27 | a correct answer is marked wrong (19 main, 8 minor combinations); each tested |
| weak | 13 | pedagogy or mechanics that work against learning (12 in lessons, 1 in the checker) |
| nit | 14 | wording, hints, small inconsistencies |

Empty categories: no wrong `answer`, no wrong `fix`, no `choose` with two right options or an underivable one, no typed word before it is taught, no continuity contradiction, no wrong date or weekday, no false exam fact, no `να` / `όταν` / `αν` / `θα` use outside the limits of the prompt.

**Clean lessons** (nothing above a nit): l14, l18. **One small trap and nothing else above a nit:** l01, l04, l05, l15, l20. The texts of all 20 lessons are clean.

## Issues by lesson

`+accept` means: append these strings to the existing `accept` array.

### l01

- **trap (minor)** s[3] ex[10] «Я работаю программистом уже десять лет». Tested `Εδώ και δέκα χρόνια είμαι προγραμματιστής.` → wrong (both parts are listed separately).
  `+accept: ["Εδώ και δέκα χρόνια είμαι προγραμματιστής.", "Εδώ και δέκα χρόνια είμαι προγραμματίστρια."]`
- **nit** s[3] ex[19] spot `Η Άννα είναι υπάλληλος σε τράπεζα.` repeats gap ex[6] `Η Άννα είναι ___ σε τράπεζα.` Replacement in place:
  ```ts
  { kind: "spot", el: "Η Ελένη είναι δασκάλα σε μια σχολή.", fix: "Η Ελένη είναι δασκάλα σε μια σχολή.", ru: "Элени — учительница в школе.", explain: "Профессия без артикля, женская форма δασκάλα: всё верно" },
  ```

### l02

- **trap** s[3] ex[14] listen `Στις έντεκα είμαι ελεύθερος.` Tested `Στις 11 είμαι ελεύθερος.` → wrong. A clock time in dictation is the same digit trap the prompt names for prices. Replace in place with another line of the dialogue:
  ```ts
  { kind: "listen", el: "Εγώ οδηγώ, αλλά δεν έχω αυτοκίνητο ακόμα.", ru: "Я вожу, но машины у меня пока нет." },
  ```
- **weak** s[3] ex[16] spot `Μου αρέσει [παίζω] ποδόσφαιρο.` A word is missing, so there is no single wrong word: tapping `αρέσει` is as reasonable as `παίζω` and is marked wrong. It also repeats gap ex[0]. Replacement:
  ```ts
  { kind: "spot", el: "Μου [αρέσει περπατάω] δίπλα στη θάλασσα.", fix: "Μου αρέσει να περπατάω δίπλα στη θάλασσα.", ru: "Мне нравится гулять у моря.", explain: "После μου αρέσει перед глаголом нужно να" },
  ```
- **weak** s[4] hint 2 `{ text: "Προτιμώ …", check: ["προτιμω"] }` never ticks for `Προτιμάω το σινεμά` (tested with `hintMet`: false), a form the lesson's own table teaches. Use `check: ["προτιμ"]`.

### l03

- **trap** s[3] ex[10] «Как вас зовут?». Tested `Ποιο είναι το όνομά σας;` → wrong. The step's own table has `το όνομά σας`, ex[13] is `Ποιο είναι το επώνυμό σας;`, and l01 accepts the parallel `Ποιο είναι το επάγγελμά σου;`.
  `+accept: ["Ποιο είναι το όνομά σας;"]`
- **trap** s[3] ex[11] «Меня зовут Павел». Tested `Το όνομά μου είναι Πάβελ.` → wrong (the course itself models `το όνομά μου είναι …` in l10 speak goals).
  `+accept: ["Το όνομά μου είναι Πάβελ."]`
- **trap** s[3] ex[15] «Церковь рядом с площадью». Tested `Η εκκλησία βρίσκεται δίπλα στην πλατεία.` → wrong. `βρίσκεται` is accepted for the same structure in l04, l06, l11 and l16.
  `+accept: ["Η εκκλησία βρίσκεται δίπλα στην πλατεία.", "Η εκκλησία βρίσκεται κοντά στην πλατεία."]`
- **weak** s[3] ex[19] and ex[21] repeat gaps ex[0] (`Καλημέρα, ___ Γιάννη!`) and ex[2] (`Γεια σου, ___!` → Κώστα). Replacements in place:
  ```ts
  { kind: "spot", el: "Καλησπέρα, [κύριος] Σταύρο!", fix: "Καλησπέρα, κύριε Σταύρο!", ru: "Добрый вечер, господин Ставрос!", explain: "В обращении ο κύριος → κύριε" },
  ```
  ```ts
  { kind: "spot", el: "Τι κάνεις, Αντρέα;", fix: "Τι κάνεις, Αντρέα;", ru: "Как дела, Андреас?", explain: "ο Αντρέας → Αντρέα: всё верно" },
  ```
- **nit** s[1] line 9 ru «Потому что я здесь живу» for `Επειδή ζω στην Κύπρο` → «Потому что я живу на Кипре и хочу разговаривать с соседями. С вами, госпожа Деспина!»

### l04

- **trap (minor)** s[3] ex[16] «Я свободен во вторник и в четверг». Tested `Είμαι ελεύθερος την Τρίτη και Πέμπτη.` → wrong (one article for both days is normal Greek).
  `+accept: ["Είμαι ελεύθερος την Τρίτη και Πέμπτη.", "Είμαι ελεύθερη την Τρίτη και Πέμπτη."]`

### l05

- **trap** s[1] ex[7] «Меня зовут Павел, я из России». Tested `Το όνομά μου είναι Πάβελ και είμαι από τη Ρωσία.` → wrong.
  `+accept: ["Το όνομά μου είναι Πάβελ και είμαι από τη Ρωσία.", "Το όνομά μου είναι Πάβελ, είμαι από τη Ρωσία."]`
- **nit** the essay and the role-play name the director `κυρία Γεωργίου`, the surname of the neighbour κυρία Δέσποινα Γεωργίου (l03, l18). l03 jokes that half of Cyprus has it, so it is defensible; a different surname (`Χριστοδούλου`) would avoid the question «это та же?».

### l06

- **weak** s[2] block 3 «ο ίδιος, η ίδια, το ίδιο — «тот же самый», всегда с артиклем» and block 7 «И «тот же» без артикля не бывает». Over-general: the epoch's own l14 text has `δεν είναι πάντα ίδια με τα ελληνικά που μαθαίνετε` (predicative `ίδιος με` = «такой же, как», no article). Replacement for the start of block 3:
  ```ts
  { kind: "p", text: "ο ίδιος, η ίδια, το ίδιο — «тот же самый», перед существительным всегда с артиклем: το ίδιο κομμάτι, στην ίδια ταβέρνα, την ίδια μέρα. (Без артикля ίδιος με … значит «такой же, как …»: Είναι ίδιος με τον πατέρα του.) Το ίδιο без существительного — «то же самое»: Λένε κάθε μέρα το ίδιο. В кафе: Το ίδιο, παρακαλώ! — «Мне то же самое»" },
  ```
  and in block 7 change the last sentence to «И «тот же» перед существительным без артикля не бывает: не ίδιο κομμάτι, а το ίδιο κομμάτι».
- **weak** `Αυτό το κουτί είναι για σένα` is asked three times in s[3]: gap ex[0], listen ex[14], spot ex[16]. Replace the spot in place:
  ```ts
  { kind: "spot", el: "[Εκείνα γλυκά] είναι για αύριο.", fix: "Εκείνα τα γλυκά είναι για αύριο.", ru: "Те сладости — на завтра.", explain: "После εκείνα нужен артикль: εκείνα τα γλυκά" },
  ```
- **trap (minor)** s[3] ex[10] «Та деревня — в горах». Tested `Εκείνο το χωριό βρίσκεται στα βουνά.` → wrong (each part is listed).
  `+accept: ["Εκείνο το χωριό βρίσκεται στα βουνά."]`
- **nit** s[4] hint 3 text `το ίδιο … / άλλα …`: the second option cannot tick (tested: `Κάθε χρόνο τρώμε άλλα γλυκά.` → not met; `" αλλα"` is rightly left out because of `αλλά`). Show an option that can: `text: "το ίδιο … / ένα άλλο …, άλλη …"`.

### l07

- **trap** s[3] ex[17] spot `Υπάρχει [έναν φούρνο] στη γωνία.` `parseSpot` gives `wrong: [1, 2]`; tapping word 0 (`Υπάρχει`) is marked wrong, yet `Έχει έναν φούρνο στη γωνία` is the alternative this lesson's grammar teaches. Bracket the whole clash:
  ```ts
  { kind: "spot", el: "[Υπάρχει έναν φούρνο] στη γωνία.", fix: "Υπάρχει ένας φούρνος στη γωνία.", ru: "На углу есть пекарня.", explain: "После υπάρχει — именительный падеж: ένας φούρνος. (С έχει был бы винительный: Έχει έναν φούρνο)" },
  ```
- **weak** s[3] ex[18] spot `[Έχω] τίποτα στο ψυγείο.` Same missing-word problem (`δεν` is absent; `Έχω` itself is not wrong, and tapping `τίποτα` → `κάτι` also repairs the sentence). Bracket both:
  ```ts
  { kind: "spot", el: "[Έχω τίποτα] στο ψυγείο.", fix: "Δεν έχω τίποτα στο ψυγείο.", ru: "У меня в холодильнике ничего нет.", explain: "«Ничего нет» — с δεν: δεν έχω τίποτα" },
  ```
- **trap** s[3] ex[9] «Здесь поблизости есть пекарня?» has 21 listed answers and still rejected 9 of the 10 natural ones I tried: `Έχει κανέναν φούρνο κοντά;`, `Έχει κανένα φούρνο κοντά;`, `Υπάρχει κοντά φούρνος;`, `Υπάρχει κοντά κανένας φούρνος;`, `Υπάρχει κάποιος φούρνος κοντά;`, `Εδώ κοντά έχει έναν φούρνο;`, `Εδώ κοντά έχει κανένα φούρνο;`, `Έχει εδώ κοντά κανέναν φούρνο;`, `Εδώ κοντά υπάρχει κάποιος φούρνος;` → all wrong. Four free slots (verb, determiner, `εδώ`, order) cannot be enumerated. Pin the sentence instead (prompt rule (a)):
  ```ts
  { kind: "translate", ru: "Есть здесь поблизости какая-нибудь пекарня? (с υπάρχει и κανένας)", answer: "Υπάρχει κανένας φούρνος εδώ κοντά;", accept: ["Υπάρχει εδώ κοντά κανένας φούρνος;", "Εδώ κοντά υπάρχει κανένας φούρνος;", "Υπάρχει κανένας φούρνος κοντά;", "Υπάρχει κοντά κανένας φούρνος;"] },
  ```
- **trap** s[3] ex[16] build `Δεν χρειάζομαι τίποτα άλλο.` The tiles also give `Δεν χρειάζομαι άλλο τίποτα`, equally normal Greek; tested with the build comparison (`normalizeAnswer` of the joined tiles) → wrong. Replacement with one order:
  ```ts
  { kind: "build", ru: "У меня дома ничего нет.", answer: "Δεν έχω τίποτα στο σπίτι.", extra: ["κανένας", "στον"] },
  ```
  (gap ex[2] is the same sentence: change its prompt to `"Δεν βλέπω ___ εδώ. — ничего"`.)
- **trap (minor)** s[3] ex[13] «Я никого здесь не знаю». Tested `Δεν γνωρίζω κανένα εδώ.` and `Εδώ δεν γνωρίζω κανένα.` → wrong (combinations of listed variants).
  `+accept: ["Δεν γνωρίζω κανένα εδώ.", "Εδώ δεν γνωρίζω κανένα."]`

### l08

- **weak** all three spots of s[3] repeat earlier items of the step: ex[17] `Έχω [πολύ] ερωτήσεις` = translate ex[9]; ex[18] `Στην ουρά περιμένουν [πολλούς] άνθρωποι` = gap ex[2]; ex[19] `Ο Πάβελ δουλεύει πολύ` = gap ex[8]. Replacements in place (the correct sentence moves to the first position, which also breaks the template):
  ```ts
  { kind: "spot", el: "Οι πελάτες περιμένουν πολύ.", fix: "Οι πελάτες περιμένουν πολύ.", ru: "Клиенты долго ждут.", explain: "При глаголе — наречие πολύ: всё верно" },
  { kind: "spot", el: "Στο τραπέζι είναι [πολύ] χαρτιά.", fix: "Στο τραπέζι είναι πολλά χαρτιά.", ru: "На столе много бумаг.", explain: "τα χαρτιά — ср. р., мн. ч.: πολλά" },
  { kind: "spot", el: "Το πρωί έρχονται [λίγους] πελάτες.", fix: "Το πρωί έρχονται λίγοι πελάτες.", ru: "Утром приходит мало клиентов.", explain: "Кто приходит? — именительный: λίγοι πελάτες" },
  ```
- **trap (minor)** s[3] ex[13] «В банке большая очередь». Tested `Η τράπεζα έχει μια μεγάλη ουρά.` → wrong.
  `+accept: ["Η τράπεζα έχει μια μεγάλη ουρά."]`

### l09

- **trap** s[1] ex[8] «Банк закрыт в субботу и воскресенье». Tested `Το Σάββατο και την Κυριακή είναι κλειστή η τράπεζα.` → wrong (verb–subject after a fronted time phrase, prompt rule (c)); `Η τράπεζα είναι κλειστή Σάββατο και Κυριακή.` → wrong (bare weekdays are accepted in l04 s[3] ex[16]).
  `+accept: ["Το Σάββατο και την Κυριακή είναι κλειστή η τράπεζα.", "Η τράπεζα είναι κλειστή Σάββατο και Κυριακή.", "Σάββατο και Κυριακή η τράπεζα είναι κλειστή.", "Η τράπεζα είναι κλειστή το Σάββατο και Κυριακή."]`
- **weak** s[3] ex[4] and ex[15] are the same item (`Τι δουλειά ___;` → `κάνετε`), and it was already l04 s[3] ex[6]. Replace ex[15] in place:
  ```ts
  { kind: "gap", prompt: "Έχεις το διαβατήριό σου; → (на «вы») ___ το διαβατήριό σας;", answer: "Έχετε", hint: "έχω: вы" },
  ```

### l10

- **trap** s[1] ex[8] «У меня проблема в квартире». Tested `Στο διαμέρισμά μου έχω ένα πρόβλημα.`, `Υπάρχει ένα πρόβλημα στο σπίτι μου.`, `Υπάρχει πρόβλημα στο διαμέρισμα.` → wrong (11 answers listed, their combinations not).
  `+accept: ["Στο διαμέρισμά μου έχω ένα πρόβλημα.", "Στο διαμέρισμά μου υπάρχει ένα πρόβλημα.", "Υπάρχει ένα πρόβλημα στο σπίτι μου.", "Υπάρχει πρόβλημα στο σπίτι μου.", "Υπάρχει πρόβλημα στο διαμέρισμα.", "Υπάρχει ένα πρόβλημα στο σπίτι.", "Υπάρχει πρόβλημα στο σπίτι."]`
- **trap** s[1] ex[9] «Я работаю из дома, и мне нужен интернет». Tested `Δουλεύω στο σπίτι και χρειάζομαι ίντερνετ.` → wrong. Epoch 1 taught Pavel's `Δουλεύω στο σπίτι`, and it is true Greek for the same fact.
  `+accept: ["Δουλεύω στο σπίτι και χρειάζομαι ίντερνετ.", "Δουλεύω στο σπίτι και χρειάζομαι το ίντερνετ."]`
- **trap** s[1] ex[10] «Утром я всегда дома». Tested `Πάντα είμαι σπίτι το πρωί.`, `Το πρωί πάντα είμαι στο σπίτι μου.`, `Είμαι πάντα στο σπίτι μου το πρωί.` → wrong.
  `+accept: ["Πάντα είμαι σπίτι το πρωί.", "Το πρωί πάντα είμαι στο σπίτι μου.", "Είμαι πάντα στο σπίτι μου το πρωί.", "Είμαι πάντα σπίτι μου το πρωί."]`

### l11

- **weak** s[3] ex[17] spot `Ο άνθρωπος [ποιος] ξέρει όλους είναι ο κύριος Γιάννης.` repeats gap ex[0] word for word. Replacement:
  ```ts
  { kind: "spot", el: "Τα λουλούδια [ποια] πουλάει είναι ωραία.", fix: "Τα λουλούδια που πουλάει είναι ωραία.", ru: "Цветы, которые он продаёт, красивые.", explain: "«Который» внутри предложения — που, не ποιος" },
  ```
- **nit** s[4] hint 1 `check: ["που"]` ticks on almost any text (tested: `Έχω καινούρια παπούτσια.` → met; `Πού είναι το μαγαζί;` → met). Use `check: [" που "]`.

### l12

- **weak** `Όταν βρέχει, μένω σπίτι` is asked three times in s[3] (gap ex[0], translate ex[9], spot ex[19]) and `Νομίζω … είναι ακριβό` twice (gap ex[2], spot ex[18]). Replacements in place:
  ```ts
  { kind: "spot", el: "Νομίζω [τι] η Ελένη είναι από την Αθήνα.", fix: "Νομίζω ότι η Ελένη είναι από την Αθήνα.", ru: "Я думаю, что Элени из Афин.", explain: "«Что» как союз — ότι; τι — только вопрос" },
  { kind: "spot", el: "[Πότε] κάνει ζέστη, πηγαίνω στη θάλασσα.", fix: "Όταν κάνει ζέστη, πηγαίνω στη θάλασσα.", ru: "Когда жарко, я хожу на море.", explain: "πότε — вопрос; внутри предложения — όταν" },
  ```
- **trap (minor)** s[3] ex[9]. Tested `Όταν βρέχει, μένω στο σπίτι μου.` → wrong.
  `+accept: ["Όταν βρέχει, μένω στο σπίτι μου.", "Όταν βρέχει, μένω σπίτι μου."]`
- **trap (minor)** s[3] ex[11]. Tested `Νομίζω πως αυτός σήμερα δουλεύει.` → wrong (three of the four ότι/πως × order combinations with αυτός are listed).
  `+accept: ["Νομίζω πως αυτός σήμερα δουλεύει."]`
- **nit** s[3] ex[17] build, `extra: ["τι", "χρόνια"]`: `Λέει ότι δεν έχει χρόνια` is a grammatical sentence. Use `extra: ["τι", "χρόνος"]`.

### l13

- **trap** s[3] ex[13] «Вечеринка — в воскресенье в шесть». Tested `Την Κυριακή το πάρτι είναι στις έξι.` → wrong (the neutral order when the day is the topic); `Την Κυριακή στις 6 είναι το πάρτι.` → wrong.
  `+accept: ["Την Κυριακή το πάρτι είναι στις έξι.", "Την Κυριακή το πάρτι είναι στις 6.", "Την Κυριακή στις 6 είναι το πάρτι.", "Το πάρτι είναι στις 6 την Κυριακή."]`
- **trap** s[3] ex[12] «День рождения Кати — пятнадцатого февраля». Tested `Στις 15 Φεβρουαρίου είναι τα γενέθλια της Κάτιας.` and `Η Κάτια έχει τα γενέθλιά της στις 15 Φεβρουαρίου.` → wrong (digits are accepted in two of the six shapes only).
  `+accept: ["Στις 15 Φεβρουαρίου είναι τα γενέθλια της Κάτιας.", "Στις 15 Φεβρουαρίου η Κάτια έχει γενέθλια.", "Η Κάτια έχει τα γενέθλιά της στις 15 Φεβρουαρίου."]`

### l14

Clean. Nits only:

- **nit** s[2] line 4 ru «В Лимасоле мы в одиннадцать» for `θα είμαστε` → «В Лимасоле мы будем в одиннадцать».
- **nit** the note gaps (l14 s[3] ex[4]–ex[6], l18 s[7] ex[4], s[9] ex[1], l20 s[3] ex[4]–ex[6]) take `δέκα` and `10` but not `10:00` (tested `10:00`, `7:00`, `6:00`, `8:00` → wrong). The hint says «словом или цифрами», so this is acceptable; note that a `"10:00"` entry in `accept` would be compared as `1000`, because `normalizeAnswer` strips the colon.

### l15

- **trap** s[1] ex[9] «Зимой город тихий». Tested `Τον χειμώνα είναι ήσυχη η πόλη.` → wrong (prompt rule (c)); `Η πόλη τον χειμώνα είναι ήσυχη.` → wrong.
  `+accept: ["Τον χειμώνα είναι ήσυχη η πόλη.", "Η πόλη τον χειμώνα είναι ήσυχη."]`

### l16

- **weak** s[3] gap ex[1] `Πού είναι ___ έξοδος; — (артикль)` prints, nine items earlier, the full answer of translate ex[10] «Где выход?» → `Πού είναι η έξοδος;`. Change the gap in place:
  ```ts
  { kind: "gap", prompt: "___ έξοδος του ταχυδρομείου είναι πίσω. — (артикль)", answer: "Η", hint: "έξοδος — женского рода" },
  ```
- **trap (minor)** s[3] ex[12] «Кабинет — на этом этаже». Tested `Το γραφείο βρίσκεται σ' αυτόν τον όροφο.` → wrong.
  `+accept: ["Το γραφείο βρίσκεται σ' αυτόν τον όροφο."]`
- **nit** s[4] hint 2 `check: ["ασανσερ", "παρκιγκ"]`: a text with `πάρκινγκ` (the spelling the grammar note allows) and no lift does not tick (tested). Add `"παρκινγκ"`.

### l17

- **trap** s[3] ex[13] «Не опаздывай!». Tested `Να μην αργείς!` → wrong. It is the everyday way to say exactly this, and the lesson teaches `μην` after `να` two items earlier.
  `+accept: ["Να μην αργείς!"]`
- **weak (vocabulary)** `αρχίζω` is never taught in epochs 1–4 (0 occurrences), although it is a day-low deck word and the usual exam verb for «начинается» (`Το μάθημα αρχίζει στις…`). The learner leaves A1 with `ξεκινάω` only. This lesson is the natural place: add `"αρχίζω"` to `words`, one line to the grammar (`ξεκινάω и αρχίζω значат одно и то же: Το μάθημα αρχίζει / ξεκινάει στις έξι και μισή`), and then `accept: ["ξεκινά", "αρχίζει"]` in ex[0] and `"Αρχίζουμε στις έξι."` in ex[10]. If it has to wait, put it in the epoch 5 debt list.
- **nit** s[2] block 7: «ударению как можно дальше от конца (на третьем слоге, если он есть)» → «на третьем слоге от конца, если он есть».
- **nit** the dialogue has 14 lines (the prompt allows 8–12 in A1). It reads well; I would keep it.

### l18

Clean. One nit:

- **nit** s[7] ex[2] distractor `"Τίποτα"` is the kind of option the prompt bans; the text offers a better one: `options: ["Παπούτσια και νερό", "Σαράντα πέντε ευρώ", "Ασανσέρ"]`.

### l19

- **error** s[3] ex[11] `accept` contains `"Στον ελεύθερο μου χρόνο μου αρέσει να περπατάω."` and `"Μου αρέσει να περπατάω στον ελεύθερο μου χρόνο."`. `ελεύθερο` is stressed on the third syllable from the end, so before `μου` it takes a second accent: `στον ελεύθερό μου χρόνο`. Tested: `Στον ελεύθερό μου χρόνο μου αρέσει να περπατάω.` → **accent**, `Μου αρέσει να περπατάω στον ελεύθερό μου χρόνο.` → **accent**; the misspelled forms → correct. Replace the two entries:
  ```ts
  "Στον ελεύθερό μου χρόνο μου αρέσει να περπατάω.", "Μου αρέσει να περπατάω στον ελεύθερό μου χρόνο.",
  ```
- **trap** same item. Tested `Στον ελεύθερο χρόνο μου μου αρέσει να πηγαίνω με τα πόδια.` → wrong; l02 s[3] ex[8] accepts `να πηγαίνω με τα πόδια` for the same «ходить пешком».
  `+accept: ["Στον ελεύθερο χρόνο μου μου αρέσει να πηγαίνω με τα πόδια.", "Μου αρέσει να πηγαίνω με τα πόδια στον ελεύθερο χρόνο μου."]`
  Better: change the Russian to «…мне нравится гулять», which has one verb.
- **trap** s[1] ex[9] «Я живу рядом с морем, в маленькой квартире». Tested `Μένω σε μικρό διαμέρισμα δίπλα στη θάλασσα.` and `Ζω σε μικρό διαμέρισμα δίπλα στη θάλασσα.` → wrong (13 listed; these two combinations are missing).
  `+accept: ["Μένω σε μικρό διαμέρισμα δίπλα στη θάλασσα.", "Ζω σε μικρό διαμέρισμα δίπλα στη θάλασσα."]`

### l20

- **trap** s[4] ex[5] «Как вас зовут и откуда вы?». Tested `Ποιο είναι το όνομά σας και από πού είστε;` → wrong (see l03).
  `+accept: ["Ποιο είναι το όνομά σας και από πού είστε;", "Ποιο είναι το όνομά σας; Από πού είστε;"]`
- **nit** `summary` of the epoch still says «пробный экзамен A1»; `curriculum.ts` now says «формат экзамена A1 и пробный тест», and the prompt asks not to call a short test a mock exam. Make the two match.
- **nit** s[2] `δέκα ευρώ το άτομο` for a taverna lunch in a Troodos village is far below anything a learner will meet; `είκοσι ευρώ` is safer (then ex[5] of s[3]: `answer: "είκοσι", accept: ["20"]`).

## Systemic observations

1. **Spot under tap mechanics.** `SpotView` marks a tap correct only if it lands inside the brackets. Two consequences the content does not yet respect: (a) if replacing another word also repairs the sentence, that word must be inside the brackets too (l07 ex[17]); (b) a «missing word» error has no word to tap, so both neighbours go inside (l02 ex[16], l07 ex[18]). Items where the Russian line settles it (`εσείς [είσαι]`, `περιμένουν [πολλούς] άνθρωποι`) are fine.
2. **Two wrong, then one right.** Steps with spots: 16. Correct sentences: 15. Correct sentence in the last position of the run: 14 (epoch 3: 4 correct sentences in 17 such steps). Vary it: some steps with the correct one first (as in the l08 replacement above), some with none, one with two.
3. **Repeated sentences inside a step** (gap → listen/translate → spot on the same sentence): l01, l02, l03, l06, l08, l11, l12, l13, l16. The worst are fixed above; l13 (`Η γιορτή είναι ___ / [στις] πρώτη …`) is tolerable because the month changes. A validator check is cheap: within a practice step, no two exercises whose full Greek sentence (gap filled in, brackets removed, fix for spots) is identical after `normalizeAnswer`.
4. **Synonym drift between lessons.** `βρίσκεται` for `είναι` (accepted in l04, l06, l11, l16; missing in l03), `να πηγαίνω με τα πόδια` for `να περπατάω` (l02 yes, l19 no), `Ποιο είναι το επάγγελμά σου` (l01 yes) against `Ποιο είναι το όνομά σας` (l03, l20 no). Once a variant is accepted for a Russian phrase, every later item with that phrase must accept it.
5. **A dropped ν in `τον / στον / έναν / κανέναν / αυτόν` before a continuant** is marked wrong: tested `Το Μάρτιο πουλάει λουλούδια.` (l11 s[3] ex[10]) → wrong, `Το χειμώνα η πόλη είναι ήσυχη.` (l15 s[1] ex[9]) → wrong, dictation `Θέλω ένα λογαριασμό` (l09 s[3] ex[7]) → wrong. This is the traditional school rule (Τριανταφυλλίδης), still printed in most textbooks a learner with a tutor will use, and the epoch already accepts it by hand in some places (`ένα χρόνο` in l05, `κανένα φούρνο` and `κανένα` in l07, l10) and not in others. I count it as one weak item, not as traps, because the course teaches `τον` consistently; but the checker should decide once: tolerate `το / στο / ένα / κανένα / αυτό / εκείνο` for the ν-forms before β, γ, δ, ζ, θ, λ, μ, ν, ρ, σ, φ, χ, the mirror image of the kept-ν rule it already has. It cannot be done blindly (`το` is also the neuter article), so the safe version is: when the expected answer has `τον / στον / έναν / κανέναν` + a word starting with a continuant, accept the same answer without that ν.
6. **Small checker gaps seen on the way** (all tested, all «wrong» or «accent»): `σ' ένα` for `σε ένα` (l19 s[1] ex[9]) and `σ' εμένα` for `σε μένα` in dictation (l14 s[3] ex[8]), which sound identical; `δυο` for `δύο` (→ accent); `μού` after a possessive, the textbook spelling of `Η δουλειά μου μού αρέσει` (l05 s[1] ex[9] → accent). None is urgent at A1.
7. **Exam lessons.** Checked against the official sample: T/F on an invitation, sentence halves on a profile, multiple choice on a letter, directions; photos, table, multiple choice and notes (Ημέρα, Ώρα, Χώρος, Τιμή) in listening; the list on the fridge (12 points) and the message to Γιάννης (13 points) with «Η νέα σου φίλη / Ο νέος σου φίλος (Μη γράψεις το όνομά σου…)»; the Part 1 and Part 2 questions and both role-plays. Everything the lessons state is true. What they do not cover is said openly in l18 s[10] and l20 s[0] (four texts and four recordings, pictures, more past and future). Nothing to change.

## Recommended changes to docs/LESSON_PROMPT.md

1. **Spot (new paragraph).** «The learner taps one word. Put inside the brackets every word whose replacement would repair the sentence (`[Υπάρχει έναν φούρνο]`, not `Υπάρχει [έναν φούρνο]`, when `Έχει έναν φούρνο` is taught). If the error is a missing word, bracket the two words around the hole (`Μου [αρέσει παίζω]`). The position of the correct sentence varies from step to step, and a step may have none.»
2. **One sentence, one exercise:** add «…and a gap never prints the answer of a later translate or build of the same step», and move the rule into the validator (see systemic 3).
3. **`accept`, rule (f):** «A variant accepted for a Russian phrase in one lesson is accepted for that phrase in every later lesson of the epoch. Before finishing, grep the epoch for `βρίσκεται`, `με τα πόδια`, `Ποιο είναι το …` and the like, and level the lists.»
4. **`accept`, rule (a), sharper:** «An item that needs more than about eight entries has too many free slots: rewrite the Russian or name the structure in brackets («с υπάρχει и κανένας»).» The bakery item had 21 and still failed.
5. **`listen`:** «no clock times either» next to «no house numbers or prices»: `Στις έντεκα` is typed `Στις 11`.
6. **Write hints:** «a `check` stem must match every taught doublet (`προτιμ`, not `προτιμω`; `παρκι` + `παρκινγκ`), and the hint text shows only options that can tick.»
7. **Grammar claims:** add the `ο ίδιος` case to the list of «always» claims that failed («всегда с артиклем» is true before a noun; `ίδιος με` has none).
8. **Vocabulary debt for epoch 5:** add `αρχίζω` (unless it goes into e4-l17), `τα χρήματα`, `όμορφος`: all three are in the deck, are A1 exam vocabulary, and are still untaught, so the learner's natural `Τα χρήματα είναι στο τραπέζι` or `όμορφη πόλη` is rejected in l19 and l15.
9. **Final ν:** record the decision on the dropped ν of `τον / στον / έναν` (systemic 5), so that authors stop listing `ένα χρόνο` by hand in one item and not in the next.

## Status: applied

Applied in `src/program/epoch4.ts` with one patch script (55 edits, all in place): the l19 error, every trap, the spot bracket fixes (l02, l07), the repeated-sentence replacements (l01, l03, l06, l08, l09, l11, l12, l16), the grammar wording in l06, the write-hint checks (l02, l11, l16, l06 hint text), and the nits in l03, l12, l14, l18 and the epoch summary.

Deviations from the reviewer's text:

- l01 s[3] ex[19]: `Η Ελένη είναι δασκάλα ελληνικών.` instead of `…σε μια σχολή` (the fact the course states about Eleni).
- l07 s[3] ex[9]: the Russian is pinned without Greek words in it («Здесь поблизости имеется какая-нибудь пекарня?»; the validator warns on Greek inside a Russian prompt), and the `Έχει κανέναν φούρνο…` and `κάποιος φούρνος` orders are accepted as well.
- Dropped ν (systemic 5): done in `checkAnswer`, from the expected answer only (`τον / στον / έναν / κανέναν` before a continuant), with cases in `scripts/check-answers.mjs`. `Βλέπω τον σπίτι` stays wrong.
- l19 s[3] ex[11]: the Russian stays «ходить пешком»; both verbs are accepted.

Not applied:

- `αρχίζω` in l17: recorded as vocabulary debt for epoch 5 together with `τα χρήματα` and `όμορφος` (a new word in an exam-preparation lesson three lessons before the test would need its own practice).
- The «two wrong, then one right» spot run: broken only where a spot was replaced anyway (l08 now starts with the correct sentence); the rule is in `docs/LESSON_PROMPT.md` for the next epochs.
- l05 director's surname, l17 dialogue length and stress wording, l20 lunch price, `10:00` in note gaps, `σ' ένα`, `δυο`, `μού` in the checker: left as they are.
- A validator check for repeated sentences inside a step: not written.
