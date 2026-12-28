# Epoch 1 (A1.1): grammar taught before typed

Scope: `src/program/epoch1.ts` as it stands today, lessons e1-l01 … e1-l20: 361 exercises in 24 practice steps, plus the hints and models of the `write` steps, the requirements of the two essays and the goals of the 20 role-plays. One question only: can every answer the learner must produce be built from (R) a rule of a `grammar` step of this or an earlier lesson, or (P) a ready phrase given to learn whole (a word, its example, a phrase table)? Section 1 opens the course, so «earlier» means earlier lessons of this section. Rules that first appear in later sections were located by grep over `epoch2.ts` … `epoch5.ts`.

Not checked here: vocabulary (another check), difficulty, style, the answer checker. Nothing under `src/` or `scripts/` was changed. Every fix below changes a block or an exercise in place or appends at the end of a step; no lesson, step or exercise is inserted, deleted or moved.

Indexes are 0-based as in the data: `[3.5]` is step 3, exercise 5.

## Verdict

- **The section is mostly honest: 12 of 20 lessons are clean and 345 of 361 exercises pass (16 exercises and one grammar block are findings).** From e1-l04 on, each core lesson drills the rule it has just tabled; l11, l12, l16, l17 and l18 are exactly what the owner's rule asks for.
- **e1-l03 is the one lesson that drills grammar it does not teach** (the owner's finding, confirmed): 4 of its 15 exercises train the choice τη / την, and a fifth needs «η Κύπρος → από την Κύπρο».
- **The other 11 findings come from three rules that section 1 uses and never states:**
  1. **A preposition takes the «кого? что?» form.** «После με — винительный» appears only in the `explain` of two `spot` items (l13, l14), that is, after the learner has answered. The rule is first written in e3-l06 («Простые предлоги: σε, από, με, για, χωρίς, μέχρι»).
  2. **τη / την (στη / στην).** The only statement of the ν rule in sections 1–5 for the article is the block in e1-l03, the lesson that cannot practise it. e1-l09 prints «τη(ν)» in its table and says nothing about when. Seven later answers depend on it (l09, l13, l18, l20).
  3. **A person's name takes the article** (η Άννα, με τον Πάβελ, τη φίλη μου την Ελένη). No grammar step of sections 1–5 says so; the learner has to produce it in l13, l14 and l20.
- The rest are four single slips where a form is asked one lesson (or twelve) before its rule: τρία νερά (l05, rule in l11), plural after δύο (l08, rule in l11), νόστιμο by gender (l09, rule in l17), στη Λεμεσό (l06, l10: a feminine word in -ος never explained).
- All of it is fixed with eight changed or added grammar blocks, five exercises changed in place and four appended. Nothing needs a new lesson.

## Findings by lesson

| Lesson | Exercises | UNTAUGHT | DIALOGUE-ONLY | THIN | LATER-RULE-NOTE |
|---|---|---|---|---|---|
| e1-l01 | 16 | – | – | – | – |
| e1-l02 | 16 | – | – | – | – |
| e1-l03 | 15 | 4 | – | 1 | 1 |
| e1-l04 | 13 | – | – | – | – |
| e1-l05 | 16 | – | 1 | – | – |
| e1-l06 | 17 | – | 1 | – | – |
| e1-l07 | 14 | – | – | – | – |
| e1-l08 | 17 | 1 | – | – | – |
| e1-l09 | 15 | 1 | – | 1 | – |
| e1-l10 | 28 | – | 1 | 1 | – |
| e1-l11 | 20 | – | – | – | – |
| e1-l12 | 19 | – | – | – | – |
| e1-l13 | 18 | – | 1 | 2 | – |
| e1-l14 | 21 | – | 1 | – | – |
| e1-l15 | 8 | – | – | – | – |
| e1-l16 | 16 | – | – | – | – |
| e1-l17 | 17 | – | – | – | – |
| e1-l18 | 18 | – | – | – | – |
| e1-l19 | 21 | – | – | – | – |
| e1-l20 | 36 | – | – | – | – |
| **Total** | **361** | **6** | **5** | **5** | **1** |

17 findings in 8 lessons.

## Findings

### e1-l03 «Είμαι από τη Ρωσία» (grammar step: «είμαι — быть»)

The lesson teaches είμαι and the personal pronouns. Its grammar step also carries three lines about the article after από: «Страна — с артиклем», «τη или την: ν пишем перед…», «η Κύπρος — женский род, хоть и на -ος». The accusative is first named in e1-l05 («Хочу что? — винительный падеж»), its article in e1-l09 («Артикль в винительном: кого? что?»), σε + article in e1-l06.

**1. `[3.5]` gap — UNTAUGHT**
- As written: `Εμείς είμαστε από ___ Ελλάδα. Και εσείς;` → `την`, hint «τη или την?»
- Not taught: the accusative article of the feminine and its ν. The learner has not met the nominative η as an article yet (e1-l04).
- Fix (b), in place:
  `{ kind: "gap", prompt: "___ είμαστε από την Ελλάδα. Και εσείς; — мы", answer: "Εμείς", hint: "кто? — форма είμαστε" }`

**2. `[3.6]` gap — UNTAUGHT**
- As written: `Είμαι από ___ Ρωσία.` → `τη`, hint «τη или την?»
- Same form as in finding 1.
- Fix (b), in place:
  `{ kind: "gap", prompt: "Είμαι από τη Ρωσία. Και ___; Από πού είσαι; — ты", answer: "εσύ", hint: "ты" }`

**3. `[3.12]` spot — UNTAUGHT**
- As written: `Είμαι από [τη Ελλάδα].` → `Είμαι από την Ελλάδα.`, explain «Перед гласной пишем την»
- Same form.
- Fix (b), in place:
  `{ kind: "spot", el: "Εμείς [είναι] από την Ελλάδα.", fix: "Εμείς είμαστε από την Ελλάδα.", ru: "Мы из Греции.", explain: "εμείς — είμαστε; είναι — это «он, она» и «они»" }`

**4. `[3.11]` build — UNTAUGHT (the distractor)**
- As written: «Мы из Греции.» → `Είμαστε από την Ελλάδα.`, `extra: ["είναι", "τη"]`
- The phrase itself is fine as a ready phrase; the tile `τη` turns the task into the τη / την choice.
- Fix, in place: `extra: ["είναι", "είστε"]`.

**5. `[3.9]` translate — THIN**
- As written: «Она с Кипра.» → `Είναι από την Κύπρο.`
- Needs: η Κύπρος → την Κύπρο (the word loses -ς, the article changes). Cover today: the one line «η Κύπρος — женский род, хоть и на -ος: από την Κύπρο, στην Κύπρο».
- Rule first taught: e1-l05 (a masculine-type word loses -ς), e1-l09 (την).
- Fix (a): the phrase goes into the table below; the exercise stays.

**6. Grammar block «τη или την: ν пишем перед гласной и перед κ, π, τ, μπ, ντ, γκ, τσ, τζ, ξ, ψ…» — LATER-RULE-NOTE**
- The lesson cannot practise it honestly: the learner does not know the article yet. But this block is today the rule's only home in the course (see e1-l09 below).
- Fix (c): shorten it here to a reading note with `aside: true`, and move the full rule to e1-l09 (finding 11).

**Grammar step of e1-l03 after the fix.** Keep the table of είμαι, «Местоимение часто опускают…» and the example. Replace the three blocks «Страна — с артиклем…», «τη или την…», «η Κύπρος…» with:

```ts
{
  kind: "table",
  head: ["Готовые фразы: выучи целиком", "По-русски"],
  rows: [
    ["από τη Ρωσία", "из России"],
    ["από την Ελλάδα", "из Греции"],
    ["από την Κύπρο", "с Кипра"],
    ["από εδώ", "отсюда, здешний"],
    ["στην Κύπρο", "на Кипре"],
    ["στη Λάρνακα", "в Ларнаке"],
  ],
},
{ kind: "p", text: "Страна и город — с артиклем, и после από и σε у артикля и у слова особая форма: η Κύπρος → από την Κύπρο. Пока учи эти фразы целиком. Почему так — в правилах «Хочу что? — винительный падеж» и «Артикль в винительном: кого? что?», а στη / στην — в правиле «σε + артикль»" },
{ kind: "p", text: "В одних фразах τη, в других την: это один и тот же артикль. Когда пишут ν — в правиле «Артикль в винительном: кого? что?»", aside: true },
```

With the table, the remaining producers are covered as ready phrases: `[3.8]` «Είμαι από τη Ρωσία.», `[3.9]`, `[3.11]`, the write model «Τώρα είμαι εδώ, στην Κύπρο» and the role-play goal «Είναι από την Κύπρο;».

### e1-l05 «Ένας καφές, παρακαλώ» (grammar step: «Хочу что? — винительный падеж»)

**7. `[3.12]` gap — DIALOGUE-ONLY**
- As written: `Θέλουμε ___ νερά, παρακαλώ. — три` → `τρία`, hint «3: средний род»
- Not taught: that τρεις / τρία is chosen by gender. The word card gives both forms with no word on which is which; «τρία νερά» is only in the dialogue.
- Rule first taught: e1-l11, «Числа и возраст» («1, 3 и 4 меняются по роду…»).
- Fix (a): append to the grammar step of e1-l05:
  `{ kind: "p", text: "δύο не меняется. «Три» — τρεις для мужского и женского рода, τρία для среднего: τρία νερά, τρία τσάγια. Все числа — в правиле «Числа и возраст»", aside: true }`

### e1-l06 «Μένω στη Λάρνακα» (grammar step: «Глаголы группы A и σε + артикль»)

**8. `[3.14]` spot — DIALOGUE-ONLY**
- As written: `Μένουμε [σε] Λεμεσό.` → `Μένουμε στη Λεμεσό.`, explain «Город — с артиклем: σε + τη = στη»
- Not taught: η Λεμεσός is feminine although it ends in -ος and loses -ς. «στη Λεμεσό» stands only in the dialogue and in the prompts of `[3.1]`, `[3.15]`, `[3.16]`. The same phrase must be typed in e1-l10 `[2.1]` (finding 13) and is a role-play goal here.
- Rule: nowhere as a rule in sections 1–5; e1-l03 explains only η Κύπρος.
- Fix (a): append to the grammar step of e1-l06:
  `{ kind: "p", text: "η Λεμεσός — женский род, хоть и на -ος, как η Κύπρος: στη Λεμεσό — в Лимасоле, στην Κύπρο — на Кипре. Выучи целиком" }`

### e1-l08 «Η οικογένειά μου» (grammar step: «Множественное число: οι и τα; μου, σου; έχω»)

**9. `[3.12]` spot — UNTAUGHT (minor)**
- As written: `Έχω δύο [παιδί].` → `Έχω δύο παιδιά.`, explain «После δύο — множественное число»
- Not taught: that a number takes the plural. It is not obvious to a Russian speaker («два ребёнка» is a singular form); the lesson shows it only in the reading («δύο αδερφές»), and the hints of `[3.1]`, `[3.2]`, `[3.13]`, `[3.14]` supply «мн. ч.» each time. In the spot item nothing does.
- Rule first taught: e1-l11, «Числа и возраст» («После любого числа, кроме 1, — множественное число»).
- Fix: append to the grammar step of e1-l08:
  `{ kind: "p", text: "После δύο, τρία… — множественное число: δύο αδερφές, δύο παιδιά (по-русски «два ребёнка», по-гречески — «два дети»)" }`

### e1-l09 «Στην ταβέρνα» (grammar step: «Артикль в винительном: кого? что?»)

**10. `[3.5]` gap — UNTAUGHT (minor)**
- As written: `Το φαγητό είναι ___.` → `νόστιμο`, hint «вкусный: средний род»
- Not taught: an adjective takes the gender of its noun. The word card lists three forms; nothing says how to choose.
- Rule first taught: e1-l17, «Прилагательное — по роду существительного».
- Fix (a): append to the grammar step of e1-l09:
  `{ kind: "p", text: "νόστιμος, νόστιμη, νόστιμο — три формы по роду слова: το ψάρι είναι νόστιμο, η σαλάτα είναι νόστιμη. О еде чаще всего говорят Είναι πολύ νόστιμο! — выучи целиком. Правило — «Прилагательное — по роду существительного»", aside: true }`
  The exercise can stay as it is.

**11. Table row «кого? что? (ед.) | τον | τη(ν) | το» — THIN**
- `[3.1]` `Θέλουμε ___ σαλάτα με το τυρί, παρακαλώ.` → `τη` asks for the choice τη / την. The table prints «τη(ν)» without a word on the ν. Today the rule exists only in e1-l03; after finding 6 it has no home at all. The same choice is needed later in e1-l13 `[3.15]` (την κόρη), e1-l18 `[3.9]` and e1-l19 `[1.13]` (στη θάλασσα), e1-l20 `[4.2]` (στη Λευκωσία) and `[4.21]` (την Ελένη).
- Fix: this lesson is where the rule belongs. Append to the grammar step of e1-l09:
  `{ kind: "p", text: "τη или την: ν пишем перед гласной и перед κ, π, τ, μπ, ντ, γκ, τσ, τζ, ξ, ψ (την Ελλάδα, την Κύπρο, την ταβέρνα), иначе τη (τη σαλάτα, τη Ρωσία). То же у στη / στην: στην Αθήνα, στη Λάρνακα" }`
  and append at the END of practice step 3 (new indexes 15–17):
  - `{ kind: "gap", prompt: "Αγαπάω ___ οικογένειά μου.", answer: "την", hint: "τη или την? — перед гласной" }`
  - `{ kind: "gap", prompt: "Αγαπάω ___ μαμά μου.", answer: "τη", hint: "τη или την? — перед μ" }`
  - `{ kind: "spot", el: "Αγαπάω [τη κόρη] μου.", fix: "Αγαπάω την κόρη μου.", ru: "Я люблю свою дочь.", explain: "Перед κ пишем την" }`

**The preposition rule also belongs here** (findings 12, 14, 15, 17). Append to the same grammar step:
`{ kind: "p", text: "После με, από и σε слово стоит в той же форме «кого? что?»: με τον φίλο, με τη Μαρία, από την Ελλάδα, στη Λάρνακα. Без артикля — как раньше: καφές με γάλα" }`
The full rule with για, χωρίς, μέχρι and the strong pronouns stays in e3-l06.

### e1-l10 «Επανάληψη: αυτός είμαι εγώ»

**12. `[2.6]` gap — THIN**
- As written: `Το βράδυ τρώω με ___ φίλους μου.` → `τους`, hint «с друзьями (кого? мн.)»
- The form τους is in the table of e1-l09. That με asks for it is said nowhere; the hint and the reading («με τους φίλους μου») carry the item.
- Rule first taught: e3-l06, «Простые предлоги…».
- Fix: covered by the block appended to e1-l09. Add the row `["после με, από, σε", "με τους φίλους μου, από την Κύπρο"]` to the summary table of e1-l10.

**13. `[2.1]` translate — DIALOGUE-ONLY**
- As written: «Я живу в Ларнаке, но работаю в Лимасоле.» → `Μένω στη Λάρνακα, αλλά δουλεύω στη Λεμεσό.`
- Not taught: στη Λεμεσό (see finding 8).
- Fix: covered by the block appended to e1-l06.

### e1-l13 «Ο φίλος μου κι εγώ» (grammar step: «Мой, твой, его, наш, их»)

**14. `[3.15]` spot — THIN**
- As written: `Η Μαρία πάει στη θάλασσα με [η κόρη] της.` → `… με την κόρη της.`, explain «После με — винительный: την κόρη»
- The rule is stated only in this `explain`. In the grammar step it is visible in two examples inside the paragraph about «свой» (με τον φίλο μου, με τη γυναίκα του).
- Rule first taught: e3-l06.
- Fix: the block appended to e1-l09, and one reminder appended to the grammar step of e1-l13:
  `{ kind: "p", text: "После με — форма «кого? что?»: με τον φίλο μου, με την κόρη της, με τους φίλους μας" }`

**15. `[3.17]` translate — THIN**
- As written: «Анна живёт со своим сыном.» → `Η Άννα μένει με τον γιο της.`
- Same gap as finding 14: με + τον γιο has to be built by analogy with one example.
- Fix: as in finding 14.

**16. `[3.7]` translate — DIALOGUE-ONLY**
- As written: «Это моя подруга Анна.» → `Είναι η φίλη μου η Άννα.`; all six accepted variants have «η Άννα»
- Not taught: a person's name takes the article. «η φίλη μου η Άννα» stands in the reading of this lesson; no grammar step of sections 1–5 states the rule (e1-l02 shows only «ο Νίκος → Με λένε Νίκο», e3-l01 only «Имена тоже склоняются»).
- Fix: append to the grammar step of e1-l13:
  `{ kind: "p", text: "Имя человека — тоже с артиклем: ο Νίκος, η Άννα; η φίλη μου η Άννα — моя подруга Анна; με τον Πάβελ — с Павлом. Без артикля — когда обращаешься (Γεια σου, Νίκο!) и после Με λένε" }`
  It also covers e1-l14 `[3.6]` and e1-l20 `[4.21]` (`Μένω με τη φίλη μου ___ Ελένη.` → `την`, which today is carried by its hint alone).

### e1-l14 «Πρακτική: διαβάζω και ακούω»

**17. `[3.6]` spot — DIALOGUE-ONLY**
- As written: `Είμαι στην καφετέρια με [ο Πάβελ].` → `… με τον Πάβελ.`, explain «После με — винительный: τον Πάβελ»
- Needs two untaught things: με + «кого? что?» and the article before a name. The phrase is verbatim in the dialogue of the same lesson and in `[3.4]` (dictation).
- Rule first taught: e3-l06 (prepositions); the article with names nowhere in sections 1–5.
- Fix: covered by the blocks appended to e1-l09 and e1-l13. No change in this lesson.

## Checked and found honest (so that nobody re-opens them)

- e1-l02 `[3.12]` `Με λένε [Νίκος]`: the lesson says «Мужские имена здесь теряют -ς» for exactly this phrase.
- e1-l05 `[3.6]` «Έναν καφέ με γάλα, παρακαλώ» without θέλω: table plus the dialogue's «Τον λογαριασμό, παρακαλώ»; the nominative is accepted too.
- e1-l06 `[3.4]` – `[3.11]`: every answer (στη Λάρνακα, στο κέντρο, σε ένα διαμέρισμα) is verbatim in the two rule lines; the hints name the article.
- e1-l09 `[3.3]`, `[3.14]`, e1-l12 `[3.9]`, e1-l20 `[4.19]` (τρώμε, τρώτε, τρως, τρώει): the paradigm is in e1-l09's grammar step. It is an `aside` block, so the lesson shows it and the «Грамматика» tab does not.
- πάω: e1-l12 gives the word with no paradigm, but no exercise before e1-l18 asks to type a form of it (only dictations and contexts). e1-l18 tables it.
- e1-l17 `[3.6]` `έναν μεγάλο καφέ`: one line in the rule, but exactly that line.
- e1-l19 `[1.12]` «με τη γυναίκα του και τα παιδιά του»: «με τη γυναίκα του» is verbatim in the grammar step of e1-l13.
- Write models, essay requirements and role-play goals: where they demand a form, they print the phrase itself (Γεια σου, Νίκο!; Ο Πάβελ είμαι; 0 — μηδέν; για φαγητό / για καφέ).

## Clean lessons

e1-l01, l02, l04, l07, l11, l12, l15, l16, l17, l18, l19, l20.

## Patterns worth a rule in the generation guide

1. **A rule stated in `explain` is not taught.** `explain` is read after the answer. If a `spot` or `gap` needs «После με — винительный», the sentence must already be in a grammar block of this or an earlier lesson. A check for the reviewer: every `explain` must be traceable to a grammar block.
2. **A hint that names the form («ср. р.», «вин. мн.», «τη или την?») hides a missing rule.** When the hint has to dictate gender or case because no rule lets the learner decide, the exercise is ahead of the grammar (τρία, νόστιμο, την Ελένη).
3. **Each rule needs one home lesson that can practise it.** The ν rule was placed in the first lesson that happened to show the form (l03) and never repeated where the article is taught (l09), although the l09 table prints «τη(ν)». When a form shows up early, give it as a ready phrase with a pointer, and state the rule in the lesson of its topic.
4. **Phrases with a preposition, a country, a city or a person's name are ready phrases until the accusative lesson.** από τη Ρωσία, στην Κύπρο, στη Λεμεσό, με τον Πάβελ: put them in a «Готовые фразы: выучи целиком» table, never in a gap that asks for the article.
5. **Feminine words in -ος (η Κύπρος, η Λεμεσός, later η οδός, η έξοδος) need a line each time one must be typed.** A dialogue line does not teach them.
6. **A word card with several forms («τρεις, τρία», «νόστιμος, -η, -ο») is not a rule for choosing between them.** Before the lesson on numbers or adjectives, ask only for the form given as a phrase.
7. **Build tiles count as drilling.** A distractor that differs from the answer only by an untaught form (`τη` against `την`) makes a ready phrase into a grammar task; distractors should come from the lesson's own topic.

## What was applied

Applied on 2026-12-28 in `src/program/epoch1.ts` (no lesson, step or exercise inserted, deleted or moved; four exercises replaced in place, three appended).

1. `e1-l03 [3.5]`: **applied as proposed**, replaced in place: `Εμείς είμαστε από ___ Ελλάδα. Και εσείς;` → `___ είμαστε από την Ελλάδα. Και εσείς; — мы` (answer `Εμείς`; hint worded «кто? — по форме είμαστε»).
2. `e1-l03 [3.6]`: **applied as proposed**, replaced in place: `Είμαι από ___ Ρωσία.` → `Είμαι από τη Ρωσία. Και ___; Από πού είσαι; — ты` (answer `εσύ`; hint «местоимение», since the prompt already says «ты»).
3. `e1-l03 [3.12]`: **applied as proposed**, spot replaced in place: `Είμαι από [τη Ελλάδα].` → `Εμείς [είναι] από την Ελλάδα.`
4. `e1-l03 [3.11]`: **applied as proposed**, `extra` → `["είναι", "είστε"]`.
5. `e1-l03 [3.9]`: **applied as proposed** (covered by the phrase table; exercise unchanged).
6. τη / την block of e1-l03: **applied, with one change**: the three blocks were replaced by the «Готовые фразы: выучи целиком» table (six phrases) and two pointer paragraphs, but **all three are `aside: true`**, not only the last one. The step's topic is «present»; a phrase table about the accusative does not belong on that page. The pointer names the rule titles as they are: «Хочу что? — винительный падеж», «Артикль в винительном: кого? что?», «Глаголы группы A и σε + артикль». The rule card of the step is unchanged (the είμαι table).
7. `e1-l05 [3.12]` τρία νερά: **applied as proposed** (aside paragraph appended to the grammar step).
8. `e1-l06` Λεμεσός: **applied differently**: the paragraph now states the rule for all -ος feminines in words that match e3-l01 and the new e3-l03 line: «η Λεμεσός — женский род, хоть и на -ος, как η Κύπρος. Такие слова изменяются как мужские: после σε и από -ς уходит (στη Λεμεσό, στην Κύπρο, από τη Λεμεσό), а артикль остаётся женским. Выучи целиком: Μένω στη Λεμεσό». It is `aside: true` because the step's topic is «present»; the rule is on the tab already in «Коротко» of «Артикль», «Винительный», «Родительный» and in the e4-l16 summary step.
9. `e1-l08 [3.12]`: **applied as proposed** (paragraph «После δύο и любого числа, кроме 1, — множественное число…»).
10. `e1-l09 [3.5]` νόστιμο: **applied as proposed** (aside paragraph).
11. `e1-l09` τη / την: **applied as proposed**: the rule paragraph is appended (marked `card: true`, so the practice card now shows it next to the table), and three exercises appended at the end of step 3, new indexes 15–17: gap `Αγαπάω ___ οικογένειά μου.` → `την`, gap `Αγαπάω ___ μαμά μου.` → `τη`, spot `Αγαπάω [τη κόρη] μου.` The preposition paragraph is appended too, reworded with the Russian contrast: «После σε, από и με слово стоит в той же форме «кого? что?», хотя по-русски падежи разные: στη Λάρνακα — в Ларнаке, από την Ελλάδα — из Греции, με τον φίλο — с другом. Без артикля — как раньше: καφές με γάλα». e2-l11 (adds για) and e3-l06 (the full pinned treatment) read as its continuation; no change was needed there.
12. `e1-l10 [2.6]`: **applied as proposed** (row `после σε, από, με` in the summary table).
13. `e1-l10 [2.1]`: covered by finding 8.
14. `e1-l13 [3.15]`: **applied**, the reminder paragraph is `aside: true` (topic «pronouns») and `card: true`, so the practice card shows it.
15. `e1-l13 [3.17]`: covered by 14.
16. `e1-l13 [3.7]` names with the article: **applied as proposed**, as an `aside` (the «Артикль» page's «Коротко» already has the row «имена людей»).
17. `e1-l14 [3.6]`: no change, covered by 11, 14 and 16.

`src/grammar/summaries.ts` already stated the τη / την rule, names with the article and preposition + accusative; it was not changed for this section.
