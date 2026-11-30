# Epoch 3 (A1.3, «Στην πόλη») — independent review

Reviewer role: teacher of Modern Greek to Russian speakers, Ελληνομάθεια A1/A2 examiner.
Scope: `src/program/epoch3.ts`, read against `curriculum.ts`, `types.ts`, `LESSON_PROMPT.md`, epochs 1–2, `greek.ts`, `questions.ts`, `Session.tsx`, `words.json`. `docs/reviews/` was not read. `npm run validate:program` passes (OK, no warnings). Traps were checked with `checkAnswer`.

Locations are `lNN s[n] ex[n]` (0-based step and exercise; `line[n]`, `text[n]`, `b[n]`, `model[n]` inside other steps). Every fix is in place or an append.

## Verdict

**Not ready to release; one focused fix pass makes it the strongest epoch so far.**

By volume and variety epoch 3 is clearly above epochs 1 and 2 (numbers below). The stories are connected (lost phone → lunch at Giorgos's → airport bus → Nicosia trip → cold before Christmas), and l02, l09, l14, l17 and l19 are real functional texts. Most of the Greek is correct and natural.

The blocking problem is one design decision: the epoch teaches requests and obligations with `να` + imperfective because the perfective stem comes in epoch 6, and in about a dozen places this produces Greek a native would not say (`Μπορείς να λες ξανά το τηλέφωνο;`, `Μπορώ να κάθομαι εδώ … σήμερα και τη Δευτέρα;`, `Πρέπει να μένετε στο σπίτι τρεις μέρες`). These lines are then drilled, dictated and tested in l20. The grammar note in l08 is honest about the limit, but the lesson's own examples break it. All of it can be repaired inside taught material.

### Top 5

1. **Aspect after να (l08, l09, l10, l12, l18, l19, l20).** One-off or bounded actions are forced into the imperfective. Fix with three tools the learner already has: habitual contexts (`κάθε πρωί`), one-stem verbs (`να πάω, να κάνω, να έχω, να είμαι, να περιμένω`), and the plain present question for a single request (`Λες ξανά το τηλέφωνο;`, which l12 teaches anyway).
2. **Wrong Greek that is a typed answer:** `Το νερό δεν κοστίζει` for «бесплатно» (l14, needs `δωρεάν`); `Ποια είναι η διεύθυνση σας;` without the second accent (l03); `Το πρωί παίρνεις το λάθος κλειδί` for a past event (l19); `σε έξι μήνες μιλάτε πολύ καλά` (l13).
3. **Two grammar claims are false as written:** l01 says every word stressed on the third syllable from the end shifts its stress in the genitive (true for `-ος`/`-ο`, false for feminines: `της θάλασσας`, `της τράπεζας`, `της Λάρνακας`); l18 says «Πονάω το κεφάλι — так не говорят» (natives say `πονάω το κεφάλι μου` all the time), and a spot item depends on it.
4. **Build items are less safe than the prompt assumes.** `sentenceTiles()` lowercases the first tile, so a second word order is no longer given away by a capital. l07 has two natural orders, and in l11 and l13 an `extra` tile forms a correct sentence that fits the Russian.
5. **Real-life facts for bus 425.** The route is real, but current sources give about every 20 minutes (not 30), about 25 minutes to the airport, and a cash fare from the driver of €2.40–2.70 (€1.50 is the pre-2022 fare). The fare is repeated in l06, l15, l19 and l20, and typed twice. The owner lives in Larnaca: please confirm at the stop before fixing.

## Counts by severity

| Severity | Count | Meaning |
| --- | --- | --- |
| error | 17 | wrong or unnatural Greek taught, or a false rule |
| trap | 14 | a correct answer is rejected, or the item is not solvable as designed |
| weak | 18 | pedagogy, coherence, facts, variety |
| nit | 16 | wording, small naturalness points |

## Requested native-level checks

| Line | Verdict |
| --- | --- |
| l01 «Κάθε μέρα βρίσκω κάτι στα τραπέζια» | Natural |
| l01 «Ε… να δω. Έχει ένα όνομα: «Σοφία»» | Correct; a native adds where: `Έχει ένα όνομα πίσω: «Σοφία»` (nit) |
| l03 «Πάτε ευθεία, σε αυτόν τον δρόμο, μέχρι τη γωνία» | Correct and natural |
| l03 `στην οδό Ερμού`, not `στην οδό της Ερμού` | True. `Ερμού` is already a genitive (street of Hermes). The colloquial `η Ερμού` does take an article, as in the dialogue's `στη γωνία της Ερμού`: say so, or the two look contradictory |
| l06 «Σε είκοσι λεπτά φτάνεις στο αεροδρόμιο» | Natural (the real ride is about 25 minutes) |
| l06 «Το ταξίδι είναι εύκολο!» | Unnatural: `ταξίδι` is a journey, not a 20-minute bus ride. Use `Είναι εύκολο. Καλό ταξίδι!` |
| l06 «…στη στάση «Αεροδρόμιο», μπροστά από την πόρτα» | Understandable, not native: an airport has an `είσοδος`. Use `μπροστά στην είσοδο` with a gloss |
| l06 fare 1,50 €, «κάθε μισή ώρα» | Outdated or inexact, see Top 5 |
| l07 «Εγώ ποτέ δεν βλέπω χιόνι» | Grammatical. Neutral order is `Εγώ δεν βλέπω ποτέ χιόνι`; add `εδώ`, since she is from Athens (nit) |
| l07 «…έχει είκοσι βαθμούς κάτω από το μηδέν» | Correct and natural |
| l07 note «έχει δέκα βαθμούς» | Correct |
| l08 «Μπορώ να κάθομαι εδώ και να δουλεύω σήμερα και τη Δευτέρα;» | Unnatural: two bounded occasions need `να κάτσω … να δουλέψω`. Rewrite as a habit |
| l08 «Μπορείς να κάθεσαι στο τραπέζι δίπλα στο παράθυρο» | Fine as a standing permission, once the request is habitual |
| l08 «Μπορείς να βοηθάς λίγο, μερικές φορές;» | Grammatical (repeated action), slightly contrived; keep |
| l08 «Μπορείς να λες ξανά το τηλέφωνο…;» | Wrong: a single act needs `να πεις`. Use `Λες ξανά το τηλέφωνο…;` |
| l08 «το ίντερνετ αργεί» | Acceptable colloquial (as in `ο υπολογιστής αργεί`); gloss it «тормозит», not «идёт медленно» |
| l09 «Κάθε μαθητής πληρώνει το φαγητό του, δέκα με δώδεκα ευρώ» | Natural |
| l09 «Φυσάει από τη θάλασσα» | Natural |
| l11 «Το ρολόι σου το έχεις;», «Α! Να το!» | Natural |
| l11 «Πάρε το!» | Correct; speech is `Πάρ' το!` (nit) |
| l11 «τον always keeps ν, την loses it» | Agrees with the current school grammar and the course policy. «Мягкие согласные» is not a term: list the consonants |
| l12 «Σου δίνω πιάτο και πιρούνι… Μαχαίρι θέλεις;» | Natural |
| l12 «Μας φέρνεις λίγο λεμόνι για το ψάρι;» | Natural |
| l12 «Σου λέω μετά, σιγά σιγά» | Natural |
| l13 «Ένα λάθος δεν είναι πρόβλημα!», «Μπράβο τους!» | Correct |
| l13 «Ακόμα και με την Κάτια!» | Correct (`Ούτε με την Κάτια!` is more idiomatic after a negative; keep for `ακόμα`) |
| l13 «σε έξι μήνες μιλάτε πολύ καλά» | Wrong: a prediction needs `θα μιλάτε`, which the course rules allow |
| l14 «δεν κάθεστε χωρίς πετσέτα» | Fine in rule voice |
| l14 «Το νερό δεν κοστίζει» | Not Greek for «бесплатно»: `είναι δωρεάν` |
| l14 «τα κλειδιά τα βρίσκεις στην Ελένη» | Natural |
| l16 «Το μαύρο πάει με όλα» | Idiomatic |
| l16 «Έχετε μεγάλο στο μπλε;», «Σε μεγάλο έχουμε μόνο μαύρο» | Natural shop Greek |
| l17 «πιο ωραία βράδια» | Correct form (`βράδια`); slightly odd content, acceptable |
| l17 «…εκατό με διακόσια ευρώ τον μήνα πιο ακριβό» | Correct and natural |
| l17 «η μέρα μου είναι πιο εύκολη» | Understandable; a native says `η ζωή εδώ είναι πιο εύκολη` (nit) |
| l17 `ζεστότερος` | Correct form |
| l18 «Με πονάει το κεφάλι. Και ο λαιμός μου πονάει» | Natural |
| l18 «όλη η Λάρνακα είναι άρρωστη» | Natural hyperbole |
| l18 «Τη Δευτέρα, χωρίς πυρετό, μπορείτε να πάτε» | Natural |
| l18 «Η υγεία είναι πιο σημαντική από το μάθημα» | Natural |
| l19 «τον γιο τους τον πονάει ο λαιμός» | Correct |
| l19 «Το πρωί παίρνεις το λάθος κλειδί» | Wrong tense: reads as a habit. Use `Έχεις το λάθος κλειδί` |
| l19 «Μου το δίνεις αύριο» | Natural shape, wrong referent: the money is `τα λεφτά`, so `Μου τα δίνεις αύριο` |
| l19 «καλή διαμονή» | Standard phrase |
| Spot l07 «[στον Ιούλιο]» | Passes: the only sensible reading is the error |
| Spot l11 «Βλέπω [τον] κάθε μέρα» | Passes: `μέρα` is feminine, so `τον κάθε μέρα` cannot be read as an article phrase |
| Spot l17 «[πιο καλύτερος]» | Passes as a norm error; tell the learner natives do say it |
| l03: 13 new words | It is 14 with `στρίβω`. Acceptable only because it is one tight field and l04 recycles it; do not repeat |

## Every να-clause in the epoch

Natural, keep: everything with `κάθε…` / `πάντα` / `δύο φορές την εβδομάδα` / a general rule (l13 rules, l14 rules 1, 3, 4, 6, l14 Rena's request, l15 advice), and all of `να πάω / πάει / πάμε / πάτε`, `να έχετε`, `να κάνω`, `να μένεις κοντά στο κέντρο`, `να πίνετε πολύ νερό`, `να μιλάτε πιο σιγά`.

Unnatural, rewrite (details under each lesson):

| Where | Now | Within taught material |
| --- | --- | --- |
| l08 s[1] line[2] | Μπορώ να κάθομαι εδώ και να δουλεύω σήμερα και τη Δευτέρα; | Μπορώ να έρχομαι εδώ κάθε πρωί και να δουλεύω, μέχρι την Τετάρτη; |
| l08 s[1] line[10], s[4] model[1] | Μπορείς να λες ξανά το τηλέφωνο…; | Λες ξανά το τηλέφωνο…; |
| l08 s[2] table, s[3] ex[0], ex[15] | Μπορώ να κάθομαι εδώ; = «посидеть» | Μπορώ να περιμένω εδώ; = «подождать» |
| l08 s[2] table, s[3] ex[14] | Μπορούμε να μένουμε μέχρι τις δέκα; | Μπορούμε να περιμένουμε μέχρι τις δέκα; |
| l08 s[3] ex[7] | Μπορώ να δουλεύω εδώ σήμερα; | Μπορώ να δουλεύω εδώ κάθε πρωί; |
| l08 s[4] model[3] | μπορείτε να βοηθάτε με τα ψώνια το Σάββατο; | μπορείς να έρχεσαι στο μάθημα κάθε Τετάρτη; |
| l09 s[1] ex[8] | Μπορώ να πηγαίνω στα μαγαζιά; | Μπορώ να πάω στα μαγαζιά; |
| l10 s[0] text[6] | Μπορείς να έρχεσαι σε εμάς στις οκτώ παρά τέταρτο; | Μπορείς να είσαι σε εμάς στις οκτώ παρά τέταρτο; |
| l11 s[2] b[2] | Μπορείς να το αγοράζεις εδώ | Μπορείς να τον περιμένεις εδώ |
| l12 s[2] b[4] | Μπορείς να μου λες ξανά; Θα σου δείχνω τις φωτογραφίες | Μπορείς να μου κάνεις έναν καφέ; Θα σου έχω το βιβλίο αύριο |
| l14 s[0] text[4] | δεν μπορείτε να μένετε στο γυμναστήριο | δεν μπορείτε να είστε στο γυμναστήριο |
| l18 s[1] line[8] and its echoes in l18, l19, l20 | Πρέπει να μένετε στο σπίτι τρεις μέρες | Τρεις μέρες στο σπίτι! Και πρέπει να πίνετε πολύ νερό |
| l20 s[4] ex[5] | Μπορώ να κάθομαι εδώ και να δουλεύω; | Μπορώ να περιμένω εδώ; |

## Issues by lesson

### l01 Το σπίτι του φίλου μου

- **error · s[2] b[3].** The stress rule is stated for all words. Feminines do not shift: `της θάλασσας`, `της τράπεζας`, `της οικογένειας`, `της Λάρνακας` (l04 itself has `της Λάρνακας`).
  ```ts
  { kind: "p", text: "Ударение: у слов на -ος и -ο с ударением на третьем слоге от конца оно обычно сдвигается на один слог вправо: ο άνθρωπος → του ανθρώπου, ο δάσκαλος → του δασκάλου, ο κύριος → του κυρίου, το δωμάτιο → του δωματίου. У женских слов ударение на месте: η θάλασσα → της θάλασσας, η Λάρνακα → της Λάρνακας. У παιδί, σπίτι ударение уходит на окончание: του παιδιού, του σπιτιού" },
  ```
  This also gives `του κυρίου`, which l04 needs and no table shows.
- **weak · s[1] line[9].** `φέρνει το τηλέφωνο στη δασκάλα της`: `φέρνω` is towards the speaker; taking something elsewhere is `πάω`. → `…παίρνει τη μικρή από το σχολείο και πάει το τηλέφωνο στη δασκάλα της.`
- **nit · s[1] line[3].** → `Ε… να δω. Έχει ένα όνομα πίσω: «Σοφία».` (ru: «Тут сзади имя»).
- **nit · s[1] line[6].** Nikos says his daughter's school is `εδώ δίπλα`, l04 says it is `μακριά από τη θάλασσα`; the café is on the seafront (l06). See l04.

### l02 Τα ονόματα των παιδιών

- **trap · s[3] ex[7].** «Это фотографии праздника.» Add `accept: [..., "Είναι φωτογραφίες της γιορτής.", "Είναι φωτογραφίες από τη γιορτή."]`.
- **nit · s[1] text[1].** A children's party at 18:00 on 19 December `στην αυλή` is in the dark; l20 puts a schools' party at the same hour on the square. Make l20 a different day or the same event (see l20).
- Good: a real notice, the date is a real Friday, the phone list is a good dictation source.

### l03 Πού είναι η τράπεζα;

- **error · s[3] ex[6].** `Ποια είναι η ___ σας;` with answer `διεύθυνση`: before `σας` the word needs the second accent (`η διεύθυνσή σας`, as the lesson's own grammar note writes). The correct form is marked «accent», the wrong one «correct».
  ```ts
  { kind: "gap", prompt: "Η ___ της τράπεζας είναι Ερμού 48. — адрес", answer: "διεύθυνση", hint: "адрес" },
  ```
- **trap · s[3] ex[11].** Add `accept: ["Δεν είναι μακριά, είναι πέντε λεπτά.", "Δεν είναι μακριά: πέντε λεπτά."]`.
- **trap · s[3] ex[15] (and every dictation with a number).** `Ερμού 48` typed with digits is marked wrong. Either tell the learner in the listen UI to write numbers as words, or avoid house numbers in `listen`.
- **nit · s[2] b[4].** Add: «Ερμού — уже родительный падеж (улица Гермеса), поэтому без артикля. В разговорном «η Ερμού» артикль есть: στην Ερμού, στη γωνία της Ερμού».
- **nit · s[3] ex[16].** `extra: ["τη", "στην"]`: `απέναντι στην πλατεία` is also Greek. Use `extra: ["τη", "πλατείας"]`.
- **nit · s[4] model[3].** `ένα μεγάλο μαγαζί` opposite Pavel's building; l04 and «The people» say it is Mr Giannis's corner shop. → `Το σπίτι μου είναι απέναντι από το μαγαζί του κυρίου Γιάννη.`
- **weak · words.** 14 new items. Keep, but the rule should stay 8–12.

### l04 Πρακτική: η γειτονιά

- **weak · s[0] text[9].** `Το σχολείο της γειτονιάς είναι μακριά από τη θάλασσα, κοντά στην εκκλησία του Αγίου Λαζάρου.` Agios Lazaros is about 300 m from Finikoudes, and l01 says the school is next to the café. The line exists to drill `μακριά από` (ex[10], ex[15]). Suggested: text → `Το αεροδρόμιο είναι μακριά από το σπίτι μας, αλλά το σχολείο της γειτονιάς είναι κοντά, δίπλα στην εκκλησία του Αγίου Λαζάρου.`; ex[10] → `"Το σχολείο είναι κοντά. → Το αεροδρόμιο είναι ___ από το σπίτι μας. — далеко"`; ex[15] → ru «Аэропорт далеко от нашего дома.», answer `Το αεροδρόμιο είναι μακριά από το σπίτι μας.`
- **nit · s[0] text[7].** `Η ταβέρνα μου` reads as ownership. → `Η δουλειά μου είναι εκεί, σε μια ταβέρνα στις Φοινικούδες, απέναντι από τη θάλασσα.`
- Good: 198 words, every core lesson of the unit recycled, clean listening.

### l05 Ο δρόμος για το σπίτι μου

- **weak · s[3] scenario / aiRole.** Wednesday 14:05 lunch with Anna contradicts «The people» (her break is 13:00–14:00). → «Среда, 12:50 … вы обедаете вместе в час … банк закрывается для клиентов в половине второго», aiRole: `η τράπεζα κλείνει στη μία και μισή`.
- **nit · s[0] text[5].** `μπροστά από την πόρτα` is fine for a house.

### l06 Με το λεωφορείο

- **weak (facts) · s[1] line[4], line[6]; s[3] ex[11]; also l15 s[0] text[4], l19 s[0] text[6], l19 s[2] text[2] and ex[4], l20 s[0] text[4].** Route 425 runs about every 20 minutes and takes about 25; the cash fare is no longer €1.50 (sources: €2.40, later €2.70; €2.00 with a card). If confirmed: `Φεύγει κάθε είκοσι λεπτά.`, `Σε είκοσι πέντε λεπτά φτάνεις…`, and the fare as `δύο και σαράντα` (or the confirmed figure) everywhere, including the accepted variants of ex[11]. Then l20 s[0] text[4] must offer something different from the normal timetable (`κάθε δέκα λεπτά`).
- **weak · s[1] line[8].** → `{ who: "Νίκος", el: "Στη στάση «Αεροδρόμιο», μπροστά στην είσοδο. Είναι εύκολο. Καλό ταξίδι!", ru: "На остановке «Аэропорт», прямо у входа. Это просто. Счастливого пути!" }`. Same word in l19 s[2] text[1] and text[3]: `μπροστά από την έξοδο`, `δεξιά από την έξοδο`.
- **weak · s[1] line[11], s[4] model[4].** `Στη Ρωσία παίρνω κάθε μέρα το μετρό` is a present about a life he no longer lives. → line: `Στη Ρωσία ο αδελφός μου παίρνει κάθε μέρα το μετρό. Εγώ εδώ περπατάω, και μου αρέσει!`; model: `Στη Ρωσία όλοι παίρνουν το μετρό, εδώ περπατάω.`
- **trap · s[3] ex[9].** Add the article-less variants the grammar table itself allows: `"Η Μαρία πάει στην ταβέρνα με ποδήλατο."`, `"Η Μαρία πηγαίνει στην ταβέρνα με ποδήλατο."`.
- **weak · s[3] ex[14].** The build repeats ex[7] word for word. → `{ kind: "build", ru: "Билет берёшь у водителя.", answer: "Παίρνεις το εισιτήριο από τον οδηγό.", extra: ["παίρνω", "οδηγός"] }` (and change listen ex[12], which is the same line, to `Σε είκοσι λεπτά φτάνεις στο αεροδρόμιο.`).
- **nit · s[4] model[3].** `Το ταξί το παίρνω…` uses doubling five lessons early. → `Παίρνω ταξί μόνο για το αεροδρόμιο.`
- **nit · s[2] b[7].** Broken Russian «это «иду в автобус», где». → «πάω στο λεωφορείο — это «иду к автобусу»».
- **nit · s[3] ex[6].** → `Το ταξίδι για τη Λευκωσία είναι μία ώρα.`

### l07 Τι καιρό κάνει;

- **trap · s[3] ex[9], ex[14]; s[2].** «Летом очень жарко» must be typed `πολλή ζέστη`, in the same lesson as `πολύ κρύο`, and the grammar step never says why. Add to s[2] (append a block):
  ```ts
  { kind: "p", text: "Внимание: κάνει πολύ κρύο (το κρύο — средний род), но κάνει πολλή ζέστη (η ζέστη — женский род, две λ и η). В речи услышишь и «πολύ ζέστη», на экзамене пиши πολλή" },
  ```
  and `explain` on ex[9]: «η ζέστη — женский род: πολλή ζέστη».
- **trap · s[3] ex[15].** `Η ομπρέλα σου είναι μεγάλη;` has an equally natural order `Είναι μεγάλη η ομπρέλα σου;`, and tiles no longer keep capitals. → `{ kind: "build", ru: "Двадцать градусов ниже нуля.", answer: "Έχει είκοσι βαθμούς κάτω από το μηδέν.", extra: ["βαθμοί", "τον"] }`
- **error · s[4] model[0].** `κάνει πολύ κρύο: είκοσι βαθμούς κάτω από το μηδέν` leaves an accusative with no verb. → `Στη Ρωσία τον χειμώνα κάνει πολύ κρύο: έχει είκοσι βαθμούς κάτω από το μηδέν και χιόνι.` model[1] → `Το καλοκαίρι στη Ρωσία κάνει ζέστη, αλλά όχι σαράντα βαθμοί!`
- **nit · s[1] line[4].** → `Είκοσι κάτω από το μηδέν; Εγώ εδώ δεν βλέπω ποτέ χιόνι.`
- **nit · s[2].** `χιονίζει` (deck, day 138) is in the table but not a lesson word, and l10 needs it. Add it to `words` and use it in l10 (below).

### l08 Μπορώ να…; — the weakest lesson of the epoch

The grammar paragraph b[2] is right. The dialogue, the table, five exercises and the model contradict it. Replacements:

- **error · s[1] line[2]:** `…και εγώ δουλεύω από το σπίτι! Μπορώ να έρχομαι εδώ κάθε πρωί και να δουλεύω, μέχρι την Τετάρτη;` (ru: «…Можно мне приходить сюда каждое утро и работать, до среды?»)
- **error · s[1] line[10]:** `Α, Νίκο, λες ξανά το τηλέφωνο της καφετέριας, σιγά σιγά; Γράφω.`
- **weak · s[1] line[9].** `Το απόγευμα δεν αργώ: στις πέντε είμαι εδώ` makes no sense for someone who sits there all day. → `…για τον υπολογιστή ρωτάς τον Πάβελ! Τη Δευτέρα είμαι εδώ στις οκτώ και μισή, δεν αργώ.`
- **error · s[2] b[0] rows:**
  ```ts
  ["Μπορώ να περιμένω εδώ;", "Можно мне здесь подождать?"],
  ["Μπορώ να δουλεύω εδώ κάθε πρωί;", "Можно мне работать здесь каждое утро?"],
  ["Μπορείς να βοηθάς λίγο, μερικές φορές;", "Можешь иногда немного помогать?"],
  ["Μπορείτε να μιλάτε πιο σιγά;", "Вы можете говорить потише?"],
  ["Μπορούμε να πάμε μαζί;", "Можно нам пойти вместе?"],
  ["Ναι, βέβαια. / Δυστυχώς όχι.", "Да, конечно. / К сожалению, нет."],
  ```
  b[2]: add «Разовую просьбу проще сказать вопросом в настоящем времени: Λες ξανά το τηλέφωνο; Ανοίγεις το παράθυρο;». b[6]: `Μπορώ να δουλεύω εδώ κάθε πρωί; — Βέβαια!`. b[7]: `Μπορώ περιμένω εδώ … не Μπορώ να περιμένει, а Μπορώ να περιμένω`. b[4]: gloss `το ίντερνετ αργεί` as «тормозит».
- **error · s[3]:**
  ```ts
  /* ex[0]  */ { kind: "gap", prompt: "___ να περιμένω εδώ; — Можно мне здесь подождать?", answer: "Μπορώ", hint: "мочь: я" },
  /* ex[7]  */ { kind: "translate", ru: "Можно мне работать здесь каждое утро?", answer: "Μπορώ να δουλεύω εδώ κάθε πρωί;", accept: ["Μπορώ να δουλεύω κάθε πρωί εδώ;", "Μπορώ κάθε πρωί να δουλεύω εδώ;", "Κάθε πρωί μπορώ να δουλεύω εδώ;"] },
  /* ex[12] */ { kind: "listen", el: "Μπορώ να μιλάω στο τηλέφωνο εδώ;", ru: "Можно мне здесь говорить по телефону?" },
  /* ex[14] */ { kind: "build", ru: "Нам можно подождать до десяти?", answer: "Μπορούμε να περιμένουμε μέχρι τις δέκα;", extra: ["μπορώ", "περιμένω"] },
  /* ex[15] */ { kind: "spot", el: "Μπορώ [περιμένω] εδώ;", fix: "Μπορώ να περιμένω εδώ;", ru: "Можно мне здесь подождать?", explain: "После μπορώ нужно να" },
  ```
- **error · s[4] model.** model[1] and model[3] are one-off acts, and model[2] says `πιο σιγά` (quieter) where Pavel means slower.
  ```ts
  model: [
    "Νίκο, μπορώ να έρχομαι εδώ κάθε πρωί και να δουλεύω; — Βέβαια!",
    "Λες το τηλέφωνο ξανά, σιγά σιγά; — Ναι: είκοσι τέσσερα, εξήντα πέντε…",
    "Ελένη, μπορείς να μιλάς λίγο πιο αργά στο μάθημα; Δεν καταλαβαίνω καλά. — Βέβαια, Πάβελ.",
    "Κάτια, μπορούμε να πάμε μαζί στη θάλασσα την Τρίτη το βράδυ; — Δυστυχώς όχι, την Τρίτη δουλεύω.",
  ],
  ```
  (Katya works Tuesday evenings per «The people», so the refusal is true.)
- **nit · extraWords `σιγά`.** «тихо; медленно» is misleading for speech: `μιλάω σιγά` is «тихо», «медленно» is `αργά` or `σιγά σιγά`. l13 b[4] repeats «σιγά — медленно».

### l09 Πρακτική: ταξίδι στη Λευκωσία

- **error · s[1] ex[8].** → `{ kind: "gap", prompt: "Μπορώ να πάω στα μαγαζιά; → Εσείς ___ να πάτε στα μαγαζιά.", answer: "μπορείτε", hint: "мочь: вы" }`
- **weak.** `η σχολή` appears in e2 texts and four times here (l06, l09, l15, l17) and is never taught; it is not in the deck. Add to l09: `extraWords: [{ el: "η σχολή", tr: "и схоли́", ru: "школа (языковая), курсы" }]` and append a gap to s[1]: `{ kind: "gap", prompt: "Η εκδρομή είναι για τους μαθητές της ___. — школы", answer: "σχολής", hint: "языковая школа: род. п." }`.
- **nit · s[0] text[11], s[2] text[2].** `ίσως βρέχει` for a forecast: natives say `ίσως βρέξει`. Tolerable as «may be raining»; leave until epoch 6.
- **nit · s[2] text[4].** `Το βράδυ βρέχει ξανά, και στη Λεμεσό…`: it has not rained in Limassol yet. Drop `ξανά`.
- **weak.** l08 is represented by one gap. Append one translate to s[1]: `{ kind: "translate", ru: "Мы можем поехать в Никосию вместе?", answer: "Μπορούμε να πάμε στη Λευκωσία μαζί;", accept: ["Μπορούμε να πάμε μαζί στη Λευκωσία;"] }`.

### l10 Ένα μήνυμα

- **error · s[0] text[6].** → `Μπορείς να είσαι σε εμάς στις οκτώ παρά τέταρτο; Με ταξί είναι δέκα λεπτά από το κέντρο.` (the Russian line already says «быть у нас»).
- **weak · s[0] text[1] and text[3].** «έχει χιόνι!» and then «ίσως έχει και χιόνι το πρωί», plus an umbrella for a mountain. → `Στο Τρόοδος κάνει κρύο: δύο βαθμοί, και ίσως χιονίζει το πρωί. Πάρε ζεστά ρούχα!` (`ρούχα` comes in l16; gloss it, or keep `Πάρε ομπρέλα!` and accept the oddity).
- **weak · s[2] requirements[6].** «Один вопрос с μπορείς να …;» invites `Μπορείς να έρχεσαι;`. → «Один вопрос с μπορείς να: Μπορείς να είσαι στη στάση στις 8:45;».

### l11 Τον βλέπω κάθε μέρα

- **trap · s[3] ex[15].** `extra: ["τον", "βρίσκεις"]`: `Δεν τον βρίσκω στην τσάντα μου` is the dialogue's own line (and ex[13]), and «его» fits it. → `ru: "Кошелёк? Я не нахожу его в своей сумке."` is impossible with one sentence, so: `{ kind: "build", ru: "Я не нахожу его (кошелёк) в своей сумке.", answer: "Δεν το βρίσκω στην τσάντα μου.", extra: ["την", "βρίσκεις"] }`
- **trap · s[3] ex[9].** The gaps in this step use a nominative topic (`Ο Νίκος; ___ βλέπω`), the table an accusative one. Accept both: `accept: ["Τον χάρτη; Τον έχω.", "Ο χάρτης; Τον έχω εγώ.", "Ο χάρτης; Τον έχω."]`.
- **weak · s[1] title and line[9].** The text is called a chat («Переписка») and contains `Με ακούς;`. → title «Звонок в Никосии: где карта и кошелёк?».
- **weak · s[1] line[2].** `Αγοράζω ένα βιβλίο… Το αγοράζω ή όχι;` → `Βλέπω ένα ωραίο βιβλίο για τη γιαγιά μου: της αρέσουν τα μουσεία. Το αγοράζω ή όχι;`
- **nit · s[2] b[4].** → «Перед β, γ, δ, ζ, θ, λ, μ, ν, ρ, σ, φ, χ женское την теряет ν: τη βλέπω. Мужское τον — всегда с ν: τον βλέπω».
- **nit · s[2] b[5].** `ξέρω` is the everyday verb for people and places too (l04: `Ο Νίκος ξέρει τον δρόμο`). → «ξέρω — обычное «знать» (человека, дорогу, язык, факт); γνωρίζω — более книжное «знать» и «знакомиться»».
- **nit · s[2] b[2].** See the να table.
- **nit · s[3] ex[11].** Add `"Αγοράζω ένα βιβλίο για τη γιαγιά."`.

### l12 Μου δίνεις το αλάτι;

- **error · s[2] b[4].** Both examples are wrong Greek (`να μου λες ξανά`, `Θα σου δείχνω` for one act; the second also breaks the course's own future rule). → `{ kind: "p", text: "С δεν, θα и να — между ними и глаголом: Δεν μου δίνει το αλάτι. Μπορείς να μου κάνεις έναν καφέ; Θα σου έχω το βιβλίο αύριο" }`
- **nit · s[2] b[7].** Worth one sentence for people living in Cyprus: «На Кипре услышишь δίνεις μου, λέω σου — это кипрский диалект; на экзамене и в стандартном греческом Μου δίνεις».
- **nit · s[1] line[5].** `Σας φέρνω.` → `Φέρνω τώρα. Και μια πετσέτα για τη μικρή!`
- Otherwise the best core lesson of the epoch: the present-tense request is exactly how Greeks ask.
- «The people»: add the Sunday lunch at Nikos and Maria's (21 December) and Katya's grandmother who likes museums (l11).

### l13 Πρέπει να πάω

- **error · s[1] text[11].** → `Ήδη μιλάτε ελληνικά! Ακόμα όχι πολύ καλά, αλλά σε έξι μήνες θα μιλάτε πολύ καλά. Πάμε!`
- **weak · s[2] b[2].** «не нужно, нельзя»: `δεν πρέπει` is only «нельзя, не следует». A Russian reads «не нужно» as «необязательно», which is `δεν χρειάζεται να`. → «Отрицание — δεν πρέπει να: «нельзя, не надо». «Необязательно» — другое: δεν χρειάζεται να».
- **trap · s[3] ex[15].** `extra: ["μιλάω", …]` gives `Πρέπει να μιλάω ελληνικά με τους γείτονες`, correct and fitting the impersonal Russian. → `ru: "Вам нужно говорить по-гречески с соседями."`
- **trap · s[3] ex[8].** Add `"Πρέπει να φεύγω."` (the everyday way to say it, and `φεύγω` is taught).
- **weak (genre).** A numbered rule list here and another in l14 s[0]: the same genre twice in a row.
- **weak (if `δωρεάν` is adopted, see l14).** Add `"δωρεάν"` to `words` (deck, day 56; 12 words), change s[1] text[3] to `3. Δεν χρειάζεστε μεγάλο λεξικό: το λεξικό στο κινητό σας είναι καλό και δωρεάν.` and append `{ kind: "gap", prompt: "Το λεξικό στο κινητό είναι ___. — бесплатно", answer: "δωρεάν", hint: "бесплатно" }`.

### l14 Πρακτική: τα πρέπει

- **error · s[0] text[8], text[10]; s[1] ex[14].** `δεν κοστίζει` is not how Greek says «бесплатно».
  - text[8]: `5. Το νερό είναι δωρεάν: παίρνετε ένα μπουκάλι από το ψυγείο δίπλα στην πόρτα.`
  - text[10]: `…μάθημα για όλους, με τον Σταύρο. Μία φορά την εβδομάδα, δωρεάν.`
  - ex[14]: `answer: "Το νερό είναι δωρεάν, παίρνετε ένα μπουκάλι από το ψυγείο.", accept: ["Το νερό είναι δωρεάν, παίρνετε μπουκάλι από το ψυγείο."]`
- **weak · s[0] text[4].** → `Χωρίς κάρτα δεν μπορείτε να είστε στο γυμναστήριο.`
- **trap · s[1] ex[16].** `Πρέπει να [έχεις] την κάρτα σας μαζί σας` is odd but not impossible (said to one member of a family). → `el: "Εσείς πρέπει να [έχεις] την κάρτα σας."`, `fix: "Εσείς πρέπει να έχετε την κάρτα σας."`
- **nit · s[0] text[9].** Clients closing the gym's windows at 23:00 is a strange rule; `Πρέπει να κλείνετε την πόρτα του γυμναστηρίου` reads more plausibly (then adjust ex[8]).
- Good: the Rena dialogue is natural throughout and `Μπορείς να έρχεσαι … δύο φορές την εβδομάδα;` is the model of how l08 should have been written.

### l15 Συμβουλές για την Κύπρο

- **weak (facts) · s[0] text[4].** Fare, see l06.
- **nit · s[0].** Five unglossed-in-vocabulary words in one text (`συμβουλές, ζεστό, μπουφάν, φιλικοί, ο καλύτερος`); the rule is three. `ζεστό μπουφάν` → `ρούχα για το κρύο` does not help either; simplest is to keep and accept.
- **weak.** The l20 long essay has the same addressee and nearly the same content (see l20).

### l16 Τα ρούχα μου

- **trap · s[3] ex[13].** `μεσαίο` is dictated but never taught (not in the deck; the validator's stemmer lets it through). Add `extraWords: [{ el: "μεσαίος, μεσαία, μεσαίο", tr: "мэсэ́ос", ru: "средний" }]`.
- **trap · s[3] ex[14].** `extra: ["ψάχνεις", "το"]`: `Ψάχνω το μπουφάν για τον χειμώνα` is correct Greek. Also the build repeats ex[7]. → `{ kind: "build", ru: "Чёрное подходит ко всему.", answer: "Το μαύρο πάει με όλα.", extra: ["μαύρη", "όλες"] }`.
- **nit · s[1] line[3].** → `Μεσαίο. Και τι χρώματα έχετε;`
- **nit.** The curriculum promises `ποιο σου αρέσει;`; the lesson does not use it. Either add `Ποιο σας αρέσει;` to the saleswoman's line[4] or update the curriculum entry.

### l17 Μεγαλύτερο ή μικρότερο;

- **trap · s[3] ex[11].** The reading says `Ένα διαμέρισμα στη Λεμεσό είναι … πιο ακριβό`; the exercise rejects it. Add `"Ένα διαμέρισμα στη Λεμεσό είναι πιο ακριβό."`, `"Ένα διαμέρισμα στη Λεμεσό είναι ακριβότερο."`.
- **weak · s[3] ex[18].** `Οι τιμές … είναι πιο ακριβές` is the «дорогие цены» mistake. → `prompt: "Οι ___ στη Λεμεσό είναι πιο ψηλές. — цены"` (`ψηλός` is taught in e2).
- **weak · s[1] text[3].** `Η Λεμεσός είναι … πιο γρήγορη` is a calque. → `«Η Λεμεσός είναι πιο μεγάλη και πιο ακριβή. Με το αυτοκίνητο είμαι στη δουλειά σε μία ώρα: είναι πιο γρήγορο από το λεωφορείο. Η Λάρνακα είναι πιο εύκολη για τα παιδιά…»`
- **weak · s[2].** The table mixes `-ότερος` and `-ύτερος` with no comment, and the superlative, already used in l15 (`ο καλύτερος`), gets no line. Add to b[2]: «Обычно -ότερος; μεγαλύτερος и καλύτερος надо запомнить». Append: `{ kind: "p", text: "С артиклем это «самый»: ο πιο μεγάλος, ο καλύτερος καφές. Подробно — в разделе 7" }`.
- **nit · s[2] b[7].** After «πιο καλύτερος» add «(в речи услышишь, но это ошибка)».
- **nit · s[1] text[7].** → `Αλλά η ζωή εδώ είναι πιο εύκολη` (gloss `η ζωή`), and ex[19] `Η ζωή εδώ είναι πιο ___.` once the word is taught; otherwise leave.
- Good: the best reading of the core lessons (232 words, several voices, real opinions).

### l18 Στον γιατρό

- **error · s[1] line[8]; s[2] b[4]; s[3] ex[13]; s[4] model[2].** `Πρέπει να μένετε στο σπίτι τρεις μέρες`: a bounded period needs `να μείνετε`.
  - line[8]: `Τρεις μέρες στο σπίτι! Πρέπει να πίνετε πολύ νερό, όχι καφέ. Αυτό το φάρμακο, δύο φορές τη μέρα, το πρωί και το βράδυ. Το παίρνετε από το φαρμακείο απέναντι.`
  - b[4]: `…πρέπει να πίνετε νερό, να παίρνετε το φάρμακο δύο φορές τη μέρα`
  - ex[13]: `{ kind: "listen", el: "Πρέπει να πίνετε πολύ νερό, όχι καφέ.", ru: "Нужно пить много воды, не кофе." }`
  - model[2]: `Ο γιατρός λέει: τρεις μέρες στο σπίτι, και πρέπει να πίνω πολύ νερό.`
- **error · s[2] b[8]; trap · s[3] ex[16].** «Πονάω το κεφάλι — так не говорят» is false: `πονάω το κεφάλι μου / τον λαιμό μου` is everyday Greek. The spot item is therefore not wrong in every reading.
  - b[8]: `{ kind: "p", text: "Типичная ошибка: Με πονάω το κεφάλι или Εγώ πονάει το κεφάλι. Болит голова — она подлежащее: Με πονάει το κεφάλι, Με πονάνε τα πόδια. Говорят и Πονάει το κεφάλι μου, и Πονάω (мне больно)" }`
  - ex[16]: `{ kind: "spot", el: "[Με πονάω] το κεφάλι.", fix: "Με πονάει το κεφάλι.", ru: "У меня болит голова.", explain: "Болит голова, она подлежащее: πονάει" }`
- **trap · s[3] ex[7], ex[12].** The dialogue models `ο λαιμός μου πονάει`. Add `"Το κεφάλι μου πονάει."` to ex[7]; `"Πονάνε τα πόδια του."`, `"Τα πόδια του πονάνε."` to ex[12].
- **trap · s[3] ex[9]; l20 s[4] ex[11].** A woman types `άρρωστη`. Add `"Είμαι άρρωστη και μένω στο σπίτι."`, `"Είμαι άρρωστη και μένω σπίτι."`; in l20 `accept: ["άρρωστη"]`, hint «больной / больная».
- **weak · s[3] ex[15].** The build repeats ex[10]. → `{ kind: "build", ru: "У меня болит голова и горло.", answer: "Με πονάει το κεφάλι και ο λαιμός.", extra: ["πονάω", "τον"] }`
- **weak · goal.** «купить лекарство в аптеке» is not in the lesson (it is in l20). Drop it from the goal or add two lines.
- **nit · s[4] model[4].** `Την Τετάρτη είμαι ξανά στο μάθημα` against the doctor's `Τη Δευτέρα`. → `Τη Δευτέρα είμαι ξανά στο μάθημα!`

### l19 Πρακτική: ενότητα 3

- **error · s[0] text[12].** → `Στο σπίτι η γυναίκα του λέει: «Το αυτοκίνητο δουλεύει! Έχεις το λάθος κλειδί: το κλειδί του σπιτιού!»` (ru: «…У тебя не тот ключ…»; choose ex[5] still works).
- **error · s[0] text[8]; s[1] ex[15].** `Πρέπει να μένουν στο σπίτι τρεις μέρες` → `«Τρεις μέρες στο σπίτι, και πρέπει να πίνουν πολύ νερό.»`; ex[15] → `ru: "У дочки температура, и ей нужно пить много воды.", answer: "Η κόρη έχει πυρετό και πρέπει να πίνει πολύ νερό.", accept: ["Η κόρη του έχει πυρετό και πρέπει να πίνει πολύ νερό.", "Η κόρη τους έχει πυρετό και πρέπει να πίνει πολύ νερό."]`.
- **weak · s[0] text[6].** → `Μου τα δίνεις αύριο.`
- **nit · s[0] text[3].** `το αυτοκίνητο δεν δουλεύει` is acceptable; natives say `δεν παίρνει μπρος`.
- **nit · s[2].** An airport announcing the city bus, the weather and umbrellas is not a real genre; it is harmless as listening practice. Fix `πόρτα` → `έξοδο` (see l06).
- The reading is the best text in the three epochs: 278 words, a plot, a punchline, every unit recycled.

### l20 Τεστ A1.3

- **error · s[4] ex[5].** The test checks l08 with the unnatural sentence. → `{ kind: "translate", ru: "Можно мне подождать здесь?", answer: "Μπορώ να περιμένω εδώ;", accept: ["Μπορώ εδώ να περιμένω;"] }`
- **error · s[4] ex[13].** → `{ kind: "gap", prompt: "Ο γιατρός λέει: πρέπει να ___ πολύ νερό. — я пил", answer: "πίνω", hint: "пить: я" }`
- **weak · s[4].** 12 of 15 items are one-word gaps and three repeat lesson items verbatim (ex[0] = l01 ex[1]; ex[3] = l06 ex[0] = l05 ex[4]). An end-of-epoch test should ask for more production. Append three items:
  ```ts
  { kind: "translate", ru: "Банк напротив площади, рядом с аптекой.", answer: "Η τράπεζα είναι απέναντι από την πλατεία, δίπλα στο φαρμακείο.", accept: ["Η τράπεζα είναι απέναντι από την πλατεία, κοντά στο φαρμακείο."] },
  { kind: "translate", ru: "Ключи? Я их не нахожу.", answer: "Τα κλειδιά; Δεν τα βρίσκω." },
  { kind: "translate", ru: "У меня болят ноги, и мне нужно в аптеку.", answer: "Με πονάνε τα πόδια και πρέπει να πάω στο φαρμακείο.", accept: ["Με πονούν τα πόδια και πρέπει να πάω στο φαρμακείο.", "Με πονάνε τα πόδια μου και πρέπει να πάω στο φαρμακείο."] },
  ```
- **weak · s[6].** The long essay is again a letter to Ira with advice, as in l15. Change the addressee and angle: «Письмо брату в Россию: «Моя зима в Ларнаке»» with the same requirements; opening `Γεια σου, …!`.
- **weak · s[5].** The Thursday club in the week of the pharmacy dialogue falls on 25 December. → «напиши Никосу, что завтра утром не придёшь на кофе».
- **nit · s[0] text[1].** Same hour as the l02 party but another place. → `Πέμπτη 18 Δεκεμβρίου` or make it the Saturday.
- **nit · s[0] text[2].** `η λαϊκή των Χριστουγέννων` → `η χριστουγεννιάτικη αγορά` (gloss), or keep.
- **nit · s[7] scenario.** «ты покупаешь куртку (его играет экзаменатор-продавец)» → «(продавца играет экзаменатор)».

## Epoch 3 against epochs 1 and 2

| | e1 | e2 | e3 |
| --- | --- | --- | --- |
| Exercises | 351 | 345 | 382 |
| Typed (gap + translate + listen) | 75 % | 68 % | 70 % |
| Translate share | 21 % | 25 % | 24 % |
| Words of Greek text | 1 485 | 2 681 | 3 497 |
| Average text | 65 | 107 | 140 |
| Core lesson exercises | 12–19 | 16–17 | 17–21 |
| Practice lesson exercises | 21–28 | 23–25 | 24–26 |
| Test exercises | 36 | 26 | 28 |
| New words | 160 | 133 | 135 |

- **Stronger than both** in text length, exercise count and functional genres (notice, programme, radio forecast, rule sheet, gym notice, school newspaper, announcement, city programme).
- **Not stronger** in two places: the test's language part (thin on production, as in e2), and the share of comprehension `choose` items, which keeps growing (38 → 64 → 67).
- **Weaker or filler:**
  - **l08** is the weakest lesson: its core sentences are unnatural and it is the title structure of the unit.
  - **l10** is thin for a task day (9 exercises, a model text with a contradiction and an aspect error). All four task lessons carry exactly 9 exercises; the optional 6–10 rehearsal exercises from the prompt are never used. Worth 3–4 appended translates of the phrases the essay needs in each.
  - **l01, l06, l08** are the same scene (morning at «Θάλασσα» with Nikos), and l06–l07–l08 are three face-to-face chats in a row. No lesson is filler, but the middle of the epoch is monotone. A cheap repair: make l08 a WhatsApp exchange with Nikos (title only; the lines survive, minus `σιγά!`).
  - **l13 → l14**: two numbered rule lists in a row.
- **Coverage for A2.** Missing from an otherwise good A1.3: ordinal-free dates are in, but the 10 other month names are shown only in a table and never practised; `ανεβαίνω`, `χιονίζει`, colours other than three, and body parts beyond five are table-only. Fine for now if e4-l13 (dates) picks the months up explicitly.

## Systemic observations

1. **Aspect policy.** The rule «present after να only for what lasts or repeats» is correct and already written in l08 and l13. It was not applied as a check on the texts. Every να-clause should pass: is there `κάθε / πάντα / συχνά / N φορές`, or is the verb one of `πάω, κάνω, έχω, είμαι, περιμένω, ξέρω`? If neither, rewrite as a present question or a verbless phrase.
2. **Russian translations hide the problem.** Greek imperfectives are translated with Russian perfectives («посидеть», «остаться», «сказать»). The learner maps `να κάθομαι` = «посидеть» and will have to unlearn it in epoch 6.
3. **Build mechanics changed under the rule.** `sentenceTiles()` lowercases the first word, so «capitals give the order away» no longer holds; and `extra` tiles that are valid forms (another person, another gender of «его») create second correct sentences. Three of twelve builds are affected; three more duplicate a translate of the same step.
4. **Clitic topic sentences.** The exercises use both `Ο Νίκος; Τον βλέπω` and `Τον Νίκο; Τον βλέπω`; translate items accept one.
5. **Persona of the answerer.** Typed answers assume a man (`άρρωστος`). Any female learner fails them.
6. **Facts that a Larnaca resident will check** (fares, frequency, the distance from Agios Lazaros to the sea, bank hours, Anna's lunch break) need the same care as grammar: they are what makes the course feel written here.
7. **Validator gap.** `μεσαίο` passed as a typed word although it is taught nowhere; the stemmer is too generous for adjectives.
8. **Cypriot reality.** The learner hears `δίνεις μου`, `εν`, `πιο καλύτερος`, `πολύ ζέστη` daily. One sentence where the standard differs («услышишь…, на экзамене пиши…») is worth more than silence.

## Recommended changes to `docs/LESSON_PROMPT.md`

1. **New language rule, «να before epoch 6»:** «`να` + present only (a) with a frequency or habit marker, (b) for a general rule or standing permission, or (c) with one-stem verbs: πάω, κάνω, έχω, είμαι, περιμένω, ξέρω. A single request is a present-tense question (`Λες ξανά…;`, `Μου δίνεις…;`). A bounded period (`τρεις μέρες`, `σήμερα`, `το Σάββατο`, `στις οκτώ`) never follows `να` + present. The Russian line must use the imperfective too.» Add it to the self-review as its own step: list every να-clause and mark which of (a)–(c) licenses it.
2. **Build:** replace «tiles keep their capitals» with «the first tile is lowercased; nothing gives the order away. A yes/no question with είναι + adjective has two orders: do not use it. Each `extra` tile must make the sentence ungrammatical, not merely different from the Russian (no other person of the verb when the Russian is impersonal; no τον / το for «его»).» Add: «A build is never the same sentence as a translate or listen of the same step.»
3. **Present for other times:** «Do not narrate a past event in direct speech in the present (`Το πρωί παίρνεις το λάθος κλειδί`), and do not predict in the present (`σε έξι μήνες μιλάτε`): use a present state (`Έχεις το λάθος κλειδί`) or `θα` + state/habit.» Also: «Pavel does not live in Russia: no present-tense habits there.»
4. **Second accent in gaps:** «If the gap is followed by μου / σου / σας…, check whether the answer needs the second accent; if it does, move the possessive out of the prompt.»
5. **Accept policy, new points:** (8) gender of the speaker: accept the feminine form whenever the answer has a 1st-person adjective; (9) clitic topic: accept both `Ο Χ; Τον…` and `Τον Χ; Τον…`; (10) subject–verb order with πονάει / αρέσει (`Το κεφάλι μου πονάει`); (11) `ένα` / `το` when the lesson text itself uses the other.
6. **Dictation:** «No house numbers, prices in digits or times in `listen`, unless the UI tells the learner to write numbers as words.»
7. **«Free of charge» and other everyday gaps:** before paraphrasing around an untaught common word (`δωρεάν`, `η είσοδος`, `η ζωή`), check the deck and teach it.
8. **Facts:** «Prices, timetables and distances in Larnaca are checked against a current source and listed in «The people» / places with the date checked.» Record: bus 425 (frequency, fare), Agios Lazaros 300 m from Finikoudes, bank hours.
9. **Grammar claims:** add the two new false generalisations to the warning list («ударение сдвигается у всех слов» and «Πονάω το κεφάλι — так не говорят»), and «a rule stated for nouns must be checked on a feminine».
10. **Task lessons:** make the 3–4 rehearsal translates mandatory (the task days are the lightest of the epoch by exercise count).
11. **Variety:** «No more than two texts per epoch with the same two speakers in the same place; never three face-to-face chats in a row.»
12. **Vocabulary debt:** move `η σχολή`, `μεσαίος`, `δωρεάν`, `χιονίζει` out of the debt by the fixes above; add `η είσοδος / η έξοδος`, `η ζωή`, `σημαντικός` and the ten untaught months to the list for epoch 4. Fix `stem()` so an adjective taught nowhere cannot pass as typed.
13. **«The people»:** add the Sunday lunch at Nikos and Maria's (e3-l12), Katya's grandmother (e3-l11), the café's landline 24 65 43 21 (e3-l08), and that Giorgos finishes work at 15:00 (e3-l19).

Sources for the bus facts: [Cyprus Mail, 2021](https://cyprus-mail.com/2021/11/10/cpt-bus-route-links-larnaca-airport-with-phinikoudes), [airmundo](https://airmundo.com/en/larnaca-airport/public-transport/), [index.cy guide](https://index.cy/articles/public-transport-in-cyprus-guide/). None is the operator's own fare table; confirm locally.

## Status: applied

Applied in the main session after checking each finding against the text, `checkAnswer` and the other lessons (131 in-place edits and appends, one patch script). Deviations from the reviewer's fixes:

- **Bus 425 (fare 1,50 €, every half hour, 20 minutes): not changed.** The reviewer's sources are not the operator's fare table. Waiting for the owner to confirm the current fare and frequency in Larnaca; the fare is in l06, l15, l19 and l20.
- **l04 «school far from the sea»:** fixed with the supermarket, not the airport (`Το σούπερ μάρκετ είναι μακριά από το σπίτι μας`): `αεροδρόμιο` is taught only in l06 and would be a typed untaught word.
- **l08 request:** `Ο τεχνικός έρχεται την Τετάρτη` added, so that «μέχρι την Τετάρτη» has a reason.
- **l09 `η σχολή`:** taught as an extra word in l06 (a core lesson with a words step) and used in its dialogue, not in the practice lesson.
- **l10 weather:** `το πρωί ίσως βρέχει. Πάρε ομπρέλα!` (rain, so the umbrella makes sense); `ρούχα` is not taught until l16. `χιονίζει` was not added to l07 and stays in the debt for epoch 4.
- **l07:** `μηδέν` added to the lesson words (13 words): the new build types it and it was taught nowhere.
- **l11 build:** extras `βρίσκεις`, `τσάντας` (the reviewer's `την` also forms a correct sentence).
- **l11 `Πάρε το!`, l12 `Σας φέρνω`, l14 windows rule, l17 `η μέρα μου`, l20 `η λαϊκή`:** kept; correct Greek, nits only.
- **l15:** Katya no longer says «μιλάμε» about the Thursday club (she works on Thursdays): `εκεί όλοι μιλάνε ελληνικά… Εγώ την Πέμπτη δουλεύω, αλλά ο Πάβελ είναι πάντα εκεί`. Found by the main session, not in the review.
- **l18 build:** `Πρέπει να παίρνετε το φάρμακο δύο φορές τη μέρα` (the reviewer's `το κεφάλι και ο λαιμός` has two orders).
- **l18 accept:** `Πονάω το κεφάλι μου` added as well.
- **Dictation with numbers:** the l03 house number was removed; l09 (`δεκαέξι βαθμοί`, `δεκαπέντε ευρώ`) and l19 keep numbers as in epochs 1–2. Accepting digits for number words belongs in `checkAnswer`; not done.
- **Not done:** rehearsal translates in the four task lessons; l08 as a WhatsApp chat; the validator's stemmer letting an untaught adjective through.
- **Code:** `normalizeAnswer` now ignores colons and dashes (three cases in `scripts/check-answers.mjs`).
- **`docs/LESSON_PROMPT.md`:** recommendations 1–9 and 12–13 applied (να rule and self-review step, build rule, present for other times, second accent, accept points 8–10, dictation, common words, grammar claims, local facts, debt, «The people»).

Final checks: typecheck OK, validator 0 errors and 0 warnings (60 lessons, 1083 exercises), answer cases 46/46, build OK, smoke: all 20 lessons open.
