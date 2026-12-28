# Noticing marks in dialogues and readings: independent review

Reviewer role: senior teacher of Modern Greek to Russian-speaking adults, Ελληνομάθεια A1–A2 examiner, reading the TypeScript too.
Scope: the uncommitted «noticing» feature: the focus line above a dialogue or reading, the «Правило» peek, the `mark` lists in `src/program/epoch1.ts`…`epoch5.ts`, the `focus` overrides, `src/program/focus.ts`, the checks in `scripts/validate-program.mjs`.

How it was read: the dump was regenerated from the code and is identical to `focus_marks.txt` (61 text steps with a focus line, 60 with marks, 429 marked lines, 670 marks). A second dump was made with the full text of every one of the 61 texts (unmarked lines included) next to the full blocks of its grammar step, and every lesson was read in that form. The screenshots of e3-l17 and `focus_shots/report.txt` were checked. Nothing under `src/` or `scripts/` was edited. Line numbers below are 0-based indexes of `lines` / `text` in the step.

## 1. Verdict

1. **The marking is accurate.** In 670 marks there is no article marked for a pronoun, no present form in an aorist lesson, no -σα aorist in the -ψα / -ξα lesson, no possessive μου marked as an indirect object. The past-tense lessons of section 5 separate the taught type from the earlier types correctly in every line. One mark shows a form that contradicts its rule (finding 3).
2. **Two focus lines are false**: e4-l16 and e4-l17 are summaries, and «Новое» is not true there. e4-l17 also has an arbitrary selection of marks.
3. **Missed marks are few (18)** and are mostly forms from the second table of the rule (πέρασα, ξέχασε, γέλασαν) or a selection that stops halfway (dates in e4-l13, adjectives in e1-l17).
4. **Three texts are over-marked** (e1-l06, e3-l07, e3-l17): 30 marks to drop. e5-l01, e5-l06 and e5-l08 are dense but should stay: one-word verb marks, each a real instance, and the density is the lesson.
5. **The focus line has one systemic flaw of wording**: a second colon in about half of the lines («Новое в диалоге: род: ο, η, το») and a Greek capital kept after the colon in six («Новое в диалоге: Που — «который»»). One layout change fixes both (finding 37).
6. **The feature exposes ten texts that barely contain their rule** (section 4 of this report). The worst are e1-l09 and e3-l18.
7. Findings: **3 ERROR, 10 MISSED, 10 BOUNDARY, 3 TOO MANY, 10 CONTENT, 9 MINOR.** Marks affected: ERROR 5 (1 wrong, 4 arbitrary in e4-l17), MISSED 18 to add (+3 in e4-l17), BOUNDARY 18 to reshape, TOO MANY 30 to drop.

## 2. Findings, most harmful first

### ERROR

**1. e4-l17: «Новое в диалоге: настоящее время: все глаголы» is false, and the marks are arbitrary.**
The step is a summary of four verb types the learner has used since section 1. The marks are `ξεκινάμε`, `έχουν`, `απαντάτε`, `Πώς λέγεστε`, `ρωτάνε`, `Λες`, `Μην απαντάτε`, `Μην μιλάτε`, `μην ξεχνάτε`, `Προσπαθείτε`. Why έχουν and not κάνουμε, είστε, καταλαβαίνω in the next lines? Why `Πώς λέγεστε` in line 4 and not in line 13? Lines 11–12 hold the first persons of the new verbs (προσπαθώ, ξεκινάω) and have no mark.
What is really new here: the prohibition μην + present, and the verbs ξεκινάω, απαντώ, προσπαθώ (one per type).
Fix, marks:
- line 0 `["ξεκινάμε"]`; line 2 no mark (drop `έχουν`); line 4 `["απαντάτε"]` (drop `Πώς λέγεστε`); line 7 no mark (drop `ρωτάνε`)
- line 10 `["Μην απαντάτε", "Μην μιλάτε", "μην ξεχνάτε", "Προσπαθείτε"]` (drop `Λες`)
- line 11 `["προσπαθώ"]`; line 12 `["ξεκινάω"]`; line 13 `["Ξεκινάμε"]`
Fix, focus line: see finding 2.

