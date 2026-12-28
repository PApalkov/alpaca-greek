# Generated grammar drills: independent review

Reviewer role: senior teacher of Modern Greek to Russian-speaking adults, Ελληνομάθεια A1–A2 examiner, reading the TypeScript too.
Scope: the eight generated drills `past`, `pronouns`, `numbers`, `time`, `prepositions`, `adjectives`, `future`, `likes` (uncommitted): `src/grammar/aorist.ts`, `forms.ts`, `drills.ts`, the changes in `questions.ts`, `reference.ts`, `src/lib/greek.ts` (DOUBLETS), `scripts/check-drills.mjs`.

How it was read: all 832 questions (240 + 93 + 109 + 89 + 76 + 97 + 63 + 65), each with prompt, hint, answer, `accept`, wrong options and feedback. The dump was regenerated from the code and is identical to `drill_dump.txt`. Every claim «rejected / accepted» below is a real result of `checkAnswer`, called the way `scripts/check-answers.mjs` does. The lessons were searched for what they teach and accept. `npm run typecheck`, `test:drills` and `test:answers` pass. Nothing under `src/` or `scripts/` was edited.

## 1. Verdict

1. **The Greek is clean.** No wrong answer key in 832 questions. All six persons of all aorists are right: stem, stress, augment, -ηκα forms, ήπια, ήμουν. Number words, gender agreement, dates, clock times, months, the final ν and the contractions are right. The table has **90** verbs, not 92 as the README says.
2. **Wrong options are wrong**, with a few borderline cases (finding 25). The `choice()` helper that drops any option the checker would accept is the right design.
3. **The errors are of one kind: a correct answer is rejected.** Seven findings, about 80 questions. The worst are «Μου πονάει το κεφάλι», «δίπλα από», «στις 15 Φεβρουαρίου» (which a lesson accepts) and «δυόμισι ευρώ» (which a lesson accepts). One feedback line is false in 4 questions.
4. **The weak side is teaching value, not correctness.** Three drills are mechanical. «Будущее» is the present drill with θα in front. «Предлоги» never asks which preposition to use. «Прошедшее» asks 54 regular verbs only in «я» and «мы / вы».
5. **Engineering is sound.** Ids come from data, old ids are untouched, the DOUBLETS change accepts nothing wrong in 1 867 lesson exercises. One thing matters for timing: every teaching fix below that changes which person or slot is asked changes ids, so it must be made **before the first push**.
6. Findings: **7 ERROR, 9 TEACHING, 4 ENGINEERING, 8 MINOR** (28).

## 2. The eight drills

A = a teacher would give it as is. B = correct and useful, needs the fixes listed. C = correct Greek, thin or misleading as practice.

| Drill | Questions | Grade | Reason |
|---|---|---|---|
| `past` | 240 | B | All 540 forms correct. Regular verbs are never asked in «ты», «он», «они»; έχασα, έχτισα, ένιωσα, έβρεξε, μου άρεσε are taught but absent |
| `pronouns` | 93 | B | Clean. 8 questions test nothing (για + αυτή → για αυτή); 32 strong-form questions repeat 8 forms over 4 prepositions; no «Δεν τον βλέπω» |
| `numbers` | 109 | B | Clean and well mixed. «δυόμισι ευρώ» and «δυο» are rejected |
| `time` | 89 | B | Clean; παρά and και μισή are both there. Digits are rejected in dates though a lesson accepts them; half of the topic (πριν από, εδώ και, σε) is not drilled |
| `prepositions` | 76 | C | Never asks to choose a preposition. 53 of 76 are «preposition + nominative → accusative». Rejects «δίπλα από», «απέναντι σε» |
| `adjectives` | 97 | B | Agreement, comparison and πολύς are right. False feedback in 4 questions; 10 «чем» questions repeat the από drill |
| `future` | 63 | C | 7 verbs × 6 persons of θα + present. «θα μένω» is in no lesson; «θα δουλέψω» is rejected under the hint «будущее»; no caveat in the feedback |
| `likes` | 65 | B | αρέσει / αρέσουν both drilled. «Μου πονάει» rejected; «у меня болит» is never the answer; four unnatural items |

## 3. Findings, most harmful first

Kinds: **ERROR** (right answer rejected, false feedback, wrong accept form), **TEACHING**, **ENGINEERING**, **MINOR**.

### ERROR

**1. «Μου / Σου / Του / Της πονάει» is rejected. 7 questions.**
`like.ache.κεφάλι.2`, `like.ache.λαιμός.3`, `like.ache.στομάχι.2`, `like.ache.πόδι.1`, `like.ache.χέρι.3`, `like.ache.πόδια.2`, `like.ache.χέρια.2` (`drills.ts`, `likesQuestions`, the ACHES loop).
Prompt «___ το κεφάλι.», hint «болит: у него (голова)», key «Τον πονάει». Tested: «Του πονάει» → wrong, «Του πονάνε» → wrong.
«Μου πονάει το κεφάλι» is standard, everyday Greek next to «Με πονάει το κεφάλι», and it is exactly what a Russian speaker produces («у меня / мне»). The course teaches only με (e3-l18) and does not call μου an error; its own lessons accept «Πονάει το κεφάλι μου».
Fix: when `w.to !== w.whom`, pass `accept: [`${cap(w.to)} ${verb}`]`, and add to the feedback «говорят и Μου πονάει το κεφάλι». The key stays με.

**2. «δίπλα από» and «απέναντι σε» are rejected. 8 questions (plus 5 for μέχρι).**
`prep.δίπλα.φαρμακείο`, `.φούρνος`, `.πόρτα`, `.σπίτι`; `prep.απέναντι.φαρμακείο`, `.πλατεία`, `.μαγαζί`, `.φούρνος` (`forms.ts:217`, `:221`).
Tested: «δίπλα από το φαρμακείο» → wrong; «απέναντι στο φαρμακείο» → wrong. Both are standard (the dictionaries give δίπλα and απέναντι with σε or από). The table already has `also: "από"` for μπροστά for the same reason.
Fix: `also: "από"` on the δίπλα row; allow `also: "σε"` and add it to the απέναντι row (accept `απέναντι ${withSe(noun, "accSg")}`).
Same kind, smaller: the comment at `drills.ts:561` says «μέχρι στο» is colloquial and must not be offered as wrong, but typed it is wrong («μέχρι στην πλατεία» → wrong, `prep.μέχρι.*`, 5 questions). Add `μέχρι ${withSe(...)}` to `accept`.

