# Epoch 3 (A1.3, «Στην πόλη»): quality audit — slop or teacher-made?

Auditor role: senior teacher of Modern Greek to Russian-speaking adults, Ελληνομάθεια A1–A2 examiner.
Scope: `src/program/epoch3.ts`, all 20 lessons read in full, against `types.ts`, `docs/LESSON_PROMPT.md`, the word lists and grammar of epochs 1–2. The three earlier reviews (`epoch3-review.md`, `epoch3-review-2.md`, `epoch3-speaking-review.md`) were skimmed so that their findings are not repeated; where I disagree with a "kept" decision I say so.
The question here is not "are there errors" but "would a good teacher have made this, and does it serve the learner in Larnaca".

Locations are `lNN s[n] ex[n]` (0-based step and exercise; `line[n]`, `text[n]`, `b[n]` inside other steps). Every fix is a change in place or an append at the end of a step. Counts in section (d) come from a script over the file and are approximate to ±2.

## (a) Verdict

1. **Not slop. The texts and the explanations are teacher-made; the exercise layer is template-made.** These are two different levels of quality inside the same lessons.
2. The dialogues and readings have plot, voices and local truth (lost phone → lunch at Giorgos's → airport bus → Nicosia trip → flu before Christmas; the bank that closes at 13:30; shops shut on Wednesday afternoon; Cypriot `δίνεις μου`). A generator on autopilot does not write these.
3. The practice steps are the opposite: one skeleton in all 12 core lessons, 81 % of gaps print the Russian word of the answer next to the blank, 31 of 36 dictations are lines the learner has just read, and the difficulty of the typed work in l18 is the same as in l01.
4. Usefulness is good but has one structural hole and several situational ones: because the perfective stem waits until section 6, the learner leaves section 3 unable to say `Μπορώ να πληρώσω με κάρτα;` or `Μπορώ να το δοκιμάσω;`, and the course (sections 1–5) never teaches `Πώς πάω στ…;`, `το ραντεβού`, `η συνταγή`, traffic lights or a roundabout.
5. **Scores: authenticity 7/10 · usefulness 7/10 · pedagogy 6/10 · texts 8/10.** Grades: 8 A, 11 B, 1 C.

## (b) The ten worst concrete problems

### 1. The request formulas a resident needs most are missing (l08, l16, l20) — sure

The aspect policy (no perfective until section 6) was repaired for correctness by the earlier reviews. Its cost in usefulness was not addressed. The lesson goal of l08 is «вежливо попросить разрешения или об услуге», but what it delivers is permission for habits (`Μπορώ να δουλεύω εδώ κάθε πρωί;`). In the places where a real request is needed, the texts dodge:

- l16 s[1] line[5]: `Το μπλε μου αρέσει. Το δοκιμάζω;` — nobody asks to try on a jacket like this; the phrase in every shop is `Μπορώ να το δοκιμάσω;` (or `Να το δοκιμάσω;`).
- l20 s[2] line[6]: `Ξέρω, ξέρω… Πληρώνω με κάρτα;` — as a question this is odd; `Μπορώ να πληρώσω με κάρτα;` or just `Με κάρτα;`.
- l11 s[1] line[2]: `Το αγοράζω ή όχι;` — a Greek says `Να το πάρω ή όχι;`.

A teacher gives these as whole phrases long before the grammar, exactly as the course already does with `Ορίστε`, `Πάρε ομπρέλα`, `Γράψε μου`, `κάθισε`.

Fix (append one block at the end of l08 s[2], recognition and speaking only, never typed):

```
{ kind: "p", text: "Четыре готовые фразы на каждый день. Выучи их целиком, как Ορίστε: их грамматика будет в разделе 6. Μπορώ να πληρώσω με κάρτα; — Можно картой? Μπορώ να το δοκιμάσω; — Можно примерить? Μπορείτε να με βοηθήσετε; — Вы не могли бы мне помочь? Μπορείτε να το πείτε ξανά, πιο αργά; — Повторите, пожалуйста, помедленнее" }
```

Then in place: l16 line[5] → `Το μπλε μου αρέσει. Μπορώ να το δοκιμάσω;` (ru «Синяя мне нравится. Можно примерить?»); l16 s[2] b[5] `Το δοκιμάζω; — Примерю?` → `Μπορώ να το δοκιμάσω; — Можно примерить? (готовая фраза)`; l20 line[6] → `Ξέρω, ξέρω… Με κάρτα, εντάξει;`. Add the first two formulas to the goals of the l16 and l20 role-plays. The policy rule «a single request is a present-tense question» stays for everything else.

### 2. The directions lesson never teaches how to ask the way (l03) — sure

`Πώς πάω` does not occur in sections 1–5. l03 teaches only `Πού είναι η τράπεζα;`. The answer side has no traffic lights and no roundabout, which is how every direction in Cyprus is actually given.

Fix, all in place or appended:
- l03 s[2] table row 0: `["Πού είναι η τράπεζα;", "Где банк?"]` → `["Πού είναι η τράπεζα; / Πώς πάω στην τράπεζα;", "Где банк? / Как пройти к банку?"]`.
- l03 `extraWords`, add: `το φανάρι` («светофор: στο φανάρι στρίβετε δεξιά; на Кипре говорят τα φώτα» — the Cypriot `φώτα` is **suspect**, confirm locally) and `ο κυκλικός κόμβος` («круговой перекрёсток»).
- Append to l03 s[3]: `{ kind: "translate", ru: "Как мне пройти на площадь?", answer: "Πώς πάω στην πλατεία;", accept: ["Πώς πηγαίνω στην πλατεία;"] }` and `{ kind: "gap", prompt: "Στο ___ στρίβετε αριστερά. — на светофоре", answer: "φανάρι", hint: "светофор" }`.

### 3. The doctor lesson has no appointment and no cold (l18) — sure

`ραντεβού`, `συνταγή`, `βήχας`, `κρυολόγημα` appear nowhere in sections 1–5. The learner can describe pain inside the surgery but cannot get into it, and in l20 Pavel hands over a prescription with `Θέλω αυτό το φάρμακο, από τον γιατρό`.

Fix: add to l18 `extraWords` `το ραντεβού` («запись, приём: Θέλω ένα ραντεβού με τον γιατρό») and `η συνταγή` («рецепт»). Append to l18 s[2]: `{ kind: "ex", el: "Καλημέρα σας. Θέλω ένα ραντεβού με τον γιατρό, για αύριο το πρωί.", ru: "Здравствуйте. Мне нужна запись к врачу на завтра утром." }`. Append to l18 s[3]: `{ kind: "translate", ru: "Мне нужна запись к врачу.", answer: "Θέλω ένα ραντεβού με τον γιατρό.", accept: ["Χρειάζομαι ένα ραντεβού με τον γιατρό.", "Θέλω ραντεβού με τον γιατρό."] }`. In l20 s[2] line[0]: → `Καλησπέρα. Έχω μια συνταγή από τον γιατρό.` (ru «Добрый вечер. У меня рецепт от врача.»).

Also l18 s[2] b[5]: the «мн. ч.» column teaches `τα κεφάλια`, `οι λαιμοί`, `τα στομάχια`, which no learner will ever need. Replace the column head with «Пример» and the three cells with `Με πονάει το κεφάλι.`, `Με πονάει ο λαιμός.`, `Με πονάει το στομάχι.`; keep `τα χέρια`, `τα πόδια`.

### 4. Gaps that give the answer away in Russian (all core lessons) — sure

114 of 141 gaps carry the Russian word of the answer after a dash, and the `hint` repeats it: l07 s[3] ex[5] `Βρέχει! Έχεις ___; — зонт`, hint «зонт». The learner translates one word; the sentence around it does no work. In the grammar lessons the first five to seven gaps are also one frame repeated: l11 s[3] ex[0–4] (`Ο Νίκος; ___ βλέπω… — его`, `Η Άννα; ___ ξέρω… — её`, `Το πορτοφόλι; Δεν ___ βρίσκω. — его`, …), l12 s[3] ex[0–5].

Fix in place, same answer, cue moved into the Greek. Examples:
- l11 ex[4]: `Οι φωτογραφίες; ___ στέλνω το βράδυ. — их` → `— Στέλνεις τις φωτογραφίες στην Ελένη; — Ναι, ___ στέλνω το βράδυ.`, hint «вместо τις φωτογραφίες».
- l12 ex[2]: `Η μικρή; ___ αρέσει το ψάρι. — ей` → `Η μικρή τρώει όλο το ψάρι: ___ αρέσει πολύ!`, hint «кому нравится?».
- l07 ex[5]: → `Βρέχει και δεν έχω ___! Μπορώ να πάω μαζί σου;`, hint «что берут в дождь».
Aim: no more than a third of the gaps of a step with a Russian gloss of the answer.

### 5. The same sentence twice in one step; dictation of lines just read (all lessons) — sure

26 sentences occur twice inside one lesson's exercises, and 31 of 36 `listen` items are verbatim lines of the text above them. Worst case l14 s[1]: `Πρέπει να έχετε την κάρτα σας μαζί σας` is dictated (ex[10]) and then translated (ex[12]); `Την Κυριακή το γυμναστήριο είναι κλειστό` is dictated (ex[11]) and translated (ex[15]); `Δεν πρέπει να μιλάτε στο τηλέφωνο` is translated (ex[13]) and is the correct `spot` (ex[18]). All four translates and all three dictations of that step are lines of the notice. l16 s[3]: 5 of 5 translate answers are dialogue lines. This is recall of a memorised text, not production.

Fix in place (new sentences from taught words, no numbers or times):
- l14 ex[10] → `{ kind: "listen", el: "Χωρίς πετσέτα δεν κάθεστε.", ru: "Без полотенца не садимся." }`
- l14 ex[11] → `{ kind: "listen", el: "Το Σάββατο το γυμναστήριο είναι ανοιχτό.", ru: "В субботу спортзал открыт." }`
- l14 ex[18] → `Δεν πρέπει να ακούτε μουσική δυνατά.` (fix identical, explain «δεν πρέπει να + глагол: всё верно»)
- l06 s[3] ex[14] (listen, duplicate of translate ex[9]) → `Ο Νίκος πάει στη δουλειά με τα πόδια.`

### 6. A notice line that exists only to host a verb (l14) — sure as content; the Greek is correct

l14 s[0] text[9]: `6. Πρέπει να κλείνετε τα παράθυρα το βράδυ, στις έντεκα.` No gym asks its customers to close the windows at closing time. The first review kept it as «correct Greek»; correct, but it is the one line in a good notice that reads as generated.

Fix: `6. Πρέπει να κλείνετε την πόρτα του γυμναστηρίου: τον χειμώνα κάνει κρύο.` (ru «6. Закрывайте за собой дверь спортзала: зимой холодно.»). Then l14 s[1] ex[8]: `Πρέπει να κλείνω την πόρτα. → Εσείς πρέπει να ___ την πόρτα.` and the distractor in ex[4] «Закрывают окна» → «Закрывают дверь».

### 7. Advice bent to the grammar (l15 model letter) — sure for the second, suspect for the first

- l15 s[0] text[5]: `…και όλα είναι εύκολα με τα πόδια` is not Greek. → `Μπορείς να μένεις κοντά στο κέντρο: η θάλασσα, τα μαγαζιά και η σχολή είναι κοντά, και δεν χρειάζεσαι αυτοκίνητο: πας με τα πόδια.`
- l15 s[0] text[2]: `Αλλά έχει και ήλιο: πρέπει να έχεις πάντα νερό μαζί σου` — water because of January sun is a non sequitur. → `Τον Ιανουάριο βρέχει και φυσάει, χρειάζεσαι ομπρέλα και ένα ζεστό μπουφάν. Αλλά το καλοκαίρι κάνει πολλή ζέστη: τότε πρέπει να έχεις πάντα νερό μαζί σου.` (the gap ex[4] and the choose stay valid).
- (suspect) `Μπορείς να μένεις κοντά στο κέντρο` as advice to someone who has not arrived: both earlier reviews accept it as a standing possibility; a native would write `Καλύτερα να μείνεις…`. Leave until section 6.

### 8. Drill sentences nobody would say (l01, l02) — sure

- l01 s[3] ex[5]: `ο άνθρωπος → το σπίτι του ___` («дом человека»). → `ο κύριος → το μαγαζί του ___ Γιάννη`, answer `κυρίου`, same stress-shift point, and the phrase returns in l03 and l04.
- l01 s[3] ex[10]: «Имя учительницы — София.» → `Το όνομα της δασκάλας είναι Σοφία.` Greek says `Τη δασκάλα τη λένε Σοφία`; the item teaches a calque. → `{ ru: "Телефон учительницы — на столике.", answer: "Το τηλέφωνο της δασκάλας είναι στο τραπέζι." }` (the lesson's own story).
- l02 s[3] ex[3]: `το σπίτι → τα κλειδιά των ___` → `ο γείτονας → τα παιδιά των ___`, answer `γειτόνων` (in the table, used in l04).
- l02 s[3] ex[4]: `η γιαγιά → τα δώρα των ___` (`γιαγιάδων`, a form with near-zero frequency) → `ο φίλος → τα ονόματα των ___ μου`, answer `φίλων`.

### 9. All comprehension is tested in Russian, including the section test (l04, l05, l09, l10, l14, l15, l19, l20) — sure as fact, a judgment as priority

67 of 67 `choose` items have Russian questions and Russian options. The authoring guide allows this in A1, and switches to Greek at e4-l18. By the end of A1.3 the learner has every word needed for Greek questions, and the section test is the natural place to start. Many items are also solvable by matching a number (l09 s[1] ex[0–1], l20 s[3] ex[0], ex[3]).

Fix in place for l20 only (same index, same meaning). Examples:
- l20 s[1] ex[0]: `question: "Πού είναι η γιορτή της πόλης στις 18 Δεκεμβρίου;"`, options `["Στην πλατεία Αγίου Λαζάρου", "Στις Φοινικούδες", "Στο αεροδρόμιο"]`.
- l20 s[1] ex[4]: `question: "Τι είναι ανοιχτό τα Χριστούγεννα;"`, options `["Ένα φαρμακείο στην οδό Ερμού", "Οι τράπεζες", "Τα μαγαζιά του κέντρου"]`.
- l20 s[3] ex[3] (a sum, good item): `question: "Πόσο πληρώνει ο Πάβελ;"`, options `["Δέκα ευρώ και είκοσι", "Επτά ευρώ και είκοσι", "Τρία ευρώ"]`.

### 10. Small textbook tics in otherwise good texts — sure unless marked

| Where | Now | Natural |
| --- | --- | --- |
| l10 s[0] text[0] | `Γεια σου, Πάβελ! Τι κάνεις; Εδώ ο Γιώργος.` (a phone formula inside a text message from a saved contact) | `Γεια σου, Πάβελ! Τι κάνεις; Όλα καλά;` |
| l11 s[1] line[11] | `τώρα γνωρίζω καλά τον δρόμο` (the lesson's own note calls γνωρίζω bookish; it is here only because it is a deck word) | `τώρα ξέρω καλά τον δρόμο`; keep γνωρίζω in the note and in ex[20], which already accepts ξέρω |
| l04 s[0] text[7] | `Η δουλειά μου είναι εκεί, σε μια ταβέρνα…` | `Δουλεύω εκεί, σε μια ταβέρνα στις Φοινικούδες, μπροστά στη θάλασσα.` |
| l04 s[2] line[0], l10 s[0] text[6] | `έρχεσαι σε εμάς για φαγητό;`, `να είσαι σε εμάς στις…` (reads as «к нам / у нас») — suspect | `έρχεσαι σπίτι μας για φαγητό;`, `να είσαι σπίτι μας στις…` |
| l19 s[0] text[0] | `Μια δύσκολη μέρα του Γιώργου` | `Μια δύσκολη μέρα για τον Γιώργο` |
| l19 s[0] text[12] | `Έχεις το λάθος κλειδί` (article, as in English) — suspect; proposed by the first review | `Έχεις λάθος κλειδί: είναι το κλειδί του σπιτιού!` |
| l20 s[0] text[2] | `η λαϊκή των Χριστουγέννων` (a λαϊκή is the weekly produce market) — kept as a nit before | `η χριστουγεννιάτικη αγορά` with a gloss; one adjective the learner will see on every poster in December |
| l16 s[2] b[4] | νούμερο given only for shoes | add: «в магазине чаще спросят Τι νούμερο φοράτε; — и про одежду» |
| l07 s[2] | `κάτω από το μηδέν` only | add to b[2]: «в прогнозе услышишь и μείον: μείον δύο» |

## (c) The 20 lessons

| id | Judgment | Grade | Main fix |
| --- | --- | --- | --- |
| l01 Το σπίτι του φίλου μου | Dialogue is a small story (whose phone → the daughter's teacher) with a pay-off; practice opens with six mechanical gaps, two with no sense | B | Problem 8: replace `του ανθρώπου` and `Το όνομα της δασκάλας είναι Σοφία` |
| l02 Τα ονόματα των παιδιών | A believable school notice; genitive plural is squeezed into every line, and two drilled forms are near-useless | B | Problem 8: swap `των σπιτιών`, `των γιαγιάδων` for `των γειτόνων`, `των φίλων` |
| l03 Πού είναι η τράπεζα; | The lady who says «налево… нет, направо!» is the most human line of the section; but 9 of 9 gaps are word-for-gloss and `Πώς πάω…;` is absent | B | Problem 2 |
| l04 Πρακτική: η γειτονιά | Solid: Katya's text recycles l01–l03, the phone call is a real listening task | B | Two tics from problem 10; replace one duplicated sentence |
| l05 Ο δρόμος για το σπίτι μου | Model → rehearsal → message → role-play with a tourist who does not know: exactly how a task lesson should be built | A | None |
| l06 Με το λεωφορείο | Useful and motivated (the phone left at Giorgos's); practice repeats three sentences and seven gaps are vocabulary-for-gloss | B | Problem 5; confirm the 425 facts (open item) |
| l07 Τι καιρό κάνει; | Lively three-way talk, the Russian contrast (15° «холодно»!) is what a class really says; every phrase is used daily | A | Add `μείον` to the note |
| l08 Μπορώ να…; | Honest about its limit, but the limit defeats the goal: the central model `Μπορείς να βοηθάς λίγο, μερικές φορές;` is contrived and the learner still cannot make a one-off request | C | Problem 1: the formulas block |
| l09 Πρακτική: ταξίδι στη Λευκωσία | Two real genres (trip programme, radio forecast), prices and times that must be read, not guessed | A | None |
| l10 Ένα μήνυμα | Good task; the taxi call with «not in ten minutes, in twenty-five» is real life | A | `Εδώ ο Γιώργος` |
| l11 Τον βλέπω κάθε μέρα | The best dialogue of the section (clitic doubling used the way Greeks use it, a running joke about Pavel's pockets); practice is five identical frames and half the translates need no pronoun | B | Problem 4; `γνωρίζω` → `ξέρω` in the dialogue |
| l12 Μου δίνεις το αλάτι; | Warm, natural table talk; the note on Cypriot `δίνεις μου` is senior-teacher work | A | Vary gaps 0–5 (problem 4) |
| l13 Πρέπει να πάω | Eleni's ten rules: the text makes `να` + present natural, has a teacher's voice and is good advice in itself | A | None; the word load (12, of them 5 unrelated adverbs) is the limit |
| l14 Πρακτική: τα πρέπει | Gym notice and Rena's flowers are both real and useful; the practice step is the most repetitive of the section | B | Problems 5 and 6 |
| l15 Συμβουλές για την Κύπρο | Right task for this learner, real Cyprus facts; three sentences of the model are bent to fit the grammar | B | Problem 7 |
| l16 Τα ρούχα μου | Authentic shop Greek (`Σε μεσαίο έχουμε μαύρο και μπλε`, `Το μαύρο πάει με όλα`, `Με κάρτα;`), the sum is right | A | `Μπορώ να το δοκιμάσω;`, `νούμερο` |
| l17 Μεγαλύτερο ή μικρότερο; | A showcase text (16 comparatives), but each speaker has a reason and Nikos stays in character; grammar note is clear and honest about πιο καλύτερος | B | `η μέρα μου είναι πιο εύκολη` → `η ζωή εδώ είναι πιο εύκολη` (nit from review 1, still open) |
| l18 Στον γιατρό | The doctor has humour and the Greek is right; the lesson stops short of what the patient needs first | B | Problem 3 |
| l19 Πρακτική: ενότητα 3 | A real story with a twist (the wrong key) that recycles every topic of the section; the airport announcement is a plausible-enough listening | A | Title and `λάθος κλειδί` (problem 10) |
| l20 Τεστ A1.3 | Fair coverage, good pharmacy scene, the total-price question requires listening; but everything except the texts is in Russian | B | Problem 9; `συνταγή`; `Με κάρτα, εντάξει;` |

Grades: A 8 (l05, l07, l09, l10, l12, l13, l16, l19) · B 11 · C 1 (l08).

## (d) Recurring slop patterns, with counts

1. **One exercise skeleton in 12 of 12 core lessons**: 7–10 gap → 5–6 translate → 2 listen → 1 build → 2 spot, in that order, then 1–3 leftover vocabulary gaps. It is prescribed by the guide (line 90), so the generator is obeying, not drifting; the effect on the learner is the same.
2. **Gap with the answer's Russian gloss**: 114 of 141 (81 %); in l03, l06, l07, l08, l11, l12, l13, l16, l18 it is every gap of the step. The hint usually repeats the gloss.
3. **Dictation of a line just read**: 31 of 36 `listen` items (also prescribed: «sentences taken from this lesson's text»).
4. **Sentence used twice in one lesson's exercises**: 26 (l06, l14, l17: three each).
5. **Translate whose answer is a verbatim text line**: 28 of 95 (l16: 5 of 5; l14: 4 of 4).
6. **Comprehension in Russian only**: 67 of 67 `choose`.
7. **Leftover deck-word gaps appended after the spot items**: 15 (l07 ×2, l08 ×2, l11 ×3, l12, l13, l16, l17 ×3, l18 ×2). They exist to satisfy the word-use validator; `Το ___ της Λευκωσίας είναι στο κέντρο. — музей` practises nothing.
8. **A glossary paragraph inside the grammar step** (unrelated deck words explained in a row) in at least 8 of 12 core lessons; the densest is l13 s[2] b[4] (`ακόμα`, `ήδη`, `ακόμα και`, `η φορά`, `γρήγορα`, `αργά`, `σιγά σιγά`, `δωρεάν` in one paragraph). The cause is the external card deck: lessons have to absorb words that do not belong to their situation (`το ρολόι`, `γνωρίζω`, `δωρεάν`, `ξανά`).
9. **No growth in typed production**: l18 still asks for `Έχεις πυρετό;` and `Πού είναι το φαρμακείο;` (a section-1 sentence). Two-clause translates are rare (about one per core lesson, and no more of them in l16–l18 than in l07–l08). The essays and role-plays carry all the real production.
10. **Present-tense workaround where a formula is what people say**: about 6 (`Το δοκιμάζω;`, `Πληρώνω με κάρτα;`, `Το αγοράζω ή όχι;`, `Η Ελένη μου λέει: έρχεσαι…`, `Δεν βρίσκετε τον δρόμο; Πάρτε με τηλέφωνο!`, `Θέλω αυτό το φάρμακο, από τον γιατρό`).

What is absent, and is the usual mark of slop: interchangeable template dialogues (none: every text has a reason to exist), cat-on-the-table sentences (two, both in l01–l02), padded explanations (none), wrong terminology (none), characters who contradict themselves (none found; days, addresses, phone numbers and jobs agree across the 20 lessons).

## (e) What is really good and must be kept

- **One continuous story.** The phone lost in l01 belongs to the teacher of Nikos's daughter; Pavel's phone stays at Giorgos's after the lunch arranged in l04–l05 and sends him to the airport bus in l06; the Nicosia trip of l09 is where the map and wallet go missing in l11, and its photos are shown at the table in l12; the December rain of l07 puts Pavel at the doctor in l18 and the pharmacy in l20. The learner rereads earlier language because the plot needs it.
- **Local truth**: the bank counter closing at 13:30, Wednesday and Saturday afternoon closing, snow on Troodos, wind in Larnaca, the 425, Christmas flights to Athens and Thessaloniki.
- **Standard versus what you hear**: `δίνεις μου` (l12), `πολύ ζέστη` (l07), `πιο καλύτερος` (l17), `Πονάω το κεφάλι μου` (l18), `η Ερμού` versus `οδός Ερμού` (l03). Each says «услышишь…, на экзамене пиши…». This is what an experienced teacher in Cyprus adds and a textbook omits.
- **«Типичная ошибка» at the end of every grammar step**, always the Russian speaker's own error (`είναι κρύο`, `Βλέπω τον`, `Πρέπω`, `στον Ιούλιο`). Short, contrastive, correct.
- **The Russian**: translations are speech, not glosses («Вечно что-нибудь забываю!», «Так это же школа моей малышки!»); explanations are two or three plain sentences for an adult.
- **Role-plays with a complication** (the tourist repeats the way wrongly; the shopkeeper hears «twenty» and thinks it is warm; the dispatcher has no car for 25 minutes). These are the strongest pedagogy in the section and compensate for the thin typed practice.
- **Task lessons** l05, l10, l15: model text, rehearsal of the exact phrases, a message with a real addressee, then speech.
- **Texts that make the grammar natural instead of forcing it**: Eleni's rules for habitual `πρέπει να` (l13), Rena's «twice a week» request (l14), the shop for colours (l16).
- **Balance of skills**: 5 listen-first texts, 36 dictations, 12 guided writes, 5 essays, 20 role-plays; core lessons fit 35–45 minutes.

## (f) Rules for the authoring guide

1. **Survival formulas come before their grammar.** Each section lists 4–8 whole phrases that the situation requires and the grammar cannot yet build (`Μπορώ να πληρώσω με κάρτα;`, `Μπορώ να το δοκιμάσω;`, `Μπορείτε να με βοηθήσετε;`). They are shown once with «выучи целиком», used in texts and role-play goals, never typed and never analysed. A text may not replace such a phrase with a present-tense workaround.
2. **Situation checklist for every functional lesson.** Before writing, list what a person in Larnaca must ask and will hear in that place (way: `Πώς πάω…;`, φανάρι, κυκλικός κόμβος; doctor: ραντεβού, συνταγή, βήχας; shop: νούμερο, δοκιμαστήριο; bus: `Ένα εισιτήριο για…`). The lesson is not done while a line of the list is missing.
3. **Gaps are cued by Greek.** At most a third of a step's gaps may print the Russian word of the answer; the others are cued by the sentence, a question–answer pair or a source form. The hint never repeats the gloss. No more than three gaps in a row with the same frame.
4. **No sentence twice in a lesson's exercises.** At least half of the `listen` items and at least three of five `translate` items are new sentences built from taught words, not lines of the text.
5. **Every drill sentence must be sayable by a named person in the lesson's story.** Delete anything of the type `το σπίτι του ανθρώπου`; do not teach a calque (`Το όνομα της δασκάλας είναι…`) for the sake of a form.
6. **Realia test for notices, programmes and announcements.** Each line must be something such a text really says; a line that exists to host the target form (`Πρέπει να κλείνετε τα παράθυρα`) is rewritten. No filler rows in tables (`οι λαιμοί`).
7. **Typed production grows inside a section.** In the last third of a section each core lesson has at least two two-clause translates and one item that combines the new point with one from an earlier lesson. Deck words that do not fit the situation go to the «Слова» step with an example, not into leftover gaps and not into a glossary paragraph of the grammar step.
8. **From the third section of a level, the test lesson asks its comprehension questions in simple Greek**, and at least two questions per text need a one-step inference (a sum, a «so when is it open?»), not a matched number.

## What was applied

Applied in `src/program/epoch3.ts` only, with `fix_e3.py` and `fix_e3_b.py` (171 changes in place, 4 exercises and 4 grammar blocks appended; no lesson, step or exercise inserted, deleted or moved; every `topic` and `also` kept). `npm run typecheck`, `npm run validate:program` (no error or warning for an `e3-` lesson) and `npm run test:answers` pass. Build and smoke were not run.

Counts after the fixes, by the same script method as section (d): gaps that print the Russian word of the answer 29 of 143 (was 114 of 141); sentences used twice inside one practice step 0.

### Applied, by lesson

- **e3-l01**: `του ανθρώπου` → `ο κύριος → το μαγαζί του ___ Γιάννη`; the calque `Το όνομα της δασκάλας είναι Σοφία` → `Το τηλέφωνο της δασκάλας είναι στο τραπέζι`; four gaps in a row with one frame broken up (ex[3], ex[4] are now sentences); the two leftover gaps cued by Greek; the dictation that repeated gap ex[1] → `Τα γυαλιά του Πάβελ είναι στην τσάντα του.`
- **e3-l02**: `των σπιτιών`, `των γιαγιάδων` → `των γειτόνων`, `των φίλων`, both inside sentences; `Δεκεμβρίου` and `όλους` cued by a source form; the dictation that repeated gap ex[6] → `Οι γιαγιάδες φέρνουν γλυκά για όλα τα παιδιά.`
- **e3-l03**: `Πώς πάω στην τράπεζα…;` in the dialogue's first line and in the table; `το φανάρι` taught (`extraWords`, the lady's line, a gap); table row `στο φανάρι / στον κυκλικό κόμβο`; translate `Πώς πάω στην πλατεία;` and the `φανάρι` gap appended; eight of nine gaps cued by Greek; a new dictation; the spot that repeated the build → another sentence; the person-swap spot → the step's own «Типичная ошибка» (`στην οδό [της] Ερμού`).
- **e3-l04**: `Η δουλειά μου είναι εκεί…` → `Δουλεύω εκεί, σε μια ταβέρνα στις Φοινικούδες, μπροστά στη θάλασσα.`; the gap that printed the answer of translate ex[15], the spot that repeated translate ex[14] and one dictation replaced; Giorgos's route now passes `τον κυκλικό κόμβο` (glossed, for hearing).
- **e3-l05**: the role-play's first goal asks the way with `Συγγνώμη, πώς πάω στ…;`
- **e3-l06**: seven gaps cued by Greek, with `Ένα εισιτήριο για το αεροδρόμιο, παρακαλώ`; three repeated sentences removed (gap/listen `Σε είκοσι λεπτά φτάνεις…`, gap/build `…το εισιτήριο από τον οδηγό`, translate/listen about Maria's bicycle, translate/spot `Το ταξί είναι ακριβό`); the spot is now the step's «Типичная ошибка» (`με [το πόδι]`).
- **e3-l07**: `μείον` added to the note on degrees; nine gaps cued by Greek; the gap that printed the answer of translate ex[7] changed; one new dictation; the spot that repeated translate ex[12] → another sentence.
- **e3-l08**: a table «Готовые фразы: выучи целиком» with the four formulas and a paragraph («только слушай и говори, в упражнениях не пиши») appended to the grammar step, and one sentence in the rule that points to it; `Μπορείς να βοηθάς λίγο, μερικές φορές;` no longer three times in the practice (gap and spot replaced); `Μπορώ να περιμένω εδώ;` no longer in gap and spot; eight gaps cued by Greek; one new dictation.
- **e3-l09**: the dictation that repeated translate ex[13] → `Φεύγουμε από τη στάση απέναντι από την καφετέρια.`
- **e3-l10**: `Εδώ ο Γιώργος.` → `Όλα καλά;`
- **e3-l11**: `Το αγοράζω ή όχι;` → `Να το πάρω ή όχι;`, and Katya's next line is `Εντάξει, το αγοράζω.` (so the lesson's word stays in the text); the five gaps with one frame are five different frames cued by Greek; the three translates that needed no pronoun now need one (`Πού είναι τα γυαλιά μου; Δεν τα βλέπω.`, `Το βιβλίο είναι καλό. Το αγοράζω για τη γιαγιά μου.`, `Αυτό το τραγούδι; Το ακούμε κάθε μέρα.`); the dictation that nearly repeated the build replaced; the three leftover gaps given a context (`Τον κύριο Γιάννη τον ___ όλη η γειτονιά` for γνωρίζω).
- **e3-l12**: gaps 0–6 and the leftover gap varied and cued by Greek; `Μου δίνεις το αλάτι, σε παρακαλώ;` was gap, translate and dictation, now only the translate.
- **e3-l13**: the gap that repeated the build → another sentence.
- **e3-l14**: notice line 6 → `Πρέπει να κλείνετε την πόρτα του γυμναστηρίου: τον χειμώνα κάνει κρύο.`, with the transformation gap and the distractor; both dictations and two of the four translates are new sentences (`Την πετσέτα; Δεν τη χρειάζομαι.`, `Δεν θυμάμαι τους κανόνες του γυμναστηρίου.`); the correct spot is `Δεν πρέπει να ακούτε μουσική δυνατά.`
- **e3-l15**: the water sentence now follows from summer heat; `όλα είναι εύκολα με τα πόδια` → `δεν χρειάζεσαι αυτοκίνητο: πας με τα πόδια`; the gap about water cued by Greek.
- **e3-l16**: `Το δοκιμάζω;` → `Μπορώ να το δοκιμάσω;` in the dialogue and in the note; `Τι νούμερο φοράτε;` added to the note on size (and `νούμερο` accepted in the size gap); three of the five translates are new and two-clause (`Μου αρέσει το μπλε παντελόνι, αλλά είναι ακριβό.`, `Μου αρέσουν αυτά τα μαύρα παπούτσια. Πόσο κάνουν;`, `Στη δουλειά φοράω μια άσπρη μπλούζα και ένα μαύρο παντελόνι.`); `Τι μέγεθος φοράτε;` was gap, translate and dictation, now only the gap; five gaps cued by Greek.
- **e3-l17**: `η μέρα μου είναι πιο εύκολη` → `η ζωή εδώ είναι πιο εύκολη`; the coffee sentence was gap, translate, dictation and spot, now only the spot; `Η Λάρνακα είναι πιο μικρή από τη Λεμεσό` was gap, translate and spot, now only the translate; a two-clause translate (`Τα εστιατόρια στη Λεμεσό είναι καλύτερα, αλλά πιο ακριβά.`); nine gaps cued by Greek.
- **e3-l18**: `το ραντεβού` and `η συνταγή` taught (doctor's first line `Το ραντεβού των δέκα;`, `Ορίστε η συνταγή`, a note and the example `Θέλω ένα ραντεβού με τον γιατρό, για αύριο το πρωί.` appended to the grammar step, a translate and a gap appended to the practice); the plural column of the body table → examples; `Έχεις πυρετό;` and `Πού είναι το φαρμακείο;` → `Έχω πυρετό και με πονάει ο λαιμός.` and `Το φαρμακείο είναι απέναντι, δίπλα στην τράπεζα.`; `Με πονάει το κεφάλι` was gap, translate and spot, now only the translate; one new dictation; eight gaps cued by Greek.
- **e3-l19**: title `Μια δύσκολη μέρα για τον Γιώργο`; the gap that printed the answer of translate ex[16] changed.
- **e3-l20**: `Έχω μια συνταγή από τον γιατρό.` and `Μπορώ να πληρώσω με κάρτα;` in the pharmacy dialogue (the pharmacist's reply adjusted to `αυτό το φάρμακο το έχουμε`); `η λαϊκή των Χριστουγέννων` → `η χριστουγεννιάτικη αγορά`; five language items that were copies of core-lesson items changed; the two formulas are in the last goal of the test role-play (its scenario shortened, so the prompt is not longer).

### Applied in another form than the audit proposed

- **l14 ex[11]** `Το Σάββατο το γυμναστήριο είναι ανοιχτό.`: `ανοιχτός` is taught only in e4-l07, so a dictation cannot use it. Written as `Το Σάββατο το γυμναστήριο κλείνει νωρίς.`
- **l07 ex[5]** `Βρέχει και δεν έχω ___!`: it is the answer of translate ex[10] of the same step. Written as `Βρέχει, αλλά εγώ είμαι εντάξει: έχω μια μεγάλη ___.`
- **l06 dictation** `Ο Νίκος πάει στη δουλειά με τα πόδια.`: it is gap ex[5] of the same step. Written as `Κατεβαίνουμε στη στάση δίπλα στη θάλασσα.`
- **l03 `ο κυκλικός κόμβος`**: not a typed word. A walk to Ερμού has no roundabout, and a new word must be in the lesson's text and in an exercise. It is given for hearing: a row in the l03 table and Giorgos's driving route in l04.
- **l18 `το ραντεβού`, `η συνταγή`**: both are deck words, so they went into `words`, not `extraWords` (the validator rejects a deck word in `extraWords`).
- **l08 formulas**: a table, as the guide's rule says, not one paragraph.
- **l20 line[6]**: the formula itself (`Μπορώ να πληρώσω με κάρτα;`), not `Με κάρτα, εντάξει;`: the test's listening text is where a phrase taught «for hearing» belongs.

### Skipped

- **l11 line[11] `γνωρίζω` → `ξέρω`**: the line is the only place where the lesson's new word `γνωρίζω` stands in the text, and no other line takes it naturally. The gap for it now shows its normal use and accepts `ξέρει`.
- **Formulas in the goals of the l16 closing role-play**: the scene is a taxi driver on the phone, not a shop. They are in the l20 role-play only.
- **Pattern 1 (one order of exercise kinds in all core lessons)**: the order is positional and cannot be changed in a written section.
- **Pattern 8 (glossary paragraphs inside grammar steps)**: not touched; moving words out of a step would leave them unexplained.
- **l08 `Μπορείς να βοηθάς λίγο, μερικές φορές;`** stays in the dialogue, the table and one translate; the audit names it contrived and gives no replacement.
- **l15 `Η Ελένη μου λέει: έρχεσαι…`** and **l05 `Δεν βρίσκετε τον δρόμο; Πάρτε με τηλέφωνο!`** (pattern 10): no fix proposed; the first needs `ότι`.
- **Remaining glossed gaps**: l13 (8, an A lesson), l16 (3 colours), the l20 cloze, l05 and l10 rehearsal gaps.

### Left for the owner

- Cypriot `τα φώτα` for the traffic light (l03): not added; `το φανάρι` is glossed «светофор» only.
- `σε εμάς` → `σπίτι μας` (l04 s[2] line[0], l10 s[0] text[6]).
- `Έχεις το λάθος κλειδί` → `Έχεις λάθος κλειδί` (l19).
- `Μπορείς να μένεις κοντά στο κέντρο` as advice (l15 text and translate ex[7]).
- Problem 9: comprehension questions of the test (l20) in Greek.
- The open fare items stay as they were (425 at 1,50 €, Larnaca–Limassol at 4 €); no new place states a fare.

### Changes needed in other files

- `docs/LESSON_PROMPT.md`: the vocabulary notes should say that `το ραντεβού`, `η συνταγή` (e3-l18) and `το φανάρι` (e3-l03) are taught, and that `ο κυκλικός κόμβος` is recognition only (e3-l03 table, e3-l04). Small facts for «The people», if wanted: a traffic light just before Anna's bank on Ερμού (e3-l03); the way to Giorgos's house passes a roundabout (e3-l04); Pavel's doctor's appointment is at ten (e3-l18).
- `src/program/curriculum.ts`: the e3-l03 entry could name `Πώς πάω στ…;` and the e3-l18 entry `ραντεβού, συνταγή`.
- `src/program/epoch4.ts`, `epoch5.ts`: `το ραντεβού` and `η συνταγή` must not be listed as new words there (the validator would warn «already new in e3-l18»); they may now be typed answers.
- `scripts/validate-program.mjs` (`NAMES`), `src/lib/greek.ts`, `scripts/check-answers.mjs`: nothing needed.

### Beyond the audit

- Repeated sentences removed in three A lessons (l09, l13, l19), found by a script over the edited file.
- Answers changed at the same index (same word, another form, or a pronoun of another gender): l08 `στέλνει`, `αργεί`; l11 `γνωρίζει`; l16 `δοκιμάζει`; l17 `καλύτερη`; l18 leftover gap → `τα` (`Τα παιδιά … τα πονάει ο λαιμός`); l20 `τον`. Leitner history of these seven items now refers to a changed item.
- The l20 test role-play scenario lost its last clause («выбираешь другой цвет или размер, спрашиваешь цену и платишь картой»); the goal carries it.