**2. e4-l16: «Новое в тексте: все типы существительных» is false.**
Same case: a summary step (`pin: true`). The marks themselves are sensible (τα δέματα, η είσοδος, το ασανσέρ: the three types the rule stresses).
Fix for both lessons. The four grammar steps with `pin: true` (e3-l06, e4-l16, e4-l17, e5-l13) are all consolidations, so let `textFocus` use `pin` for the lead and the pointer:
- lead «Собираем вместе в тексте:» / «Собираем вместе в диалоге:», pointer «Сводка — на следующем шаге»
- e4-l16 `focus: "все типы существительных: το δέμα — τα δέματα, η είσοδος, το ασανσέρ"`
- e4-l17 `focus: "настоящее время всех типов глаголов и запрет с μην"`
Shown: «Собираем вместе в диалоге: настоящее время всех типов глаголов и запрет с μην. Сводка — на следующем шаге. Эти формы выделены».
With the same lead e3-l06 («предлоги σε, από, με, για…») and e5-l13 («короткие местоимения…») also become truer than with «Новое»: both rules gather forms taught earlier and add one thing.
If no code change is wanted, the override alone is weaker but honest: e4-l16 `focus: "собираем вместе все типы существительных"`, e4-l17 `focus: "собираем вместе настоящее время; новое — запрет с μην"` (the second gives «Новое в диалоге: собираем вместе…», so the code change is better).

**3. e3-l11, line 3: `Πάρε το` contradicts the rule it is marked for.**
«Για τη γιαγιά σου; [Πάρε το]!» The rule of this lesson says the short pronoun stands before the verb and names «Βλέπω τον» as the typical error. The imperative, where it stands after the verb, is explained only in e3-l12. A learner who opens «Правило» sees a highlighted counterexample with no explanation.
Fix: line 3 without `mark`. `Να το πάρω` in line 2 can stay (the rule covers να + pronoun).

### MISSED

**4. e5-l07: `ξέχασε` and `γέλασαν` are not marked.** Both are -άω verbs from the rule's second table («меньшая часть: -ασα, -εσα»: ξεχνάω → ξέχασα, γελάω → γέλασα). They are the only instances of that table in the text.
Fix: line 2 `["ξέχασε"]`; line 9 `["γέλασαν"]`.

**5. e5-l03, line 9: `πέρασα` is not marked.** «Πώς πέρασα; Τέλεια!» περνάω → πέρασα is a row of this rule's table and has its own paragraph.
Fix: line 9 `["πέρασα", "πήγατε"]`.

**6. e4-l13: three dates are not marked, the others are.** `15 Φεβρουαρίου`, `22 Φεβρουαρίου`, `25 Μαρτίου`, `21 Μαΐου`, `7 Σεπτεμβρίου`, `28 Οκτωβρίου` are marked; `23 Φεβρουαρίου` (line 3), `12 Απριλίου` and `τις 19 Απριλίου` (line 5) are not.
Fix: line 3 `["23 Φεβρουαρίου"]`; line 5 `["12 Απριλίου", "τις 19 Απριλίου"]`.

**7. e4-l02: `να κολυμπάω` and `να χορεύω` are not marked.** Line 1 «Εμένα [μου αρέσει να παίζω βόλεϊ] στην παραλία. Και να κολυμπάω!»; line 2 «Εγώ [προτιμώ το σινεμά]. Ή να χορεύω!». Both continue the construction the rule teaches (μου αρέσει να…, προτιμώ να…).
Fix: line 1 `["μου αρέσει να παίζω βόλεϊ", "να κολυμπάω"]`; line 2 `["προτιμώ το σινεμά", "να χορεύω"]`.

