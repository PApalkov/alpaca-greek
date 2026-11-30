# Epoch 3 (A1.3): second independent review

Scope: every line changed since `epoch3.backup.ts` (about 130 edits and appends), then one full read of the epoch as the learner. `docs/reviews/` was not read. `npm run validate:program` and `npm run test:answers` both pass. Suspected traps were confirmed by calling `checkAnswer` on the current answers.

## Verdict

**Not ready yet, but close.** The edits themselves are good: I found no wrong Greek in any changed line. What remains is one `να` rule violation in a write model, six typed-exercise traps (four of them in lines the edits added or rewrote), and a handful of weak spots. All fixes are in place; none needs a new exercise. After the error and the six traps are fixed, the epoch can be released.

| Severity | Count |
| --- | --- |
| error | 1 |
| trap | 6 |
| weak | 5 |
| nit | 7 |

Locations are 0-based: `lNN s[n] ex[n]`, with `line[n]`, `text[n]`, `b[n]`, `model[n]` inside other steps.

## Error

### E1. l13 s[4] model[0]: `να` + present with a bounded period

Current:

```ts
"Αυτή την εβδομάδα πρέπει να δουλεύω πολύ.",
```

`αυτή την εβδομάδα` is a bounded occasion, the same pattern as the removed `Πρέπει να μένετε στο σπίτι τρεις μέρες`. A native says `πρέπει να δουλέψω`. The learner copies the model. Replace (πολλή was explained in l07):

```ts
"Αυτή την εβδομάδα έχω πολλή δουλειά.",
```

The `πρεπει να` hint is still ticked by model[1], [2] and [4].

## Traps

### T1. l20 s[4] ex[16] (appended): the Russian has «Я», the answer with εγώ in its natural place is rejected

Current:

```ts
{ kind: "translate", ru: "Ключи? Я их не нахожу.", answer: "Τα κλειδιά; Δεν τα βρίσκω." },
```

`checkAnswer("Τα κλειδιά; Εγώ δεν τα βρίσκω.")` → wrong. The automatic pronoun is only added at the very start of the whole string, after the verb or at the end. Replace:

```ts
{ kind: "translate", ru: "Ключи? Я их не нахожу.", answer: "Τα κλειδιά; Δεν τα βρίσκω.", accept: ["Τα κλειδιά; Εγώ δεν τα βρίσκω."] },
```

### T2. l20 s[4] ex[17] (appended): accept policy point 10 not applied

Current accept has `Με πονάνε τα πόδια…`, `Με πονούν…`, `Με πονάνε τα πόδια μου…`, `Πονάνε τα πόδια μου…`. `Τα πόδια μου πονάνε και πρέπει να πάω στο φαρμακείο.` → wrong, although l18 accepts exactly this order for the head. Replace:

```ts
{ kind: "translate", ru: "У меня болят ноги, и мне нужно в аптеку.", answer: "Με πονάνε τα πόδια και πρέπει να πάω στο φαρμακείο.", accept: ["Με πονάνε τα πόδια μου και πρέπει να πάω στο φαρμακείο.", "Πονάνε τα πόδια μου και πρέπει να πάω στο φαρμακείο.", "Τα πόδια μου πονάνε και πρέπει να πάω στο φαρμακείο."] },
```

(`πονούν` is automatic, so the old `Με πονούν…` entry is not needed.)

### T3. l18 s[3] ex[15] (new build): a frequency adverbial that moves

Current:

```ts
{ kind: "build", ru: "Вам нужно принимать лекарство два раза в день.", answer: "Πρέπει να παίρνετε το φάρμακο δύο φορές τη μέρα.", extra: ["παίρνω", "φορά"] },
```

`Δύο φορές τη μέρα πρέπει να παίρνετε το φάρμακο` is just as natural, and the first tile is lowercased, so nothing gives the order away. Replace with a sentence that has one order:

```ts
{ kind: "build", ru: "Мне нужно в аптеку за лекарством.", answer: "Πρέπει να πάω στο φαρμακείο για το φάρμακο.", extra: ["στον", "φάρμακα"] },
```

### T4. l06 s[3] ex[14] (new build): the Russian word order leads to a second grammatical order

Current:

```ts
{ kind: "build", ru: "Билет берёшь у водителя.", answer: "Παίρνεις το εισιτήριο από τον οδηγό.", extra: ["παίρνω", "οδηγός"] },
```

A learner who follows the Russian builds `Το εισιτήριο παίρνεις από τον οδηγό`, which is grammatical and is marked wrong. Put the Russian in the Greek order:

```ts
{ kind: "build", ru: "Ты берёшь билет у водителя.", answer: "Παίρνεις το εισιτήριο από τον οδηγό.", extra: ["παίρνω", "οδηγός"] },
```

