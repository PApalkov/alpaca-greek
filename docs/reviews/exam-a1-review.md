# Mock exam A1: independent review

Reviewed: `src/program/examA1.ts`, `src/program/exam.ts`, `src/sections/exam/ExamPage.tsx`, `examWritingPrompt` and `examSpeakingPrompt` in `src/program/aiPrompts.ts`, against the official A1 sample (series 1) and the 2022 exam guide.

## Verdict

The paper itself is good: every key is right, every item has one defensible answer after one small fix, the Greek is correct and natural, and the structure matches the official sample exactly (4 + 4 tasks, 7/6/6/6 points, 7/6/4/4 and 7/6/4/6 answers, 30/25/40/10–12 minutes, 50 and 60–70 words). I found no wrong key and no Greek error.

The problems are around the paper, not in it: the marking of the tick list and of typed notes, one false statement about the real exam, and two AI-prompt gaps that make the score out of 25 less trustworthy than the pass/fail verdict suggests. Fix the two errors and the three traps before release; the rest is polish.

| Severity | Count |
| --- | --- |
| error | 2 |
| trap | 3 |
| weak | 5 |
| nit | 6 |

Difficulty against the official sample: reading is about equal (task 1 is twice as long as the official invitation, 103 words against about 50, but its items are more literal; the official ones need more inference). Listening is slightly easier in content (monologues, items in the order of the audio, direct questions), which the device voice and the strict spelling of notes roughly cancel out. Writing and speaking are the same type and size as the official ones.

## Errors

### E1. `exam.ts`, `taskScore`: ticking everything earns 5 of 7, and the comment says it earns nothing

```ts
 * Points for one task. A «tick» list is marked as on the paper: a point for every right tick, and a
 * wrong tick takes one away (ticking everything earns nothing).
```

Tested: all nine boxes ticked gives `7 - 2 = 5` points (71 % of the task, above the pass line) with no comprehension at all; eight ticks give 6. The guide says nothing about how extra ticks are marked, so "as on the paper" is also unconfirmed. The paper asks for exactly seven ticks, so the honest rule is to not accept more than seven, and then a point per right tick (with the cap, the extra minus is a double penalty: two wrong ticks already cost two missing right ones).

```ts
/**
 * Points for one task. A «tick» list asks for a fixed number of ticks (seven): a point for every
 * right one. More ticks than the paper asks for and the task earns nothing. (The guide does not
 * say how the real paper treats extra ticks; this is the mock's own rule.)
 */
export function taskScore(task: ExamTask, answers: ExamAnswer[]): number {
  if (task.items[0]?.kind === "tick") {
    const right = task.items.filter((it) => it.answer === true).length;
    const ticked = task.items.filter((_, i) => answers[i] === true).length;
    if (ticked > right) return 0;
    const hits = task.items.filter((it, i) => it.answer === true && answers[i] === true).length;
    return (task.points * hits) / right;
  }
```

Better still, also stop the eighth tick in `ExamPage.tsx` (in `Paper`, where `ItemField` is rendered) so the zero can never surprise anyone:

```tsx
onChange={(v) => {
  const max = task.items.filter((it) => it.kind === "tick" && it.answer).length;
  const ticked = answers[ti].filter((a) => a === true).length;
  if (item.kind === "tick" && v === true && ticked >= max) return;
  setAnswer(ti, ii, v);
}}
```

If you prefer to keep the minus for a wrong tick, keep it, but the cap is still needed and the comment must be corrected.

### E2. `ExamPage.tsx`, writing intro: «работа на экзамене анонимная» is false

```tsx
<li>В письме подпишись чужим именем: работа на экзамене анонимная, своё имя писать нельзя</li>
```

The guide says the opposite about the booklet: candidates «πρέπει να γράφουν το όνομά τους και τον κωδικό τους αριθμό πολύ καθαρά στα εξεταστικά τετράδια». Only the letter itself must not be signed with the real name («Μη γράψεις το όνομά σου. Γράψε άλλο όνομα!»).