**8. e1-l17: predicate adjectives are marked in lines 1, 2, 4, 8 and skipped in lines 3, 4, 7.** `παλιό`, `καλό`, `ακριβό`, `μεγάλο και ωραίο` are marked; `κακό`, `μικρό` (line 3), `ακριβό` (line 4), `φτηνό`, `καλό` (line 7) are not.
Fix: line 3 `["κακό", "μικρό", "ένα μεγάλο"]`; line 4 `["μεγάλο και ωραίο", "ακριβό"]`; line 7 `["φτηνό", "καλό"]`.

**9. e1-l07, line 6: `Δεν πειράζει` is not marked.** The focus is «глаголы группы B и отрицание δεν»; the text has δεν twice and one is skipped.
Fix: line 6 `["Δεν πειράζει"]`.

**10. e1-l11, line 7: the phone number is not marked.** «Εννιά, εννιά, τέσσερα, πέντε, δύο, οκτώ, τρία, έξι.» Eight numbers, and the rule has a paragraph on phone numbers; `δέκα` and `είκοσι` in the next lines are marked.
Fix: line 7 `["Εννιά, εννιά, τέσσερα, πέντε, δύο, οκτώ, τρία, έξι"]`.

**11. e3-l03, line 4: `Αριστερά` is not marked.** «[Στη γωνία] [στρίβετε αριστερά]… όχι, συγγνώμη, [δεξιά]! Αριστερά είναι η θάλασσα.»
Fix: add `"Αριστερά"` to the line's list.

**12. e5-l17, line 2: `Τότε` is not marked.** «Τότε ήρθε και ο κύριος Μιχάλης.» τότε is a row of the rule's table «Когда».
Fix: line 2 `["Το 2018", "Τότε", "από το 1996", "χίλια εννιακόσια ενενήντα έξι"]`.

**13. e4-l16, line 3: `στο πάρκιγκ` is not marked.** The indeclinable type is shown only by το ασανσέρ; πάρκιγκ is named in the same paragraph of the rule.
Fix: line 3 `["Η είσοδος", "Η έξοδος", "στο πάρκιγκ"]`.

### BOUNDARY

**14. e3-l18: three of the four marks show the construction the rule calls secondary.** Line 1 «Από την Κυριακή [με πονάει το κεφάλι]. Και ο λαιμός μου [πονάει].»; line 11 «τα πόδια μου… το πρωί [πονάνε]»; line 12 «Τα πόδια και τα χέρια [πονάνε]». The focus says «με πονάει, με πονάνε»; a bare `πονάνε` under that line teaches nothing about με.
Fix: line 1 `["με πονάει το κεφάλι", "ο λαιμός μου πονάει"]` (the whole second pattern, so the two can be compared); lines 11 and 12 keep `πονάνε`. See also CONTENT 28.

**15. e4-l13, lines 4 and 10: the mark leaves out the word that is the rule.** «Λέμε «την [πρώτη Απριλίου]», όχι «στις μία»!»: the point is την. «[Την πρώτη] και στις [28 Οκτωβρίου]»: the point is στις.
Fix: line 4 `["25 Μαρτίου", "πρώτη Απριλίου", "την πρώτη Απριλίου"]` (the longer mark starts earlier and wins); line 10 `["Την πρώτη", "στις 28 Οκτωβρίου"]`.

**16. e3-l16, line 8: one mark catches two different things.** «Σε μεγάλο έχουμε μόνο [μαύρο]. Αλλά το [μαύρο] πάει με όλα». The second is the colour as a noun, «το μαύρο», as in line 9 `το μαύρο` and line 5 `Το μπλε`.
Fix: `["Στο μπλε", "μαύρο", "το μαύρο"]`.