**3. False feedback «мн. ч.: -οι → -ους у обоих слов». 4 questions.**
`adj.καλός.μαθητής.accPl` (τους καλούς μαθητές), `adj.καινούριος.γείτονας.accPl` (τους καινούριους γείτονες), `adj.νέος.πωλητής.accPl`, `adj.ακριβός.υπολογιστής.accPl` (`drills.ts:670`).
None of the four nouns ends in -ους: they are -ής / -ας nouns with the plural in -ες. All four masculine accusative plural questions the generator produces happen to be of this kind, so the line is false every time it is shown.
Fix: «мн. ч.: у прилагательного -οι → -ους; существительное — по своему типу (οι μαθητές → τους μαθητές)»; keep «у обоих слов» only when the noun's accPl ends in -ους.

**4. Dates (and clock times) in digits are rejected, though the lessons accept them. 20 date questions, 29 clock questions.**
`time.date.*`, `time.clock.*` (`drills.ts:419`, `:495`).
Hint: «15 февраля — когда?». Tested: «στις 3 Μαρτίου» → wrong, «την 1η Μαΐου» → wrong, «στις 7» → wrong. e4-l13 accepts «Τα γενέθλια της Κάτιας είναι στις 15 Φεβρουαρίου» for the same sentence, and e3 writes «στις 19 Δεκεμβρίου». The year questions say «словами» in the hint and still accept «το 2016»; dates and clock say nothing and accept nothing.
Fix (the drill is about the words, so keep it strict): add «— словами» to both hints: «15 февраля — когда? Словами», «7:00 — во сколько? Словами».

**5. «δυόμισι ευρώ» is rejected, though e2 accepts it. 4 questions.**
`num.price.1.50`, `num.price.2.50`, `num.price.12.50`, `num.price.30.50` (`drills.ts:336`).
Tested: «δυόμισι ευρώ» → wrong, «ενάμισι ευρώ» → wrong. The e2 price lesson has «Ο καφές κάνει δυόμισι ευρώ» in an `accept` list.
Fix: for `c === 50` add `accept` «<half> ευρώ»: ενάμισι, δυόμισι, δωδεκάμισι, τριαντάμισι ευρώ.

**6. The accepted variant «θα πάν» is misspelled; the right spelling «θα παν» is «Почти: ударение». 1 new question, and the old `present` drill.**
`fut.πάω.5` (`verbs.ts:68`: `{ 5: ["πάν"] }`).
A monosyllable takes no accent: παν, like τρων and λεν in the next two rows. Tested: «θα παν» → accent, «θα πάν» → correct.
Fix: `{ 5: ["παν"] }`.

**7. «δυο» is «Почти: ударение». 11 questions.**
`num.eur.2000`, `num.price.2.50`, `time.clock.2.15`, `time.year.2000`, `2004`, `2010`, `2016`, `2019`, `2020`, `2024`, `2026`.
δύο / δυο is the same kind of doublet as μία / μια, which the checker accepts. Tested: «δυο χιλιάδες ευρώ» → accent, «στις δυο και τέταρτο» → accent. It is a gap of the checker, older than the drills, and the lessons have it too.
Fix: `[/(^| )δυο(?= |$)/g, "$1δύο"]` in DOUBLETS and a case in `scripts/check-answers.mjs`.

### TEACHING

**8. `future`: the hint does not say which future, «θα δουλέψω» is wrong, «θα μένω» is in no lesson. 18 questions directly, the drill's design as a whole.**
`fut.δουλεύω.*`, `fut.neg.δουλεύω.*`, `fut.μένω.*`, `fut.neg.μένω.*` (`forms.ts:311`).
Hint: «δουλεύω — работать: я, будущее («буду»)». Tested: «θα δουλέψω» → wrong. e2-l16 and the «Коротко» are careful: «θα δουλεύω — буду работать (долго или регулярно)», «Здесь только первая» форма. The drill drops that care: the feedback is «θα + настоящее время» with no limit, for all 63 questions. This is how «θα γράφω» for «напишу» gets fixed in a Russian speaker's head.
μένω: «θα μένω» does not occur in sections 1–5 and is not in the summary's table; the form a learner meets is θα μείνω.
Fix: remove μένω now (the table is append-only only after release). For δουλεύω put the summary's words into the hint («буду работать — долго или регулярно») and into the feedback («…для разового действия — другая форма, раздел 6»). Better still, replace half of the bare person questions by frames from the lessons: «Αύριο ___ στο σπίτι», «Δεν ___ στο γραφείο το Σάββατο», «Θα σου γράφω κάθε μέρα».
The drill is 63 questions of «the present form with θα in front»: 42 + 21 with one feedback line each. Twenty would teach the same.

**9. `prepositions` never asks which preposition. 76 questions.**
24 are «σε + ο φούρνος → στον φούρνο», 29 are «από + η Ρωσία → από τη Ρωσία» (the `acc` drill again), 23 are adverb + σε / από with the adverb given by the hint. The difficulty for a Russian speaker is the choice: в / на / к → σε, из / от / с → από, на автобусе → με, для / за / на (кофе) → για. Nothing tests it.
Also absent though they are in the «Коротко» of the page: πάνω σε, κάτω από (17 and 39 uses in the lessons), πριν από, μετά από, the article-less με γάλα / χωρίς ζάχαρη / για καφέ, and σε ένα.
The wrong options of `prep.σε.*` are random gender mismatches (στα γιατρό, στους πλατεία); the real mistake, στη / στην, appears only by chance.
Fix: add about 20 frames with the preposition as the gap, from lesson sentences («Είμαι ___ Ρωσία» → από τη; «Πάω ___ γιατρό» → στον; «Πάω στη δουλειά ___ λεωφορείο» → με το; «Ένα δώρο ___ Μαρία» → για τη), add πάνω and κάτω to PLACES, and cut the 29 formula questions to about 10.