### T5. l11 s[3] ex[9] (edited accept): `Εγώ τον έχω` rejected

Current:

```ts
{ kind: "translate", ru: "Карту? Она у меня.", answer: "Τον χάρτη; Τον έχω εγώ.", accept: ["Τον χάρτη; Τον έχω.", "Ο χάρτης; Τον έχω εγώ.", "Ο χάρτης; Τον έχω."] },
```

`Τον χάρτη; Εγώ τον έχω.` → wrong, for the same reason as T1. Replace:

```ts
{ kind: "translate", ru: "Карту? Она у меня.", answer: "Τον χάρτη; Τον έχω εγώ.", accept: ["Τον χάρτη; Τον έχω.", "Τον χάρτη; Εγώ τον έχω.", "Ο χάρτης; Τον έχω εγώ.", "Ο χάρτης; Τον έχω.", "Ο χάρτης; Εγώ τον έχω."] },
```

### T6. l14 s[1] ex[12] (not in the diff): the Russian has no «свою»

Current:

```ts
{ kind: "translate", ru: "Нужно иметь при себе карту.", answer: "Πρέπει να έχετε την κάρτα σας μαζί σας.", accept: ["Πρέπει να έχεις την κάρτα σου μαζί σου.", "Πρέπει να έχετε μαζί σας την κάρτα σας."] },
```

`Πρέπει να έχετε την κάρτα μαζί σας.` and `Πρέπει να έχεις την κάρτα μαζί σου.` → wrong, and both are the first thing a good learner types. Replace:

```ts
{ kind: "translate", ru: "Нужно иметь при себе карту.", answer: "Πρέπει να έχετε την κάρτα σας μαζί σας.", accept: ["Πρέπει να έχεις την κάρτα σου μαζί σου.", "Πρέπει να έχετε μαζί σας την κάρτα σας.", "Πρέπει να έχετε την κάρτα μαζί σας.", "Πρέπει να έχεις την κάρτα μαζί σου."] },
```

## Weak

### W1. l14 s[0] text[4] (edited): `δεν μπορείτε να είστε στο γυμναστήριο` is not what a gym notice says

Current:

```ts
{ el: "1. Πρέπει να έχετε την κάρτα σας μαζί σας. Χωρίς κάρτα δεν μπορείτε να είστε στο γυμναστήριο.", ru: "1. Нужно иметь при себе карту. Без карты находиться в спортзале нельзя." },
```

It is grammatical and passes the `να` rule, but it reads as a translation. The natural verb (`να μπείτε`) needs the perfective stem. `πάω μέσα` is everyday Greek and one-stem:

```ts
{ el: "1. Πρέπει να έχετε την κάρτα σας μαζί σας. Χωρίς κάρτα δεν μπορείτε να πάτε μέσα.", ru: "1. Нужно иметь при себе карту. Без карты внутрь нельзя." },
```

The comprehension question (карту и полотенце) is not affected.

### W2. l13 s[4] task: asks for what the learner cannot say yet

Current: `"Что тебе нужно сделать на этой неделе и чего нельзя? 5–6 предложений с πρέπει να, δεν πρέπει να и χρειάζομαι"`. «Сделать на этой неделе» calls for single completed actions, which need the perfective stem (epoch 6); the learner will write `πρέπει να αγοράζω…`. Replace:

```ts
task: "Что тебе нужно делать каждый день или каждую неделю и чего нельзя? Что тебе для этого нужно? 5–6 предложений с πρέπει να, δεν πρέπει να и χρειάζομαι",
```

### W3. l08 s[3] ex[1] and ex[16]: `να βοηθάς` without the habit marker

The dialogue and the table were given `μερικές φορές`; these two were left as a bare `Μπορείς να βοηθάς λίγο;`, which as a single request should be `να βοηθήσεις`. Replace:

```ts
{ kind: "gap", prompt: "Μπορείς να ___ λίγο, μερικές φορές; — помогать", answer: "βοηθάς", hint: "помогать: ты" },
{ kind: "spot", el: "Μπορείς να [βοηθάω] μερικές φορές;", fix: "Μπορείς να βοηθάς μερικές φορές;", ru: "Можешь иногда помогать?", explain: "Лицо одно: μπορείς να βοηθάς" },
```

### W4. l16 s[3] ex[14] (new build): the extra tile `όλες` gives a grammatical sentence

Current: `extra: ["μαύρη", "όλες"]`. `Το μαύρο πάει με όλες` is grammatical Greek (with all of them, feminine). Use a form that cannot follow `με`:

```ts
{ kind: "build", ru: "Чёрное подходит ко всему.", answer: "Το μαύρο πάει με όλα.", extra: ["μαύρη", "όλοι"] },
```

### W5. l04 s[1] ex[8] (not in the diff): `γειτόνων` is typed before it is shown