**17. e3-l06: σε + place is marked twice and skipped fourteen times.** `στο αεροδρόμιο` (line 2) and `στη δουλειά` (line 9) are marked; «στο σπίτι του Γιώργου», «δουλεύει στο αεροδρόμιο», «πάει στο αεροδρόμιο», «φτάνεις στο αεροδρόμιο», «στη στάση», «στην ταβέρνα», «στη Ρωσία»… are not. σε + article is old (e1-l06); what is new is με + transport, σε = «через», από, για, μαζί του.
Fix: line 2 `["Με ταξί"]`; line 9 `["Με το αυτοκίνητο"]`.

**18. e1-l08, line 2: `Έχω έναν αδερφό` against `Έχει` and `Έχω` alone.** Fix: line 2 `["Έχω", "δύο αδερφές"]`.

**19. e1-l09, line 4: `θέλω το ψάρι` against `το κοτόπουλο`.** The rule is the article. Fix: line 4 `["το ψάρι"]`; and mark the contrast the rule names, line 5 `["τρώω ψάρι", "το κοτόπουλο"]`.

**20. e2-l16, lines 2 and 5: `Τι θα κάνεις` / `τι θα κάνεις`.** Every other mark is θα + verb. Fix: `["θα κάνεις"]` in line 2; `["Θα είναι", "θα κάνεις"]` in line 5.

**21. A word too many inside the mark** (four lines):
- e4-l07 line 5 `Εκεί έχει ψωμί` → `["έχει ψωμί"]`
- e4-l08 line 7 `είναι αρκετά` → `["Λίγα", "αρκετά"]`
- e3-l03 line 8 `Είναι κοντά` → `["κοντά"]` (line 3 has `μακριά` alone)
- e2-l12 line 3 `πολύ νέα` → `["ψηλός και μελαχρινός", "κοντή και ξανθιά", "νέα"]` (line 7 leaves πολύ out)

**22. e4-l06, line 2: `Αυτή εδώ`, `εκείνος εκεί πίσω`.** The pronouns are the rule, the adverbs are not. Fix: `["Αυτή", "εκείνος"]`. Line 3 «τι είναι αυτό» may get `["αυτό"]` (the rule quotes «Τι είναι αυτό;»).

**23. e4-l01 and e1-l05: the unit changes from line to line** (`Είμαι προγραμματιστής` / `είμαι σερβιτόρα` against `γυμνάστρια` alone; `Θέλω έναν καφέ` against `μία σαλάτα`). Harmless; for one unit: e4-l01 line 4 `["γυμναστής", "γυμνάστρια", "εδώ και έξι χρόνια"]` (the self-correction γυμναστής → γυμνάστρια is the rule in one line); e1-l05 leave.

### TOO MANY

**24. e1-l06: 19 highlighted stretches in 8 lines, two rules in one colour.** Keep each form once. New lists:
- line 0 `["μένεις"]`
- line 1 `["Μένω", "στη Λάρνακα", "σε ένα διαμέρισμα"]`
- line 2 `["δουλεύω"]`
- line 3 `["στο κέντρο"]`
- line 4 no mark
- line 5 `["δουλεύεις"]`
- line 6 `["σε μια τράπεζα"]`
- line 7 `["στον υπολογιστή"]`
19 → 9.

**25. e3-l07: 28 highlighted stretches; βρέχει four times, τον χειμώνα three times.** Keep every weather expression and every season or month once. New lists:
- line 0 `["βρέχει"]`
- line 1 `["τον χειμώνα"]`
- line 2 `["Τον Δεκέμβριο", "τον Ιανουάριο", "κάνει πολύ κρύο", "δεκαπέντε βαθμοί"]`
- line 3 `["έχει είκοσι βαθμούς κάτω από το μηδέν"]`
- line 5 `["έχει ήλιο"]`
- line 6 `["την άνοιξη", "ο καιρός είναι τέλειος"]`
- line 7 `["το καλοκαίρι", "Τον Ιούλιο"]`
- line 8 `["κάνει πολλή ζέστη"]`
- line 9 `["φυσάει"]`
- line 10 `["Το φθινόπωρο", "κάνει ζέστη", "κάνει κρύο"]`
- line 11 no mark
28 → 17. δεκαπέντε βαθμοί (nominative) and έχει είκοσι βαθμούς (accusative) both stay: that pair is a paragraph of the rule.