**10. `past`: regular verbs are asked only in «я» and in «мы» or «вы». 54 verbs.**
Of 215 form questions: «я» 89, «мы» 46, «вы» 43, «он» 17, «они» 13, «ты» 7. The third question (ты / он / они) exists only for the irregular and the -ηκα verbs. So διάβασε, δούλεψαν, μίλησες are never typed, and these are the forms of every narrative and every exam text.
Fix: give each regular verb a third question in a person from [1, 2, 5] chosen by the same hash (+54 questions), or replace the second plural-stress question for half of the verbs.

**11. `past`: aorists the lessons teach are not in the table.**
χάνω → έχασα (14 uses in e5), χτίζω → έχτισα (7), νιώθω → ένιωσα (5), γεννάω → γέννησα (4; the γέννησα / γεννήθηκα pair is a known learner error), βρέχει → έβρεξε (16), μου αρέσει → μου άρεσε / άρεσαν (9, and a row of the `likes` summary). Also ήθελα, ήξερα, μπορούσα, which the summary names as known. All are already in `PAST_FORMS`.
Fix: append the rows; έβρεξε and άρεσε with `persons: [2]` / `[2, 5]`.

**12. `likes`: the mix of persons is left to a hash.**
«У меня болит» (Με πονάει), the form a learner needs at the doctor's, is never the answer in 14 questions; «им нравится» is asked once in 34. Four questions pair one body part with several people: `like.ache.πόδι.4` «Μας πονάει το πόδι» (у нас болит нога), `like.ache.λαιμός.6`, `like.ache.στομάχι.6`, `like.ache.χέρι.6` (у них болит горло / живот / рука). A teacher would not ask these.
The rest of the page is not drilled: δεν μου αρέσει, μου αρέσει να + глагол, μου άρεσε, έχει / υπάρχει, κάνει κρύο.
Fix: list the persons in the ACHES rows instead of hashing (με, σε, τον, την for single parts; σας only as the polite form), and add frames for the negative and for να.

**13. Drills are not gated by the learner's progress.**
`Topic` has no notion of the lesson a question comes from, and a topic with a drill is shown from the first day. A learner in section 2 who opens «Числа» gets ordinals (e4-l13) and thousands (e5); «Время» gives dates (e4) and years (e5); «Местоимения» gives the strong forms (e3-l06, e5-l13); «Прошедшее» is all section 5. `test:drills` checks «taught somewhere in sections 1–5», not «taught to this learner».
Fix: tag each generator block with its lesson (`from: "e4-l13"`) and filter by started lessons, or at least hide a generated drill until the first lesson of its topic is started.

**14. `pronouns`: redundant and trivial strong-form questions. 32 questions, 8 of them empty.**
`pron.full.<prep>.αυτή` and `pron.full.<prep>.αυτές` (8 questions): «για + αυτή → για αυτή», the answer is the prompt. The other 24 ask the same 6 forms once per preposition; only χωρίς εμένα / εσένα differs.
Missing, though the summary teaches it: the place of the pronoun with δεν, θα, να («Δεν τον βλέπω»), and με / σε / μας / σας as objects.
Fix: keep one preposition for the full set plus the χωρίς pair (about 10 questions) and use the room for «Δεν βλέπω τον φίλο. → Δεν τον βλέπω».

**15. `time`: half of the topic is not drilled.**
The hint of the page and its «Коротко» list πριν από, εδώ και, σε (через), από … μέχρι, δύο φορές την εβδομάδα, το πρωί. None is in the drill. All 29 clock questions share one prompt, «Τι ώρα ξεκινάει το μάθημα;».
Fix: add a block of frames («Ήρθα ___ δύο χρόνια» → πριν από; «Μένω εδώ ___ δύο χρόνια» → εδώ και; «Έρχομαι ___ μία ώρα» → σε) and two or three more clock prompts.

**16. `adjectives`: small redundancies and a feedback gap.**
`adj.than.*` (10 questions) is «από + accusative» again, the content of `prep.από.*`. `adj.καινούριος.υπολογιστής.nomSg` and `adj.νέος.δάσκαλος.nomSg`: the answer is the prompt with «ο» in front.
`adj.many.χρόνος` (πολύ χρόνο) and `adj.many.φίλος` (πολλούς φίλους): the feedback lists only πολύς, πολλή, πολύ — πολλοί, πολλές, πολλά, so a learner who typed «πολύς χρόνο» is not told why. Add «кого? что? — πολύ χρόνο, πολλούς φίλους».

### ENGINEERING

**17. Ids are free to change only until the first push.**
Findings 8, 10, 12 and 14 change which person or form is asked, and so the ids (`past.<verb>.<p>`, `like.<noun>.<i>`, `fut.μένω.*`, `pron.full.*`). Today no device has progress on these keys. After a deploy they are Leitner keys and the tables are append-only. Decide these before «commit and push».
Small: `adj.cmp.<subject>.<adjective>` and `adj.than.…` leave out the `than` noun, so a second COMPARE row with the same subject and adjective collides (the uniqueness test would catch it; add `than` to the id now).

**18. The docs say 92 aorists; the table has 90.**
`README.md`, twice («the aorist of 92 verbs», «The aorist table: 92 verbs»). `AORISTS.length` is 90: 17 + 7 + 7 + 17 + 6 + 11 + 25.

**19. Old drills still offer as wrong what the checker accepts; the test checks only the new ones.**
14 options of `acc` and `sent`: `acc.φίλος.accSg` «το φίλο», `acc.γυναίκα.accSg` «την γυναίκα», `acc.Λάρνακα.accSg` «την Λάρνακα», `sent.18.0` «στην Λάρνακα», `sent.21.0` «στο φούρνο» and nine more. Typed, they are right; picked under «Показать варианты», the same string is wrong. Not part of this change, but `check-drills.mjs` has the check and limits it to `NEW`.
Fix: run that check for all topics and filter the options in `questions.ts` the way `choice()` does (ids do not change).

**20. Two generator bugs with a small visible effect.**
- `dropAugment` (`drills.ts:113`): έφτιαξα → «φτίαξα»; ια is one syllable, the trap should be «φτιάξα» (`past.φτιάχνω.0`).
- `drills.ts:671`: `a.f.endsWith("α")` misses «παλιά» (accented ά), so `adj.παλιός.ταβέρνα.accSg` lacks the note «если перед -ος гласная, женский род на -α» that ωραία, νέα, καινούρια get. Use `/[αά]$/`.

