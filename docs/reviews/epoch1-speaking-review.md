# Epoch 1: review of the 18 closing role-plays («Разговор»)

Independent review, as a teacher of Greek to Russian speakers and an Ελληνομάθεια oral examiner, of the `speak` step that now closes every core and practice lesson of epoch 1 (l01–l14, l16–l19), and of `speakPrompt` in `src/program/aiPrompts.ts`, which turns each step into the prompt for ChatGPT or Claude.

How it was checked: every Greek line in `aiRole` and `goals` was read against the word lists, `extraWords`, texts and grammar notes of that lesson and the earlier ones; facts against «The people» and the epoch's own texts; each scene was walked through as a voice conversation, as a man and as a woman, and with answers the script does not expect. The role-plays were not run against a live voice model: the statements about how a model will behave are judgement, not test results. Link lengths were measured with the same `encodeURIComponent` rule as `chatLinks`.

## Verdict

**The Greek is clean and the scenes are good; the voice mechanics are not ready.** I found no language error in the 18 steps: accents, articles, cases, the final ν and the double accent are right everywhere, the register is deliberate, and the facts match «The people». Every AI line is taught by its lesson or is a fixed phrase from that lesson's own text. The partners and places are varied, and all but one of the scenes (l13) are situations, not quizzes.

The problems are in what happens when a real voice model and a real beginner meet this prompt. Fix the prompt first: three of its rules work against A1.1, and they affect all 18 steps. Then fix four scenes that can break, and loosen the pattern that makes 11 of 18 complications the same one.

### Top 5