**26. e3-l17: 22 marks in 8 paragraphs.** Keep every full comparison with από, every -τερος form, the adverb and «λίγο πιο»; of the bare «πιο + adjective» keep one per gender. New lists:
- line 1 `["πιο μικρή από τη Λεμεσό", "πιο φτηνό από ένα διαμέρισμα", "πιο κοντά"]`
- line 2 `["καλύτερη", "καλύτερα"]`
- line 3 `["πιο μεγάλη", "πιο γρήγορο από το λεωφορείο"]`
- line 4 `["καλύτερος από τον καφέ"]`
- line 5 `["λίγο πιο ζεστή"]`
- line 6 no mark
- line 7 `["πιο ζεστός", "πιο φιλικοί"]`
- line 8 `["πιο δύσκολα από τα αγγλικά"]`
22 → 13.

Not too many, keep as they are: **e5-l01** (20), **e5-l06** (20), **e5-l08** (26), **e2-l06** (19), **e2-l16** (14). Every mark there is one short word or number, all are true instances, and a text where every verb is in the new tense should look like that. If e5-l08 must be thinned, drop ήταν in lines 8, 13 and 14 only.

### CONTENT (listed, no rewrite proposed now)

**27. e1-l09** «Артикль в винительном». The dialogue has only neuter objects (το ψάρι, το κοτόπουλο): the article does not change. No τον, no τη(ν), no τους / τις / τα. The rule's main line (ο κατάλογος → τον κατάλογο) has no instance.
**28. e3-l18** «με πονάει, με πονάνε». One «με πονάει» in 13 lines; «με πονάνε» (named in the focus line) never occurs; no σε / σας πονάει, though a doctor is speaking («Πού σας πονάει;» is in the table). The other three instances are «ο λαιμός μου πονάει» / «πονάνε».
**29. e1-l02** «Ты или вы». No «вы» form in the dialogue (γεια σας, πώς σας λένε, τι κάνετε): only one half of the contrast.
**30. e1-l08** «Множественное число: οι и τα; μου, σου; έχω». The only plural is αδερφές (twice). No τα plural, no masculine plural, no σου.
**31. e1-l04** «Род: ο, η, το». One definite article with a noun (ο κατάλογος); η and το with a noun never; the rest is ένα / μια.
**32. e1-l17** «Прилагательное — по роду». No masculine form; ten neuter forms and two feminine phrases in the last line.
**33. e3-l16** «Цвета: изменяемые и неизменяемые». Colours stand almost only as a bare neuter (μαύρο, το μπλε); one agreeing phrase (η άσπρη μπλούζα); the indeclinable μπλε never stands next to a noun (το μπλε μπουφάν, η μπλε μπλούζα).
**34. e3-l17** «πιο … από, -τερος». The -τερος half is only καλύτερος (three times); the title's μεγαλύτερο / μικρότερο do not occur.
**35. e3-l06** «Простые предлоги…; για μένα, με εσάς». No strong pronoun after a preposition; no χωρίς, no μέχρι, though the focus line names them. Focus fix: `"предлоги σε, από, με, για; на чём едешь: με το λεωφορείο"`.
**36. e5-l13** «…; полные εμένα, εσένα». No strong form in the dialogue. Focus fix: `"короткие местоимения в прошедшем: τον είδα, του είπα"`.

### MINOR