Current: `{ kind: "gap", prompt: "οι γείτονες → τα σπίτια των ___", answer: "γειτόνων", hint: "род. п. мн. ч. (ударение!)" }`. Epoch 2 gave only οι γείτονες / τους γείτονες, and the l01–l02 stress rule is stated for -ος and -ο. The form first appears eleven exercises later (ex[19]). Give the pattern in the prompt:

```ts
{ kind: "gap", prompt: "οι γείτονες → τα σπίτια των ___ (ударение как в οι δάσκαλοι → των δασκάλων)", answer: "γειτόνων", hint: "род. п. мн. ч. (ударение!)" },
```

## Nits

- **N1. l16 s[2] b[6]**: the example still has `Και τι χρώμα έχετε;` while the dialogue it quotes now says `τι χρώματα`. Replace: `{ kind: "ex", el: "Τι μέγεθος φοράτε; — Μεσαίο. Και τι χρώματα έχετε; — Μαύρο και μπλε.", ru: "Какой размер носите? — Средний. А какие цвета есть? — Чёрный и синий." }`.
- **N2. l20 s[4] ex[14]**: the cloze ends `Τα λέμε την Τετάρτη!`, but l18 was changed so that Pavel is back on Monday (the doctor: `Τη Δευτέρα, χωρίς πυρετό, μπορείτε να πάτε`; model: `Τη Δευτέρα είμαι ξανά στο μάθημα`). Replace the prompt: `"Το φάρμακο ___ παίρνω δύο φορές τη μέρα. Τα λέμε τη Δευτέρα! — его"`.
- **N3. l11 s[1] line[5]**: `Τις στέλνω το βράδυ από τον υπολογιστή.` on Sunday 14 December, when the l08 edit put his home internet down until Wednesday 17. Replace: `el: "Τις στέλνω το βράδυ από το κινητό. … Κάτια! Το πορτοφόλι μου! Δεν το βρίσκω!", ru: "Отправлю вечером с телефона. … Катя! Мой кошелёк! Не нахожу его!"`.
- **N4. l11 s[3] ex[20]**: the hint `"знать (город, дорогу): я"` contradicts the rewritten note, which now gives roads to ξέρω. Replace the hint: `"знать (книжное слово, как в диалоге): я"`. The `accept: ["ξέρω"]` is right.
- **N5. l18 s[3] ex[7]**: add `"Το κεφάλι με πονάει."` to `accept` (rejected today; everyday Greek).
- **N6. l11 s[1] line[6]** (not in the diff): `Το ψάχνεις στην τσάντα;` is glossed «В сумке искал?», a past for a present. Replace `ru: "В сумке ищешь? На столе?"`.
- **N7. l08 s[3] ex[14]** (edited build): `μέχρι τις δέκα` can be fronted. It is much less natural in a question than T3, so this is optional; `ru: "Мы можем подождать до десяти?"` already matches the Greek order.

## `να` + present: the whole epoch

Every clause was listed and checked. Licensed and correct:

- habit marker: l08 `να έρχομαι εδώ κάθε πρωί και να δουλεύω`, `να δουλεύω εδώ κάθε πρωί`, `να βοηθάς … μερικές φορές`, `να έρχεστε κάθε μέρα`; l13 rules 1 and 10, `να διαβάζω κάθε μέρα`, `να πίνω τρεις καφέδες τη μέρα`; l14 `να έρχεσαι … δύο φορές την εβδομάδα`; l15 `κάθε Πέμπτη … να έρχεσαι`, `να έχεις πάντα νερό`; l18 `να παίρνετε το φάρμακο δύο φορές τη μέρα`
- general rule or standing permission: l08 `να κάθεσαι στο τραπέζι δίπλα στο παράθυρο`, `να μιλάω στο τηλέφωνο εδώ`, `να μιλάτε πιο σιγά`, `να μιλάς πιο αργά στο μάθημα`; l13 rules 4, 6, 7, 8, 9, `να θυμόμαστε τους κανόνες`; l14 rules 3, 4, 6; l15 `να το ξεχνάς`, `να παίρνεις ταξί από το αεροδρόμιο`, `να μένεις κοντά στο κέντρο`, `να μιλάς ελληνικά με τους ανθρώπους`; l18–l20 `να πίνετε / πίνω / πίνει / πίνουν πολύ νερό`
- one-stem verb: every `να πάω / πάμε / πάτε / πάει / πάνε`, `να κάνω`, `να μου κάνεις έναν καφέ`, `να περιμένω`, `να περιμένουμε μέχρι τις δέκα`, `να είσαι σε εμάς στις οκτώ παρά τέταρτο`, `να έχετε την κάρτα`, `να είστε`
- accept-only idioms, fine: `Πρέπει να φεύγω`, `Πρέπει να πηγαίνω`