```tsx
<li>В письме подпишись чужим именем, не своим: так требует само задание («Μη γράψεις το όνομά σου. Γράψε άλλο όνομα!»)</li>
```

## Traps

### T1. Listening task 4 (notes): a word understood but misspelt by ear is marked wrong

`itemCorrect` forgives only accents. Tested with `checkAnswer`: `Σάβατο`, `δορεάν`, `πεχνίδια`, `παιχνήδια`, `παραλεία`, `σουβλάκεια` are all wrong, and so is `παιγνίδια`, which is a correct standard spelling (and the usual one in Cyprus). The guide says that at the first levels «δε δίνεται πολύ μεγάλη σημασία στην ορθογραφία», only fully phonetic writing is not accepted. Also `παιχνίδι` appears nowhere in epochs 1–4 (only in the word deck), so the learner cannot know its αι from the audio. As it stands a learner can lose 2–3 of 6 points for comprehension they had.

Add a by-ear comparison for notes in `exam.ts` (tested on the spellings above; it still rejects `παιχνίδι`, `δωρεά`, `Κυριακή`, `εφτά`):

```ts
import { checkAnswer, normalizeAnswer } from "../lib/greek";

/** How a note sounds: homophone vowels merged, double consonants single, no accents. */
const sounds = (s: string) =>
  normalizeAnswer(s)
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ς/g, "σ")
    .replace(/ου/g, "u")
    .replace(/([αε])υ/g, "$1β")
    .replace(/αι/g, "ε")
    .replace(/ει|οι|υι|η|υ/g, "ι")
    .replace(/ω/g, "ο")
    .replace(/γν/g, "χν")
    .replace(/([β-ψ])\1/g, "$1");
```

```ts
    case "note": {
      if (typeof given !== "string" || given.trim() === "") return false;
      const keys = [item.answer, ...(item.accept ?? [])];
      return checkAnswer(given, keys) !== "wrong" || keys.some((k) => sounds(k) === sounds(given));
    }
```

And in `examA1.ts`:

```ts
          { kind: "note", text: "Η είσοδος είναι ___", answer: "δωρεάν", accept: ["ελεύθερη"] },
```

(«Η είσοδος είναι ελεύθερη» is the set phrase with the same meaning; a real examiner would accept it.) The results screen should then show the correct spelling next to an answer accepted by ear, which it already does through `rightText`.

Other forms tested and judged not worth accepting, because the printed frame excludes them: `την παραλία`, `τα παιχνίδια`, `στις οχτώ`, `8 μ.μ.`. Already accepted and fine: `οκτώ`, `8`, `8:00`, `8.00`, `20:00`, `το Σάββατο`, `σουβλάκι`, any missing accent, capitals.

### T2. Reading task 1, item 1: the bus does also leave in the afternoon

```ts
          { kind: "tf", text: "Το λεωφορείο φεύγει το απόγευμα.", answer: false },
```

The group is back in Larnaca at 7:00 το απόγευμα, so the bus leaves Paphos in the afternoon; a careful reader can defend ΣΩΣΤΟ. Name the place:

```ts
          { kind: "tf", text: "Το λεωφορείο φεύγει από τη Λάρνακα το απόγευμα.", answer: false },
```

### T3. `examSpeakingPrompt`: five of the 25 points are for pronunciation the AI usually cannot hear

In a typed chat, and in most voice modes (which pass a transcript to the model), the pronunciation mark is invented, and it can decide pass or fail at 15. The prompt also lets the AI partner settle the role-play alone: models tend to propose the place and the time themselves, so the learner's «αποφασίζετε μαζί πού και τι ώρα» is done for them. Replace the two sentences:

```ts
Part 3, role-play "${p.roleTitle}". On the real exam the second candidate plays the other role; here you do, speaking informally (εσύ) as a friend. Say in Greek that the role-play begins and let me start.
My card: ${p.learnerCard}
Your card: ${p.partnerCard}
Keep the role-play to 6-8 exchanges. Answer in one short sentence, defend your own wish once or twice, then give in. Do not propose the place or the time yourself: ask me, so that I have to say them.

Then say "Τέλος της εξέτασης", step out of the role and give your review in Russian, in writing: my mistakes as "было → стало → правило"; marks by the exam's criteria (task completion, fluency and interaction, vocabulary, grammar, pronunciation), 0-5 each, total out of 25. If you received my answers as text and did not hear my voice, do not guess pronunciation: mark the other four criteria, 0-5 each, and multiply the sum by 1.25; say that pronunciation was not assessed. One-word answers where a sentence was expected, Russian or English words, and questions I could not answer lower task completion and fluency: an average A1 candidate gets 3, not 5. Say whether this would pass (the pass mark is 15) and name three things to practise.
```

## Weak

### W1. Both exam prompts: «do not count θα + present as a mistake» makes the mock more lenient than the exam

`examWritingPrompt`: «do not count θα + present as a mistake»; `examSpeakingPrompt`: «θα + present is not a mistake». Right for lessons, but a real examiner does count «αύριο θα πηγαίνω», and the learner reads this score as an exam verdict. For the two exam prompts:

```ts
Do not take points off for avoiding past tenses or the simple future. θα + present for a single future event (θα πηγαίνω αύριο) is a mistake on the real exam: list it among the mistakes, but count it as one minor recurring mistake, not once per sentence.
```

### W2. `examWritingPrompt`: no rule for an empty, short or off-topic part, and no anchor against generous marks

A part with «(nothing written)» or 15 words can still collect "partial credit", and chat models mark kindly. Add after the criteria line:

```ts
A part that is empty, off the task or under half the length gets 0 for task completion and at most a third of that part's points. A text that only repeats the printed beginning earns nothing. A full mark means a native teacher would correct almost nothing; a typical passing A1 text gets about 60-70 % of the points. Give whole or half points only.
```

### W3. `ExamPage.tsx`: statements about the real exam that the guide does not support

- «На экзамене чтение, аудирование и письмо идут подряд в одно утро, говорение — отдельно, в паре с другим кандидатом». The guide confirms: one booklet for reading and listening, a second for writing, no break during the written papers, speaking in pairs with two examiners, recorded. It does not say "one morning" or when speaking is held.

```tsx
<li>Части можно проходить в разные дни. На экзамене чтение, аудирование и письмо пишут подряд, без перерыва; говорение сдают в паре с другим кандидатом</li>
```

- «На экзамене пишут от руки, строчными буквами». The guide: «πρέπει να χρησιμοποιεί πεζά γράμματα», and elsewhere «δεν επιτρέπεται να χρησιμοποιούν μόνο κεφαλαία». «Строчными» reads as "no capital letters at all".

```tsx
<li>На экзамене пишут от руки, синей или чёрной ручкой, обычным письмом: писать одними заглавными буквами нельзя. Здесь печатай; словарь и переводчик закрой</li>
```

- «на экзамене на это дают паузу» (listening intro): plausible, not in the guide. Either drop the clause or keep it knowingly.
- «с таким результатом настоящий экзамен A1 был бы сдан»: two of the four marks come from a chat AI. Safer:

```tsx
? "В каждой части не меньше 15 баллов: по правилам экзамена это «сдано». Письмо и говорение оценивал ИИ, настоящий экзаменатор может быть строже"
```

### W4. Listening task 4, audio: the date is in digits for the device voice

```ts
          { el: "Η γιορτή θα γίνει το Σάββατο 21 Ιουνίου στην παραλία, στις Φοινικούδες.", ru: "…" },
```

Greek voices read «21 Ιουνίου» as «είκοσι ένα Ιουνίου»; a person says «είκοσι μία». The date is not asked, but the sentence carries two answers. Spell it out (the review screen then shows words, which is fine):

```ts
          { el: "Η γιορτή θα γίνει το Σάββατο, στις είκοσι μία Ιουνίου, στην παραλία, στις Φοινικούδες.", ru: "Праздник пройдёт в субботу, 21 июня, на пляже, на Финикудес." },
```

### W5. The learner is not told how the tick list is marked

Nothing on the rules or intro screens mentions that a wrong tick costs anything. With E1 applied, add to the listening intro:

```tsx
<li>В задании с галочками отметь ровно столько ответов, сколько сказано в инструкции: лишние отметить нельзя</li>
```

## Nits

- **Reading task 3, item 1.** «Η Ελένη έχει αυτή τη δουλειά … λίγες εβδομάδες» is understood, but the natural frame is with «εδώ και»: `options: ["εδώ και πολλά χρόνια.", "από σήμερα.", "εδώ και λίγες εβδομάδες."]`. Only if «εδώ και» is known to the learner; otherwise leave.
- **Reading task 1, items 4, 6, 7.** The subject changes from «οι μαθητές» to nobody to «εσείς». Smoother: `"Το μεσημέρι οι μαθητές θα φάνε κοντά στη θάλασσα."`.
- **Examples of the two α/β/γ tasks** show only the answer («β. τη δουλειά της.», «β. 42 χρονών.»); on the paper the example shows all three options with one ticked. Harmless.
- **`title`**: «Πιστοποίηση Ελληνομάθειας · Επίπεδο Α1» is the name of the real certificate (officially «Πιστοποίηση Επάρκειας της Ελληνομάθειας»). For a mock: `title: "Δοκιμαστική εξέταση · Ελληνομάθεια Α1"`.
- **Saturday three times**: writing part 2 (weekends), speaking part 2 question 4 (weekend) and the role-play (Saturday night). Swap the question for an official one: `"Σας αρέσει το θέατρο ή ο κινηματογράφος; Γιατί;"`.
- **«Ανδρέας» in reading task 3, «Αντρέας» in the writing model.** Both spellings are right; pick one.

## Verified and found clean

- **Keys.** Solved all 42 marked items from the text or audio before reading `answer`: all agree. Reading 1: Λ Σ Σ Σ Λ Λ Σ. Reading 2: Λεμεσό, δύο παιδιά, τρεις γλώσσες, ποδόσφαιρο, η μουσική, να σηκώνεται νωρίς; the two spare continuations («κιθάρα», «έναν γιο και μια κόρη») fit nothing, and no continuation fits two beginnings truthfully. Reading 3: γ α β γ. Reading 4: φαρμακείο, σουπερμάρκετ, λεωφορείο, ξενοδοχείο («Ταμείο 3» pulls towards bank and post office, «δύο γάλατα» settles it: a good distractor). Listening 1: seven to buy, φέτα and κρασί not. Listening 2: unique, «Σάββατο βράδυ» keeps the morning shopping out. Listening 3: α γ β γ. Listening 4: six notes, each heard once and clearly.
- **No answer needs outside knowledge; no distractor is excluded by grammar alone** beyond what the official sample itself does («Μένει …» takes only a place there too).
- **Greek.** Instructions follow the official wording («σημειώστε … όπως στο παράδειγμα», «ΠΡΟΣΕΞΤΕ: Οι σωστές απαντήσεις είναι …», «κρατάτε σύντομες σημειώσεις»). Stress and enclitic accents (η συνέχειά τους, το πρόγραμμά της, η οικογένειά μου, τα χρήματά σας, τα Σαββατοκύριακά σας), disambiguating accents (η δουλειά μού αρέσει, σάς ρωτάει), final ν (τη Δευτέρα, την Τρίτη, την Πέμπτη, τον Γιώργο, έναν γιο, στον οδοντίατρο), agreement (πολλή δουλειά, δύο ελεύθερες ώρες, χαμηλές τιμές, στις Φοινικούδες), accusative of names (Με λένε Μιχάλη Παπαδόπουλο), μπίρες, Μαΐου, λαϊκή: all correct. Simplifications such as «Στην τιμή είναι το λεωφορείο …» and «έχουμε φαγητό με τους συναδέλφους» are normal spoken Greek.
- **Dates.** Sunday 18 May, Wednesday 14 May and Saturday 21 June all fall in 2025 and agree with each other.
- **By ear.** No homophone decides an answer: times are «στις πέντε … στις έξι», «στις οχτώ το βράδυ»; names of people are not asked; every pool entry of listening 2 is said in a recognisable form (the one step is «κοιμάμαι» → «ύπνος», a fair A1 inference; ύπνος is in the word deck, not in the lessons). All four audios are monologues, so one device voice is enough.
- **Fidelity.** Pools: 9 in reading 2 and listening 2 (6 + example + 2), 7 in reading 4 (4 + example + 2), 9 ticks with 2 false in listening 1: the official proportions. `paperScore` gives exactly 25 for a perfect paper; all scores come out as halves.
- **Level.** Words outside epochs 1–4 (ψαροταβέρνα, κάστρο, αρχαιολογικό πάρκο, γραμματεία, παντρεμένος, μισθός, βιβλιοπωλείο, φοιτήτρια, αντιβιοτικά, συνταγή, γυμνάσιο, καφενείο, τάβλι) are no more than in the official sample (βάφτιση, νονοί, προσκλητήριο, κοσμήματα, καθιστικό, στρώμα), and none of them alone decides an answer: reading 3 item 3 (φοιτήτρια → σπουδάζει) falls out by eliminating the other two, reading 2 item 6 is bridged by «νωρίς». Past and future forms (βρήκα, γεννήθηκα, θα δούμε, θα φάμε, θα γίνει) are only to be understood.
- **Writing.** Both tasks are standard types, parallel to the official ones (a note for the kitchen wall; a message to a friend), and fully doable in the present. Models: 42 own words for part 1 (range 40–60), 63 for part 2 (range 55–80), realistic for a strong A1 candidate, no error found.
- **Speaking.** Part 1 and 2 questions are the official ones or close; the role cards are grammatical and mirror each other; the Russian card translation is faithful.
- **Marking.** `itemCorrect` for ΣΩΣΤΟ/ΛΑΘΟΣ, α/β/γ and matching; equal weight per item inside a task (1, 1, 1,5, 1,5 and 1, 1, 1,5, 1 points); pass at 15 of 25 in each paper and all four needed; total out of 100: all as in the guide (60 % of each skill, one failed skill fails the exam).
- **Russian.** Translations of instructions, text lines, audio lines and the writing tasks are faithful. Confirmed by the guide: four papers of 25, 30/25/40/10–12 minutes, 60 % of each, all four needed, reading then listening in one booklet, pairs with two examiners, recording, two listenings.