**37. The focus line: a second colon in 28 of 61 lines, a Greek capital in 6.**
«Новое в диалоге: род: ο, η, το», «Новое в диалоге: винительный падеж после θέλω: έναν καφέ…», «Новое в тексте: сравнение: πιο … από, -τερος». And `afterColon` lowers only a Cyrillic capital, so e4-l02 «Новое в диалоге: Μου αρέσει να…», e4-l06 «…: Αυτός, εκείνος…», e4-l07 «…: Υπάρχει, κάποιος…», e4-l08 «…: Πολύς, λίγος, αρκετός», e4-l11 «Новое в тексте: Που — «который»», e4-l12 «…: Όταν, αν, ότι, όμως» keep a capital in mid-sentence. In e4-l11 that matters: the rule is about lower-case, unstressed που.
Fix, one change for all: do not build a sentence. Show the lead as a caption and the rule's title as it is on its own line:
«Новое в диалоге» (caption) / «**Род: ο, η, το**» / «Правило — на следующем шаге. Эти формы выделены».
`afterColon` is then not needed, and titles need no override for punctuation. If the sentence form stays: lower the Greek capital too (but e4-l11 then needs `focus: "που — «который»"` anyway), and give overrides with a dash to the 28 titles.

**38. Two grammar steps are joined with « и ».** No written lesson has a text before two grammar steps, so it is untested. Titles contain «и» themselves («Глаголы группы A и σε + артикль»), so use «; ».

**39. e1-l02: `Με λένε Νίκο`, `Με λένε Άννα` under «ты или вы».** The step does teach «Με λένε + имя», but the line names another thing. Keep `Με λένε Νίκο` (it shows the lost -ς), drop `Με λένε Άννα`, and set `focus: "на «ты»: γεια σου, πώς σε λένε, τι κάνεις; Με λένε + имя"` (true to the dialogue, see 29).

**40. e1-l12, line 10: `γιατί` = «потому что» is marked under «вопросительные слова».** The rule's last paragraph covers it, and `Επειδή` in line 5 is marked for the same reason. Acceptable; drop the line 10 mark if the line is to mean question words only.

**41. e3-l02, line 1: `19 Δεκεμβρίου`** is a genitive singular in the genitive plural lesson. The step explains the date, so it may stay.

**42. e1-l16, line 4:** «με τα βιβλία και τα τετράδιά σου» is an accusative plural after με, not marked. The rule is about the object of a verb; leave.

**43. e5-l11:** `Δεν έβαλες` / `Δεν έβαλα` are marked, the other plain negatives (δεν μπήκα, δεν μαγείρεψα, δεν το διάβασα) are not. Justified: the pair is the rule's «question and answer repeat the verb» with the augment kept. No change.

