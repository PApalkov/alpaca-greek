# Epoch 3 (A1.3, «Στην πόλη»): grammar taught before typed

Auditor role: senior teacher of Modern Greek to Russian-speaking adults, Ελληνομάθεια A1–A2 examiner.
Scope: `src/program/epoch3.ts`, lessons e3-l01 … e3-l20, every practice exercise, the hints and models of `write`, the requirements of `essay` and the goals of `speak`. "Earlier" is every `grammar` step, word, extra word and deck example of sections 1 and 2 plus the earlier lessons of section 3.
One question only: can every answer the learner must produce be built from (R) a rule explained in a grammar step of this or an earlier lesson, or (P) a ready phrase given to learn whole?

Locations are `lNN s[n] ex[n]` (0-based step and exercise, as in the data; `b[n]` is a block of a grammar step). Dictations (`listen`) and comprehension (`choose`) were read but are not production. Nothing under `src/` or `scripts/` was changed.

## Verdict

1. **Section 3 keeps the rule.** Of 391 exercises (288 of them produce a form: gap, translate, build, spot), 2 rest on the lesson's reading alone and 5 more share one thinly explained rule; the other 281 are covered by a rule or a taught phrase. No exercise drills grammar whose rule comes nowhere before it and has no cover at all.
2. **Three findings, all small:** two answers in the task lesson e3-l05 rest only on the lesson's reading (`με το αυτοκίνητο` one lesson before the rule; `Πάρε με τηλέφωνο!`, whose pronoun order is taught nowhere in sections 1–5), and the accusative of feminine nouns in -ος (`την οδό`, `τη Λεμεσό`) is typed in three lessons on the strength of example lines only.
3. The reason it is clean: the section already uses the decided pattern. e3-l08 has a «Готовые фразы» table with «её правила — в разделе 6. Выучи фразы целиком»; e3-l16 gives `Μπορώ να το δοκιμάσω;` as a ready phrase and never asks to type it; e3-l17 leaves the superlative as a one-line pointer to section 7 and does not drill it; e3-l12 names `Δώσε μου` only as a contrast.
4. One fix closes all three findings: a short ready-phrase table and one sentence in the grammar step of e3-l03. No exercise has to change.

## Lesson table

| Lesson | Exercises (producing) | UNTAUGHT | DIALOGUE-ONLY | THIN | LATER-RULE-NOTE |
|---|---|---|---|---|---|
| e3-l01 | 20 (18) | – | – | – | – |
| e3-l02 | 17 (15) | – | – | – | – |
| e3-l03 | 21 (19) | – | – | 1 (ex[5]) | – |
| e3-l04 | 26 (12) | – | – | – | – |
| e3-l05 | 9 (5) | – | 2 (ex[4], ex[8]) | same as l03 (ex[6]) | – |
| e3-l06 | 17 (15) | – | – | – | – |
| e3-l07 | 20 (18) | – | – | – | – |
| e3-l08 | 19 (17) | – | – | – | – |
| e3-l09 | 25 (11) | – | – | – | – |
| e3-l10 | 9 (5) | – | – | – | – |
| e3-l11 | 21 (19) | – | – | – | – |
| e3-l12 | 18 (16) | – | – | – | – |
| e3-l13 | 19 (17) | – | – | – | – |
| e3-l14 | 25 (12) | – | – | – | – |
| e3-l15 | 9 (5) | – | – | – | – |
| e3-l16 | 18 (16) | – | – | – | – |
| e3-l17 | 20 (18) | – | – | same as l03 (ex[7], [9], [11]) | – |
| e3-l18 | 22 (20) | – | – | – | – |
| e3-l19 | 25 (12) | – | – | – | – |
| e3-l20 | 31 (18) | – | – | – | – |
| **Total** | **391 (288)** | **0** | **2** | **1** | **0** |

## Findings

### e3-l05 (task lesson, no grammar step)

**1. `l05 s[1] ex[8]` — DIALOGUE-ONLY**

