# Epoch 4 «Η ζωή μου στην Κύπρο» (A1.4): independent review

Reviewer role: teacher of Modern Greek to Russian speakers, Ελληνομάθεια A1/A2 examiner.
Scope: `src/program/epoch4.ts` (20 lessons), read against epochs 1–3, `docs/LESSON_PROMPT.md`, `src/lib/greek.ts`, the build/spot mechanics and the official A1 sample paper (series A) and 2022 guide.
Locations are `lNN s[n] ex[n]`, 0-based. «Current» strings are copied verbatim from the file.

How it was checked: every lesson read as the learner; `npm run validate:program` (passes, no warnings); 38 plausible learner answers run through `checkAnswer`; all 16 builds listed as tiles; every `να`, `όταν`, `αν`, `θα`, `μην` clause extracted by script and read; every date checked against the 2026 calendar.

## Verdict

**Good epoch, release after the fixes below.** The Greek is correct and mostly natural, the texts are real and varied (ad and form, chat, bank leaflet, postal notice, radio spot, landlady's notice), the characters match «The people», and all dates are right. I found no wrong grammar table and no `να` / `όταν` / `αν` clause that needs the aorist subjunctive. What stands between this and "no errors on our side" is a short list: one exercise pair that contradicts the lesson's own rule, sixteen places where a correct answer is rejected or a judgement item is arguable, a habit of writing dated future facts and instructions in the bare present where the course's own rules allow `θα έχει` / `να είστε`, and exam lessons that are easier than the real paper and give one wrong piece of exam advice.

### Top 5

1. **l16 floors contradict the lesson.** The grammar note says Russian «третий этаж» is `ο δεύτερος όροφος`, then `ex[12]` wants «на третьем этаже» → `στον τρίτο όροφο` and build `ex[18]` wants «Письма — на первом этаже» → `στον πρώτο όροφο` (the lesson's own text puts the letters `στο ισόγειο`). A learner who applies the rule is marked wrong.
2. **`Μη` is rejected** (verified: `checkAnswer("Μη", ["Μην"])` → wrong). l17 `ex[3]` «___ μιλάτε γρήγορα!» has `Μη μιλάτε` as its school-grammar answer. The checker tolerates a kept ν for `δεν / την / στην` only; `μην` is missing from that rule.
3. **Three builds have two natural orders** and the check is a strict string comparison: l04 `s[3] ex[10]` (vocative can go first), l06 `ex[15]` (`κάθε Πρωτοχρονιά` moves), l14 `s[3] ex[9]` (`στο καρναβάλι` moves).
4. **Exam advice that would cost points:** the l19 and l20 message essays tell the learner to sign with their own name. The official paper says «Μη γράψεις το όνομά σου. Γράψε άλλο όνομα!» and signs «Η νέα σου φίλη / Ο νέος σου φίλος».
5. **l18–l20 are easier than the real A1 paper.** Real statements and options are in Greek, paraphrase the text, and use the future and aorist (`Η βάφτιση θα γίνει…`, `θα ακούσουν`, `αγοράσαμε`); notes are words, not only numbers; rubrics are Greek imperatives. Here the letter and notice questions are in Russian, the true/false items are near-literal, and notes are numbers. A learner who scores 100 % on l20 is not yet safe on the real paper (details in «Exam readiness»).

## Counts

| Severity | Count | Meaning |
|---|---|---|
| error | 4 | wrong for the learner: contradiction, wrong date reference, wrong exam fact |
| trap | 16 | a correct answer is rejected, or a judgement item has a defensible second answer |
| weak | 15 | correct but unnatural, or pedagogically thin |
| nit | 23 | polish |

## The 18 flagged points

| # | Item | Finding |
|---|---|---|
| 1 | l03 «Χρόνια σας πολλά!» as a parting wish | Correct and idiomatic to a celebrant addressed as «вы». The Russian «Многая вам лета!» is archaic: use «Ещё раз с праздником!» (nit) |
| 1 | «σήμερα είναι του Αγίου Ιωάννη» | Correct, exactly what people say. 7 January 2026 is a Wednesday, and Pavel has a lesson that evening: consistent |
| 1 | short names -ο, long names -ε | A usable approximation, true for every name in the course. The real rule is two-syllable paroxytone names (Νίκο, Γιώργο, Σταύρο, Πέτρο, Χρήστο) plus diminutives (Αλέκο, three syllables). Hedge it (nit, l03 below) |
| 2 | l01 «Ο μάγειράς μας κάνει το καλύτερο ψάρι στη Λάρνακα» | Correct; `καλύτερος` was taught in e3-l17. Fine as is |
| 2 | «Δουλεύω ως προγραμματιστής εδώ και δέκα χρόνια» | Correct |
| 3 | l02 «Προτιμώ τη θάλασσα από το σινεμά» | Correct (`προτιμώ Α από Β`) |
| 3 | προτιμούμε / προτιμάνε in the table | Both exist and are standard. Add `προτιμάω` next to `προτιμώ` in the first row, since the exercise accepts it |
| 3 | «την Κυριακή έχω την κιθάρα μαζί μου» | Understandable, but a native says `θα έχω`, and the course rule allows `θα` + έχω. Change (weak) |
| 3 | προτιμώ, απαντώ, συναντώ as -άς; οδηγώ, τηλεφωνώ, μπορώ as -είς | All correct |
| 4 | l04 «Μαθαίνετε πολλά χρόνια;» | Natural |
| 4 | «Τη Δευτέρα, στις δεκαεννιά του μήνα, είστε εδώ στις εφτά παρά τέταρτο» | The date phrase is right (19 January 2026 is a Monday). `είστε εδώ` as an instruction is brusque; `να είστε εδώ` is the natural form and is allowed (one-stem verb). Change (weak) |
| 5 | l06 «Και άλλο ένα!», «Τα άλλα είναι για αύριο», «μία ώρα από τη Θεσσαλονίκη» | All three correct and natural |
| 6 | l07 «στο περίπτερο το ξέρουν πάντα», «Υπάρχει κανένα μαγαζί ανοιχτό τώρα;» | Both correct |
| 6 | kiosks sell bread and stay open all night | True for Cyprus, where a περίπτερο is a convenience store and many are 24-hour; not true for Greece. Keep, optionally soften to `Εδώ τα περίπτερα…` (nit) |
| 6 | υπάρχει + nominative, έχει + accusative | Correct |
| 7 | l08 «Θέλει το ενοίκιο στην τράπεζα» | Elliptical; fine in speech but vague. Better `στον λογαριασμό της, στην τράπεζα`, which also sets up Pavel's next line about his own account (weak) |
| 7 | «δεν θέλει μετρητά τώρα» | Final `τώρα` reads «right now»; for «теперь» put it first: `τώρα δεν θέλει μετρητά` (weak) |
| 7 | «έχει μεγάλη ουρά» | Correct |
| 8 | l09 «Πότε είμαστε ανοιχτά» | Correct; the neuter plural is what shops write (ΕΙΜΑΣΤΕ ΑΝΟΙΧΤΑ). The learner is never told why it is neuter: one line would help (nit) |
| 8 | «Το ίντερνετ είναι στο όνομά της» | Correct |
| 8 | «Θέλω έναν λογαριασμό» | Acceptable given no aorist subjunctive. `Είμαι εδώ για έναν καινούριο λογαριασμό` is closer to what is said (nit) |
| 9 | l10 «Ξέρετε κάποιον τεχνικό;», «Περιμένω το μήνυμά σας» | Both correct; `κανέναν` is equally good and is accepted |
| 10 | l11 «ο γείτονας που βλέπω κάθε μέρα» | Correct standard Greek without the clitic; accepting `που τον βλέπω` is right |
| 10 | no comma before που | True for the restrictive clauses taught here. The note says «здесь», which is enough |
| 11 | l12 «Πηγαίνω εκδρομή» | Correct |
| 11 | «Τον Αύγουστο όμως κάνει πολλή ζέστη» | Correct (`ζέστη` is a feminine noun) |
| 11 | «Φέτος είναι σε δέκα μέρες, την Κυριακή» | **Error.** On Thursday 12 February `την Κυριακή` means 15 February, which is Katya's party in the next lesson. Write `την άλλη Κυριακή` |
| 11 | every όταν / αν clause | about 35 distinct clauses extracted by script; all are habits, general truths or present states. One borderline: l17 «Και όταν δεν καταλαβαίνω μια ερώτηση;» is really «what if», so `αν` is better (nit). `αν` + present state (Αν θέλετε…, Αν έχεις χρόνο…) is correct Greek and fine under the rule |
| 12 | l13 «Χρόνια μας πολλά!» | Correct, said when the speaker shares the celebration |
| 12 | «Την πρώτη και στις 28 Οκτωβρίου» | Correct; both are public holidays in Cyprus |
| 12 | Sunday as the first day | True of the names and of the church week; calendars in Cyprus start on Monday, and for a Russian среда is the third day. Say in the Greek line that this is about the names (nit) |
| 13 | l14 «το τρίτο πιο μεγάλο νησί της Μεσογείου» | The fact is right. The standard phrase is `το τρίτο μεγαλύτερο νησί`, and `μεγαλύτερος` is taught (nit) |
| 13 | «τα αυτοκίνητα πηγαίνουν αριστερά» | Reads «cars go/turn left». Natural: `εδώ οδηγούμε αριστερά`, with a verb taught in l02 (weak) |
| 13 | «η γιορτή της χώρας» | Vague: 25 March, 1 April and 28 October are also national holidays. `η γιορτή της Κυπριακής Δημοκρατίας` (nit) |
| 14 | l16 «τις εισόδους», «τους ορόφους» | Both correct |
| 14 | floor counting | The explanation is correct. The exercises then contradict it (Top 5, no. 1) |
| 15 | l17 -άω list with βοηθάω, πονάω, φοράω | Correct; all three were taught in epoch 3 |
| 15 | «Μην μιλάτε γρήγορα» | Consistent with the course's kept-ν policy and widely written. But the strict form `Μη μιλάτε` must be accepted and is not (Top 5, no. 2) |
| 15 | «Είστε δύο δύο» | Acceptable colloquial Greek; matches the guide (2 candidates, 2 examiners, 10–12 minutes) |
| 15 | recognition table | All 16 forms correct. It is the right idea but too small for the real paper (see «Exam readiness») |
| 16 | l18 «Η είσοδος είναι ελεύθερη» | Correct, the standard phrase |
| 16 | «εγώ δεν θα δουλεύω μία εβδομάδα» | Correct: imperfective future with a duration |
| 16 | glossed recognition forms | Correct and each glossed; none is typed, built, spotted or dictated |
| 17 | l19 «έχω μάθημα ελληνικών», «τέσσερα βράδια την εβδομάδα», «πας εσύ στο μαγαζί…;» | All correct and natural. `ex[8]` accepts `έχω μάθημα ελληνικά`, which is not standard: drop that variant (nit) |
| 18 | l20 «δέκα ευρώ το άτομο», «Το ενοίκιο το περιμένω μέχρι την πρώτη του μήνα» | Both correct and natural |

**Every `να` clause:** about 60 occurrences extracted by script (texts, tables, answers, models). All are `μου αρέσει / προτιμώ / προσπαθώ / θέλω να` + a habit or general activity, `μπορώ να δουλεύω κάθε πρωί` (habit marker), or `δεν πρέπει να το ξεχνάτε` (general rule). None is a single event. Two `μην` + present lines are aimed at one occasion: l19 «Και μην ξεχνάς τα κλειδιά σου!» and l20 «Μην αργείς!» (a native says `μην ξεχάσεις`, `μην αργήσεις`). Both survive on a habitual reading («ты вечно…»), and l20 is followed by «Εγώ; Ποτέ!», which supports it. Leave them, but do not add more.

**True/false items with «Το κείμενο δεν το λέει»:** 10 items in l18 `s[1]` and l20 `s[1]`. Eight are unambiguous. Two are arguable: l18 `s[1] ex[3]` and `ex[4]` (below).

**Calendar (all correct):** Mon 5 Jan, Wed 7 Jan (St John), Fri 16 Jan, Mon 19 Jan, Thu 12 Feb (Τσικνοπέμπτη), Sun 15 Feb, Sun 22 Feb (Limassol parade), Mon 23 Feb (Καθαρά Δευτέρα), Sat 28 Feb, Tue 3 Mar, Wed 4 Mar, Thu 5 Mar, Sat 7 Mar, 25 Mar, 1 Apr, Easter 12 Apr, 1 May, 21 May (Κωνσταντίνου και Ελένης), Mon 7 Sep, 1 Oct, 28 Oct. No public holiday in November: true.

## Issues by lesson

### l01

- **nit** `s[3] ex[11]` and l05 `s[1] ex[8]`: `Ζω στην Κύπρο δύο χρόνια` / `Μαθαίνω ελληνικά έναν χρόνο` (bare duration, which l04 itself models in «Μαθαίνετε πολλά χρόνια;») are rejected. Defensible because the Russian has «уже» and the lesson drills `εδώ και`; say so in `explain`: `explain: "«Уже» — εδώ και: так понятно, что это продолжается и сейчас"`.

### l02

- **weak** `s[1]` line 0. Current: `Την Κυριακή έχει ήλιο. Πάμε μια βόλτα όλοι μαζί;` → `Την Κυριακή θα έχει ήλιο. Πάμε μια βόλτα όλοι μαζί;` A forecast; `θα` + έχω is allowed and is what is said.
- **weak** `s[1]` line 10. Current: `Εγώ παίζω κιθάρα: την Κυριακή έχω την κιθάρα μαζί μου!` → `Εγώ παίζω κιθάρα: την Κυριακή θα έχω την κιθάρα μαζί μου!`
- **nit** `s[2]` b5, first row. Current: `["εγώ","προτιμώ","οδηγώ"]` → `["εγώ", "προτιμώ / προτιμάω", "οδηγώ"]` (the exercise accepts `προτιμάω`; the table should show it).

### l03

- **nit** `s[1]` line 0, Russian. Current: `Доброе утро, господин… (поправляет форму обращения) господин Яннис! С праздником! У вас сегодня именины, да?` → `Доброе утро, господин… то есть господин Яннис! С праздником! У вас сегодня именины, да?` (LESSON_PROMPT: a Russian line does not explain grammar in brackets.) Same in l08 `s[1]` line 0: `(поправляет окончание) ` → delete the bracket.
- **nit** `s[1]` line 11, Russian. Current: `Многая вам лета!` → `Ещё раз с праздником!`
- **nit** `s[2]` b2. Current: `Короткие имена на -ος → -ο: Νίκο, Γιώργο, Σταύρο.` → `Двусложные имена на -ος → -ο: Νίκο, Γιώργο, Σταύρο, Πέτρο (и уменьшительные вроде Αλέκο).`

### l04

- **trap** `s[3] ex[10]` build. `Κυρία Σοκόλοβα, πόσες γλώσσες ξέρετε;` is equally natural and is marked wrong; the capital on the extra tile `Πόσα` also gives it away, because answer tiles are lowercased. Replace in place:
  `{ kind: "build", ru: "Сколько иностранных языков вы знаете?", answer: "Πόσες ξένες γλώσσες ξέρετε;", extra: ["πόσα", "ξένη"] }`
- **trap** `s[3] ex[16]`. The listening text itself says `είναι Δευτέρα και Τετάρτη` and `Τρίτη και Πέμπτη στις έξι` without articles. Add to `accept`: `"Είμαι ελεύθερος Τρίτη και Πέμπτη."`, `"Είμαι ελεύθερη Τρίτη και Πέμπτη."`
- **weak** `s[2]` line 12. Current: `Τη Δευτέρα, στις δεκαεννιά του μήνα, είστε εδώ στις εφτά παρά τέταρτο.` → `Τη Δευτέρα, στις δεκαεννιά του μήνα, να είστε εδώ στις εφτά παρά τέταρτο.` Russian: `В понедельник, девятнадцатого числа, будьте здесь без четверти семь.`
- **nit** `s[0]` line 3: `1 200 ευρώ` → Greek writes `1.200 ευρώ`.
- **nit** `s[3] ex[11]` extra `στο`: `Η Ίρα έρχεται στο ποδήλατο` is grammatical. Use a wrong form: `extra: ["τον", "έρχομαι"]`.
- **nit** `s[3] ex[12]` `Η Ίρα είναι [γυμναστής]`: defensible for this word, but masculine profession nouns for women are widespread in Greek (η προγραμματιστής, η δικηγόρος). Do not build more spots on this.

### l06

- **trap** `s[3] ex[15]` build. `Τρώμε βασιλόπιτα κάθε Πρωτοχρονιά` is as natural as the answer. Replace in place:
  `{ kind: "build", ru: "Василопита — к Новому году.", answer: "Η βασιλόπιτα είναι για την Πρωτοχρονιά.", extra: ["Πρωτοχρονιάς", "τον"] }`

### l07

- **trap** `s[3] ex[9]` (verified rejected: `Υπάρχει κάποιος φούρνος εδώ κοντά;`, `Εδώ κοντά υπάρχει φούρνος;`, `Υπάρχει φούρνος κοντά;`). Append to `accept`:
  `"Υπάρχει κάποιος φούρνος εδώ κοντά;", "Εδώ κοντά υπάρχει φούρνος;", "Εδώ κοντά υπάρχει κανένας φούρνος;", "Υπάρχει φούρνος κοντά;", "Υπάρχει κανένας φούρνος κοντά;"`
- **nit** `s[3] ex[16]` extra `"Κάποιον"` → `"κάποιον"` (answer tiles are lowercased, so the capital marks the distractor).
- **nit** `s[1]` line 5. Optional: `Τα περίπτερα είναι ανοιχτά όλη τη νύχτα.` → `Εδώ τα περίπτερα είναι ανοιχτά όλη τη νύχτα.`

### l08

- **weak** `s[1]` line 2. Current: `Η ιδιοκτήτρια του σπιτιού μου, η κυρία Ανδρούλα, δεν θέλει μετρητά τώρα. Θέλει το ενοίκιο στην τράπεζα. Και εγώ δεν έχω λογαριασμό στην Κύπρο.` → `Η ιδιοκτήτρια του σπιτιού μου, η κυρία Ανδρούλα, τώρα δεν θέλει μετρητά. Θέλει το ενοίκιο στον λογαριασμό της, στην τράπεζα. Και εγώ δεν έχω λογαριασμό στην Κύπρο.` Russian: `…теперь не хочет наличные. Хочет арендную плату на свой счёт, в банк. …`

### l09

- **trap** `s[3] ex[12]` spot. `Κύριε, το διαβατήριό σου, παρακαλώ` is rude, not ungrammatical; a learner can rightly call it correct. Replace in place:
  `{ kind: "spot", el: "Κύριε, εσείς [έχεις] το διαβατήριό σας;", fix: "Κύριε, εσείς έχετε το διαβατήριό σας;", ru: "Господин, паспорт у вас с собой?", explain: "Εσείς — έχετε" }`
- **trap (minor)** `s[1] ex[9]`: add `accept: ["Χρειάζομαι χαρτί με τη διεύθυνσή μου."]`.
- **nit** `s[2]` line 1. Optional: `Θέλω έναν λογαριασμό, παρακαλώ.` → `Είμαι εδώ για έναν καινούριο λογαριασμό.` (then update `s[3] ex[7]` listen and the l10 speak goal to match).

### l10

- **trap** `s[1] ex[9]`. The Russian topicalises «интернет мне нужен», so the clitic-topic answer (accept policy, point 9) is natural. Append: `"Δουλεύω από το σπίτι και το ίντερνετ το χρειάζομαι κάθε μέρα."`

### l12

- **error** `s[1]` line 6. Current: `Φέτος είναι σε δέκα μέρες, την Κυριακή.` → `Φέτος είναι σε δέκα μέρες, την άλλη Κυριακή.` Russian: `В этом году он через десять дней, в следующее воскресенье.` Recycles `άλλος` from l06.
- **nit** continuity: Ira teaches the women's class on Thursday at 18:00 (l04, l18) and is at the conversation club at 19:00 the same Thursday. Possible, but tight. Either leave it or note in «The people» that the class lasts 45 minutes.

### l13

- **trap (mechanics)** `s[3] ex[8]`, answer `Μαΐου`. Neither the app's Greek keypad (`ROWS` in `GreekInput.tsx`) nor Latin-key typing (`LATIN_TO_GREEK`, `withTonos`) can produce `ΐ`, so a learner using them can only reach the verdict «accent», never «correct». Fix the input (a `¨` key, or `;` + `:`). Until then: `accept: ["Μαίου"]`.
- **nit** `s[1]` line 11. Current: `Και κάτι για τις μέρες της εβδομάδας: η Κυριακή είναι η πρώτη μέρα,` → `Και κάτι για τα ονόματα των ημερών: στα ελληνικά η Κυριακή είναι η πρώτη μέρα,` and drop the bracket `(Отсюда их названия.)` from the Russian, which then says it itself.
- **nit** `s[2]` b1: add `(но: η δεύτερη πόρτα — η Δευτέρα: ударение и окончание разные)`.

### l14

- **weak** `s[0]` line 1. `υπάρχει` + definite article is not natural. Current: `Στη Λάρνακα υπάρχει το αεροδρόμιο, και πολλοί` → `Στη Λάρνακα είναι το μεγάλο αεροδρόμιο του νησιού, και πολλοί`. In `s[1] ex[10]` remove `"Στη Λάρνακα υπάρχει το αεροδρόμιο."` from `accept`.
- **weak** `s[0]` line 3. Current: `εδώ τα αυτοκίνητα πηγαίνουν αριστερά.` → `εδώ οδηγούμε αριστερά.` Russian: `здесь ездят по левой стороне.`
- **weak** `s[0]` line 2. `όλοι σας` also parses as «все вы». Current: `Κανένα πρόβλημα: όλοι σας καταλαβαίνουν.` → `Κανένα πρόβλημα: σας καταλαβαίνουν όλοι.`
- **trap** `s[3] ex[9]` build. `Υπάρχει πολύς κόσμος στο καρναβάλι` is equally natural; it is also the same sentence as spot `ex[10]`. Replace in place:
  `{ kind: "build", ru: "На карнавале много народу.", answer: "Το καρναβάλι έχει πολύ κόσμο.", extra: ["πολύς", "κόσμος"] }`
- **weak** `s[2]` line 2. Current: `Είμαστε εκεί στις δέκα παρά τέταρτο: το λεωφορείο δεν περιμένει κανέναν!` → `Να είστε εκεί στις δέκα παρά τέταρτο: το λεωφορείο δεν περιμένει κανέναν!` Russian: `Будьте там без четверти десять: …` And line 6: `Την Κυριακή έχει ήλιο, όμως το βράδυ κάνει κρύο` → `Την Κυριακή θα έχει ήλιο, όμως το βράδυ κάνει κρύο`.
- **nit** `s[0]` line 0 and `s[1] ex[6]`: `το τρίτο πιο μεγάλο νησί` → `το τρίτο μεγαλύτερο νησί` (prompt of `ex[6]`: `Η Κύπρος είναι το ___ μεγαλύτερο νησί της Μεσογείου. — третий`).
- **nit** `s[0]` line 7. Current: `είναι η γιορτή της χώρας.` → `είναι η γιορτή της Κυπριακής Δημοκρατίας.` Russian: `— День независимости Кипра.`

### l16

- **error** `s[3] ex[12]`. Contradicts b7. Replace in place so that no floor has to be converted:
  `{ kind: "translate", ru: "Кабинет — на этом этаже.", answer: "Το γραφείο είναι σε αυτόν τον όροφο.", accept: ["Το γραφείο είναι σ' αυτόν τον όροφο.", "Το γραφείο είναι σ’ αυτόν τον όροφο.", "Το γραφείο βρίσκεται σε αυτόν τον όροφο."] }`
- **error** `s[3] ex[18]` build. Contradicts b7 and the text (letters are `στο ισόγειο`). Replace in place:
  `{ kind: "build", ru: "Посылки — на δεύτερος όροφος (по-русски на третьем этаже).", answer: "Τα δέματα είναι στον δεύτερο όροφο.", extra: ["δέμα", "στην"] }`
- **weak** `η σκάλα`: on signs ΣΚΑΛΑ is right, but in speech stairs are `οι σκάλες` and one goes `από τις σκάλες`. `s[3] ex[4]` «πάμε με τη σκάλα» and the write model «πάω πάντα με τη σκάλα» sound foreign. Prompt of `ex[4]`: `Το ___ δεν δουλεύει: πάμε από τις σκάλες. — лифт`; model: `Το σπίτι μας έχει ασανσέρ, αλλά εγώ πάω πάντα από τις σκάλες.`; add to b7: `Про подъём пешком говорят во мн. ч.: πάω από τις σκάλες`.
- **nit** `s[1]` line 8: why Kostas's car is in the post-office car park is never said. `Και το αυτοκίνητο του Κώστα είναι στο πάρκιγκ, πίσω.` → `Είμαι εδώ με τον Κώστα: το αυτοκίνητό του είναι στο πάρκιγκ, πίσω.`

### l17

- **trap** `s[3] ex[3]`. Add `accept: ["Μη"]`. The real fix is in `checkAnswer` (see «Systemic»). Add to b5: `Перед согласными (кроме κ, π, τ, ξ, ψ, μπ, ντ, γκ, τσ, τζ) многие пишут μη: Μη μιλάτε — это тоже верно`.
- **trap** `s[3] ex[10]`: `Ξεκινάμε στις 6` is rejected, while l13 `ex[12]`, `ex[13]` accept digits. Add `"Ξεκινάμε στις 6."` (or solve digits in `checkAnswer`, an open item in CLAUDE.md).
- **nit** `s[1]` line 9. Current: `Και όταν δεν καταλαβαίνω μια ερώτηση;` → `Και αν δεν καταλαβαίνω μια ερώτηση;` Russian: `А если я не понимаю вопрос?`

### l18

- **trap** `s[1] ex[3]`. The text says «from all our students' countries», not «many»; «not stated» is defensible. Current question: `Στη γιορτή υπάρχει φαγητό από πολλές χώρες.` → `Στη γιορτή υπάρχει φαγητό από τις χώρες των μαθητών.`
- **trap** `s[1] ex[4]`. A car park exists; it is closed. Current: `Το Σάββατο υπάρχει πάρκιγκ στη σχολή.` → `Το Σάββατο το πάρκιγκ της σχολής είναι ανοιχτό.`
- **nit** `s[1] ex[5]`: a party does not «close». `Η γιορτή κλείνει στις δώδεκα το βράδυ.` → `Η γιορτή τελειώνει στις δώδεκα το βράδυ.` (`τελειώνω`: e2-l01.)
- **weak** `s[5] ex[0]–ex[3]` are in Russian; in the exam this task is in Greek. Replace in place:
  - `{ kind: "choose", question: "Πού πήγε η οικογένεια της Μαρίας την Κυριακή;", options: ["Στο Τρόοδος", "Στην Αθήνα", "Στη Λεμεσό"], answer: "Στο Τρόοδος" }`
  - `{ kind: "choose", question: "Τι αγόρασαν;", options: ["Γλυκά για τη γιαγιά", "Τυρί από το χωριό", "Κρασί για τη Βάσω"], answer: "Γλυκά για τη γιαγιά" }` (also removes the «Ничего» distractor the prompt forbids)
  - `{ kind: "choose", question: "Τι ρωτάει η Μαρία τη Βάσω;", options: ["Αν θα έρθει στην Κύπρο", "Πότε έχει γενέθλια", "Πού δουλεύει"], answer: "Αν θα έρθει στην Κύπρο" }`
  - `{ kind: "choose", question: "Πού είναι το σπίτι της Μαρίας;", options: ["Στον δεύτερο δρόμο δεξιά, το τρίτο σπίτι αριστερά", "Στον πρώτο δρόμο αριστερά, το δεύτερο σπίτι δεξιά", "Στην πλατεία, δίπλα στην εκκλησία"], answer: "Στον δεύτερο δρόμο δεξιά, το τρίτο σπίτι αριστερά" }`
- **weak** `s[9]`: all notes but one are numbers. The exam asks for words («Χώρος: …», «Για φαγητό θα υπάρχει …»). Append at the end of the step:
  - `{ kind: "gap", prompt: "Χώρος: ταβέρνα «Το Κύμα», στις ___", answer: "Φοινικούδες", hint: "место (слово из объявления)" }`
  - `{ kind: "gap", prompt: "Με την είσοδο: ένα ποτήρι ___", answer: "κρασί", hint: "что входит в цену" }`
  - `{ kind: "gap", prompt: "Κλειστά: κάθε ___", answer: "Δευτέρα", hint: "день недели" }`

### l19

- **error** `s[5]` (and l20 `s[6]`). The exam forbids signing with your own name. Current requirement: `Закончи Περιμένω την απάντησή σου, Φιλιά / Τα λέμε и своим именем` → `Закончи Περιμένω την απάντησή σου и подписью Ο νέος σου φίλος / Η νέα σου φίλη. На экзамене своё имя писать нельзя («Μη γράψεις το όνομά σου»): подпишись так или другим именем`. In l20 `s[6]`: `Приглашение: Έλα τον Απρίλιο / τον Μάιο! и подпись` → `Приглашение: Έλα τον Απρίλιο / τον Μάιο! Подпись — не своё имя, как на экзамене: Ο φίλος σου / Η φίλη σου или другое имя`. In the notes (l19 `s[4]`, l20 `s[5]`) add to the first requirement: `(на экзамене вместо своего имени — любое другое)`.
- **trap** `s[1] ex[7]` (verified rejected): add `accept: ["Τα λεφτά είναι πάνω στο τραπέζι, δίπλα στα κλειδιά."]` (`πάνω σε`: e2-l13).
- **trap** `s[3] ex[9]` (verified rejected): append `"Είμαστε τέσσερις στην οικογένειά μου.", "Στην οικογένειά μου είμαστε τέσσερα άτομα."`
- **trap** `s[3] ex[13]` spot: register, not grammar. Replace in place:
  `{ kind: "spot", el: "Εσείς πώς [λέγεσαι], κυρία Γεωργίου;", fix: "Εσείς πώς λέγεστε, κυρία Γεωργίου;", ru: "А вас как зовут, госпожа Георгиу?", explain: "Εσείς — λέγεστε" }`
- **weak** `s[0]` line 4. Current: `Είσαι στο σπίτι;` → `Θα είσαι στο σπίτι;` Russian: `Ты будешь дома?`
- **nit** `s[1] ex[8]`: remove `"Δύο φορές την εβδομάδα έχω μάθημα ελληνικά."` from `accept`.
- **weak** the real first writing task is a note to yourself with a title and first sentence given and five numbered points («Η δίαιτά μου. 1. Κάθε πρωί πίνω ένα ποτήρι νερό…»). Append a step at the end of the lesson:
  `{ kind: "essay", task: "Письмо, задание 1 в точном формате экзамена (50 слов). Ты хочешь заниматься греческим каждый день, но всё время забываешь. Напиши на листке, что нужно делать, и повесь его на холодильник. Заголовок и первый пункт даны: «Τα ελληνικά μου. 1. Κάθε πρωί διαβάζω δέκα λέξεις.» Допиши пункты 2–5", requirements: ["Четыре пункта с номерами, каждый — одно предложение", "Только привычки, в настоящем времени: Κάθε …, Δύο φορές την εβδομάδα …", "Один пункт с πρέπει να и один с μην: Πρέπει να μιλάω … / Δεν ξεχνάω … / Μην …", "Один пункт с όταν: Όταν πίνω καφέ, …"], words: [40, 60] }`

### l20

- **weak** `s[0]`: a written notice about fixed future dates uses `θα`, and the rule allows it here. Current: `δεν έχουμε νερό από τις 9 το πρωί` → `δεν θα έχουμε νερό από τις 9 το πρωί`; `το ασανσέρ δεν δουλεύει όλη μέρα` → `το ασανσέρ δεν θα δουλεύει όλη μέρα`; `έχετε πάντα το κλειδί σας μαζί σας` (reads as a statement) → `να έχετε πάντα το κλειδί σας μαζί σας`. Then `s[1] ex[0]`: `Την Τρίτη το πρωί δεν θα έχουμε νερό.`; `ex[1]`: `Την Πέμπτη το ασανσέρ θα δουλεύει μόνο το πρωί.` This also gives the learner the future in statements, as on the real paper.
- **weak** `s[1] ex[4]–ex[6]` in Russian. Replace in place:
  - `{ kind: "choose", question: "Γιατί δεν θα έχουμε νερό την Τρίτη;", options: ["Ο τεχνικός δουλεύει στον τρίτο όροφο", "Το ασανσέρ δεν δουλεύει", "Η ιδιοκτήτρια δεν είναι εδώ"], answer: "Ο τεχνικός δουλεύει στον τρίτο όροφο" }`
  - `{ kind: "choose", question: "Τι πρέπει να έχετε πάντα μαζί σας;", options: ["Το κλειδί: η είσοδος κλείνει στις δέκα", "Το διαβατήριο: το θέλουν στην είσοδο", "Λεφτά για το πάρκιγκ"], answer: "Το κλειδί: η είσοδος κλείνει στις δέκα" }`
  - `{ kind: "choose", question: "Πώς θέλει το ενοίκιο η κυρία Ανδρούλα;", options: ["Στην τράπεζα, μέχρι την πρώτη του μήνα", "Σε μετρητά, στις τριάντα του μήνα", "Με κάρτα, κάθε Δευτέρα"], answer: "Στην τράπεζα, μέχρι την πρώτη του μήνα" }`
- **nit** `s[1] ex[3]`: `Το ενοίκιο είναι πιο ακριβό από τον Μάρτιο.` has two readings («than March», «from March»). → `Από τον Μάρτιο το ενοίκιο είναι πιο ακριβό.`
- **nit** `s[2]` line 2: `μία ώρα και μισή` → `μιάμιση ώρα` with the gloss `полтора часа (μιάμιση ώρα)`.
- **nit** `s[0]` line 0: `Αγαπητοί κύριοι και κυρίες,` → `Αγαπητοί γείτονες,` (`γείτονας` is taught; it is what such a notice says).
- Language part: every core lesson is covered (l01 ×2, l02 ×2, l03 ×2, l06, l07, l08 ×2, l11, l12 ×3, l13 ×2, l16 ×2, l17 ×2) and the mini-cloze is there.

## Exam readiness (l18–l20 against the official A1 sample)

What matches the real paper: the four parts and 25 points each; pairs and 10–12 minutes; the invitation with ΣΩΣΤΟ / ΛΑΘΟΣ; the profile card with sentence halves; a friend's letter with three-option questions; directions inside the letter; a note of about 50 words and a message of 60–70 words with the exact given opening «Αγαπητέ Γιάννη, Σου στέλνω αυτό το μήνυμα…»; the oral questions verbatim (Πώς λέγεστε; … Πώς περνάτε τις ελεύθερες ώρες σας;); both sample role-plays (weekend trip, birthday party). This is careful work.

What a candidate still lacks:

1. **Tenses in the paper itself.** The sample's true/false statements are in the future (`θα γίνει`, `θα ακούσουν`, `δεν θα πάνε`), the letter is in the aorist with imperatives (`αγοράσαμε`, `Κλείσε τα μάτια`, `Έλα να το δεις`, `Θα σου πω πώς να έρθεις`), and the listening has `πρέπει να βάλεις`, `κρεμάστε`, `πάρτε`. The eight-verb table in l17 is not enough. Add to it, for recognition: `γίνεται — έγινε — θα γίνει`, `λέω — είπα — θα πω`, `παίρνω — πήρα — θα πάρω`, `πίνω — ήπια — θα πιω`, and one line on imperatives seen in tasks: `δες, έλα, πάρε / πάρτε, κλείσε`.
2. **Rubrics.** Tasks are given in Greek: `Διαβάστε`, `Ακούστε`, `Σημειώστε`, `Γράψτε`, `όπως στο παράδειγμα`, `ΠΡΟΣΕΞΤΕ`, `ταιριάζει`, `Θα ακούσετε δύο φορές`. The learner never sees them. Put them in the l18 step titles next to the Russian, or append four `choose` items («Что значит Σημειώστε;») at the end of l18 `s[1]`.
3. **Paraphrase and inference.** Real items restate the text (`να ταξιδεύω` → `Της αρέσουν τα ταξίδια`; two godparents → «ένας άντρας και μια γυναίκα»; «2 km outside the town» → `κοντά στην πόλη`). Here matching is word for word. In l18 `s[3]`, rewrite two items as paraphrases, for example `Στον ελεύθερο χρόνο της…` → option `της αρέσει η μουσική` in place of `παίζει κιθάρα`.
4. **Oral parts 2 and the picture.** The sample has a second round of topic questions (way to work, rooms and furniture, winter clothes, theatre or cinema, sport) and a picture with `Τι βλέπετε στην εικόνα; Πού βρίσκονται; Τι κάνουν; Πώς νιώθουν; Πώς είναι ντυμένα;`. The speak steps replace the picture with «describe your room», which is reasonable, but the examiner's picture questions should be in `aiRole` so the learner hears them.
5. **Vocabulary the sample uses and the course has not taught by the end of epoch 4:** η τηλεόραση, τα ρούχα (as a word), τα έπιπλα, το υπνοδωμάτιο, το ζώο, το τρένο, το θέατρο, τα μαλλιά, αγαπημένος, παντρεμένος, νιώθω, η εικόνα, εργάζομαι. Add to the epoch 5 vocabulary debt.
6. **Honesty with the learner.** l20 is called «пробный экзамен A1». With the aorist arriving in epoch 5 and the perfective future and subjunctive in epoch 6, the learner can pass the format, the oral part 1 and the writing, but will meet a lot of unknown forms in reading and listening. Say so in one sentence in the l20 goal or in the first step title, and tell them the real A1 becomes comfortable after epoch 5–6.

## Systemic observations

1. **Bare present for dated future facts and for instructions** (l02 ×2, l04, l14 ×2, l19, l20 ×3). The author avoided `θα` and `να` even where LESSON_PROMPT allows them (`θα` + είμαι / έχω / duration; `να` + είμαι / έχω). The result is correct but foreign-sounding notices and directives. The rule needs a positive half (below).
2. **Build order.** Three of sixteen builds have a second natural order. The pattern is always an adjunct that can open or close the sentence: a vocative, `κάθε` + time, a `στο…` place with `υπάρχει`. Two extras carry a capital that marks them as distractors.
3. **Spots based on register** (l09, l19): a «ты» form next to `κύριε / κυρία` is impolite, not ungrammatical. Only `εσείς` + singular verb is a real clash.
4. **Checker gaps found:** `μη` / `μην`; digits for clock times outside dictated notes; `ΐ` cannot be typed with the app's own input.
5. **`υπάρχει` + definite noun** (l14, l15 «Στο κέντρο υπάρχει η παλιά πόλη») is used as a universal «есть». With a definite, unique thing Greek uses `είναι`. Worth one line in l07 b0: `υπάρχει — про что-то новое для слушателя (ένας φούρνος, δύο περίπτερα); про известное — είναι: Το αεροδρόμιο είναι στη Λάρνακα`.
6. **Strengths to keep:** self-corrections that model the lesson's typical error (γυμναστής → γυμνάστρια, πολύ → πολλές, κύριος → κύριε); digit and word both accepted in dictated notes; facts reused across lessons (bank hours, the 50 €, flat 4, the blue door); second accent consistently handled; every practice lesson has a functional non-dialogue text.

## Recommended changes to LESSON_PROMPT.md

1. **«Present for other times»: add the positive rule.** «A fact on a named future day in a notice, forecast or plan takes `θα` + state or duration: `Την Τρίτη δεν θα έχουμε νερό`, `Την Κυριακή θα έχει ήλιο`, `Θα είσαι στο σπίτι;`. An instruction to be somewhere or have something takes `να` + είμαι / έχω: `Να είστε εδώ στις επτά`, `Να έχετε πάντα το κλειδί σας`. The bare present is for timetables and arrangements with an action verb: `Το λεωφορείο φεύγει στις δέκα`, `Γυρίζουμε στις επτά`.»
2. **Relative days.** «`την Κυριακή` is the nearest Sunday. For the one after, write `την άλλη Κυριακή` or the date. Check every weekday reference against the lesson's own date.»
3. **`μη(ν)`.** Add to the final-ν policy: «`answer` writes `μην`; `Μη` before a consonant that does not need ν is correct too». Add `μη` to the regex in `checkAnswer` (`(σ?τη|δε|μη)ν`) with a case in `scripts/check-answers.mjs`; until then list `Μη` in `accept`.
4. **Build.** Add to the list of movable parts: a vocative (`…, κυρία Χ;`), `κάθε` + time, and a place phrase with `υπάρχει / έχει`. «Extra tiles are written in lowercase unless they are names.»
5. **Spot.** «A «ты» form beside `κύριε / κυρία` is a register error, not a spot item. Use `εσείς` + singular verb.»
6. **Floors.** «A Russian prompt never names a floor by number unless it says whose count it is. Prefer `σε αυτόν τον όροφο`, `στο ισόγειο`, or show the Greek ordinal in the prompt.»
7. **Exam-format lessons (e4-l18–l20, mocks, A2 tests).** «Questions and options in Greek. At least two items per task are paraphrases or one-step inferences. Listening notes include words, not only numbers. A «not stated» statement adds information the text does not touch; a «false» statement is contradicted by an explicit line. Messages are signed with a name that is not the learner's, as the paper requires. Show the Greek rubric verbs (Διαβάστε, Ακούστε, Σημειώστε, Γράψτε).»
8. **`υπάρχει`.** «Not with a definite, unique noun: `Στη Λάρνακα είναι το αεροδρόμιο`, not `υπάρχει το αεροδρόμιο`.»
9. **Recognition forms.** Extend the allowed list for exam-format lessons with `έγινε / θα γίνει`, `είπα / θα πω`, `πήρα / θα πάρω`, `ήπια`, and the imperatives `δες, πάρε, πάρτε, κλείσε`.
10. **Vocabulary debt for epoch 5**, from the A1 sample: η τηλεόραση, τα ρούχα, τα έπιπλα, το υπνοδωμάτιο, το ζώο, το τρένο, το θέατρο, τα μαλλιά, αγαπημένος, παντρεμένος, νιώθω, η εικόνα, εργάζομαι.
11. **«The people»:** Ira's Thursday class (18:00) and the Thursday club (19:00): state that the class lasts 45 minutes, or move one of them.

A pedagogical note on the rules themselves: postponing the perfective stem to epoch 6 is defensible for production, and the epoch proves that natural Greek can be written inside the limit. It is the wrong limit for *recognition* in an exam-preparation unit, because the examiners do not observe it. Recognition should run one epoch ahead of production from here on.

## Status: applied

Verified in the main session against the file, the 2026 calendar and the official A1 sample paper, then applied with one patch script (every anchor matched exactly once). After the fixes: typecheck clean, `validate:program` 0 warnings (80 lessons, 1517 exercises), `test:answers` 55/55, build and `smoke -- e4` open all 20 lessons.

Applied as proposed: all 4 errors, all 16 traps, and the weak items for l02, l04, l08, l14, l15, l16, l18, l19 and l20, plus most nits.

Systemic fixes in code instead of hand edits:

- `checkAnswer`: `μη` / `μην` before a consonant that does not need ν; `καμία` / `καμιά`; `τίποτα` / `τίποτε`; the deck's -ώ verbs that conjugate in -άς (απαντώ, προτιμώ, συναντώ, συζητώ, αντικαθιστώ) now get -άω doublets and pronoun variants. Nine new cases in `scripts/check-answers.mjs`.
- `GreekInput`: `:` right after ι or υ gives ϊ / ΐ / ϋ / ΰ, and the app keypad has a `¨` key, so `Μαΐου` can be typed. No misspelt `Μαίου` in `accept`.
- Validator: `ζω` added to the irregular verbs.
- `docs/LESSON_PROMPT.md`: positive rule for `θα` / `να`, relative days, `υπάρχει` + definite noun, floors and stairs, `μη(ν)`, build and spot rules, exam-format rules, a longer recognition list, and the epoch 5 vocabulary debt from the A1 sample.

Deviations from the reviewer's text:

- **l16 build `ex[18]`**: Russian prompt «Посылки — на втором этаже (по греческому счёту)» rather than a prompt with Greek words inside the Russian.
- **l16 SMS**: «Ο Κώστας με περιμένει με το αυτοκίνητο στο πάρκιγκ» (he is in the car, so Pavel still needs Katya's help); the reviewer's «Είμαι εδώ με τον Κώστα» made the request for help odd. «Με βοηθάς στις σκάλες;» follows the stairs fix. Cover changed to `church` (the post office is by the square).
- **l18 `s[5] ex[2]`**: options are quoted questions («Θα έρθεις στην Κύπρο;») because `αν` as «ли» is not taught. The step title glosses `πήγε` and `αγόρασαν`.
- **l18 `s[9]`**: the two Russian choose items became the word notes (κρασί, Δευτέρα) in place, with the Φοινικούδες note appended; three appended gaps would have repeated the answers the choose items had just given.
- **l18 `s[3]`**: one paraphrase item (`παίζει μουσική` for the guitar), not two.
- **l19 new essay** (list for yourself, title and first point given) is placed before the speak step, with no `μην` requirement: a note to yourself in the official sample is first-person present.
- **l19 / l20 oral**: the examiner's picture questions are quoted in the l19 scenario; `aiRole` still asks about the room or street, because the app cannot show a picture.
- **l20 salutation**: «Αγαπητοί ένοικοι» (glossed) rather than «Αγαπητοί γείτονες»: the landlady does not live in the house.
- **l20 honesty note** is in the first step title.
- **l13**: «Και κάτι για τα ονόματα: στα ελληνικά η Κυριακή είναι η πρώτη μέρα της εβδομάδας», avoiding the untaught genitive `των ημερών`.
- **l03 vocative rule**: «Двусложные имена на -ος обычно → -ο», without the Αλέκο aside.
- **Rubrics**: taught in the l17 recognition note and shown in two l18 step titles, not as four extra choose items.

Not applied, with reasons:

- l01 `ex[11]` / l05 `ex[8]` `explain` on a translate (not a field of that exercise; the item is defensible as is).
- l04 `ex[12]`, l07 line 5 wording beyond «Εδώ», l09 «Θέλω έναν λογαριασμό», l13 b1 note: optional nits.
- Ira's Thursday class at 18:00 and the club at 19:00: possible as written; left.
- Digits for clock times in `checkAnswer`: still an open item; `Ξεκινάμε στις 6.` is listed by hand.
- Validator `stem()` rejecting regular plurals (μήνες, ώρες, λάθη) as typed answers: left open, because loosening it widens the known gap where an untaught word passes.

## Temp files

Scripts used for this review (read-only, safe to delete): `/private/tmp/claude-504/-Users-pavelapalkov-IdeaProjects-alpaca-greek/976e2bf4-5ae9-4b66-8590-74afa19bb8d1/scratchpad/review/dump.mjs`, `check.mjs`, and their outputs `e4.txt`, `e3.txt` in the same directory.