**44. `focus.ts` and the validator.**
- `markAt`: a digit is not a `LETTER`, so `5 Φεβρουαρίου` would match inside «15 Φεβρουαρίου». No such mark today. Add `\p{N}` to the class.
- `markSegments`: a mark that overlaps an earlier one is dropped silently (`if (r.start < pos) continue`). The validator should warn when a mark of a line produces no segment.
- Every occurrence in the line is marked. It bit twice (findings 15, 16). The validator could warn when a mark occurs more than once in its line, so the author decides.
- Matching is case-sensitive and the validator rejects a mark that does not match: correct. Punctuation and elision (γι' αυτό, «…», the Greek question mark) are handled: none is a letter.
- `textFocus` takes every later grammar step, so two texts before one rule both get the line: correct.

**45. The practice wording** «Повторяем в тексте: всё главное из уроков 1–9. Итог — на следующем шаге» (e1-l10, the only case) reads well and is true.

## 3. The seven `focus` overrides

| Lesson | Focus | Verdict |
|---|---|---|
| e1-l05 | винительный падеж после θέλω: έναν καφέ, τον λογαριασμό | accurate |
| e1-l10 | всё главное из уроков 1–9 | accurate |
| e1-l16 | винительный падеж во множественном числе: τους φίλους, τις κάρτες, τα κλειδιά | accurate; all three are in the dialogue |
| e2-l13 | предлоги места: πάνω σε, κάτω από, μέσα σε, δίπλα σε, μπροστά σε, πίσω από | accurate; all six are in the text |
| e2-l17 | как пригласить, согласиться и отказаться | accurate |
| e3-l03 | как объяснить дорогу: ευθεία, δεξιά, απέναντι από, κοντά σε | accurate |
| e3-l06 | предлоги σε, από, με, για, χωρίς, μέχρι; με το λεωφορείο | true of the rule, not of the text (35) |

New overrides proposed: e4-l16, e4-l17 (finding 2), e1-l02 (39), e3-l06 (35), e5-l13 (36).

## 4. Lessons with a thin text

e1-l02, e1-l04, e1-l08, **e1-l09**, e1-l17, e3-l06, e3-l16, e3-l17, **e3-l18**, e5-l13 (findings 27–36). Dialogue and reading lines are safe to edit (progress is positional only for exercises), so these can be fixed later by changing lines in place.

## 5. Clean lessons

No finding: e1-l03, e1-l13, e1-l18, e2-l01, e2-l02, e2-l03, e2-l06, e2-l07, e2-l08, e2-l11, e2-l13, e2-l17, e2-l18, e3-l01, e3-l08, e3-l12, e3-l13, e4-l03, e4-l11, e4-l12, e5-l01, e5-l02, e5-l06, e5-l08, e5-l12, e5-l16, e5-l18.
e1-l10 (practice) has no marks, as intended.
Only a MINOR note: e1-l05, e1-l12, e1-l16, e3-l02, e5-l11.

## 6. Counts

| Kind | Findings | Marks affected |
|---|---|---|
| ERROR | 3 (two false focus lines, one wrong mark) | 1 wrong; in e4-l17 4 to drop and 3 to add |
| MISSED | 10 | 18 to add |
| BOUNDARY | 10 | 18 to reshape (2 of them dropped) |
| TOO MANY | 3 | 30 to drop (10 + 11 + 9) |
| CONTENT | 10 lessons | none |
| MINOR | 9 | 1 to drop (e1-l02), the rest optional |

About 75 of 670 marks change. None of the changes touches an exercise, a step index or a lesson id.

## What was applied

Every finding was checked against the lesson's full text and its grammar step before applying. Only `mark` and `focus` fields changed in the lesson files: after stripping them, each epoch file is byte-identical to its state before the feature. Marks: 670 → 658 (e1 107 → 104, e2 133 → 133, e3 144 → 122, e4 129 → 137, e5 157 → 162); marked lines 429 → 433.

ERROR
- 1 e4-l17: applied as proposed (marks only on ξεκινάμε, απαντάτε, the three μην prohibitions, Προσπαθείτε, and the first persons προσπαθώ, ξεκινάω, Ξεκινάμε); `focus: "Настоящее время всех типов глаголов и запрет с μην"`.
- 2 e4-l16: applied with the code change: a grammar step with `pin: true` makes the lead «Собираем вместе в диалоге / в тексте» and the pointer «Сводка — на следующем шаге» (`textFocus`, when every rule after the text is pinned). `focus: "Все типы существительных: το δέμα — τα δέματα, η είσοδος, το ασανσέρ"`. e3-l06 and e5-l13 get the same lead.
- 3 e3-l11: applied, `Πάρε το` unmarked.

MISSED
- 4 e5-l07 ξέχασε, γέλασαν: applied (both are in the rule's second table).
- 5 e5-l03 πέρασα: applied.
- 6 e4-l13 the three dates: applied.
- 7 e4-l02 να κολυμπάω, να χορεύω: applied.
- 8 e1-l17 predicate adjectives: applied.
- 9 e1-l07 Δεν πειράζει: applied.
- 10 e1-l11 phone number: applied as one mark.
- 11 e3-l03 Αριστερά: applied.
- 12 e5-l17 Τότε: applied (a row of the rule's table «Когда»).
- 13 e4-l16 στο πάρκιγκ: applied.

BOUNDARY
- 14 e3-l18: applied (`με πονάει το κεφάλι`, `ο λαιμός μου πονάει`).
- 15 e4-l13 lines 4, 10: applied; `την πρώτη Απριλίου` wins over `πρώτη Απριλίου` inside it.
- 16 e3-l16 line 8: applied (`το μαύρο` added).
- 17 e3-l06: applied (σε + place unmarked in lines 2, 9).
- 18 e1-l08: applied (`Έχω`, `δύο αδερφές`).
- 19 e1-l09: applied (`το ψάρι`; line 5 `τρώω ψάρι`, `το κοτόπουλο`: the contrast the rule names).
- 20 e2-l16: applied (`θα κάνεις`).
- 21 a word too many: applied in all four lines.
- 22 e4-l06: applied, including the optional `αυτό` in line 3 (the rule quotes «Τι είναι αυτό;»).
- 23 e4-l01: applied (`γυμναστής`, `γυμνάστρια`, `εδώ και έξι χρόνια`); e1-l05 left, as proposed.

TOO MANY
- 24 e1-l06: applied, 19 → 9.
- 25 e3-l07: applied, 28 → 17.
- 26 e3-l17: applied, 22 → 13.
- e5-l01, e5-l06, e5-l08, e2-l06, e2-l16 kept, as the review says.

CONTENT (27–36)
- Not rewritten. Recorded in `CLAUDE.md`, open item «Texts that barely show their rule», with the lesson ids and what each text lacks.
- 35 e3-l06: `focus: "Предлоги σε, από, με, για; на чём едешь: με το λεωφορείο"` (χωρίς, μέχρι and the strong pronouns are not in the text).
- 36 e5-l13: `focus: "Короткие местоимения в прошедшем: τον είδα, του είπα"`.

MINOR
- 37 focus line: applied as a layout, not a sentence. A small caption «Новое в диалоге» / «Новое в тексте» (practice: «Повторяем…», summary: «Собираем вместе…»), the rule's title unchanged on its own line (or the `focus`), then «Правило — на следующем шаге. Эти формы выделены» with the sample highlight, and the «Правило» button. `afterColon` is removed. The existing `focus` overrides now start with a capital, and the validator warns on a lower-case one.
- 38 two grammar steps: each name goes on its own line (no joining word); still untested in the data, as no lesson has that shape.
- 39 e1-l02: applied (`Με λένε Άννα` unmarked; `focus: "На «ты»: γεια σου, πώς σε λένε, τι κάνεις; Με λένε + имя"`).
- 40 e1-l12 `γιατί` = «потому что»: skipped; the rule's last paragraph teaches it, and `Επειδή` is marked for the same reason.
- 41 e3-l02 `19 Δεκεμβρίου`, 42 e1-l16, 43 e5-l11: no change, as the review says.
- 44 `focus.ts` and the validator: applied.
  - `markAt` counts digits as word characters (`\p{N}`): `5 Φεβρουαρίου` no longer matches inside «15 Φεβρουαρίου».
  - `markRanges` (shared by the screen and the validator) gives every occurrence and the shown ones. The validator warns when a mark is not shown at all because an earlier mark overlaps it, and when one occurrence half-overlaps another mark. An occurrence inside a longer mark is covered on purpose and is not reported.
  - Repeated marks: a warning on every repeat fired 7 times, all the same form used twice (έψαξα, είπε, ήταν, είχε, Γεννήθηκα, γυμνάστρια): noise. So the warning fires only when the uncovered occurrences differ in role: one stands right after an article (or an article merged with σε, or a clitic that looks the same) and another does not. That is the shape of both cases the review found (μόνο μαύρο / το μαύρο, πρώτη Απριλίου / την πρώτη Απριλίου), and the check flags both on the old data. On the new data it fired once: e5-l06 «Ο Γιώργος είπε … Το είπε», resolved by adding the mark `Το είπε`: the clitic and the aorist together, which the rule covers («С местоимением: μου είπε»). Now no mark warning fires.
- 45 practice wording: unchanged.

`docs/LESSON_PROMPT.md` (marks and focus rules), `README.md` (the focus line) and the `pin` / `focus` comments in `src/program/types.ts` describe the new layout.