- As written: `{ kind: "translate", ru: "Не находишь дорогу? Позвони мне!", answer: "Δεν βρίσκεις τον δρόμο; Πάρε με τηλέφωνο!" }`
- Form not taught: `Πάρε με τηλέφωνο` — the idiom `παίρνω τηλέφωνο` («звонить») and the short pronoun `με` placed after an imperative. `πάρε / πάρτε` are taught as ready forms (e2-l18 «Повелительное: έλα, κάθισε, πάρε»), but only with a noun (`Πάρτε λίγο ψωμί!`).
- Where the rule is: nowhere in sections 1–5. Short object pronouns come in e3-l11 (before the verb); e3-l12 names `Δώσε μου` once, as a contrast in «Типичная ошибка»; the imperative page promises the rest for section 7.
- Cover today: the reading of this lesson has the plural `Δεν βρίσκετε τον δρόμο; Πάρτε με τηλέφωνο!` (s[0] text[8]) and a reading of e2 has `Πάρε με τηλέφωνο μετά τις οκτώ`. Neither is marked as a phrase to learn, and the exercise asks for the singular.
- Fix (a), preferred: the phrase is what the lesson's essay needs, so teach it as a ready phrase. l05 has no grammar step and none can be inserted, so the table goes into e3-l03 s[2], the last grammar step before it (same topic: finding the way). See «One fix for all three» below. The exercise stays as it is.
- Fix (b), if the owner does not want the phrase in l03: replace in place with
  `{ kind: "translate", ru: "Не находишь дорогу? Я на углу, рядом с банком.", answer: "Δεν βρίσκεις τον δρόμο; Είμαι στη γωνία, δίπλα στην τράπεζα.", accept: ["Δεν βρίσκεις τον δρόμο; Είμαι στη γωνία, κοντά στην τράπεζα."] }`

**2. `l05 s[1] ex[4]` — DIALOGUE-ONLY**

- As written: `{ kind: "gap", prompt: "Από το κέντρο είναι δέκα λεπτά ___ το αυτοκίνητο. — на машине", answer: "με", hint: "на (чём едешь)" }`
- Form not taught: `με` + transport. Up to here `με` is «с» (e1-l05 `καφές με γάλα`; e2-l11 «после σε, με, για, από — винительный»).
- Where the rule is: one lesson later, e3-l06 s[2] «Простые предлоги…; на чём едешь: με το λεωφορείο» (table «Πώς πας;» and the paragraph «На автобусе — με + винительный»).
- Cover today: the sentence stands verbatim in this lesson's reading (s[0] text[2]) and `με το αυτοκίνητό του` in the e3-l04 dialogue.
- Related, same lesson: the essay requirement `s[2]` «Сколько минут и чем: … λεπτά με τα πόδια / με το αυτοκίνητο» hands over `με τα πόδια` without a translation; it becomes a word only in e3-l06 (`extraWords`). Copying from the prompt is allowed, but the learner copies blind.
- Fix (a), preferred: two rows in the same ready-phrase table in e3-l03 s[2] (below). Then the gap and the essay requirement are honest and stay unchanged.
- Fix (b), alternative: replace the gap in place with one on the topic of l03, from the same reading:
  `{ kind: "gap", prompt: "Το σπίτι μας είναι απέναντι ___ το σχολείο. — напротив школы", answer: "από", hint: "απέναντι + предлог" }`
  and gloss the requirement: «Сколько минут и чем: … λεπτά με τα πόδια (пешком) / με το αυτοκίνητο (на машине)».

### e3-l03, with e3-l05 and e3-l17

**3. `l03 s[3] ex[5]`, `l05 s[1] ex[6]`, `l17 s[3] ex[7]`, `ex[9]`, `ex[11]` — THIN**

- As written:
  - l03 ex[5] `{ kind: "gap", prompt: "η οδός Ερμού → Η τράπεζα είναι στην ___ Ερμού.", answer: "οδό", hint: "вин. п. после στην" }`
  - l05 ex[6] translate → `Μένω στην οδό Ζήνωνος Κιτιέως δώδεκα.`
  - l17 ex[7] translate → `Η Λάρνακα είναι πιο μικρή από τη Λεμεσό.`; ex[9] → `Τα εστιατόρια στη Λεμεσό είναι καλύτερα, αλλά πιο ακριβά.`; ex[11] → `Το διαμέρισμα στη Λεμεσό είναι πιο ακριβό.`
- Form not really explained: the accusative of feminine nouns in -ος loses -ς (`η οδός → την οδό`, `η Λεμεσός → τη Λεμεσό`).
- Where the rule is: never stated as a rule. Three example lines carry it: e1-l03 s[2] «η Κύπρος — женский род, хоть и на -ος: από την Κύπρο, στην Κύπρο» (the line the owner already judged thin); e3-l01 s[2] «несколько женских слов на -ος изменяются как мужские: η Κύπρος → της Κύπρου, η Λεμεσός → της Λεμεσού», said about the genitive; e3-l03 s[2] b[4] «η οδός Ερμού, στην οδό Ερμού» and e3-l17 s[2] «από τη Λεμεσό» as examples. The hint of l03 ex[5] says «вин. п.», but the accusative rule the learner knows for feminine nouns is «меняется только артикль» (e1-l09).
- Severity: low. The phrases are in grammar blocks, not only in dialogues, and a learner who reads them will copy the pattern. It is listed because it is the same gap the brief names for e1-l03, and section 3 is where a third such word (`η οδός`) arrives.
- Fix: one sentence appended to e3-l03 s[2] b[4] (or a new `p` right after it):
  «η οδός — женский род на -ος, как η Κύπρος и η Λεμεσός. Такие слова изменяются как мужские: в винительном теряют -ς (την οδό, την Κύπρο, τη Λεμεσό), в родительном -ου (της οδού, της Κύπρου, της Λεμεσού)»
  If the section 1 audit puts a full rule into e1 (where `τη Λεμεσό` and `την Κύπρο` are first typed), keep this sentence as the reminder for the new word. No exercise changes.