Checked and found sound (no finding):
- **DOUBLETS** (`greek.ts:221–223`). Over 1 867 exercises of sections 1–5: no wrong option and no `spot` error became acceptable, and no exercise answer contains a strong pronoun after a preposition. «Μας αρέσει» against «Εμάς μας αρέσει», «Σας αρέσει» against «Σε εσάς αρέσει», «χωρίς μας» against «χωρίς εμάς» stay wrong. «με μας», «σε σας» cannot be two clitics, so the rule has nothing to confuse. Three dictations («για σένα», «σε μένα», «χωρίς εμένα») now accept the other spelling than the one spoken, as μία / μια always did.
- Old ids: `test:drills` passes against `scripts/fixtures/drill-ids-before-generated.json`; the first eight topics keep their order.
- `REF_TOPICS`: all eight `drill` links resolve; `generatedTopic` takes its rules from `SUMMARIES`, so page and drill cannot drift.
- Cost: all 1 626 questions generate in about 0.5 s in Node on the Mac, once (cached by `topicStats`).

### MINOR

**21. `past` feedback names a rule the verb does not follow. 5 questions.**
`past.ακούω.0`: «глаголы на -ζω и многие на -νω: ακούω → άκουσα» (ακούω is neither). `past.χαίρομαι.0`, `.5`: «-θηκα, -τηκα … χάρηκα». `past.γεννιέμαι.0`, `.2`: «Тип έρχομαι и тип κοιμάμαι». κάλεσα is «неправильный» while φόρεσα and μπόρεσα are «-ασα, -εσα»; this follows the summary's list, so leave it.

**22. `pronouns` feedback shows the article with another ν than the pronoun. 2 questions.**
`pron.βλέπω.Ελένη`: «τη: та же форма, что у артикля (την Ελένη)». `pron.περιμένω.μητέρα`: «την: … (τη μητέρα)». Say what decides: «ν зависит от следующего слова, здесь глагола: τη βλέπω, την περιμένω».

**23. Standard variants not accepted.** «ήλθα, ήλθε, ήλθατε» (`past.έρχομαι.*`, 3 questions; tested wrong), «έκατσα, κάτσαμε» (`past.κάθομαι.*`, 3; tested wrong), «στις εξήμισι» (`time.clock.6.30`). None is taught; ήλθ- → ήρθ- is a cheap doublet.

**24. Hint wording.** `like.*.pl` (12 questions): «нравится: мне» with «τα μουσεία»; Russian needs «нравятся». `fut.*` and `fut.neg.*`: «είμαι — быть: ты, «не буду»» puts «буду» next to «ты» (63 questions); use «будущее» / «будущее, отрицание».

**25. Borderline wrong options.** `time.date.21.3`, `21.10`, `31.12`, `31.1`: «στις είκοσι ένα Μαρτίου» is what many Greeks say. `num.noun.3000.άνθρωπος`: «τρεις χιλιάδες ανθρώπων» is formal Greek. `pron.to.δίνω.παιδί`: «Το δίνω το κλειδί» is a grammatical sentence (it just does not say «ребёнку»). «Τον τηλεφωνώ», «Με αρέσει» are northern usage, wrong in the standard: keep. I would drop the first three.

**26. «Εμένα μου αρέσει» is rejected** (`like.*`, tested), though e5 accepts it in a translation and the summary teaches it. The hint does not ask for the short form only. Add it to `accept` for μου / σου / μας / σας, or say «коротко».

**27. Odd or empty text.** `time.season.χειμώνα`: «Πάμε στη θάλασσα τον χειμώνα». `num.eur.17`, `num.eur.100`: feedback «Числа складываем без «и»» for a one-word number. `past.from.πεθαίνω` shows «πέθανα», the form the table's `persons: [2, 5]` was written to avoid.

**28. The 3rd-person subject pronoun.** «εγώ ήρθα» is accepted, «αυτός ήρθε» is not (tested; the open item of `CLAUDE.md`). The prompt already shows «αυτός ___», so few will type it.

## 4. Checked and clean

- `aorist.ts`: 90 verbs × 6 persons. Stress on the third syllable from the end, the augment present only in the three-syllable forms (έγραψα — γράψαμε), no augment in άκουσα, άνοιξα, άλλαξα, άφησα, the -ηκα forms, ήπια / ήπιαμε, κατάλαβα / καταλάβαμε, the trap forms (πήγησα, έβλεψα, έτρωσα) all right.
- `numbers`: 1, 3, 4, 13, 14 by gender, also inside compounds (είκοσι μία μέρες, είκοσι ένας άνθρωποι, τριάντα τέσσερις γυναίκες); εκατό / εκατόν; hundreds and χίλιοι, -ες, -α; χιλιάδες feminine; ordinals (τέταρτη, not Τετάρτη).
- `time`: στη μία against στις; και / παρά with the next hour; τη Δευτέρα but την Τρίτη, την Πέμπτη, την Κυριακή; months with τον and genitives (Μαΐου, Αυγούστου); την πρώτη; years.
- `pronouns`: τον / τη(ν) / το / τους / τις / τα, with τη βλέπω and την ξέρω by the course's rule and «Την βλέπω» accepted; του / της / τους, also for στις αδερφές and στα παιδιά.
- `adjectives`: -ος / -η / -ο, -α after a vowel, the stressed endings of καλός and ακριβός, μπλε, πιο with -τερος accepted and «πιο καλύτερη» rejected, all 12 forms of πολύς. «πολύ ζέστη» is rejected, in line with e4-l08, which calls it a typical error.
- Feedback names agree with the «Коротко» and the lessons: «тип μιλάω», «тип μπορώ», «приставное έ-», «короткое местоимение», «полная форма». «После любого предлога — винительный» is the title of the summary itself.

## What was applied

Applied by a separate agent before the first push, so the ids of the eight generated drills were still free; the eight older drills keep their ids, sets and order byte for byte (`scripts/fixtures/drill-ids-before-generated.json`, `npm run test:drills`). Every «accepted / rejected» below is a real `checkAnswer` result on the regenerated questions.

### Per finding