## Unconfirmed factual claims

Not found in the guide or the sample; true as far as I know unless marked otherwise, but I could not verify them from the references:

- How the real paper marks extra or wrong ticks (`exam.ts` says "as on the paper").
- That the written papers are sat "in one morning" and speaking separately.
- That a pause for reading the questions is given before each listening text.
- The criteria named in the two prompts (task completion, coherence, vocabulary, grammar, spelling; fluency, interaction, pronunciation) and their 0–5 weighting: the guide gives no A1 marking scheme.
- «Ещё два настоящих варианта с ответами» on the Centre's site: the guide confirms sample papers at `node/12.html`, not their number.
- «та же система оценки, что на настоящем экзамене» (overview subtitle): true for points per task and the pass rule; item-level marking is the mock's own.
- «Спокойно такой вариант решается после разделов 5–6»: the owner's judgement, not checkable here.

Outside the four files, noticed in passing: the score read back from the AI reply is not clamped to 0–25, so a reply with `"score": 30` would be stored as is.

## Status: applied

Applied: E1 (a tick list takes no more ticks than the paper asks for, on the screen and in `taskScore`; no minus for a wrong tick), E2, T1 (`sounds()` fallback for notes, `ελεύθερη`), T2, T3, W1–W5 and the nits on reading 1 and 3, the title, the repeated Saturday (speaking question replaced with `Τι κάνετε συνήθως το καλοκαίρι;`) and the two spellings of Ανδρέας (the writing model is now signed Μάριος). The AI's mark is clamped to 0–25 where it is read.

Kept knowingly: the criteria named in the two AI prompts (the guide gives no A1 marking scheme); «ещё два настоящих варианта» (the Centre's page lists two series of samples); «после разделов 5–6» (the course's own plan). The examples of the α/β/γ tasks still show only the answer.