### One fix for all three (ready to apply)

Append to the blocks of `e3-l03 s[2]` («Дорога: ευθεία, δεξιά, απέναντι από, κοντά σε»), after b[4]. `aside: true` keeps them out of the «Предлоги» page of the grammar tab; the lesson always shows asides.

```ts
{ kind: "p", text: "η οδός — женский род на -ος, как η Κύπρος и η Λεμεσός. Такие слова изменяются как мужские: в винительном теряют -ς (την οδό, την Κύπρο, τη Λεμεσό), в родительном -ου (της οδού, της Κύπρου, της Λεμεσού)" },
{ kind: "table", head: ["Готовые фразы: выучи целиком", "По-русски"], rows: [
  ["με το αυτοκίνητο", "на машине"],
  ["με τα πόδια", "пешком"],
  ["Πάρε με τηλέφωνο! / Πάρτε με τηλέφωνο!", "Позвони мне! / Позвоните мне!"],
], aside: true },
{ kind: "p", text: "Почему «на машине» — με, — в следующей теме: «Простые предлоги; на чём едешь» (урок «Με το λεωφορείο»). παίρνω τηλέφωνο — «звонить»; почему με («меня») стоит после πάρε — в теме «Повелительное наклонение» (раздел 7). Пока выучи фразы целиком", aside: true },
```

Checks before applying: `τηλέφωνο`, `αυτοκίνητο`, `πάρε / πάρτε` are taught (e3-l01, e1-l13, e2-l18); `τα πόδια` is new here and is an extra word of e3-l06, so the validator's word check may ask for it in l03 (if it does, drop that row and keep the gloss in the l05 essay requirement from fix 2 (b)). The first paragraph is not an aside on purpose: it is a rule and belongs on the tab; move it to the «Род и артикль» or «Винительный» page with `on` if the owner prefers it there.

## Checked and not a finding

Listed so that an editor does not re-check them.

- `l02 ex[6]` `σε όλους`: the form is in the lesson's grammar («всем — σε όλους») and follows the plural accusative of e1-l16 and e2-l12.
- `l04 s[1] ex[16]` `έχει πολύ κόσμο`: the deck example of `ο κόσμος` (e2-l08) is `Έχει πολύ κόσμο σήμερα.`, and `έχει` «есть» is a rule of e2-l13.
- `l07 ex[9]` `κάνει πολλή ζέστη`: explained in the lesson's own paragraph (gender, two λ, η).
- `l10 s[1] ex[7]` `Πάρε ομπρέλα!` and the essay phrases `Έλα κι εσύ…`, `πάρε …`: ready forms of e2-l18.
- `l10 s[1] ex[8]` `μία ώρα και μισή`: built from `μισή ώρα` and `και μισή` (e2-l01, e2-l07).
- `l14 s[1] ex[12]` `μαζί σας`, `ex[15]` `του γυμναστηρίου`: e3-l06 («μαζί μου, μαζί σου, μαζί μας») and the stress rule of e3-l01.
- `l16` dialogue `Μπορώ να το δοκιμάσω;`, `l20` dialogue `Μπορώ να πληρώσω με κάρτα;`: ready phrases of e3-l08, read and heard, never typed.
- `l18 ex[20]` `Θέλω ένα ραντεβού με τον γιατρό.`: the lesson's own example block.
- `l19 s[1] ex[16]` `καλύτερος από το πρωί`: follows «чем — από + винительный» of e3-l17.
- Notes that state a rule without drilling it and say so: superlative in l17 («Подробно — в разделе 7»), `δεν χρειάζεται να` in l13, `του λάθους` in l01, adverb comparison in l17. They are one line each and nothing asks for them: correct use of a note.

## Clean lessons

e3-l01, l02, l04, l06, l07, l08, l09, l10, l11, l12, l13, l14, l15, l16, l18, l19, l20 have no finding (17 of 20); l03 and l17 have only the shared THIN item.

## One observation outside the four classes

The reverse case: e3-l06 s[2] teaches the strong pronouns after prepositions (`για μένα, από σένα, με αυτόν, σε εμάς, με εσάς`, table and three paragraphs, pinned on the tab), and no exercise of section 3 ever asks for one. They are read in l12, l14, l17. A rule with no practice is not this audit's question, but it is cheap to close by appending to the end of `l06 s[3]`, for example:

```ts
{ kind: "gap", prompt: "Αυτό το δώρο είναι για ___. — для тебя", answer: "σένα", accept: ["εσένα"], hint: "после предлога: не εσύ" },
{ kind: "gap", prompt: "Ο Νίκος έρχεται με ___. — с нами", answer: "εμάς", hint: "после предлога: не εμείς" },
{ kind: "spot", el: "Ο καφές είναι [για εγώ].", fix: "Ο καφές είναι για μένα.", ru: "Кофе для меня.", explain: "После предлога — полная форма: για μένα" },
```

## Patterns worth a rule in the generation guide

1. **A task or practice lesson has no grammar step, so it cannot introduce a phrase.** Every form typed in a `task` / `practice` / `test` lesson must already be a rule or a ready phrase of an earlier core lesson; the model text of the task is reading, not teaching. Both DIALOGUE-ONLY findings are in a task lesson that borrowed from its own model.
2. **Do not practise the next lesson's rule one lesson early.** `με το αυτοκίνητο` (l05) precedes «на чём едешь» (l06) by one lesson. When a task block sits before the core lesson that owns the phrase, give the phrase in the preceding core lesson's ready-phrase table with a pointer.
3. **Imperative + pronoun (`πάρε με`, `γράψε μου`, `πες μου`, `δώσε μου`) is ready-phrase material until section 7.** Fine in dialogues and essay requirements where it is copied; never the answer of a translate, gap or build unless a table has said «выучи целиком».
4. **The three -ος feminines (`η Κύπρος`, `η Λεμεσός`, `η οδός`) need their rule stated once**, accusative and genitive together, where the first one is typed. The course types them from section 1 on and has only example lines.
5. **Keep doing what e3-l08 does:** communicative phrases with untaught grammar in a «Готовые фразы» table, a pointer to the section where the rule comes, used in dialogues and speaking goals, not typed until then.
6. **Deck examples count as taught phrases** (`Έχει πολύ κόσμο σήμερα.`). A generator may rely on them, and an auditor must check them before reporting a phrase as untaught.

## What was applied

Applied on 2026-12-28 in `src/program/epoch3.ts` (no exercise replaced; three appended).

1. `l05 s[1] ex[8]` Πάρε με τηλέφωνο: **applied, fix (a)**: ready-phrase table in `e3-l03 s[2]` with the pointer paragraph, both `aside: true`. The validator does not check the Greek of grammar blocks, so `με τα πόδια` could stay in the table (glossed «пешком»). The exercise is unchanged.
2. `l05 s[1] ex[4]` με το αυτοκίνητο: **applied, fix (a)** (rows `με το αυτοκίνητο`, `με τα πόδια` in the same table). Gap and essay requirement unchanged. The pointer names the e3-l06 rule by its title, not by lesson.
3. -ος feminines: **applied, wording aligned with e1-l06 and e3-l01**: «η οδός — женский род на -ος, как η Κύπρος и η Λεμεσός. Такие слова изменяются как мужские: в винительном теряют -ς (…), в родительном -ου (…), а артикль остаётся женским». **Applied differently in one point:** it is `aside: true`. The step's topic is «Предлоги», where a noun rule is misfiled; the same rule is already on the tab in «Коротко» of «Артикль», «Винительный» and «Родительный» and in the pinned e4-l16 step «Все типы существительных», and section 1 now states it in e1-l06.
4. Strong pronouns after prepositions (observation): **applied with one change**: appended at the end of `e3-l06 s[3]` (new indexes 17–19): gap `Αυτό το δώρο είναι για ___. — для тебя` → `σένα` (accept `εσένα`); gap `Ο Γιώργος πάει στο αεροδρόμιο. Πας κι εσύ με ___; — с ним` → `αυτόν`; spot `Ο καφές είναι [για εγώ].` The proposed `Ο Νίκος έρχεται με ___. — с нами` → `εμάς` was replaced, because the validator's word check does not know `εμάς` as a taught word (it is taught only in the grammar table, which the check does not read) and warned; `με αυτόν` is a row of the same table.
5. From the section 4 audit: the row `δεξιά από / αριστερά από + вин. | справа от / слева от (банка)` was added to the `e3-l03 s[2]` table, and the paragraph on απέναντι από now adds «Так же δεξιά από, αριστερά από: δεξιά από την τράπεζα…, αριστερά από το μαγαζί…». This is the one home for e4-l16 ex 14 and 23; e4-l16 got no extra note. The rule card shows 10 rows now. The «Предлоги» «Коротко» got the row too.
6. Coordination: e3-l13's η φορά note now points back to «τον μήνα в ценах» (see the section 2 report, finding 5). e3-l06's own rule already reads as the full, pinned treatment after e1-l09 and e2-l11 and was not changed.