Not licensed: E1 (l13 model[0]) and W3 (l08 ex[1], ex[16]). The `θα` + present cases (`Θα τις στέλνω κάθε μέρα`, `Θα σου έχω το βιβλίο αύριο`, `σε έξι μήνες θα μιλάτε`) are all state or frequency and correct.

## New words

- **μηδέν (l07)**: deck word; in the dialogue, the new build and the write model. Good.
- **η σχολή (l06)**: transcription and gloss right; in the dialogue and the write model. Good.
- **δωρεάν (l13)**: deck word; in rule 3 and the appended gap, explained in the grammar note, reused in l14 (text and translate). Good.
- **μεσαίος (l16)**: transcription right; three times in the dialogue and typed in the listen. Good.

## Edits checked and found good

- l01: `Έχει ένα όνομα πίσω`, `πάει το τηλέφωνο στη δασκάλα της`; the stress note now limited to -ος / -ο with `του κυρίου` and the feminine counter-examples
- l03: the `Ερμού` genitive note with `στην Ερμού`, `στη γωνία της Ερμού`; the address gap without the enclitic; the new listen; build extras `τη` / `πλατείας`; the model now agrees with l04 (κύριος Γιάννης's shop)
- l04: Katya's `Η δουλειά μου είναι εκεί, σε μια ταβέρνα`; the supermarket / school sentence, with all six comprehension questions still answerable with exactly one right option
- l05: speak timing (12:50, lunch at one, the bank closes to the public at 13:30) agrees with Anna's lunch break
- l06: `μπροστά στην είσοδο`, the brother on the metro (no present habits of Pavel in Russia any more), `Το ταξίδι για τη Λευκωσία`, the `με ποδήλατο` accepts, the model
- l07: `Εγώ εδώ δεν βλέπω ποτέ χιόνι`, `Πάμε και οι τρεις μαζί`, the `πολλή ζέστη` note, the new build (one order, both extras ungrammatical), the corrected nominative `όχι σαράντα βαθμοί`
- l08: the rewritten dialogue (technician on Wednesday, `κάθε πρωί … μέχρι την Τετάρτη`, `Τη Δευτέρα είμαι εδώ στις οκτώ και μισή`), the single request as a present question, the table, the note, the new translate, listen and model; days agree with the December calendar (Friday 12, trip on Sunday 14) and with Katya's Tuesday shift
- l09–l10: `να πάω / να πάτε`, the appended translate, `Μπορείς να είσαι σε εμάς…`, the Troodos weather line with its question
- l11: the title «Звонок», `Βλέπω ένα ωραίο βιβλίο`, the full list for dropping ν, ξέρω / γνωρίζω, the build extras
- l12: `Μπορείς να μου κάνεις έναν καφέ;`, `Θα σου έχω το βιβλίο αύριο`, the note on Cypriot `δίνεις μου`
- l13: `θα μιλάτε`, `δεν χρειάζεται να` for «необязательно», `αργά` / `σιγά σιγά`, «Вам» in the build
- l14: `δωρεάν` twice, the spot with `Εσείς`
- l15: Katya works on Thursdays and Pavel is at the club; agrees with «The people»
- l16: `τι χρώματα έχετε`, `Ποιο σας αρέσει;`; the prices still add up (52 + 15 = 67)
- l17: Anna's line (an hour by car, faster than the bus), the notes on -ύτερος, on «самый» and on `πιο καλύτερος`, `πιο ψηλές` τιμές
- l18: `Τρεις μέρες στο σπίτι!`, the rewritten typical mistake (`Πονάω το κεφάλι μου` is now called correct and accepted), feminine `άρρωστη`, the Monday return
- l19: `Μου τα δίνεις αύριο`, `Έχεις το λάθος κλειδί`, the doctor's line with its question, `έξοδο`
- l20: Thursday 18 December for the city party (no clash with the school party on Friday 19; all weekdays right for 2025), the three appended translates apart from T1 and T2, the essay to the brother, the speak scenario; every core lesson is still covered in part 3

## Status: applied

All of E1, T1–T6, W1–W5 and N1–N6 were applied in place (20 edits, one patch script). Deviations:

- **T2:** the existing `Με πονούν…` entry was kept in `accept` (harmless) and the missing order added.
- **W5:** `οι γείτονες → των γειτόνων` added to the l02 genitive plural table, so the form is shown before l04 types it.
- **N3:** `από τον υπολογιστή` dropped (`Τις στέλνω το βράδυ.`), which removes the clash with the home internet being down.
- **N7** (optional): not changed.

Final checks: typecheck OK, validator 0 errors and 0 warnings, answer cases 46/46, build OK, smoke: all 20 lessons open.