1. **Nothing in the prompt holds the AI to the lesson.** `aiRole` says «слова уроков 1–7», but the model has never seen the lessons, and "A1.1" to a model is far wider than lesson 7. It will keep the scene alive with «Τι δουλειά κάνεις;», «Σου αρέσει η Κύπρος;», «Τι ώρα;». The quoted lines are the only real level control, and the prompt does not say that they are a closed list. One rule in `speakPrompt` fixes all 18 (below).
2. **The prompt's own rescue phrase is above the level.** «Συγγνώμη, δεν κατάλαβα. Πάλι;» has an aorist (epoch 5), `συγγνώμη` (epoch 2) and `πάλι` (taught nowhere). In lesson 1 the kiosk man «говорит только словами ναι, όχι, καφές…» and the prompt tells him to say this. A stuck beginner also gets Greek only, with no way out.
3. **In voice mode the review and the JSON block are read aloud.** «give a written review … add this block exactly» makes the voice say a table and curly brackets. The learner needs a two-step ending: the AI says one sentence, the learner types «разбор», the review arrives as text.
4. **Four scenes can break in voice:** l04 (the girl asks «Τι είναι αυτό;» about food neither side can see, and her mix-up depends on which item is the coffee); l14 (if the learner proposes the evening, Eleni refuses and the call ends with nothing agreed; «Ο Νίκος;» is guessed at a woman's voice too); l18 («Τι κάνεις σήμερα;» is heard as «как дела?», which is all the learner has been taught it means); l11 (the learner is told to dictate their mobile number to a chatbot, with no «можно выдуманный», and Nikos reads his own number half in digits and half in pairs).
5. **One complication, eleven times.** In l01, l02, l03, l04, l06, l07, l08, l09, l10, l11 and l13 the AI mishears and the learner says «Όχι, …». l03 and l08 use the very same one (Russia heard as Greece). In five of the first ten scenes a stranger says εσύ while the learner says εσείς, so the learner never hears the polite forms they must produce before l16. The goals give whole sentences, and the screen also prints `aiRole` with every line the AI will say: the learner has the full script of both sides in front of them.

## Counts

| Severity | Count | What it means here |
| --- | --- | --- |
| error | 0 | wrong Greek, a contradicted fact, an untaught word the scene depends on |
| trap | 7 | the conversation breaks or misleads: 3 in the prompt, 4 in lessons (l04, l11, l14, l18) |
| weak | 13 | works, but teaches less than it should: 4 systemic, 9 in lessons |
| nit | 22 | wording and polish: 2 systemic, 20 in lessons |

No change is needed in l01 and l05.

## The author's doubts, answered

| Doubt | Answer |
| --- | --- |
| l08 «Έχεις αδερφό; Αδερφή;» | Correct. A native would ask «Έχεις αδέρφια;», which is not taught; the bare singular in a yes/no question is normal Greek (`Έχεις αυτοκίνητο;`). Keep. |
| The tag «…, ναι;» in l01 and l19 | Heard in speech, less common than «έτσι;» or «ε;». In l01 it is the only tool there is: keep. In l19 a plain question says the same and is more natural: drop the tag. |
| l11 number as «εννιά, έξι, εφτά, τρία, δεκαπέντε, σαράντα» | Understandable, but nobody dictates a number half in digits and half in pairs, and the learner is writing it down. Say it digit by digit, as the lesson's own dialogue does. That needs `μηδέν`. |
| l11 `μηδέν` in a goal | Right to give it: a learner cannot dictate a real number without it. It is glossed in the goal, and with the change above the learner also hears it. The course first teaches it in epoch 3 (with the weather), after two epochs of phone numbers: worth moving up to a word list of epoch 1 or 2 in a separate change. |
| l02 an elderly stranger says εσύ, the learner εσείς | Realistic, in Cyprus especially, and it is the lesson's grammar point. Keep here. The problem is that the same asymmetry returns in l06, l07, l08 and l10 (see «Systemic»). |
| l03 «Και τώρα είσαι εδώ, στην Κύπρο;» | Grammatical, and it is a line of the lesson's dialogue. In an airport queue it asks the obvious; a Greek would ask «Μένεις εδώ;» (lesson 6). Dropped in the replacement. |
| l12 «Γιατί μένεις στην Κύπρο;» / «Επειδή δουλεύω εδώ.» | Correct, natural and true of Anna. It is the lesson's model pair with the roles swapped, which is what a closing role-play is for. Keep. |
| l16 «Ορίστε η τσάντα σας!» | Correct: `ορίστε` + nominative, as taught in l05 (`Ορίστε ο λογαριασμός`). Keep. |
| l07 «Α, μαθαίνεις αγγλικά εδώ;» | Grammatical, but it comes from nowhere: the learner has not said they are learning anything, so there is nothing to mishear. Reordered below so that she mishears `ελληνικά` as `αγγλικά`, which really do sound alike. |
| `ευρώ` | Fine: in three texts (l10, l12, l17), indeclinable, international, and given whole in the goal. Taught in epoch 2 with the numbers above 49. |
| `για` (για φαγητό, για τα παιδιά) | Fine as the two fixed phrases of the l18 and l19 texts. Do not let the AI build new phrases with it. |
| `Έλα κι εσύ!`, `Εμπρός;`, `Κανένα πρόβλημα!`, `το παίρνω` | Fine: each is said by the AI only, whole, in the lesson whose text introduced it with a gloss. |
| `η δασκάλα` | Fine for the AI in l13: by then the learner has met it in l12 and in this lesson's reading, with a gloss, and as the speaker's name in l07 and l11. Taught as a word in e3-l01. |

## Level check

All forms the AI says and the learner needs were found in the lesson or earlier. What lies outside the word lists:

| Lesson | Outside the word lists | Status |
| --- | --- | --- |
| l01–l10 | names of cities only (Αθήνα, Λεμεσός, Θεσσαλονίκη) | fine |
| l11 | `μηδέν` (goal) | needed; glossed; taught only in epoch 3 |
| l13 | `η δασκάλα` (AI) | from the texts of l12 and l13 |
| l14 | `Εμπρός;`, `Έλα κι εσύ!` (AI) | fixed phrases of this lesson's text |
| l17 | `ευρώ` (goal), `το παίρνω` (AI) | from this lesson's text |
| l18 | `για φαγητό` (goal), `Ωραία!` (AI, taught in l17) | fixed phrase of this lesson's text |
| l19 | `Κανένα πρόβλημα!`, `για τα παιδιά` (AI), `για φαγητό` (goal) | fixed phrases of the l18–l19 texts |
| every lesson | «Συγγνώμη, δεν κατάλαβα. Πάλι;» from `speakPrompt` | **above the level: see the prompt section** |

Where each scene is likely to drift, and the sentence that stops it, is given per lesson. The general stop belongs in the prompt, not in 18 roles.

## Lessons

Each replacement is a whole field. Fields not shown stay as they are. Link lengths are for level A1.1: now / with the fix under the current prompt / with the fix under the proposed prompt (limit 8000).

### e1-l01 «У киоска на пляже»: no change

Six words, four exchanges, a real reason to speak, one question from the learner. «Τσάι, ναι;» is acceptable here. The one risk is outside the step: single words from a beginner are the hardest input for speech recognition, so the vendor will "mix up the drink" more than once. The prompt's new rule (repeat the last line, do not rephrase) covers it. Link: 6090 / 6090 / 6373.

### e1-l02 «На остановке»

- **nit.** The learner is told to be polite to an older man and then to say «Τα λέμε!», which is informal. The polite goodbye is the lesson's own `γεια σας`.

Current:

```ts
goals: [
  "Поздороваться и ответить, как дела: Καλημέρα! Καλά, ευχαριστώ.",
  "Назвать имя и поправить его: Όχι. Με λένε …",
  "Спросить на «вы»: Πώς σας λένε; Τι κάνετε;",
  "Попрощаться: Χαίρω πολύ! Τα λέμε!",
],
```

Replace with:

```ts
goals: [
  "Поздороваться и ответить, как дела: Καλημέρα! Καλά, ευχαριστώ.",
  "Назвать имя и поправить его: Όχι. Με λένε …",
  "Спросить на «вы»: Πώς σας λένε; Τι κάνετε;",
  "Попрощаться вежливо: Χαίρω πολύ! Γεια σας!",
],
```

The asymmetry (he says εσύ) is right for this scene. «Σε λένε …;» is good Greek for a check. Link: 6214 / 6265 / 6548.

### e1-l03 «В очереди в аэропорту»

- **weak.** The scene is the lesson's dialogue with new names: a woman from Athens with a friend from Cyprus, and three lines taken word for word («Είμαι από την Ελλάδα, από την Αθήνα», «Αυτός είναι … από την Κύπρο», «Και τώρα είσαι εδώ, στην Κύπρο;»). The spec asks for another situation or another partner; here only the names differ.
- **nit.** «Και τώρα είσαι εδώ, στην Κύπρο;» asks the obvious in an airport queue.
- **nit.** A Greek from Athens does not hear «Ρωσία» from a foreigner and ask «Από την Ελλάδα;». A Cypriot in a noisy queue who asks again is easier to believe.

The replacement swaps the countries (she is the local, he is the visitor), so the learner's question about the friend gets the answer «Όχι», and `τώρα … εδώ` returns with a meaning. Three goals, two of them questions.

Current:

```ts
scenario: "Аэропорт Ларнаки, очередь за кофе. С тобой заговаривает девушка по имени Дафни, рядом её друг Фотис. Осложнение: она неправильно расслышала твою страну — поправь.",
```

Replace with:

```ts
scenario: "Аэропорт Ларнаки, очередь за кофе. С тобой заговаривает девушка по имени Дафни, рядом её друг Фотис. Узнай, откуда они. Осложнение: в шуме она не расслышала твою страну — поправь.",
```

Current:

```ts
aiRole: "Δάφνη из Афин; её друг Φώτης — с Кипра. Обращается на «ты». Только είμαι и слова уроков 1–3. По порядку: «Γεια σου! Από πού είσαι;» → переспрашивает с другой страной: «Από την Ελλάδα;» → на вопрос о себе: «Είμαι από την Ελλάδα, από την Αθήνα.» → «Αυτός είναι ο Φώτης.» → на вопрос о нём: «Όχι, αυτός είναι από την Κύπρο.» → «Και τώρα είσαι εδώ, στην Κύπρο;» → «Γεια σου!»",
```

Replace with:

```ts
aiRole: "Δάφνη с Кипра; её друг Φώτης — из Греции, из Афин. Обращается на «ты». Только είμαι. По порядку: «Γεια σου! Από πού είσαι;» → не расслышала: «Από πού; Από την Ελλάδα;» → на вопрос о себе: «Εγώ είμαι από εδώ, από την Κύπρο.» → «Και αυτός είναι ο Φώτης.» → на вопрос о нём: «Όχι, αυτός είναι από την Ελλάδα, από την Αθήνα. Τώρα είναι εδώ.» → «Γεια σου!»",
```

Current:

```ts
goals: [
  "Сказать, откуда ты, и поправить её: Όχι, είμαι από τη Ρωσία.",
  "Спросить её: Και εσύ; Από πού είσαι;",
  "Спросить про друга: Αυτός είναι από την Ελλάδα;",
  "Сказать, где ты сейчас: Ναι, τώρα είμαι εδώ.",
],
```

Replace with:

```ts
goals: [
  "Сказать, откуда ты, и поправить её: Όχι, είμαι από τη Ρωσία.",
  "Спросить её: Και εσύ; Από πού είσαι;",
  "Спросить про друга: Και αυτός; Είναι από την Κύπρο;",
],
```

Link: 6794 / 6537 / 6820.

### e1-l04 «Девочка на пляже»

- **trap.** In a voice chat nobody can point. The girl asks «Τι είναι αυτό;» three times about things neither side sees, and then «про кофе: Αυτό είναι ένα τσάι;», but the AI cannot know which item is the coffee: if the learner names the coffee first, the mix-up makes no sense. Tell the learner the order and tell the AI that the learner decides what is what.

Current:

```ts
scenario: "Ты на пляже, с собой сыр, хлеб, салат и кофе. Подходит любопытная девочка лет шести, дочка туристов из Греции, и расспрашивает, что это. Потом спроси, что в руках у неё. Осложнение: она принимает твой кофе за чай — поправь.",
```

Replace with:

```ts
scenario: "Ты на пляже, с собой сыр, хлеб, салат и кофе. Подходит любопытная девочка лет шести, дочка туристов из Греции, и спрашивает, что это: называй по одному, кофе — последним. Потом спроси, что в руках у неё. Осложнение: она принимает твой кофе за чай — поправь.",
```

Current:

```ts
aiRole: "девочка шести лет из Греции; в руках стакан воды и тарелка. Обращается на «ты». Только слова уроков 1–4, фразы в 2–4 слова. По порядку: «Γεια σου! Τι είναι αυτό;» → «Και αυτό;» → «Και αυτό εδώ;» → про кофе: «Αυτό είναι ένα τσάι;» → на вопросы о её вещах: «Είναι ένα ποτήρι νερό.», «Είναι ένα πιάτο.» → «Γεια σου!»",
```

Replace with:

```ts
aiRole: "девочка шести лет из Греции; в руках стакан воды и тарелка. Еду не видит: что есть что, решает ученик. Обращается на «ты», фразы в 2–4 слова. По порядку: «Γεια σου! Τι είναι αυτό;» → «Και αυτό;» → «Και αυτό εδώ;» → четвёртым вопросом или как только услышит про кофе: «Αυτό είναι ένα τσάι;» → на вопросы о её вещах: «Είναι ένα ποτήρι νερό.», «Είναι ένα πιάτο.» → «Γεια σου!»",
```

«Είναι ένα τυρί / ένα ψωμί» follows the lesson's own usage. A curious child keeps this from being a quiz. Link: 6542 / 7056 / 7339.

### e1-l05 «Кто что хочет»: no change

The best of the first ten: a reason to ask, a complication that is not «Όχι, …» (Maria changes her mind, so the learner must rebuild the order), three accusatives in one breath. Facts are right (Maria and Nikos from the beach in l03). Likely drift: prices and «Με ζάχαρη;»; both harmless. Link: 6605 / 6605 / 6888.

### e1-l06 «В такси»

- **weak (systemic, fixed here).** This is the scene where the polite plural is most natural from both sides: a driver and a passenger. Let the learner hear «Πού μένετε;» and «Πού δουλεύετε;» before they have to say them. The forms are in this lesson's table.
- **nit.** «Πού δουλεύετε;» to a man who is driving you in his taxi is an odd question. «Δουλεύετε εδώ;» is what a passenger asks.
- **nit.** «Δουλεύω …» leaves a beginner without an ending; give three.

Current:

```ts
scenario: "Ты едешь в такси по Ларнаке. Разговорчивый таксист расспрашивает, где ты живёшь и работаешь; расспроси и его. Он говорит тебе «ты», ты ему — «вы». Осложнение: он путает город — поправь.",
```

Replace with:

```ts
scenario: "Ты едешь в такси по Ларнаке. Разговорчивый таксист расспрашивает, где ты живёшь и работаешь; расспроси и его. Вы на «вы». Осложнение: он путает город — поправь.",
```

Current:

```ts
aiRole: "таксист; живёт в Лимасоле, работает в Ларнаке. Обращается на «ты». Только настоящее время: μένω, δουλεύω, είμαι; слова уроков 1–6. По порядку: «Καλημέρα! Πού μένεις;» → путает: «Α, μένεις στη Λεμεσό;» → «Σε σπίτι;» → «Και πού δουλεύεις;» → на вопросы о себе: «Μένω στη Λεμεσό, αλλά δουλεύω εδώ, στη Λάρνακα.» → «Εδώ είναι το κέντρο. Γεια σου!»",
```

Replace with:

```ts
aiRole: "таксист; живёт в Лимасоле, работает в Ларнаке. Обращается на «вы». Только настоящее время: μένω, δουλεύω, είμαι. По порядку: «Καλημέρα! Πού μένετε;» → путает: «Α, μένετε στη Λεμεσό;» → «Σε σπίτι;» → «Και πού δουλεύετε;» → на вопросы о себе: «Εγώ μένω στη Λεμεσό, αλλά δουλεύω εδώ, στη Λάρνακα.» → «Εδώ είναι το κέντρο. Γεια σας!»",
```

Current:

```ts
goals: [
  "Сказать, где живёшь, и поправить его: Όχι, μένω στη Λάρνακα, σε ένα διαμέρισμα.",
  "Сказать, где работаешь: Δουλεύω …",
  "Спросить на «вы»: Εσείς πού μένετε; Πού δουλεύετε;",
],
```

Replace with:

```ts
goals: [
  "Сказать, где живёшь, и поправить его: Όχι, μένω στη Λάρνακα, σε ένα διαμέρισμα.",
  "Сказать, где работаешь: Δουλεύω στο κέντρο / από το σπίτι / στη Λεμεσό.",
  "Спросить его: Εσείς πού μένετε; Δουλεύετε εδώ;",
],
```

Likely drift: «Τι δουλειά κάνεις;», «Από πού είσαι;» (the second is taught and harmless). Link: 6564 / 6530 / 6813.

### e1-l07 «У церкви Святого Лазаря»

- **weak.** «Α, μαθαίνεις αγγλικά εδώ;» follows «Καταλαβαίνεις;» with no link: the learner has not said they are learning anything. Give the lady something to ask about (a textbook), let the learner say «Μαθαίνω ελληνικά», and let her mishear it. `ελληνικά` / `αγγλικά` is a mishearing that happens.

Current:

```ts
scenario: "Площадь у церкви Святого Лазаря. Пожилая киприотка на скамейке заговаривает с тобой: ей интересно, на каких языках ты говоришь. Ты говоришь ей «вы». Осложнение: она решила, что ты учишь английский, — поправь.",
```

Replace with:

```ts
scenario: "Ты сидишь с учебником на площади у церкви Святого Лазаря. Пожилая киприотка на скамейке заговаривает с тобой: ей интересно, что ты учишь и на каких языках говоришь. Ты говоришь ей «вы». Осложнение: ей послышалось, что ты учишь английский, — поправь.",
```

Current:

```ts
aiRole: "пожилая киприотка; говорит по-гречески и немного по-английски, русского не знает. Обращается на «ты». Только настоящее время, слова уроков 1–7. По порядку: «Καλημέρα! Μιλάς ελληνικά;» → «Καταλαβαίνεις;» → путает: «Α, μαθαίνεις αγγλικά εδώ;» → на вопросы: «Μιλάω ελληνικά και λίγο αγγλικά.», «Όχι, δεν ξέρω ρωσικά.» → «Μιλάς καλά! Γεια σου!»",
```

Replace with:

```ts
aiRole: "пожилая киприотка; говорит по-гречески и немного по-английски, русского не знает. Обращается на «ты». Только настоящее время. По порядку: «Καλημέρα! Μιλάς ελληνικά;» → «Τι μαθαίνεις;» → ослышалась: «Α, μαθαίνεις αγγλικά;» → «Και καταλαβαίνεις;» → на вопросы: «Μιλάω ελληνικά και λίγο αγγλικά.», «Όχι, δεν ξέρω ρωσικά.» → «Μιλάς καλά! Γεια σου!»",
```

Current:

```ts
goals: [
  "Сказать, как ты говоришь: Λίγο. Καταλαβαίνω, αλλά δεν μιλάω καλά.",
  "Поправить её: Όχι, μαθαίνω ελληνικά.",
  "Сказать, какие языки знаешь: Μιλάω ρωσικά και …",
  "Спросить на «вы»: Μιλάτε αγγλικά; Ξέρετε ρωσικά;",
],
```

Replace with:

```ts
goals: [
  "Сказать, что учишь, и поправить её: Μαθαίνω ελληνικά. Όχι, ελληνικά!",
  "Сказать, как ты говоришь: Καταλαβαίνω, αλλά δεν μιλάω καλά.",
  "Сказать, какие языки знаешь: Μιλάω ρωσικά και …",
  "Спросить на «вы»: Μιλάτε αγγλικά; Ξέρετε ρωσικά;",
],
```

`Τι μαθαίνεις;` uses `τι` from l04 with this lesson's verb. Link: 6975 / 7369 / 7652.

### e1-l08 «В пекарне»

- **weak.** The complication is the one from l03 (Russia heard as Greece), and a baker in Larnaca who hears a Russian accent will not guess Greece. Use this lesson's material instead: she asks about a relative the learner did not name, and the learner answers with `δεν έχω`. The AI adapts to the learner's real family.
- **nit.** «расскажи о настоящей» does not read as Russian.

«Έχεις αδερφό; Αδερφή;» stays.

Current:

```ts
scenario: "Ты часто берёшь хлеб в одной пекарне. Сегодня хозяйка, госпожа Стелла, расспрашивает о твоей семье: расскажи о настоящей и спроси о её детях. Ты говоришь ей «вы». Осложнение: она путает, где живёт твоя семья, — поправь.",
```

Replace with:

```ts
scenario: "Ты часто берёшь хлеб в одной пекарне. Сегодня хозяйка, госпожа Стелла, расспрашивает о твоей семье; спроси и о её детях. Ты говоришь ей «вы». Осложнение: она спрашивает о родственнике, которого у тебя нет, — поправь.",
```

Current:

```ts
aiRole: "Στέλλα, хозяйка пекарни в Ларнаке; сын живёт в Афинах, дочь — в Ларнаке, у дочери двое детей. Обращается на «ты». Только настоящее время, слова уроков 1–8. По порядку: «Καλημέρα! Έχεις οικογένεια εδώ, στην Κύπρο;» → «Έχεις αδερφό; Αδερφή;» → «Πού μένει η οικογένειά σου;» → переспрашивает с другой страной: «Α, μένουν στην Ελλάδα;» → на вопросы: «Έχω έναν γιο και μία κόρη.», «Ο γιος μου μένει στην Αθήνα. Η κόρη μου μένει εδώ και έχει δύο παιδιά.» → «Ορίστε το ψωμί σου!»",
```

Replace with:

```ts
aiRole: "Στέλλα, хозяйка пекарни; сын живёт в Афинах, дочь — в Ларнаке, у дочери двое детей. Обращается на «ты». Только настоящее время. По порядку: «Καλημέρα! Έχεις οικογένεια εδώ, στην Κύπρο;» → «Έχεις αδερφό; Αδερφή;» → «Πού μένει η οικογένειά σου;» → спрашивает о том, кого ученик не называл: «Και η αδερφή σου; Μένει εκεί;» (или ο αδερφός σου) → на вопросы: «Έχω έναν γιο και μία κόρη.», «Ο γιος μου μένει στην Αθήνα. Η κόρη μου μένει εδώ και έχει δύο παιδιά.» → «Ορίστε το ψωμί σου!»",
```

Current:

```ts
goals: [
  "Рассказать о семье: Έχω έναν αδερφό / μία αδερφή / δύο παιδιά.",
  "Сказать, где они живут, и поправить её: Όχι, μένουν στη Ρωσία.",
  "Спросить на «вы»: Έχετε παιδιά; Πού μένουν;",
],
```

Replace with:

```ts
goals: [
  "Рассказать о своей семье: Έχω έναν αδερφό / μία αδερφή / δύο παιδιά. Μένουν …",
  "Поправить её: Όχι, δεν έχω αδερφή!",
  "Спросить на «вы»: Έχετε παιδιά; Πού μένουν;",
],
```

Link: 7463 / 7418 / 7701.

### e1-l09 «Ужин на пляже»

- **nit.** The sample answer («Τρώω ψάρι. Δεν τρώω κρέας.») is the opposite of what Pavel says in this lesson's dialogue and write model. The learner plays themself, but the sample should not contradict the text they have just read.

Current:

```ts
goals: [
  "Сказать, что ешь и чего не ешь: Τρώω ψάρι. Δεν τρώω κρέας.",
  "Поправить его: Όχι, τρώω κρέας! / Όχι, δεν τρώω.",
  "Спросить его: Εσύ τι τρως; Τι πίνεις;",
  "Похвалить: Το φαγητό είναι πολύ νόστιμο!",
],
```

Replace with:

```ts
goals: [
  "Сказать, что ешь и чего не ешь: Τρώω κρέας. Δεν τρώω ψάρι.",
  "Поправить его: Όχι, τρώω κρέας! / Όχι, δεν τρώω κρέας.",
  "Спросить его: Εσύ τι τρως; Τι πίνεις;",
  "Похвалить: Το φαγητό είναι πολύ νόστιμο!",
],
```

Likely drift: «Σου αρέσει…;» about the food. Link: 6856 / 6889 / 7172.

### e1-l10 «Туристы за соседним столиком»

- **weak.** The role has the line «Έχουμε μία κόρη. Μένει εδώ.», but no goal asks the question that leads to it. Add «Έχετε παιδιά;» (l08), and a second question about the food so that `νόστιμο` is said by the learner too.
- **nit.** «туристка … живут в квартире в центре Ларнаки» reads as a contradiction in the line the learner sees.

A good review scene: the plural has a natural reason (two people), and it covers l03, l06, l08 and l09.

Current:

```ts
aiRole: "туристка из Салоников с мужем; живут в квартире в центре Ларнаки, едят рыбу; их дочь живёт в Ларнаке. О себе говорит «мы». Обращается на «ты». Только настоящее время, слова уроков 1–10. По порядку: «Καλησπέρα! Δουλεύεις εδώ; Θέλουμε τον κατάλογο.» → «Από πού είσαι;» → «Πού μένεις;» → на вопросы: «Είμαστε από την Ελλάδα, από τη Θεσσαλονίκη.», «Μένουμε σε ένα διαμέρισμα στο κέντρο.», «Τρώμε ψάρι. Είναι πολύ νόστιμο!», «Έχουμε μία κόρη. Μένει εδώ.» → «Καλή όρεξη!»",
```

Replace with:

```ts
aiRole: "туристка из Салоников с мужем; приехали к дочери в Ларнаку, остановились в квартире в центре, едят рыбу. О себе говорит «мы». Обращается на «ты». Только настоящее время. По порядку: «Καλησπέρα! Δουλεύεις εδώ; Θέλουμε τον κατάλογο.» → «Από πού είσαι;» → «Πού μένεις;» → на вопросы: «Είμαστε από την Ελλάδα, από τη Θεσσαλονίκη.», «Μένουμε σε ένα διαμέρισμα στο κέντρο.», «Έχουμε μία κόρη. Μένει εδώ.», «Τρώμε ψάρι. Είναι πολύ νόστιμο!» → «Καλή όρεξη!»",
```

Current:

```ts
goals: [
  "Поправить её: Όχι, δεν δουλεύω εδώ.",
  "Рассказать о себе: Είμαι από … Μένω … Δουλεύω …",
  "Спросить на «вы»: Από πού είστε; Πού μένετε; Τι τρώτε;",
],
```

Replace with:

```ts
goals: [
  "Поправить её: Όχι, δεν δουλεύω εδώ.",
  "Рассказать о себе: Είμαι από … Μένω … Δουλεύω …",
  "Спросить на «вы»: Από πού είστε; Πού μένετε; Έχετε παιδιά;",
  "Спросить о еде: Τι τρώτε; Είναι νόστιμο;",
],
```

Link: 7279 / 7454 / 7737.

### e1-l11 «Запиши мой номер»

- **trap.** The scenario tells the learner to dictate their mobile number to ChatGPT or Claude. The lesson's own writing task says «можно выдуманный»; this one must too.
- **weak.** «εννιά, έξι, εφτά, τρία, δεκαπέντε, σαράντα» mixes digits and pairs. Read it digit by digit, slowly, as the lesson's dialogue does; the learner then hears `μηδέν`, which the goal already gives.
- **weak.** «Πόσων χρονών είσαι;» comes from nowhere after a phone number. Make it the echo of the learner's own question («… Εσύ;»).
- **nit.** `μηδέν` is taught only in epoch 3; the goal's gloss carries it until then.

Current:

```ts
scenario: "Кафе «Θάλασσα». Никос хочет записать твой мобильный и дать свой. Продиктуй номер по цифрам, запиши его номер и узнай, сколько лет ему и его дочке. Осложнение: он повторяет одну цифру неправильно — поправь.",
```

Replace with:

```ts
scenario: "Кафе «Θάλασσα». Никос хочет записать твой мобильный и дать свой. Продиктуй номер по цифрам (можно выдуманный), запиши его номер и узнай, сколько лет ему и его дочке. Осложнение: одну цифру он повторяет неправильно — поправь.",
```

Current:

```ts
aiRole: "Νίκος, 35 лет, работает в кафе; его мобильный 96 73 15 40, дочке 6 лет. Обращается на «ты». Только настоящее время, числа до 49, слова уроков 1–11. По порядку: «Γεια σου! Το κινητό σου;» → повторяет номер с одной неверной цифрой → «Πόσων χρονών είσαι;» → на вопросы: «Το κινητό μου: εννιά, έξι, εφτά, τρία, δεκαπέντε, σαράντα.», «Είμαι τριάντα πέντε χρονών.», «Η κόρη μου είναι έξι χρονών.» → «Εντάξει! Τα λέμε!»",
```

Replace with:

```ts
aiRole: "Νίκος, 35 лет; его мобильный 96 73 15 40, дочке 6 лет. Обращается на «ты». Только настоящее время; номер называет по одной цифре, медленно. По порядку: «Γεια σου! Το κινητό σου;» → повторяет номер с одной неверной цифрой → «Α, εντάξει!» → на вопросы: «Το κινητό μου είναι εννιά, έξι, εφτά, τρία, ένα, πέντε, τέσσερα, μηδέν.», «Είμαι τριάντα πέντε χρονών. Εσύ;», «Η κόρη μου είναι έξι χρονών.» → «Τα λέμε!»",
```

Current:

```ts
goals: [
  "Продиктовать номер (0 — μηδέν) и поправить Никоса: Όχι, πέντε!",
  "Спросить его номер: Και το κινητό σου;",
  "Сказать свой возраст: Είμαι … χρονών.",
  "Спросить возраст: Πόσων χρονών είσαι; Πόσων χρονών είναι η κόρη σου;",
],
```

Replace with:

```ts
goals: [
  "Продиктовать номер по цифрам (0 — μηδέν) и поправить Никоса: Όχι, πέντε!",
  "Спросить его номер: Και το κινητό σου;",
  "Спросить возраст: Πόσων χρονών είσαι; Πόσων χρονών είναι η κόρη σου;",
  "Сказать свой возраст: Είμαι … χρονών.",
],
```

Facts are right: 35, 96 73 15 40, a daughter of six. (In e1-l20 Nikos writes his number to Pavel again; no contradiction, only a small repeat.) Link: 7245 / 7377 / 7660.

### e1-l12 «Фото в телефоне Анны»

- **weak.** Anna says «Είναι οι αδερφές μου. Έχω δύο.» before the learner can ask «Πόσες αδερφές έχεις;», which is a goal. And the goal's question is singular («Ποια είναι αυτή;») while her answer is plural. Give one sister per question, and keep the number for the learner's question.

The complication (an answer off the point, ask again) is a welcome change from «Όχι, …», and her wrong answer «Στην Αθήνα» becomes the right one to «Πού μένει;» a moment later. The learner cannot see the photo; with «Ποιος είναι αυτός;» that does no harm.

Current:

```ts
aiRole: "Άννα из Афин, подруга; брат живёт в Афинах, две сестры — в Салониках, сама работает на Кипре. Сама не рассказывает, ждёт вопросов. Только настоящее время, слова уроков 1–12. По порядку: «Εδώ είναι η οικογένειά μου!» → на «Ποιος είναι αυτός;» сначала невпопад: «Στην Αθήνα.», потом: «Α! Είναι ο αδερφός μου.» → о сёстрах: «Είναι οι αδερφές μου. Έχω δύο. Μένουν στη Θεσσαλονίκη.» → на «Γιατί…;»: «Επειδή δουλεύω εδώ.» → «Εσύ έχεις αδερφές;»",
```

Replace with:

```ts
aiRole: "Άννα из Афин, подруга; на фото брат (живёт в Афинах) и две сестры (в Салониках); сама работает на Кипре. Сама не рассказывает, ждёт вопросов. Только настоящее время. По порядку: «Εδώ είναι η οικογένειά μου!» → на «Ποιος είναι αυτός;» сначала невпопад: «Στην Αθήνα.», потом: «Α! Είναι ο αδερφός μου.» → на «Ποια είναι αυτή;»: «Είναι η αδερφή μου.» → на «Πόσες…;»: «Δύο. Μένουν στη Θεσσαλονίκη.» → на «Γιατί…;»: «Επειδή δουλεύω εδώ.» → «Εσύ έχεις αδερφές;»",
```

Link: 7388 / 7467 / 7750.

### e1-l13 «Кто такой Никос?»

- **weak.** This is a quiz on the lesson's reading («вспомни текст урока»), and the goals are its answer key in full sentences. A learner who forgot where Nikos lives is stuck; one who remembers reads four lines aloud. Put the facts in the scenario in Russian and leave only openings in the goals, so that the Greek is the learner's own.

Current:

```ts
scenario: "Перед уроком греческого Катя из твоей группы расспрашивает о твоём друге Никосе и его семье (вспомни текст урока); для практики вы говорите по-гречески. Спроси и о её подруге. Осложнение: она путает дочку с сыном — поправь.",
```

Replace with:

```ts
scenario: "Перед уроком греческого Катя из твоей группы расспрашивает о твоём друге Никосе; для практики вы говорите по-гречески. Расскажи: его дом в центре, жена — Мария, дочке шесть лет. Спроси и о её подруге. Осложнение: она путает дочку с сыном — поправь.",
```

Current:

```ts
goals: [
  "Рассказать о Никосе: Είναι ο φίλος μου. Το σπίτι του είναι στο κέντρο.",
  "Сказать о жене: Η γυναίκα του είναι η Μαρία.",
  "Сказать о дочке и поправить Катю: Όχι, η κόρη τους είναι έξι χρονών!",
  "Спросить Катю: Ποια είναι η φίλη σου;",
],
```

Replace with:

```ts
goals: [
  "Рассказать о Никосе: Είναι ο φίλος μου. Το σπίτι του …",
  "Сказать о жене и дочке: Η γυναίκα του … Η κόρη τους …",
  "Поправить Катю: Όχι, η κόρη τους!",
  "Спросить Катю: Ποια είναι η φίλη σου;",
],
```

Katya and Eleni match «The people» and l14. Link: 7545 / 7461 / 7744.

### e1-l14 «Звонок Элени»

- **trap.** If the learner answers the invitation with «Τώρα δουλεύω. Το βράδυ;» (a goal), Eleni says «Το βράδυ δουλεύω.» and then «Εντάξει. Τα λέμε!». Nothing is agreed. Give her a counter-offer with taught words.
- **nit.** «Ποιος είναι; Ο Νίκος;» is guessed at any voice, a woman's too. «Ποιος είναι;» alone does the job for everyone.
- **nit.** «Спросить: Πού είσαι; Τι κάνεις;» uses «Τι κάνεις;» for «что делаешь?». The learner knows it as «как дела?», and Eleni has just asked exactly that. Make the goal the answer to her question.
- **nit.** «Εγώ είμαι, …» needs the article with a name (`ο Πάβελ`, `η Όλγα`). Use the form of this lesson's phone call: «Ο Νίκος είμαι».

The scene replays the lesson's phone call with the roles swapped. For a practice lesson that is acceptable; the counter-offer gives it its own ending.

Current:

```ts
scenario: "Ты звонишь Элени, своей учительнице и соседке: узнай, где она и что делает, и ответь на её приглашение. Осложнение: она не сразу понимает, кто звонит, — назови себя ещё раз.",
```

Replace with:

```ts
scenario: "Ты звонишь Элени, своей учительнице и соседке: узнай, где она, и ответь на её приглашение. Осложнение: она не расслышала, кто звонит, — назови себя ещё раз.",
```

Current:

```ts
aiRole: "Ελένη, учительница и соседка; сейчас день, она в кафе в центре с Катей, вечером работает. Обращается на «ты». Только настоящее время, слова уроков 1–14. По порядку: «Εμπρός;» → не узнаёт: «Ποιος είναι; Ο Νίκος;» → «Α, γεια σου! Τι κάνεις;» → на «Πού είσαι;»: «Είμαι στην καφετέρια με την Κάτια. Πίνουμε καφέ.» → «Εσύ πού είσαι;» → «Έλα κι εσύ!» → если предлагают вечер: «Το βράδυ δουλεύω.» → «Εντάξει. Τα λέμε!»",
```

Replace with:

```ts
aiRole: "Ελένη, учительница и соседка; сейчас день, она в кафе в центре с Катей, вечером работает, в субботу утром свободна. Обращается на «ты». Только настоящее время. По порядку: «Εμπρός;» → не расслышала имя: «Ποιος είναι;» → «Α, γεια σου! Τι κάνεις;» → на «Πού είσαι;»: «Είμαι στην καφετέρια με την Κάτια. Πίνουμε καφέ.» → «Εσύ πού είσαι;» → «Έλα κι εσύ!» → если предлагают вечер: «Το βράδυ δουλεύω. Το Σάββατο το πρωί;» → «Εντάξει. Τα λέμε!»",
```

Current:

```ts
goals: [
  "Назвать себя: Γεια σου, Ελένη! Εγώ είμαι, …",
  "Спросить: Πού είσαι; Τι κάνεις;",
  "Сказать, где ты: Είμαι στο σπίτι / στη δουλειά.",
  "Ответить на приглашение: Ναι, ευχαριστώ! или Τώρα δουλεύω. Το βράδυ;",
],
```

Replace with:

```ts
goals: [
  "Назвать себя, два раза: Γεια σου, Ελένη! Ο Πάβελ είμαι. / Η Όλγα είμαι.",
  "Ответить и спросить: Καλά, ευχαριστώ. Πού είσαι;",
  "Сказать, где ты: Είμαι στο σπίτι / στη δουλειά.",
  "Ответить на приглашение: Ναι, ευχαριστώ! или Τώρα δουλεύω. Το βράδυ;",
],
```

Link: 7008 / 7299 / 7582.

### e1-l16 «Забытая сумка»

- **nit.** She opens with «Τι έχετε στην τσάντα σας;» before a word about why. «Έχουμε δύο τσάντες εδώ.» sets the scene with taught words.
- **nit.** This is the scene most likely to drift: a real waitress asks the colour and when you lost it (colours and the past are not taught). Say so in the role.
- The goals are trimmed to keep the link short; the first one was a full sentence to read.

The only scene before l17 where the learner hears εσείς. «Ορίστε η τσάντα σας!» is right.

Current:

```ts
scenario: "Твоя сумка осталась в кафе у пляжа Макензи, и ты приходишь за ней. В сумке ключи, кошелёк, две карты, очки и книга. У официантки две найденные сумки: докажи, что одна твоя. Вы на «вы». Осложнение: сначала она описывает чужую сумку.",
```

Replace with:

```ts
scenario: "Твоя сумка осталась в кафе у пляжа Макензи. В ней ключи, кошелёк, две карты, очки и книга. У официантки две найденные сумки: докажи, что одна твоя. Вы на «вы». Осложнение: сначала она описывает чужую сумку.",
```

Current:

```ts
aiRole: "официантка в кафе; у неё две найденные сумки. Обращается на «вы». Только настоящее время, слова уроков 1–16. По порядку: «Καλησπέρα! Τι έχετε στην τσάντα σας;» → о первой сумке: «Εδώ βλέπω έναν υπολογιστή και δύο τετράδια. Είναι η τσάντα σας;» → о второй: «Εδώ βλέπω κλειδιά, ένα πορτοφόλι και ένα βιβλίο.» → на вопрос о картах и очках: «Ναι, βλέπω δύο κάρτες και τα γυαλιά σας.» → «Ορίστε η τσάντα σας!»",
```

Replace with:

```ts
aiRole: "официантка в кафе. Обращается на «вы». Только настоящее время; о цвете сумки и о том, когда она потерялась, не спрашивает. По порядку: «Καλησπέρα! Έχουμε δύο τσάντες εδώ. Τι έχετε στην τσάντα σας;» → о первой: «Εδώ βλέπω έναν υπολογιστή και δύο τετράδια. Είναι η τσάντα σας;» → о второй: «Εδώ βλέπω κλειδιά, ένα πορτοφόλι και ένα βιβλίο.» → на вопрос о картах и очках: «Ναι, βλέπω δύο κάρτες και τα γυαλιά σας.» → «Ορίστε η τσάντα σας!»",
```

Current:

```ts
goals: [
  "Сказать, что в сумке: Έχω τα κλειδιά, το πορτοφόλι, τα γυαλιά μου και ένα βιβλίο.",
  "Отказаться от чужой: Όχι, δεν έχω υπολογιστή. Δεν είναι η τσάντα μου.",
  "Спросить: Βλέπετε τις κάρτες μου; Και τα γυαλιά μου;",
  "Забрать сумку: Ναι, είναι η τσάντα μου! Ευχαριστώ πολύ!",
],
```

Replace with:

```ts
goals: [
  "Сказать, что в сумке: Έχω τα κλειδιά, το πορτοφόλι …",
  "Отказаться от чужой: Όχι, δεν έχω υπολογιστή. Δεν είναι η τσάντα μου.",
  "Спросить: Βλέπετε τις κάρτες μου; Και τα γυαλιά μου;",
  "Забрать сумку: Ναι, είναι η τσάντα μου! Ευχαριστώ πολύ!",
],
```

Link: 7655 / 7553 / 7836.

### e1-l17 «Продаёшь старый телефон»

- **nit.** «Назови цену до 49 €» shows the learner the course's number limit as if it were part of the story.
- **nit.** «Γιατί θέλεις ένα παλιό κινητό;» — «Επειδή το κινητό μου είναι πολύ κακό.» does not answer why an old one. Add `δεν έχω λεφτά` (l16).

A good reversal of the lesson's dialogue: the learner sells. `το παίρνω` and `ευρώ` are fine.

Current:

```ts
scenario: "Ты продаёшь свой старый телефон по объявлению. Приходит покупатель, студент Тодорис: расспрашивает и торгуется. Назови цену до 49 € и не уступай сразу. Осложнение: ему дорого — сойдитесь на цене.",
```

Replace with:

```ts
scenario: "Ты продаёшь свой старый телефон по объявлению. Приходит покупатель, студент Тодорис: расспрашивает и торгуется. Назови цену (30–40 €) и не уступай сразу. Осложнение: ему дорого — сойдитесь на цене.",
```

Current:

```ts
aiRole: "Θοδωρής, студент из Ларнаки; его телефон плохой, хочет недорогой. Обращается на «ты». Только настоящее время, прилагательные урока 17, числа до 49. По порядку: «Γεια σου! Το κινητό είναι καινούριο;» → «Είναι μεγάλο;» → «Πόσο κάνει;» → торгуется: «Είναι ακριβό! Είναι παλιό.» и называет цену на 10–20 € ниже → на «Γιατί…;»: «Επειδή το κινητό μου είναι πολύ κακό.» → соглашается на цену посередине: «Εντάξει, το παίρνω!»",
```

Replace with:

```ts
aiRole: "Θοδωρής, студент из Ларнаки; его телефон плохой, денег мало. Обращается на «ты». Только настоящее время, числа до 49. По порядку: «Γεια σου! Το κινητό είναι καινούριο;» → «Είναι μεγάλο;» → «Πόσο κάνει;» → торгуется: «Είναι ακριβό! Είναι παλιό.» и называет цену на 10–20 € ниже → на «Γιατί…;»: «Επειδή το κινητό μου είναι πολύ κακό και δεν έχω λεφτά.» → на цену посередине: «Εντάξει, το παίρνω!»",
```

Link: 7252 / 7119 / 7402.

### e1-l18 «Планы с Йоргосом»

- **trap.** «Τι κάνεις σήμερα;» is meant as «что делаешь сегодня?». Everything the learner has been taught says «Τι κάνεις;» is «как дела?»; they will answer «Καλά» and miss the first goal. Ask «Δουλεύεις σήμερα;».
- **weak.** The goals repeat the lesson's dialogue (cinema, then «για φαγητό»). Offer a choice so that the plan is the learner's.
- **nit.** Two people fixing a meeting will be asked «Τι ώρα;». Clock time is epoch 2: forbid it in the role.

Current:

```ts
aiRole: "Γιώργος, киприот, друг Никоса, работает в аэропорту. Обращается на «ты». Только настоящее время и θέλω να + πάω / κάνω, слова уроков 1–18. По порядку: «Γεια σου! Τι κάνεις σήμερα;» → «Και αύριο; Τι θέλεις να κάνεις;» → «Θέλεις να πάμε μαζί στη θάλασσα αύριο το πρωί;» → вспоминает: «Α, όχι! Αύριο το πρωί δουλεύω. Το βράδυ;» → на предложение: «Ωραία! Και μετά;» → «Εντάξει. Τα λέμε αύριο!»",
```

Replace with:

```ts
aiRole: "Γιώργος, киприот, друг Никоса, работает в аэропорту. Обращается на «ты». Только настоящее время и θέλω να + πάω / κάνω; о времени по часам не говорит. По порядку: «Γεια σου! Δουλεύεις σήμερα;» → «Και αύριο; Τι θέλεις να κάνεις;» → «Θέλεις να πάμε μαζί στη θάλασσα αύριο το πρωί;» → вспоминает: «Α, όχι! Αύριο το πρωί δουλεύω. Το βράδυ;» → на предложение: «Ωραία! Και μετά;» → «Εντάξει. Τα λέμε αύριο!»",
```

Current:

```ts
goals: [
  "Сказать о сегодня: Σήμερα δουλεύω.",
  "Сказать, чего хочешь завтра: Αύριο θέλω να πάω …",
  "Предложить другое: Το βράδυ θέλεις να πάμε στο σινεμά;",
  "Сказать, что потом: Μετά πάμε για φαγητό.",
],
```

Replace with:

```ts
goals: [
  "Сказать о сегодня: Ναι, σήμερα δουλεύω. / Όχι, σήμερα δεν δουλεύω.",
  "Сказать, чего хочешь завтра: Αύριο θέλω να πάω …",
  "Предложить другое: Το βράδυ θέλεις να πάμε στο σινεμά / στην ταβέρνα;",
  "Сказать, что потом: Μετά πάμε για φαγητό / για καφέ.",
],
```

Giorgos is right: met in l15, works at the airport. Link: 6986 / 7356 / 7639.

### e1-l19 «Собираемся на море»

- **nit.** «…, ναι;»: a plain question is more natural.
- **nit.** The third line has three sentences and a question, too much to hold at A1.1 by ear. Split it.
- **nit.** The fourth goal («Μετά θέλεις να πάμε για φαγητό;») has no answer in the role, so the AI will improvise one. Give it a line. The same guard against clock times as in l18.

Current:

```ts
scenario: "В субботу ты едешь на море с соседями, Андреасом и Софией. Во дворе Андреас уточняет, кто что берёт. Узнай, когда вы едете. Осложнение: их сумка слишком мала — помоги.",
```

Replace with:

```ts
scenario: "В субботу ты едешь на море с соседями, Андреасом и Софией. Во дворе Андреас уточняет, кто что берёт. Узнай, когда вы едете. Осложнение: их сумка мала — помоги.",
```

Current:

```ts
aiRole: "Αντρέας, новый сосед; жена Σοφία, двое детей, большая машина. Обращается на «ты». Только настоящее время и θέλω να + πάω, слова уроков 1–19. По порядку: «Καλημέρα! Το Σάββατο πάμε στη θάλασσα, ναι;» → «Τι παίρνεις;» → «Εμείς παίρνουμε φαγητό και νερό για τα παιδιά. Αλλά η τσάντα μας είναι πολύ μικρή. Έχεις μια μεγάλη τσάντα;» → «Έχεις αυτοκίνητο;» → «Κανένα πρόβλημα! Το αυτοκίνητό μας είναι μεγάλο. Πάμε μαζί.» → на «Πότε πάμε;»: «Το πρωί.» → «Τα λέμε το Σάββατο!»",
```

Replace with:

```ts
aiRole: "Αντρέας, сосед; жена Σοφία, двое детей, большая машина. Обращается на «ты». Только настоящее время; о времени по часам не говорит. По порядку: «Καλημέρα! Το Σάββατο πάμε στη θάλασσα;» → «Τι παίρνεις;» → «Εμείς παίρνουμε φαγητό και νερό για τα παιδιά.» → «Αλλά η τσάντα μας είναι πολύ μικρή. Έχεις μια μεγάλη τσάντα;» → «Έχεις αυτοκίνητο;» → «Κανένα πρόβλημα! Το αυτοκίνητό μας είναι μεγάλο. Πάμε μαζί.» → на «Πότε πάμε;»: «Το πρωί.» → на «Μετά…;»: «Ναι! Πάμε στην ταβέρνα.» → «Τα λέμε το Σάββατο!»",
```

Current:

```ts
goals: [
  "Сказать, что берёшь: Παίρνω ένα βιβλίο, τα γυαλιά μου και λεφτά.",
  "Ответить про сумку и машину: Ναι, έχω μια μεγάλη τσάντα. Δεν έχω αυτοκίνητο.",
  "Спросить: Πότε πάμε; Το πρωί;",
  "Предложить: Μετά θέλεις να πάμε για φαγητό;",
],
```

Replace with:

```ts
goals: [
  "Сказать, что берёшь: Παίρνω ένα βιβλίο, τα γυαλιά μου …",
  "Ответить про сумку и машину: Ναι, έχω μια μεγάλη τσάντα. Δεν έχω αυτοκίνητο.",
  "Спросить: Πότε πάμε;",
  "Предложить: Μετά θέλεις να πάμε για φαγητό;",
],
```

Facts match the reading (two children, the big car, the Saturday plan). Link: 7451 / 7497 / 7780.

## Systemic observations

1. **trap. The lesson range is not a constraint.** «Только настоящее время, слова уроков 1–9» is half useful: the tense is something a model can obey, the lesson range is not. Take «слова уроков 1–N» out of the roles (the replacements above do) and put the closed-list rule in the prompt.
2. **trap. The rescue phrase** (top 5, point 2).
3. **trap. The spoken review** (top 5, point 3).
4. **weak. A stuck beginner gets no help they can understand,** and the review has no standard for this level: a model will "correct" «Καφές.» to «Έναν καφέ, παρακαλώ.» and mark one-word answers down, and its «3 sentences to practise» will be above lesson 1.
5. **weak. The learner sees the whole script.** `SpeakStep` prints «ИИ играет роль: {aiRole}», which now contains every line the AI will say and the complication, and the goals give the learner's lines as whole sentences (l13, l16, l17, l19 most of all). «Не подглядывай в текст» cannot work against that. Show the role up to «По порядку:» and put the rest behind «Показать реплики собеседника»; in goals give an opening, not the sentence.
6. **weak. One complication.** Eleven of eighteen are "the AI mishears, the learner says Όχι". The replacements do not rewrite them all (that would be a new epoch), but l03 and l08 no longer share one, l08's now uses the lesson's own `δεν έχω`, and l07's is a mishearing that really happens. For later epochs: at most half, and never the same one twice in an epoch.
7. **weak. Register.** A stranger who says εσύ to a learner who says εσείς is realistic once or twice; five times in ten lessons it becomes what the course teaches, and the oral examiner will say εσείς. With l06 changed, the learner hears the plural in l06 and l16; l10 has it for the other natural reason (two people).
8. **nit. The spec's length** («under about 700 characters») is not what was written: 15 of the 18 steps are longer, up to 905. The real limit, measured, is about 950 characters with the current prompt and about 900 with the proposed one.
9. **nit. `jsonTail`** says «as the learner wrote it»; in a role-play the learner said it.

Things that are right and should stay: one question at a time; the Russian is natural and says «ты»; every step has a goal that asks; places are real; new people have new names (Λευτέρης, Δάφνη, Φώτης, Στέλλα, Θοδωρής occur nowhere else in the course); nobody asks Pavel what they already know.

## Recommended changes to `speakPrompt`

The new wording costs 283 characters of link (3110 against 2827 for an empty role-play), which the replacements above allow for. It saves some by not using `LEARNER`: the exam and the course mean nothing to a role-play partner, and «Ελληνομάθεια» alone costs 72 characters. All quotes are plain `"`: «…» and Greek letters cost six characters each in a link.

```ts
export function speakPrompt(p: { level: string; title: string; scenario: string; aiRole: string; goals: string[] }) {
  const hint = p.level.startsWith("A1") ? ", then its meaning in Russian" : "";
  return `Let's practise speaking Modern Greek. I am a Russian-speaking adult in Larnaca, Cyprus, learning Standard Modern Greek (not Cypriot dialect). Current level: ${p.level}.

Role-play "${p.title}" (the details are in Russian).
You are: ${p.aiRole}
Situation: ${p.scenario}
My goals in the conversation:
${p.goals.map((g) => `- ${g}`).join("\n")}

Rules (I will most likely talk to you in voice mode):
- Speak only Greek, slowly: one short line at a time, then wait for my answer, however long I take. I have a Russian accent: take what you hear as Greek.
- If your role quotes Greek lines, say them in that order and add no questions, topics or words of your own; you may repeat or shorten a line. For anything else the role needs (repeating my order, a price, an answer it has no line for), use a few words from those lines, from my answers, or numbers. If no lines are quoted, use only grammar and words a ${p.level} learner knows; the role says which tenses are allowed.
- Do not correct me during the conversation. If you cannot understand me or my answer does not fit, repeat your last line more slowly, in the same words. If I am stuck or speak Russian, say the Greek phrase I need once, slowly${hint}, wait for me to repeat it, and go on.
- When the goals are done or I say "τέλος", leave the role and say only, in Russian, that I should type "разбор". Never read the review aloud. When I type it, write the review in Russian: my mistakes (wrong, right, rule), scores 0-5 for task completion, vocabulary, grammar and fluency, total out of 20, and 3 sentences to practise aloud. A short correct answer is a full answer at this level. If you heard me through speech recognition, say which mistakes you are not sure of, and do not judge my pronunciation.

${JSON_TAIL}

Start with the first line of your role.`;
}
```

What changed, rule by rule:

| Rule | Was | Now | Why |
| --- | --- | --- | --- |
| Level | «Use only grammar and words a A1.1 learner knows» | quoted lines are a closed list; the old rule remains for roles without quoted lines (e1-l15, e1-l20, the task and test role-plays of later epochs) | the only level control a model can follow |
| Not understood | «Συγγνώμη, δεν κατάλαβα. Πάλι;» | repeat the last line more slowly, in the same words | the phrase is above A1.1; rephrasing brings new words |
| Stuck or Russian | «give me the Greek phrase I need and go on» | say it once slowly, at A1 with its Russian meaning, wait for the repeat | a beginner cannot use a phrase they do not understand; the repeat is the practice |
| Speech recognition | — | «take what you hear as Greek» | short Greek words in a chat that began in English are often transcribed as Russian or English |
| Ending | review at once | one spoken sentence, review after the learner types «разбор» | a voice must not read a table and a JSON block |
| Review standard | — | «A short correct answer is a full answer at this level» | stops the AI from marking down «Καφές.» |
| «one short sentence and one question» | fixed shape | «one short line» | several scripted lines are a question only, or a statement only |

Also:

- `jsonTail`: «as the learner wrote it» → «as the learner wrote or said it».
- `SpeakStep` in `LessonBlock.tsx`: the hint should match the ending: «Чтобы закончить, скажи «τέλος», выйди из голосового режима и напиши в чате «разбор»». And the change of point 5 above (hide the lines after «По порядку:»).
- The new rules apply to every `speak` step of the course. The task and test role-plays of epochs 2–5 are longer and are not checked for link length; with 283 more characters some may stop opening pre-filled (they fall back to the copied prompt). Worth one run of the validator over all `speak` steps.
- Not tested: whether ChatGPT's and Claude's voice modes obey «say only … type "разбор"». Try it once on l01 and once on l16 before applying it to all epochs.

## Recommended changes to the spec (`docs/LESSON_PROMPT.md`, «The closing role-play…»)

Replace or add these points:

- **Only what is taught.** `aiRole` names the tenses and gives the AI's Greek lines in «…», in order: these lines are the level control, so every one is checked like a typed answer. Do not write «слова уроков 1–N»: the AI has not seen the lessons. Where a real person would ask something untaught (the time, the colour, the price above 49), say in the role that the AI does not ask it.
- **Every line has its trigger.** An answer in `aiRole` («на вопросы: …») needs a goal whose question leads to it, and every question in a goal needs an answer in `aiRole`. The AI does not give away what a goal asks for.
- **Voice only.** Nobody can point or see. If the scene has things (food, a photo, a bag), the scenario says what they are and in what order the learner names them.
- **Every branch ends.** If a goal offers two answers (accept, or propose another time), the role has a line for each, and the scene ends with something agreed.
- **The complication varies.** At most half of an epoch's complications are "the AI mishears, the learner corrects", and no two are the same mishearing. Others: changes their mind, answers off the point, cannot do the first plan, wants a lower price, has the wrong thing. The AI's wrong guess must adapt to a learner who plays themself: «спрашивает о том, кого ученик не называл», not a fixed wrong fact.
- **Goals give openings.** `Το σπίτι του …`, not the whole sentence. Facts the learner must use go into the scenario in Russian.
- **Register.** `aiRole` says εσύ or εσείς. A stranger who serves the learner (driver, waiter, clerk) says εσείς; at least one scene in three with a stranger has the AI say εσείς, so that the learner hears the forms.
- **The learner is anyone.** The AI does not know the learner's name or sex: no guessed name, no gendered Russian in the scenario (ты пришёл), and the Greek samples work for a man and a woman or give both (`Ο Πάβελ είμαι. / Η Όλγα είμαι.`).
- **Personal data.** A scene never asks for the learner's real phone number, address or surname: «можно выдуманный».
- **Length.** About 850 characters for `title` + `scenario` + `aiRole` + `goals` (measured; the validator checks the link).

For the validator: run the taught-before-typed check on the Greek inside «…» in `aiRole` and after the colon in `goals`, with an allow-list for the lesson's fixed phrases. That turns the level check of this review into a warning.

Vocabulary, for a separate change (word lists are safe to edit; these 18 steps do not depend on it): `μηδέν` is needed from e1-l11 and taught in epoch 3; `για` is used in epoch 1 only inside fixed phrases. `το ευρώ` (epoch 2) and `η δασκάλα` (e3-l01) are already taught later and need nothing.

## Status: applied

- **Lessons:** all 37 field replacements applied as written, by a script that matched each «Current» block exactly once.
- **`speakPrompt`:** replaced with the proposed version (closed list of quoted lines, repeat instead of rephrase, help with the Russian meaning at A1, review as text after the learner types «разбор»); `jsonTail` says «wrote or said».
- **`SpeakStep`:** the role is shown up to «По порядку:»; the partner's lines are behind «Показать реплики собеседника»; the hint describes the new ending.
- **Spec:** the ten points are in «The closing role-play…» in `docs/LESSON_PROMPT.md`.
- **Not done:** the validator check of the Greek inside «…»; moving `μηδέν` into an early word list; rewriting more of the eleven «mishears» complications; a live test of the «разбор» ending in ChatGPT and Claude voice mode (the owner's to try).