1. **Applied.** `like.ache.*`: «Μου / Σου / Του / Της πονάει (πονάνε)» accepted when it differs from the key; the feedback says «говорят и «кому?»: Μου πονάει το κεφάλι»; the «Коротко» of «Нравится, болит» says the same. «Του πονάνε» for «το κεφάλι» stays wrong.
2. **Applied.** `δίπλα` has `also: "από"`, `απέναντι` has `also: "σε"` (accepted merged: «απέναντι στο φαρμακείο»), `μέχρι` accepts «μέχρι στην πλατεία». The «Коротко» of «Предлоги» now says «Говорят и δίπλα από, μπροστά από, απέναντι σε».
3. **Applied.** The masculine accusative plural note says «у обоих слов» only when the noun's accPl ends in -ους; otherwise «у прилагательного -οι → -ους; существительное — по своему типу (οι μαθητές → τους μαθητές)».
4. **Applied as the finding proposes.** Dates and clock hints end in «Словами» («15 февраля — когда? Словами», «7:00 — во сколько? Словами»); digits stay unaccepted there (the drill is about the words). Digits in `checkAnswer` were not touched: that is the open «Dictation with numbers» item.
5. **Applied.** `num.price.<e>.50` accepts «ενάμισι / δυόμισι / δωδεκάμισι / τριαντάμισι ευρώ» and the bare word (table `HALF_EURO`); the feedback names it.
6. **Applied.** `verbs.ts`: `{ 5: ["παν"] }`. Accept lists are not ids; the fixture test passes. Note: «πάν» is still accepted, because `canonB` reads πάω as an -άω verb with the stem π- and maps «πάν» to «πάνε» (older than this change, harmless).
7. **Applied in `checkAnswer`.** DOUBLETS `[/(^| )δυο(?= |$)/g, "$1δύο"]`; seven cases in `scripts/check-answers.mjs` (δυο accepted in a phrase, at the start, as the only word and as the key's spelling; «δυό» is «accent»; «δυοσμος», «δέκα» wrong).
8. **Adapted (rebuilt).** `future` now asks by person only the verbs whose future has one form (είμαι, έχω, ξέρω; πάω and κάνω, whose one form means both «пойду» and «буду ходить»): two persons and one δεν θα each. The rest are 14 sentences from e2-l16, l19, l20, e4-l02, l09: θα πηγαίνω / θα μιλάω / θα σου γράφω with κάθε, θα δουλεύω with «θα δουλέψω / -εις / -ει» accepted, δεν θα περιμένετε, θα έχει ήλιο. μένω is gone. Hints say «будущее», «будущее, отрицание», «будущее с θα»; the feedback carries the summary's caveat («θα + настоящее — «буду делать»: долго или регулярно. «Сделаю один раз» (θα δω, θα φάω) — другая форма, в разделе 6»). The bare present is not offered as wrong in sentences (it is right Greek for a planned future).
9. **Applied.** `prepositions`: 16 «which preposition» sentences (`PREP_FRAMES`, ids `prep.which.<key>`): из России → από, к врачу → στον, на автобусе → με το, для Марии → για, без сахара → χωρίς, с молоком → με, в Ларнаке → στη, до площади → μέχρι, на столе → πάνω στο (στο accepted), под столом → κάτω από, спасибо за → για, с другом → με, на кофе → για, σε μια εταιρεία, картой → με, напротив → από. The formula questions were cut: σε + article 24 → 12 (the στη / στην twin is now the first distractor), preposition + noun 29 → 10, adverb + noun 23 → 14. πάνω and κάτω are in the sentences (the noun table has no τραπέζι). Distractors that make another real sentence («Πάμε σε καφέ;», «Πληρώνω για κάρτα», «Το δώρο είναι με τη Μαρία») were replaced.
10. **Applied.** Every verb (not only irregular and -ηκα) gets a third question in «ты», «он» or «они», picked by the verb's hash: διάβασε, μίλησες, δούλεψαν are typed now.
11. **Adapted.** Added έχασα, έχτισα, ένιωσα (-σα), έβρεξε (as «Χθες ___ όλο το πρωί.», one person), ήθελα and ήξερα (the summary's ready words, type «impf», hint «прошедшее», no stress question since ήθελα — θέλαμε is not the aorist rule). γέννησα is not a lesson verb; it is now the trap of `past.γεννιέμαι.0`, with the feedback «γέννησα — «я родила»». μπορούσα skipped: «μπορώ → εγώ ___» would have two right answers (μπόρεσα, μπορούσα). μου άρεσε / άρεσαν went to `likes` (finding 12), where the summary has it.
12. **Applied.** The persons of `LIKED` and `ACHES` are listed per row, not hashed: «у меня болит» is asked 4 times, «им нравится» 5; no single body part goes with «нас» or «них»; «у вас» is marked «вежливо». Added δεν μου αρέσει (4), μου αρέσει να + verb in the liker's person (5), μου άρεσε / άρεσαν (4). The hint says «нравятся» / «болят» for plurals (finding 24).
13. **Not built, as asked; see «Gating» below.**
14. **Applied.** Strong forms: the full set once with για (without αυτή, αυτές) and χωρίς εμένα / εσένα: 32 → 8. Added δεν + short pronoun for every «кого?» verb (9) and for every «кому?» verb (5), and με / σε / μας / σας as objects in lesson sentences (Πώς σε λένε; Με λένε Πάβελ. Μπορείς να με περιμένεις; …, 6).
15. **Applied.** 10 `time.frame.*` sentences: πριν από (πριν accepted), εδώ και, σε (через), από … μέχρι, δύο φορές την εβδομάδα, το πρωί. Clock questions use four prompts (picked by the time's hash).
16. **Applied.** `adj.than.*` removed (από + accusative is in `prepositions`); the comparison feedback ends with «Чем — από + винительный: από …». The masculine nominative singular is no longer asked (it is the dictionary form). `adj.many.*` feedback adds «кого? что? — πολύ χρόνο, πολλούς φίλους» and, after υπάρχει, «кто? что?».
17. **Applied.** All person / slot changes were made before the first push; `adj.cmp` ids now include the compared noun (`adj.cmp.Αθήνα.μεγάλος.Λάρνακα`).
18. **Applied.** README: 94 aorists and ήθελα, ήξερα (96 rows).
19. **Applied.** `questions.ts`: `nounOptions` and `seOptions` take wrong options only if `checkAnswer` rejects them (`pickWrong`), so «το φίλο», «την Λάρνακα», «στο φούρνο» are no longer offered. Options only: ids, sets and order unchanged. `check-drills.mjs` now checks «an option offered as wrong is wrong when typed» for all 16 drills, and draws the old drills' random options 12 extra times. No old question was left that could not be fixed this way.
20. **Applied.** `dropAugment`: ι before a vowel passes the mark on (έφτιαξα → φτιάξα, ένιωσα → νιώσα). The -α note uses `/[αά]$/` (παλιά gets it).
21. **Applied.** The -σα rule says «глаголы на -ζω, многие на -νω и несколько других (ακούω, νιώθω)» (the «Коротко» row too); χαίρομαι and γεννιέμαι have their own rule line (`rule` in `aorist.ts`). κάλεσα left as the summary lists it.
22. **Applied.** «τη(ν): ν решает следующее слово, здесь глагол — τη βλέπω» / «… — την περιμένω».
23. **Applied.** ήλθα (all persons) and έκατσα / κάτσαμε are accepted through a new `alt` field of the aorist table (one-off, so not in `checkAnswer`); «στις εξήμισι» accepted next to εξίμισι.
24. **Applied** (see 8 and 12).
25. **Applied for the first two.** No neuter distractor for dates 21 and 31; no genitive distractor after thousands. «Το δίνω το κλειδί» and «Τις δείχνω τις φωτογραφίες» (object doubling) are not offered any more. «Τον τηλεφωνώ», «Με αρέσει», «Δεν με αρέσει» kept as wrong.
26. **Applied.** «Εμένα μου / Εσένα σου / Εμάς μας / Εσάς σας αρέσει (αρέσουν)» accepted, also with δεν.
27. **Applied.** Seasons have their own sentences («Εδώ βρέχει συχνά τον χειμώνα»…); one-word prices have no «Числа складываем без «и»»; `past.from.πεθαίνω` shows πέθανε.
28. **Adapted.** In the drill, «αυτός / αυτή ___» and «αυτοί / αυτές ___» accept the pronoun typed with the verb (αυτός ήρθε). `checkAnswer` unchanged (still the open item of `CLAUDE.md`).

### The checker change and its proof

The only change to `src/lib/greek.ts` is the δυο doublet. A scratch script recorded `checkAnswer` over the 1 867 lesson exercises of sections 1–5 and the A1 exam before and after: every option against its answers, every `spot` sentence against its fix, every answer of a lesson against every other exercise of the same lesson, and every case of `scripts/check-answers.mjs` (37 932 verdicts). After the change: 0 verdicts more lenient, 0 stricter.

### Question counts

| Drill | Before | After |
|---|---|---|
| `past` | 240 | 308 |
| `pronouns` | 93 | 89 |
| `numbers` | 109 | 109 |
| `time` | 89 | 99 |
| `prepositions` | 76 | 53 |
| `adjectives` | 97 | 87 |
| `future` | 63 | 29 |
| `likes` | 65 | 81 |
| all eight | 832 | 855 |

All 16 drills: 1 649 questions.

### Gating (finding 13)

Today the grammar home and every topic page show «Тренировать» for every drill from the first day; only mixed practice waits until a topic is started. A safe gate needs no id change: when none of the lessons that `topicRules(epochs, id)` returns for a topic is started (`course.done` / started lessons), show the drill button as secondary with «после урока «…»» and a link to that lesson, still openable; mixed practice already skips unstarted topics.

### For the owner

- `μπορούσα` is not drilled (it would collide with μπόρεσα under the same prompt).
- When section 6 teaches the simple future, the `future` drill gets its person questions for the other verbs there (noted in `docs/LESSON_PROMPT.md`).
- Several «which preposition» and «time» distractors are wrong only for the Russian cue (Πάω στη γιατρό is a gender error, but «Ήρθα στην Κύπρο σε δύο χρόνια» is wrong only by meaning); none is a correct sentence for the cue.

## Verification of the fixes

Second pass by an independent reviewer (same role as the first). Read: all 855 questions of the regenerated dump (identical to `drill_dump2.txt`), the 196 new and 215 changed ones in full. Every «accepted / rejected» below is a real `checkAnswer` result. `npm run typecheck`, `test:drills` (16 drills, 1 649 questions) and `test:answers` (127) pass. Nothing under `src/` or `scripts/` was edited.

### Verdict

The seven ERRORs are fixed and the Greek of every answer key is correct, the new aorists and all persons included. The fix brought in two new errors of the old kind (a correct answer is rejected or marked «Почти: ударение», 13 questions, V1 and V2), one misleading feedback line (V3) and one distractor that is a correct sentence (V4). None changes an id. Fix V1–V4 before the push; V5–V8 are small.

### The seven ERRORs

| # | Finding | Result |
|---|---|---|
| 1 | «Μου πονάει» | Fixed. Του / Σου / Της / Μου πονάει and πονάνε are accepted in all 13 questions where they differ from the key; «Του πονάνε το κεφάλι» stays wrong |
| 2 | δίπλα από, απέναντι σε, μέχρι σε | Fixed. «δίπλα από το φαρμακείο», «απέναντι στην πλατεία», «μέχρι στην πλατεία» are accepted; «απέναντι στη πλατεία» stays wrong |
| 3 | «-ους у обоих слов» | Fixed. μαθητές and γείτονες get the new line; φίλους and δασκάλους keep «у обоих слов», which is true there |
| 4 | Digits in dates and clock | Fixed as proposed. Both hints end in «Словами»; digits stay wrong |
| 5 | «δυόμισι ευρώ» | Fixed. ενάμισι, δυόμισι, δωδεκάμισι, τριαντάμισι (with and without ευρώ) are accepted |
| 6 | «θα παν» | Fixed. «δεν θα παν» and «παν» are correct. «πάν» is still correct too, not «accent» (older than the drills) |
| 7 | «δυο» | Fixed. All 11 questions accept δυο; «δυό» is «accent» |

The `greek.ts` change: against the backup taken before the fix, the only difference is the δυο line. No lesson, exam, drill table or word list contains «δυο» or «δυό» as an option, a `spot` error or an answer (one `check` keyword, unaccented by design), so nothing has to tell δυο from δύο. The rule matches the whole word only: «δυόμισι» and «δυοσμος» are untouched. The old drills' ids pass the fixture test.

`summaries.ts`: the three changed lines are true («Говорят и δίπλα από, μπροστά από, απέναντι σε»; «говорят и μου πονάει»; «на -ζω, многие на -νω, а также ακούω, νιώθω»).

Checked and sound: θα + present is natural in all 14 future sentences, and most are taken from the lessons word for word; «θα δουλέψω / -εις / -ει» and «θα πάω» are accepted where both futures fit; «θα μιλήσω … κάθε μέρα» stays wrong, rightly. ήθελα and ήξερα are labelled «прошедшее», not «аорист», with the words e5 uses («пока учим как готовые слова», section 6), and have no stress question. έχασα, έχτισα, ένιωσα, έβρεξε and the «ты / он / они» forms of all 94 verbs are right; «εσύ άρχισες», «αυτή διάβασε», «αγοράσανε» are accepted. «Δεν τον βλέπω», «Δεν της στέλνω», με / σε / μας / σας are right. «Το λεωφορείο φεύγει μετά από δέκα λεπτά» is rejected, in line with e5, which teaches σε for «через» from now and μετά από for «спустя».

### New findings

**V1. ERROR. Correct answers are rejected in the new gap sentences. 7 questions.**
- `prep.which.καφέ.πάμε` «Πάμε ___ καφέ;»: «για έναν» → wrong. «για έναν καφέ» is in the lessons five times (e4, e5). Fix: `accept: ["για έναν"]`.
- `prep.which.γιατρό` «Πάω ___ γιατρό.»: «στο» → wrong, though «στο γιατρό» is correct in `prep.σε.γιατρός` and everywhere else in the checker (the school rule for ν). Fix: `accept: ["στο"]`.
- `prep.which.Λάρνακα` «Μένω ___ Λάρνακα.»: «στην» → wrong, though «στην Λάρνακα» is correct in `prep.σε.Λάρνακα`. Fix: `accept: ["στην"]`.
- `prep.which.λεωφορείο` «Πάω στη δουλειά ___ λεωφορείο.»: «με» → wrong. «με λεωφορείο» is standard Greek, and the drill's own notes say «με, часто без артикля». Fix: `accept: ["με"]`.
- `prep.which.κάρτα` «Πληρώνω ___ κάρτα.»: «με την» → wrong. Fix: `accept: ["με την"]`.
- `prep.which.πλατεία` «Το λεωφορείο πάει ___ την πλατεία.» and `time.frame.μέχρι.πέντε` «Δουλεύω από τις εννιά ___ τις πέντε.»: «ως», «έως» → wrong. e5 accepts «Χορέψαμε ως τις δώδεκα» and «… στη δουλειά ως τις δώδεκα». Fix: `accept: ["ως", "έως"]` in both.

**V2. ERROR. The pronoun stands right after a noun, where the spelling rule asks for an accent; the accented form is «Почти: ударение». 6 questions.**
`like.past.ταινία.0` «Η ταινία ___.» → μου άρεσε; `like.past.μουσεία.4`; `like.past.Λάρνακα.3`; `like.past.ταβέρνες.6`; `pron.me.Ελένη.περιμένει` «Η Ελένη ___ περιμένει στο σπίτι.» → μας; `pron.me.γιατρός.περιμένει` «Ο γιατρός ___ περιμένει.» → σας.
After a noun a weak pronoun reads as a possessive («η ταινία μου» — мой фильм, «ο γιατρός σας» — ваш врач), so the rule writes it with an accent, and the app's own A1 exam does: «η δουλειά μού αρέσει», «σάς ρωτάει». Tested: «μού άρεσε» → accent, «μάς» → accent, «σάς» → accent. «Ο γιατρός σας περιμένει» as printed means «ваш врач ждёт».
Fix (ids stay): put the gap first. «___ η ταινία.» → Μου άρεσε; «___ τα μουσεία.» → Μας άρεσαν; «___ η Λάρνακα.» → Της άρεσε; «___ οι ταβέρνες.» → Τους άρεσαν, with the feedback «Μου άρεσε η ταινία»; «___ περιμένει η Ελένη στο σπίτι.» → Μας; «___ περιμένει ο γιατρός.» → Σας. The same example «Η ταινία μου άρεσε» is in the «Коротко» of «Нравится, болит» and in the e5 rule it comes from: change both to «Μου άρεσε η ταινία» (text only).

**V3. TEACHING. The feedback «θα πάω … форма одна» contradicts the next question. 17 questions.**
`fut.είμαι.*`, `fut.έχω.*`, `fut.ξέρω.*`, `fut.πάω.*`, `fut.κάνω.*` (10), `fut.f.είμαι.0`, `fut.f.έχω.0`, `fut.f.έχω.2`, `fut.f.κάνω.1`, `fut.f.πάω.3`, `fut.f.είμαι.3.neg`, `fut.f.είμαι.2.neg`: «θα πάω, θα κάνω — и «пойду, сделаю», и «буду ходить, делать»: форма одна».
For κάνω it is true. For πάω the drill itself has `fut.f.πηγαίνω.0` with the key «θα πηγαίνω» for «буду ходить (каждое утро)», and the «Коротко» gives θα πάω only as «пойду, поеду».
Fix: «У είμαι, έχω, ξέρω, κάνω будущее только такое (θα κάνω — и «сделаю», и «буду делать»). θα πάω — «пойду, поеду»; «буду ходить» регулярно — θα πηγαίνω».

**V4. ERROR. A distractor is a correct sentence for the cue. 1 question.**
`fut.f.έχω.2` «Την Κυριακή ___ ήλιο.» (будет солнце): «θα έχουμε» is offered as wrong and is wrong when typed. «Την Κυριακή θα έχουμε ήλιο» is ordinary Greek with the same meaning; e4 has «δεν θα έχουμε νερό».
Fix: `wrong: ["θα κάνει", "θα έχουν"]` (κάνει ζέστη but έχει ήλιο is the mistake the lessons warn about), and `accept: ["θα έχουμε"]`.

**V5. MINOR. «αυτός θα είναι» is rejected, «αυτός ήρθε» is accepted. 6 questions.**
`fut.είμαι.5`, `fut.είμαι.2`, `fut.neg.έχω.5`, `fut.neg.ξέρω.5`, `fut.neg.πάω.5`, `fut.neg.κάνω.2`: the prompt is «αυτός ___» / «αυτοί ___», as in `past`, where finding 28 added the pronoun to `accept`. Tested: «αυτός θα είναι» → wrong, «αυτοί δεν θα έχουν» → wrong; «εσύ θα έχεις» → correct. Fix: the same `accept` as in `past`.

**V6. MINOR. Variants the neighbouring questions accept. 14 questions.**
- `like.past.μουσεία.4`, `like.past.ταβέρνες.6`: «μας αρέσανε», «τους αρέσανε» → wrong; -ανε is accepted for every verb of `past`. Add to `accept`.
- `like.past.ταινία.0`, `like.past.μουσεία.4`: «Εμένα μου άρεσε» → wrong (tested; «Εμάς μας άρεσαν» is not in `accept` either); the present questions accept «Εμένα μου αρέσει». Add.
- `like.ache.*` with με, σε, μας, σας (11 questions): «Εμένα με πονάει» → wrong; e5 teaches «Εμένα με είδε». Add «Εμένα με / Εσένα σε / Εμάς μας / Εσάς σας».

**V7. MINOR. The price feedback mixes two numbers. 3 questions.**
`num.price.1.50`, `num.price.12.50`, `num.price.30.50`: «Центы — λεπτά: δύο ευρώ και πενήντα λεπτά; в речи короче: δύο και πενήντα, или ενάμισι ευρώ». The example is 2,50 and the short form is 1,50 (12,50; 30,50). Fix: build both examples from the question's own number («ένα ευρώ και πενήντα λεπτά; в речи короче: ένα και πενήντα, или ενάμισι ευρώ»).

**V8. MINOR, older than the fix. ήμουν and είχα are called «аорист». 8 questions.**
`past.είμαι.0`, `.4`, `.5`, `past.έχω.0`, `.3`, `.2`, `past.from.είμαι`, `past.from.έχω`: hint «быть: я, аорист», feedback «Неправильный аорист…», «ήμουν — аорист от είμαι». They are the same kind of past as ήθελα and ήξερα, which the fix now labels honestly, and e5-l08 says «У είμαι и έχω прошедшее время одно». Fix: hint «прошедшее»; feedback «У είμαι и έχω прошедшее время одно: ήμουν, είχα — запомни»; «ήμουν — прошедшее от είμαι». The stress question «είχα → είχαμε» can stay with «ударение остаётся на месте».
Also `pron.me.*` (6 questions): the list in the feedback, «με, σε, τον, την, το, μας, σας, τους», leaves out τις and τα.

### V1–V8: what was applied

Every «accepted / rejected» is a real `checkAnswer` result after the change. No question id, set or order changed (id lists of the dumps before and after are identical); the ids of the eight generated drills are now frozen in `scripts/fixtures/drill-ids-generated.json`, and `npm run test:drills` fails if one is removed, renamed or moved (appending at the end of a drill is allowed).

- **V1. Applied, and the sweep found three more.** Accepted now: «για έναν» (`prep.which.καφέ.πάμε`), «στο» (`γιατρό`), «στην» (`Λάρνακα`), «με» (`λεωφορείο`), «με την» (`κάρτα`), «ως», «έως» (`prep.which.πλατεία`, `time.frame.μέχρι.πέντε`). Sweep of all 16 «which preposition» and 10 `time.frame` sentences: `prep.which.γιατρό` also accepts «σε» («Πάω σε γιατρό» — к какому-нибудь врачу) and no longer offers «στη» as wrong (στη γιατρό is right for a woman doctor; «στις» instead); `time.frame.φορές.εβδομάδα` accepts «κάθε εβδομάδα». «για ένα» stays wrong (the course writes έναν before κ). Notes mention «με λεωφορείο», «ως, έως», «για έναν καφέ», «στο γιατρό».
- **V2. Applied.** The gap is first, ids kept: «___ η ταινία.» → Μου άρεσε, «___ τα μουσεία.» → Μας άρεσαν, «___ η Λάρνακα.» → Της άρεσε, «___ οι ταβέρνες.» → Τους άρεσαν; «___ περιμένει η Ελένη στο σπίτι.» → Μας, «___ περιμένει ο γιατρός.» → Σας. «Μου άρεσε η ταινία» in the feedback, the «Коротко» of «Нравится, болит» and the e5-l07 rule text (its exercises' answers do not depend on the order). «μού», «μάς», «σάς» are «accent» as before, but no prompt asks for them any more.
- **V3. Applied as proposed** (`FUTURE_ONE`): «у είμαι, έχω, ξέρω, κάνω будущее только такое (θα κάνω — и «сделаю», и «буду делать»). θα πάω — «пойду, поеду»; «буду ходить» регулярно — θα πηγαίνω», which matches the «Будущее» table.
- **V4. Applied.** `fut.f.έχω.2`: wrong «θα κάνει», «θα έχουν»; «θα έχουμε» accepted (the feedback says «здесь можно и θα έχουμε»).
- **V5. Applied.** The «он», «они» person questions of `future` accept the pronoun with the answer («αυτός θα είναι», «αυτοί δεν θα έχουν», «αυτές δεν θα έχουνε», «αυτοί δεν θα παν»), through the same `THIRD` table as `past`.
- **V6. Applied with one helper** (`likeVariants` in `drills.ts`) for every `likes` question: «Εμένα μου / Εσένα σου / Εμάς μας / Εσάς σας» before the short form (also with δεν, also «Εμένα με / Εμένα μου πονάει»), and άρεσαν → αρέσανε («Μας αρέσανε», «Τους αρέσανε», «Εμάς μας αρέσανε»).
- **V7. Applied.** Both examples come from the question's own number: «ένα ευρώ και πενήντα λεπτά; в речи короче: ένα και πενήντα, или ενάμισι ευρώ».
- **V8. Applied.** `onlyPast` in `aorist.ts` for είμαι and έχω (the type stays `irr`, so no question moves): hint «прошедшее», rule «У είμαι и έχω прошедшее время одно: ήμουν, είχα — запомни», «είχα — прошедшее от έχω», the stress question says «Ударение остаётся на месте: είχα — είχαμε». The `pron.me.*` list now ends «…, τους, τις, τα».
- **Left for the owner:** the e5-l07 gap exercise «Η ταινία μου ___ πολύ.» (answer «άρεσε») still prints the weak pronoun after the noun; changing an exercise prompt was out of scope.
