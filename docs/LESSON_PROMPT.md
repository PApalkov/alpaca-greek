# Prompt: write the next lessons of the course

The usual way is the project skill: ask Claude Code «generate epoch N» (`.claude/skills/epoch/SKILL.md`). It runs the whole pipeline: generation, validation, an independent teacher review and the fixes. To write lessons by hand instead, paste one of these into a new Claude Code session opened in this repository.

**Write a whole new epoch** (replace `e2` and `EPOCH_2`):

```text
Write epoch e2 of the Alpaca Greek course as src/program/epoch2.ts (EPOCH_2), following
docs/LESSON_PROMPT.md exactly. Read the files it lists first. Write lessons 1–10, run
`npm run validate:program` and `npm run typecheck`, do the self-review pass from the prompt,
then write 11–20 and repeat. Show me the list of lessons with their type, new words and grammar,
and the self-review findings you fixed.
```

**Finish a partly written epoch** (adjust the epoch and the lesson range):

```text
Write lessons 11–20 of epoch e2 of the Alpaca Greek course, appending them to EPOCH_2 in
src/program/epoch2.ts, following docs/LESSON_PROMPT.md exactly. Read the files it lists first.
Do not change lessons 1–10. Then run `npm run validate:program` and `npm run typecheck`,
do the self-review pass from the prompt, fix every finding, and show me the list of new lessons
with their type, new words and grammar.
```

An epoch has 20 lessons. If one session cannot fit them all, write lessons 1–10 first, validate and self-review them, and append 11–20 in the next session with the second prompt.

---

## What you are writing

Alpaca Greek is a course for a Russian speaker who lives in Cyprus (Larnaca) and learns Standard Modern Greek. The goal is a **real A2**, confirmed by the **Ελληνομάθεια A2** exam of the Κέντρο Ελληνικής Γλώσσας. The course has 8 epochs × 20 lessons, one lesson a day of about 35–45 minutes.

- A **core** lesson is one organic flow. The new words appear in a dialogue, the grammar is what that dialogue used, the practice drills exactly those words and that grammar, and the lesson ends with writing about the learner's own life. Words, grammar and writing are never separate topics.
- Everything a human teacher would usually review (essays, letters, spoken role-plays) is reviewed by an **AI**. The app builds the review prompt and turns the AI's corrections into personal exercises. You write the task; you do not write the review.
- The learner **types** every answer. The app lowercases and strips punctuation, then compares with `answer` and `accept` exactly, stress marks included. There is no human in the loop: an answer you did not list is wrong. Read the section «Typed exercises» before writing a single exercise.

## Read first

1. `src/program/types.ts`: the format (Lesson, LessonType, Step, Exercise).
2. `src/program/curriculum.ts`: the plan. Every lesson has a `type`, a theme, a grammar point (or what is practised or tested) and a «can do» goal. Follow it, including the type of each lesson. You may refine a lesson's details; if you do, update its curriculum entry to match and mention it in your summary.
3. `src/program/epoch1.ts` and every other written epoch: the vocabulary and grammar the learner already has, and the characters. For style, lessons 16–19 of epoch 1 are the reference. Every file in `docs/reviews/` lists what independent reviewers found wrong in earlier epochs and why: do not repeat it.
4. `src/data/words.json`: the card deck (1286 words; `el` is the exact Greek, `day` is its place in the deck plan; days 193+ are A2 topics).
5. `src/program/aiPrompts.ts`: what the AI receives for `essay` and `speak` steps, so you know how much the task text must say.

## Output

- **A new epoch:** create `src/program/epochN.ts` exporting `EPOCH_N: Epoch` (`id`, `level`, `title`, `titleRu`, `summary` from the curriculum). The app finds `epoch*.ts` files by themselves and loads each epoch on demand; nothing needs registering.
- **A partly written epoch:** append the missing lessons to its `lessons` array. Never edit, reorder or remove lessons that already exist: progress is stored by position (lesson ids, step and exercise indexes).
- Lesson ids are `eN-lNN` and match the position in the curriculum (`e1-l11` is the 11th lesson of epoch 1).
- Run `npm run validate:program` and `npm run typecheck`. Both must pass. Fix warnings too unless there is a good reason. The validator checks structure, not language: the self-review pass below is what checks the language.

## The people

Characters are persistent. Use these facts and never contradict them; invent a new name (not a new biography for an old name) when a scene needs someone else.

- **Πάβελ** — the learner. 35, from Russia, lives alone in a flat in the centre of Larnaca, works from home at the computer (IT), learns Greek at a language school. One brother (28) and his parents, all in Russia; **no sister**. Mobile 99 45 28 36. Works 9:00–18:00; coffee at «Θάλασσα» at 8:30 most mornings; Greek lessons Monday and Wednesday 18:30–20:00, conversation club Thursday 19:00 at «Θάλασσα» (run by Ελένη); shops once a week, Friday evening. Bought a new laptop (590 €) in e2-l06. His flat: living room with an old sofa, a big table, two chairs, a small balcony; address οδός Ζήνωνος Κιτιέως 12, Larnaca centre (e3-l03), five minutes on foot from «Θάλασσα». Goes to the gym (e2-l16, e3-l18). Stays in Larnaca for Christmas (e3-l02). In epoch 3 (December): lunch at Giorgos's on a Sunday (e3-l04), forgot his phone there (e3-l06), school trip to Nicosia on Sunday 14 December with Katya and Eleni (e3-l09–l11), Sunday lunch at Nikos and Maria's on 21 December (e3-l12), a cold and a doctor's visit before Christmas (e3-l18). His home internet is down for a few days in mid-December, so he works mornings at «Θάλασσα» (e3-l08). Do not give him a wife, children or a job in Cyprus: dialogues ask him about Russia and his life here, not about a family you invented.
- **Άννα** — Greek from Athens, 32, works in a bank in the centre of Larnaca (οδός Ερμού 48, e3-l03), lives in Limassol with her son. Big family in Greece (brother in Athens with a daughter, two sisters in Thessaloniki, father a teacher, mother in a bank). Pavel's friend. Greek is her native language: she never *learns* Greek. No husband is ever mentioned; do not invent one. Finishes work at 16:30, lunch break 13:00–14:00.
- **Νίκος** — Cypriot from Larnaca, 35, works in the καφετέρια «Θάλασσα» in the centre, lives in the centre with Μαρία and their daughter (6). Two brothers in Nicosia, one sister in Larnaca. Mobile 96 73 15 40. Wakes at 6, leaves home at 7:45 with his daughter (e2-l04), is at «Θάλασσα» from about 8:00 until 16:00, Saturdays included, Sundays off. Μαρία works evenings (17:00–24:00) and sleeps in the morning; their daughter is at school 7:45–14:00 at the school by Agios Lazaros, where Σοφία is her teacher (e3-l01). Nikos walks to work (10 minutes); Maria cycles to the taverna (e3-l06). The café's landline is 24 65 43 21 (e3-l08).
- **Μαρία** — Greek from Athens, Nikos's wife, works in a taverna by the sea.
- **Ελένη** — Greek from Athens, 30, Pavel's Greek teacher (the «Δασκάλα» in class scenes from e1-l07 on). Moves next door to Pavel in e1-l12 and greets him as her student. Teaches in the evening at the school «Άλφα». Two brothers and a sister. Mobile 99 38 17 52 (e3-l09). Organises the school's Sunday trip to Nicosia (e3-l09).
- **Κάτια** — Russian, Pavel's classmate from e1-l13 (they learn Greek together with Ελένη). Lives with Ελένη in a two-bedroom flat next to Pavel (Katya has the small room; rent 600 € a month, split), works Tue/Thu/Fri/Sat 19:00–24:00 in a taverna on Φοινικούδες, sleeps until 10, does not eat fish. Brother (18) and parents in Russia; a grandmother who likes museums (e3-l11).
- **Γιώργος** — Cypriot, 34, Nikos's friend, works at Larnaca airport, married (his wife is never named), two children (a son and a daughter). Pavel met him at the «Θάλασσα» in e1-l15. Lives at οδός Αρτέμιδος 15 near the airport, a big house opposite a school; mobile 99 27 64 03, home 24 62 18 95 (e3-l04–l05). Drives to work, finishes at 15:00 (e3-l19); takes the family to Troodos for the snow (e3-l10).
- **Αντρέας and Σοφία** — neighbours from Limassol (Αντρέας 28, works in a bank; Σοφία a teacher at the primary school by Agios Lazaros, where Nikos's daughter is in her class; mobile 99 61 20 47), son 5, daughter 2; Σοφία's mother is Russian, so she learns Russian. Σοφία drinks her morning coffee at «Θάλασσα» (e3-l01).
- **Κώστας and Ρένα** — new neighbours of Pavel and Sofia from e2-l12: a young couple with two small daughters; Κώστας from Nicosia, tall and dark; Ρένα from Thessaloniki, short and blonde. They spend Christmas (23 Dec – 4 Jan) at Rena's parents' in Thessaloniki; Pavel waters their balcony flowers (e3-l14). Kostas asks Pavel's advice about a laptop (e3-l15).
- **Ίρα** (Ίρα Σοκόλοβα) — Russian, 29, joins Eleni's class on Monday 5 January 2026, three days after arriving in Larnaca (e4-l01). Γυμνάστρια for six years (classes for women and children); has learned Greek for six months by January; speaks Russian and English; plays volleyball, swims, drives but has no car yet and cycles. Lives at οδός Πιαλέ Πασά 40 near Μακένζι, a small flat near the sea; mobile 97 54 12 08. From Monday 19 January works at the gym «Ήλιος» (Ερμού 12, first floor, lift): every morning from 7:00, and the women's class on Tuesday and Thursday at 18:00 (45 € a month, first class free) (e4-l04, l05, l18).
- **Epoch 4 facts (January–March 2026).** Pavel is a προγραμματιστής for ten years, at a big company, from home (e4-l01); he phones his parents every Sunday at 10:00 (e4-l02); his family has four members (he, his brother, their parents); his flat is on the second floor, the building has a lift and a small car park behind it (e4-l16); he opens a bank account at Anna's bank because the landlady wants the rent by bank transfer (e4-l08–l10); a parcel from his parents arrives at the post office (e4-l16). **Do not give Pavel a birthday or a surname.** Ελένη and Κάτια live in flat 4, the second door on the right from Pavel's; their hot water is off for two days (e4-l10). Κάτια's birthday is 15 February (party on Sunday 15 February 2026 at 18:00, e4-l13); she speaks some English and likes dancing and the cinema (e4-l19). Ελένη plays the guitar (e4-l02); her and Κώστας's name day is 21 May. The school «Άλφα»: carnival trip to Limassol on Sunday 22 February (school bus 10:00 from the square by Agios Lazaros, 12 €, back at 19:00), ten-year party on Saturday 7 March at 19:00, phone 24 65 11 20, exams (Ελληνομάθεια A1) in May, closed in August, first lesson after summer on Monday 7 September. Ρένα's grandmother has a village in the mountains an hour from Thessaloniki (e4-l06). Κώστας has a big car; Sunday trip to Troodos with Pavel in March (e4-l20). Νίκος stays late at «Θάλασσα» on Τσικνοπέμπτη, Thursday 12 February (e4-l12). Μαρία has a friend Βάσω in Athens; their house is ten minutes from Nikos's work, the third house on the left in the second street on the right from the square of Agios Lazaros, with a blue door (e4-l18). Άννα walks with her son by the sea in Limassol every Sunday (e4-l15).
- **New in epoch 4:** η κυρία Ανδρούλα — the owner (ιδιοκτήτρια) of Pavel's flat and of Eleni and Katya's; wants the rent by the 1st through the bank; the internet contract is in her name; mobile 99 20 14 77. Η κυρία Δέσποινα Γεωργίου — 72, a neighbour and a morning customer of κύριος Γιάννης; buys milk for her cat every morning; joins Ira's class at the gym (e4-l03, l11, l18). Ο κύριος Γιάννης — name day 7 January; sells kites in February, flowers in March, red eggs before Easter; learns Russian words (e4-l03, l11). Ο κύριος Σταύρος runs the hiring at «Ήλιος» (phone 99 72 30 18). The bank (Ερμού 48): open Mon–Fri 8:30–13:30, new accounts in office 3, phone 24 62 80 15.
- **Epoch 5 facts (March–June 2026).** Timeline: Troodos trip Sunday 8 March; Ίρα buys an old small car on Saturday 14 March for 1500 € (her first car in Cyprus; the bicycle stays on the balcony; she drives κυρία Δέσποινα to church) (e5-l04); Άννα's weekend in Paphos with her son 21–22 March (e5-l05); Easter Sunday 12 April: Pavel goes to the Ανάσταση at Agios Lazaros and then to κυρία Δέσποινα's for φλαούνες (e5-l11); Easter Monday 13 April: Ίρα, Πάβελ and Κάτια drive to Paphos in Ira's car, sleep at the hotel «Αφροδίτη», come back on Tuesday because Katya works in the evening (e5-l10); Thursday 21 May: surprise name-day party for Ελένη at «Θάλασσα» at 20:00 after her conversation club, Κώστας and Ρένα come too; Katya swapped her Thursday shift for Wednesday (e5-l13, l14); Pavel sits the A1 exam in May, results not known yet (e5-l17, l19); Pavel spent his first two weeks in Cyprus in a hotel (e5-l17 model); Κατακλυσμός fair on Φοινικούδες from Friday 29 May (Kataklysmos Monday is 1 June; no end date is stated), Ira loses and finds her purse (e5-l20). **Νίκος**: born and raised in Larnaca, birthday 6 December (Saint Nicholas), grew up in his grandfather's house near Agios Lazaros (the grandfather died ten years ago), studied history at the university in Nicosia for two years and did not finish; met Μαρία at «Θάλασσα» when she came on holiday from Athens with her friend Βάσω; she moved to Larnaca a year later; wedding eight years ago in June at Agios Lazaros, 200 guests; their daughter was born six years ago; Nikos plays football with friends on Sundays (e5-l16). **Γιώργος**: ten years at the airport; hurt his leg and no longer plays football (e5-l09, l11). **Η κυρία Δέσποινα**: her cat is Ψιψίνα; born 1953 in a village near Famagusta, three siblings, married in June 1974, lost her home in the war and came to Larnaca; she and her husband ran a clothes shop on οδός Ερμού from 1980 for 35 years; a son in Nicosia and a daughter in Athens; visited her village once, in 2003; her husband died eight years ago; she comes to Ira's class every Tuesday and Thursday (e5-l07, l19). **Πάβελ**: came to Cyprus in 2025; cannot dance; still not married (e5-l16, l17, l20). **Κάτια**: her grandmother in Russia (e5-l14). **Σοφία**: her class went to the Αλυκή, Nikos and Maria's daughter lost her red jacket there (e5-l09). **Ελένη** came from Athens to the school in 2023. **The school «Άλφα»** (η σχολή): opened in March 2016 with one class and six pupils, moved to the centre in 2018, κύριος Μιχάλης a teacher since 1996 joined then, first A2 candidates in 2021, a hundred pupils in 2025, twelve pupils sat A1 in May 2026 (e5-l17). The internet in Pavel's street was down in the last week of May; the technician comes on Wednesday morning (e5-l14).
- One-off names used in epoch 3: ο κύριος Γιάννης (the corner shop opposite Pavel's building), ο κύριος Μιχάλης (a teacher at the school), ο Σταύρος (gym trainer), the gym «Ήλιος» on Ερμού 12, the language school «Άλφα», ο Ορέστης (an old friend of Nikos from Nicosia, who looks for him at «Θάλασσα» on a Sunday morning, e3-l11). Anna comes to Larnaca by car with her son on a Saturday in December (e3-l19); the Larnaca–Limassol bus takes an hour and a half and costs 4 € (e3-l06), the car one hour (e3-l17). Pavel's flat is five minutes on foot from the bus stop on Φοινικούδες, opposite «Θάλασσα»: a scene that makes him late needs another reason than the distance.
- From the closing role-plays of epoch 4: κυρία Δέσποινα's favourite Cypriot feast is ο Κατακλυσμός (e4-l14); the school party on 7 March ends at 23:00 and guests park in the big car park by the sea (e4-l18); κυρία Ανδρούλα says εσύ to her tenant and takes January's rent in cash for the last time (e4-l08); κύριος Γιάννης sells kites, a big red one at 12 € and a small blue one at 7 € (e4-l11). One-off names, not to be reused: ο κύριος Αντώνης (pharmacist, from Limassol, thirty years in Larnaca, name day 17 January), η Χρυστάλλα Παύλου (saleswoman), ο Τομ (English, Cypriot wife, starts at «Άλφα» in another group).
- From the closing role-plays of epoch 5: the previous tenant of Pavel's flat was a κύριος Σπύρος (one-off name, left no address; letters still come for him, e5-l11); a gentleman lives on the first floor of the building (e5-l04); κυρία Ανδρούλα has another flat to let and a bank colleague of Αντρέας wants it from the end of the month (e5-l19); κυρία Δέσποινα spends a Friday-to-Sunday at her son's in Nicosia while Pavel feeds Ψιψίνα, who slept under the bed those days (e5-l14); κύριος Μιχάλης says εσείς to pupils and is writing a text about them (e5-l17); Κώστας, Ρένα and the girls eat at a taverna at Μακένζι one Saturday (e5-l03); Νίκος and Μαρία invite Ελένη, Κάτια and Κώστας to Sunday lunch at 13:00 (e5-l13).
- Roles without a biography: Σερβιτόρος, Πωλήτρια, Ταξιτζής, Γιατρός, and one-off people with a new name.

**Who knows whom.** Everyone above knows Pavel by the end of epoch 1, so nobody introduces themselves to him again, and nobody asks him what they already know (Anna knows where he is from). A scene where Pavel meets someone needs a new person. When a scene adds a lasting fact (a new job, a move, a pet), add it to this list in the same change.

**Facts added by the quality-audit fixes (December 2026).** Ελένη's family lives in Athens (e1-l15). The menu of «Θάλασσα» prints the landline 24 65 43 21 and has Φραπέ με γάλα at 2,50 € (e1-l20). There is a traffic light on Ερμού just before Anna's bank (e3-l03) and a roundabout on the way to Giorgos's (e3-l04); Pavel's doctor's appointment is at ten (e3-l18). Anna's Sunday walk in Limassol is on the Molos promenade (e4-l15). In Paphos on 21–22 March Anna and her son saw the harbour and the castle, not the Tombs of the Kings (e5-l05; the Tombs are in e5-l10). The technician came an hour late to «Θάλασσα» on 15 April because of traffic (e5-l11).

Places are real: Λάρνακα (Φοινικούδες, the centre, the airport), Λεμεσός, Λευκωσία, Αγία Νάπα; prices in euro; Cypriot mobile numbers start with 99/96/97 and have 8 digits; shops close early on Wednesday and Saturday afternoons; the language is Standard Greek even when the setting is Cypriot.

## Lesson types

Set `type` on every lesson as the curriculum says (`core` is the default when omitted).

### core: new material (12 per epoch)

1. `{ kind: "words" }`: 8–12 new words in `words` (exact `el` from the deck). Words missing from the deck go to `extraWords` with `tr` (Russian-letter transcription with a stress mark, as in the deck) and `ru`. Every new word appears **at least twice** in the lesson: in the text, and in an exercise answer or the write model.
2. `dialogue` (8–12 lines; in A2 epochs up to 16) or `reading` (6–12 sentences). Use most of the new words and show the grammar point several times. See «Texts» for what makes it real. **Marks:** every line that shows the rule of the next `grammar` step carries `mark: [...]`, the exact stretches of `el` to highlight (the article + noun group for a case, the aorist form, the clitic + verb), usually 3–10 per text and nothing the rule is not about. A mark must be a whole word or phrase of its line, and every occurrence in the line is marked, so take a longer stretch when a short form also appears in another role («τον καφέ», not «τον»); when the same word stands once bare and once after an article (μόνο μαύρο / το μαύρο), add the longer stretch as a second mark: the earlier, longer one wins where they overlap (the validator warns otherwise). Mark each form once or twice, not every repeat, and only the stretch that is the rule (`κοντά`, not `Είναι κοντά`). Never put markup into `el`. Above the text the step shows a caption «Новое в диалоге» (in a practice lesson «Повторяем…»; before a `pin: true` summary step «Собираем вместе…» and «Сводка — на следующем шаге»), then the grammar step's title on its own line. Add `focus` to the grammar step only when a different name tells the learner more (the forms the text shows, or what is really new in a summary); write it like a title, with a capital. The focus must be true of both the rule and the text: do not name forms the text does not contain.
3. `grammar`: one point, with a `topic` (see «The grammar tab» below), explained in short Russian sentences (no final periods in `p` blocks). Give a table, examples taken from the dialogue, and the typical mistake of a Russian speaker (a real learner error, not a simplified rule). Check every «only this form» or «always» claim against a dictionary: epoch 2 taught «λίγο/πολύ только со средним родом» and «у μπορώ будущее только θα μπορώ», both false. If the practice needs a form the table does not show (a plural ending, a stress shift), add it to the table.
4. `practice`: 14–18 exercises using only this lesson's words plus earlier vocabulary:
   - 5–7 `gap`: one `___`; the answer is short and is the form the lesson teaches; `hint` says what to put («хотеть: мы», «3: средний род»), never the answer or its Russian word. Add `— перевод` to the prompt when the meaning is not obvious. Use `options` only when choosing is the point (ο / η / το).
   - 4–5 `translate`: Russian → Greek, up to 8 words in A1 and up to 14 in A2. Follow the `accept` policy below.
   - 2 `listen` (at most one is a line of the lesson's text; the other is a new sentence from the lesson's words), 1 `build` (4–8 words; `extra` holds 2 wrong forms that are not in the answer), 2 `spot` (one may be a correct sentence: no brackets, and `fix` is identical; the other carries the step's «Типичная ошибка»). These counts are a budget, not an order: vary the order and the mix between lessons, and let the answers grow longer through the section (see «Not slop» below).
5. `write`: a short personal task (3–6 sentences) with `hints` (lowercase `check` keywords without accents, for example `"μενω"`) and a `model` in Pavel's voice that is true to his persona. In A2 epochs a core lesson may end with a short `essay` (60–90 words) instead.

### practice: no new grammar, harder work (4 per epoch, before each task)

Practice days must feel like the hardest days of the week.

- No `words` step, and therefore no new words: the validator rejects `words` or `extraWords` in a lesson without a `words` step. A word a practice text needs is glossed in the text, or taught in the core lesson before it (`η κίνηση` went to e5-l11, not to the task lesson e5-l15).
- One long text: `reading` of at least 120 words in A1 (150–300 in A2), and one listening text: a `dialogue` or `reading` with `listenFirst: true`, 6–10 lines. Each is followed by its own `practice` step, so its comprehension questions refer to it. The two texts are different genres (see «Texts»).
- 18–25 exercises in total:
  - 5–8 `choose`: comprehension of the text before them; 3–4 options; questions and options may be in Russian (A1) or in simple Greek (A2), like the exam. Distractors are details that *are* in the text about someone or something else, never absurd options («Ничего», «Не сказал»).
  - Transformations with `gap` and `translate`: change the person, number, tense or case («Перепиши во мн. ч.», «Скажи то же в прошедшем»), with the source sentence in the prompt: `"Μένω με τη φίλη μου. → Η Κάτια ___ με τη φίλη της."`.
  - 2–3 `listen` sentences built from the text.
  - 3–4 `translate` of longer sentences that together make a short paragraph.
  - 2–3 `spot`.
- Optionally finish with a `write`.

### task: AI-reviewed work (3–4 per epoch)

- A short `reading` that works as a model (how such a letter, message or story looks): with the opening and closing a real one has (`Γεια σου, Πάβελ!` … `Φιλιά, Ελένη`), then 3–5 `choose` questions in a `practice` step, plus 3–5 `gap` / `translate` that rehearse the exact phrases the essay needs (not lesson-2 gaps).
- An `essay` step:
  - `task`: in Russian, concrete, about the learner's real life, naming the addressee and the situation.
  - `requirements`: what must be in it — content points, grammar to use («используй аорист», «минимум три союза: όταν, επειδή, αλλά»), the register (informal/formal letter) and the opening/closing formula.
  - `words`: the length from the curriculum.
- A `speak` step:
  - `title`.
  - `scenario`: who, where, what happens, in 2–3 Russian sentences, with one complication (the shop has no small size; the taxi is late).
  - `aiRole`: who the AI plays, with the facts it needs: «продавщица на рынке в Ларнаке, помидоры по 2 € за кило, сдачи с 50 € нет».
  - `goals`: 3–5 things the learner must do in the conversation (ask the price, bargain, pay by card…).
- Optionally a short `practice` (6–10 exercises) with the language needed for the task, before the essay.

### The grammar tab («Грамматика») and the words of lessons

The owner's rule: whatever a lesson teaches must appear in the separate tabs without hand work. The one hand-written part of the «Грамматика» tab is «Коротко» at the top of each topic page (`src/grammar/summaries.ts`, rule 12 below).

- **Every `grammar` step names its `topic`**, an id from `REF_TOPICS` in `src/grammar/reference.ts`: `sounds`, `articles`, `nouns`, `accusative`, `genitive`, `prepositions`, `adjectives`, `pronouns`, `likes` (нравится, болит, есть, холодно: sentences Russian builds without «я» as the subject), `present`, `na`, `future`, `imperative`, `past` (the aorist), `syntax`, `numbers` (numbers and quantity), `time` (clock, days, dates, years, πριν από, εδώ και), `speech` (etiquette and fixed phrases only). `overview` is hidden and not used. The «Грамматика» tab is split by topic, not by lesson, and collects its rules from the lessons. The validator rejects a grammar step with no topic or an unknown one.
- **A step that teaches a second thing lists its other pages in `also`** (`topic: "present", also: ["likes", "na"]` for «Μου αρέσει να…, παίζω и глаголы на -ώ»). The rule is then shown on those pages too, under «Ещё по теме»; tag its blocks so that the second page gets only what it lacks (rule 22).
- **Three fields say where a rule shows on the tab** (the lesson always shows every block):
  - `aside: true` on a block (`p`, `ex` or `table`): lesson help, vocabulary, culture; the tab skips it.
  - `on: ["topicId", …]` on a block: the tab shows the block only on these pages. Each id is the step's `topic` or in its `also` (the validator checks). On an `also` page, if any block of the step is tagged for that page, only the tagged blocks are shown; if none is, all untagged blocks are. A block tagged with only the other page leaves its own page (the εδώ και blocks of `e4-l01` are on «Время», not on «Существительные»).
  - The practice step after a grammar step shows a short card «Правило», built from the step: its title (or `focus`, if shorter), **one table** and two short rule lines. The table is the first one that is not an `aside`, unless another table has `card: true`. Read the practice step's exercises: when the table they need is not the first one (dates, not ordinals; the verbs by person, not the dictionary list), mark it with `card: true` (at most one per step; it may be an `aside`). The card shows at most 12 rows, and a table of four or five columns must stay readable on a 390 px phone: prefer three columns with short cells. The lines are paragraphs of up to 150 characters; a longer paragraph is shown by as many leading sentences as fit 150 characters, so make the first sentence state the rule. When the exercises need a line that would not be picked (the exceptions of the lesson, the right form after a typical mistake), mark that paragraph `card: true` too (at most two per step). Only gaps and translations are recorded as answered «с правилом»; a practice step with neither (a listening step) gets no card.
  - `pin: true` on a step: a summary step («Все типы существительных», «Настоящее время: все глаголы»); its own page shows it first under «Из уроков».
- **New grammar that fits no topic gets a new topic**: add an entry to `REF_TOPICS` (id, Russian title, a short hint of Greek forms) at its place in the list, and say so in the report. A new tense or mood gets its own page (the imperfect, the simple future and subjunctive, the passive); rules that pre-taught it get `also` for the new page (`e5-l08` ήμουν / ήθελα for the imperfect, `e4-l17` θα δω for the simple future). Rename a topic when its title stops being true.
- **Rules from the independent review of the tab** (`docs/reviews/grammar-tab-review.md`, December 2026):
  1. File a rule where the learner would look for its table, not by the lesson's theme. A history lesson that teaches thousands and millions is `numbers`; a lesson about jobs that teaches -τής → -τρια is `nouns`.
  2. One grammar point per step, named in the title by its Greek forms («Аорист на -ψα и -ξα», not «Как пройти» or «Что ты уже знаешь»). If the step carries a second point, name both in the title and use `also`.
  3. The rule stands alone, outside the lesson: no «вчера», «в прошлом уроке», «из урока 11», «через два урока», «ещё восемь глаголов», «вещи из урока». Refer to a rule by its title and topic («см. «Родительный падеж»»). A forward reference to an unwritten section names the form («форма для разового действия, να δω, — в разделе 6») and is rewritten when that section exists. The validator warns about «урок N».
  4. Vocabulary, culture and exam notes go into their own blocks at the end of the step, never inside a rule paragraph, and only when the lesson needs them. Mark each with `aside: true`: the lesson shows it, the topic page skips it. Do not mark a note that is the reason for the step's `also` (exam commands on «Повелительное»): tag it with `on` for that page.
  5. Before writing «всегда», «только», «остальные не меняются», «внутри предложения», look for a counter-example in the earlier rules of the same topic and in a dictionary. These failed: «Слова на -μα всегда среднего рода» (η μαμά), «Остальные числа не меняются» (δεκατρείς, διακόσιες), «ποτέ — только вместе с δεν» (— Ποτέ! Τον είδες ποτέ;), «πότε / τι / ποιος — только вопрос» (Δεν ξέρω τι θέλει).
  6. When a new rule widens an earlier simplification, edit the earlier rule in the same change (one clause: «в вопросе — иначе, см. …»). After adding a rule, read its whole topic page from top to bottom.
  7. One name per thing across epochs: verb types «тип γράφω (группа A)», «тип μιλάω (группа B, -άω)», «тип μπορώ (-ώ, -είς)», «тип έρχομαι», «тип κοιμάμαι»; «короткие местоимения» with the series «кого? что?» and «кому?»; «приставное έ-»; cases by the questions «кто? что?», «кого? что?», «чей? чего?». Add new terms to this list.
  8. The full paradigm of a model or irregular verb belongs in a rule of its tense's topic. If a lesson on another topic needs it (μπορώ in the lesson about the clock), give it there and add `also` for the tense's page.
  9. A table shows every form that the topic's practice and the earlier lessons use: all tens, every noun class with its genitive, every gender where the word declines.
  10. The hand-written drill texts follow the same bar and the page's rules word for word: the rules of a drill in `src/grammar/questions.ts` (shown on the drill's own page) and the feedback strings in `questions.ts`, `nouns.ts`, `sentences.ts` (shown after an answer). Same lists, same case names, «ты», no claim that a lesson rule contradicts; a change to a rule is searched for in these files in the same change. Never change question ids, the set of questions or their order: they are progress keys.
  11. The independent review of an epoch reads every topic page the epoch touched as a whole, not only the new lessons.
- **Rules from the quality audit of the tab** (`docs/reviews/grammar-tab-quality-audit.md`, December 2026):
  12. Every visible topic has a «Коротко» in `src/grammar/summaries.ts`, and an epoch that adds a rule to a page updates it in the same change (the validator warns when a topic without a drill has none). At most two rules per topic, each one table and at most four lines. It answers the question the page is opened with, states the contrast with Russian, and uses the names of rule 7. It is not shown in lessons, so it may use any taught vocabulary, but only grammar the written sections teach; one sentence may say what comes later.
  13. The first block of a grammar step is the rule or the table. No openers in the lesson's voice: «Ты уже знаешь…», «Соберём их вместе», «Эти формы нужны в каждом рассказе», «Вот глаголы, из которых…».
  14. Do not retell a rule the page already has: cite it. «Окончания и ударение — как у аористов на -σα», «по правилу трёх слогов», «ν — по правилу артикля». A law is stated once, in the first step that needs it (the stress law in `e1-l01`, the aorist endings in `e5-l01`).
  15. For every new rule ask «what does Russian do here?» and, where it differs, say it in one sentence with the Russian next to the Greek: cases after prepositions, the article, «у меня / мне» against έχω / είμαι / χρειάζομαι, plural after 21, «через», «свой». Write «как в русском» only after checking a counter-case.
  16. One «Типичная ошибка» block per step, at most two errors, and never a new rule inside it. If the correction needs a rule, the rule gets its own block above.
  17. A workaround for an untaught form is written once per topic page, in the first rule that needs it, and names what to say instead in one sentence; later rules of that page say «те же формы, что после μπορώ να».
  18. «Иногда», «обычно», «часто», «немного иначе» are followed at once by the list or the condition; if you cannot give it, cut the word and the claim.
  19. A table has every head cell filled (the validator warns), one meaning per column and rows of one kind. No column that repeats one sentence; no table in which rules and word lists alternate.
  20. Every `ex` shows the rule of its step. A useful phrase that does not is a dialogue line or an `aside`.
  21. A verb's paradigm in a step of another topic is an `aside` as soon as the tense page has it; check this when a summary step («все глаголы», «все типы») is written.
  22. Tag the blocks of an `also` step with `on`: the second page then shows the tagged blocks only, so tag exactly what that page lacks, and add the step's own topic to the tag when the block must stay on its own page too. A block that belongs only to the other page is tagged with that page alone. Drop an `also` whose lines the page's «Коротко» already has.
  23. Wishes and fixed formulas are collected: each new one (Περαστικά, Με γεια, Καλό Πάσχα) is added to the table «Что говорят, когда…» in the «Коротко» of «Этикет и готовые фразы», not left only in an `aside` of the lesson that met it.
  24. A summary step replaces reading the earlier ones: it carries the full table (all classes, all cases taught) and `pin: true`, and after writing it the earlier steps of the page are trimmed of what it now says better.
  25. An irregular aorist (or another irregular form) taught by any lesson is added to the alphabetical list in the «Коротко» of its tense page in the same change.
- **The drill tables grow with the course.** A new section adds, in the same change, its new verbs, adjectives and forms to the tables of the generated drills: aorists to `src/grammar/aorist.ts` (and to `PAST_FORMS` in `src/lib/greek.ts`), present-tense verbs to `src/grammar/verbs.ts`, nouns to `src/grammar/nouns.ts`, and adjectives, numbers, time expressions, pronoun and preposition frames, future verbs and «нравится / болит» nouns to `src/grammar/forms.ts`. The tables are append-only: add rows at the end, never edit, reorder or delete a row, because question ids are derived from them and stored in progress. A new tense or form (the simple future, the imperfect beyond the ready ήθελα, ήξερα) gets its own generator in `src/grammar/drills.ts`; when section 6 teaches the simple future, the `future` drill (θα + present only where it is the one future or the lesson's own sentence) is extended there. `npm run test:drills` must pass: it rejects a changed old id and a word that no lesson teaches.
- **Words need nothing extra**: `words` and `extraWords` of a lesson appear in «Слова → Слова из уроков» as soon as the lesson is started.

### The closing role-play of a core or practice lesson («Разговор»)

Every core and practice lesson ends with one short `speak` step, the last step of the lesson: five minutes of talking in voice mode with ChatGPT or Claude, about this lesson's material while it is fresh. Task and test lessons keep their own longer `speak`.

- **The AI is a teacher in a role, not a script reader** (the owner's decision after trying lesson 1 in ChatGPT and Claude, December 2026: «we are trying to replace a human teacher, so flexibility is a pillar»). The prompt in `aiPrompts.ts` now tells the AI that:
  - the quoted lines are a backbone and the vocabulary limit: it may reorder, repeat or shorten them, but adds no words or topics;
  - a goal is met by its meaning in any Greek; the AI leads the learner to each goal inside the role and never says the learner's line for them;
  - when the learner misses a goal, is stuck or speaks Russian, the AI steps out for one short Russian sentence (what to do, the Greek for it) and waits for the learner to say it;
  - a mistake that changes the meaning or is in a goal phrase is corrected at once (right version, learner repeats); other slips wait for the end;
  - at the end the AI gives a short spoken summary in Russian with the 2–3 main mistakes; the scored review comes after the learner types «разбор».
- **Write for a learner who does not remember the goals.** In voice mode they are not looking at the screen. Every learner goal needs something in the AI's lines that leads to it (an offer, a question, a pause after a mistake of the character). A goal that only the screen announces fails: in e1-l01 nothing led to «Νερό;», and both ChatGPT and Claude ended up saying the learner's line themselves. Where the taught words are too few for an in-role lead (lessons 1–3), keep such a goal last, so that one Russian hint from the AI is enough.
- **Only what is taught.** `aiRole` names the tenses and then, after the words «По порядку:», gives the AI's Greek lines in «…», in order. These lines are the level control (the prompt tells the AI to use no words beyond them, the learner's answers and numbers), so check every one like a typed answer: taught in this lesson or earlier. Do not write «слова уроков 1–N»: the AI has not seen the lessons. Where a real person would ask something untaught (the time by the clock, a colour, a price above the taught numbers), say in the role that the AI does not ask it. The app shows the learner the role only up to «По порядку:»; the lines are behind «Показать реплики собеседника».
- **Every line has its trigger.** An answer in `aiRole` («на вопросы: …») needs a goal whose question leads to it, and every question in a goal needs an answer in `aiRole`. The AI does not give away what a goal asks for.
- **Voice only.** Nobody can point or see. If the scene has things (food, a photo, a bag), the scenario says what they are and in what order the learner names them.
- **Every branch ends.** If a goal offers two answers (accept, or propose another time), the role has a line for each, and the scene ends with something agreed.
- **3–4 `goals`**, each with the Greek opening the learner needs (`Το σπίτι του …`), not the whole sentence to read aloud; facts the learner must use go into the scenario in Russian. At least one goal makes the learner ask a question.
- **One small complication, and it varies.** At most half of an epoch's complications are «the AI mishears, the learner corrects», and no two are the same mishearing. Others: changes their mind, answers off the point, cannot do the first plan, wants a lower price, has the wrong thing. A wrong guess must adapt to a learner who plays themself («спрашивает о том, кого ученик не называл»), not state a fixed wrong fact. In epoch 1 keep it tiny.
- **A situation, not a quiz:** a person from «The people» or a stranger in Larnaca wants something. The lines you write for the role never say «повтори» or «скажи по-гречески» (helping in Russian is the prompt's job, not the character's), and the scene is not a test on the lesson's text.
- **Not a copy** of the lesson's dialogue or of the epoch's task role-plays: same language, another situation or another partner. Facts match «The people»; one-off strangers get names used nowhere else in the course.
- **Register.** `aiRole` says εσύ or εσείς. A stranger who serves the learner (driver, waiter, clerk) says εσείς; at least one scene in three with a stranger has the AI say εσείς, so that the learner hears the forms they must produce.
- **The learner is anyone.** The AI does not know the learner's name or sex: no guessed name, no gendered Russian in the scenario, and the Greek samples work for a man and a woman or give both (`Ο Πάβελ είμαι. / Η Όλγα είμαι.`). «Ты» to the learner in the Russian.
- **Personal data.** A scene never asks for the learner's real phone number, address or surname: «можно выдуманный».
- **Short, so the chat link opens pre-filled:** `title` + `scenario` + `aiRole` + `goals` together stay under about 850 characters (Greek and Cyrillic letters cost six characters each in a link). The validator warns when the link does not fit.
- Position: append the step at the end of `steps`. Never insert it earlier: progress is positional.
- **Scene logic** (from the review of epoch 2): a mishearing states something false, so that «Όχι, …!» is the right answer to it (`Αύριο; Ωραία! Τα λέμε αύριο!`, not `Αύριο δεν μπορείς, σωστά;`). Check every `το βράδυ` / `αύριο` against the scenario's time of day. Every question the AI asks, its first line included, has a goal that answers it; a reactive line carries its trigger («на угощение: …»). The learner never asks what is visible in the scene or was just read in the lesson. «Not a copy» includes the closing role-plays of earlier epochs (same partner + same plan is a copy). A lasting fact first stated in an AI line goes into «The people».
- **Turns and values** (from the review of epoch 3):
  - One goal, one turn. If an AI line must come between two of the learner's sentences (the complication, a counter-question), the sentences go into separate goals, or the goal marks the turn («потом», «после его «Ωχ!»»).
  - The complication costs the learner a sentence. The AI states the obstacle and stops; the way out is in a goal, not in the same AI line.
  - Test every free value over its range. Where the learner invents a number, an age or a colour, try the smallest and the largest sensible value against the AI's reaction and the forms taught (ages 3 and 4 need τριών, τεσσάρων; «κάνει ζέστη» fails at 3 degrees). If the range is not safe, the scenario gives the value.
  - A goal that ends in `στη …` / `στον …` must be right for every word the screen offers for the gap (στην κυρία, not στη κυρία).
  - Nobody asks what they knew an hour ago: check each question against where the character was that day. A present-tense question about the weather is about now.
  - No bare «Γιατί;» from a stranger who serves the learner.
  - Durations and prices are facts: search the epoch for the same route before writing a ride time or a fare.
  - At most a third of an epoch's closing role-plays are phone calls.
- **Answers and cast** (from the review of epoch 4):
  - For every question in `aiRole`, find the learner sentence that answers it. If it stands in a goal after another sentence, the goal starts it with «Потом …:». A goal may hold two questions; it may not hold two statements that answer two different AI lines.
  - An AI line with two questions needs two answers in the goals, or it is cut to one question.
  - An answer in `aiRole` must not contain the answer to the learner's next question (job and tenure in one sentence).
  - Neither a goal nor the scenario prints what another goal asks the learner to produce or find out (the vocative of the partner's name, a whole `μην` sentence in the `μην` lesson, «аптека не рядом» before «Είναι μακριά;»). When a goal announces a number of questions, count them.
  - The `να`, `θα`, `όταν` / `αν` rules apply to `aiRole` and `goals`: list every such clause in the self-review, as for typed answers (`για κάθε Σάββατο βράδυ … να δουλεύετε`, not `για το Σάββατο … να δουλεύετε`).
  - Cast per epoch: at least a third of the scenes with a person from «The people», the epoch's new character in at least one, and the learner saying εσύ in at least a third.
  - Motifs already used twice, not to be used again: a neighbour's wrong idea of the weather back home (e3-l07, e4-l14); reassuring a language learner about mistakes (e3-l13, e4-l17); on the phone, the owner repeats a booking wrong (e2-l01).
  - Aim at a link of about 7700 characters, so that a review can add a word.
- **Alternation and gaps** (from the review of epoch 5):
  - The AI speaks after every learner turn. If the learner's next move is a question, the AI still needs an unconditional line before it (a reaction: «Α, καταλαβαίνω.», «Α, ωραία!»). Check by listing the scene as strict alternation AI → learner → AI.
  - Print the facts, leave the form. At least one goal per scene leaves as the gap the verb or clitic the lesson teaches, best of all the one the AI has just said in another person. A goal whose only gap is a noun from the scenario is a sentence to read aloud.
  - The Russian of the scenario must not name a thing whose Greek word is untaught when the learner has to say it («таблетка» → το χάπι; write «лекарство»).
  - Motif used twice, not to be used again: «χωρίς X δεν …ουμε Y», then the official gives in (e5-l02, e5-l07).
- Reviewed like an epoch: read every `docs/reviews/epoch*-speaking-review.md` before writing the role-plays of another epoch.

### test: exam format (the last lesson of each epoch, and the mock exams)

Full-length mock exams are not lessons: they live in `src/program/examA1.ts` (types and marking in `exam.ts`, screens in `src/sections/exam/`), follow the official sample paper task by task (answers per task 7/6/4/4 and 7/6/4/6, points 7/6/6/6, 30/25/40/10–12 minutes), use strangers instead of the course's people, give instructions in Greek only, and get their own independent review (`docs/reviews/exam-a1-review.md`). Epoch 6 should end with a second one (A1, after aorist and future) and epoch 8 with an A2 one. Every statement about the real exam shown to the learner must be in the official guide.

Follow the four parts of Ελληνομάθεια, scaled to the epoch's level:

1. **Reading:** a `reading` (A1: 80–150 words, A2: 150–300 words) in an exam genre: a notice, a menu or price list, an advert, a short message, a form, a short article. Not a personal letter if the epoch already had one. Then `practice` with 6–8 `choose`.
2. **Listening:** a `dialogue` or `reading` with `listenFirst: true`, then `practice` with 5–8 `choose`.
3. **Language use:** `practice` with 12–15 exercises that cover **every core lesson of the epoch at least once** (list the lessons against the items before you finish); include one connected mini-cloze (3–4 gaps in consecutive sentences of one short text).
4. **Writing:** one or two `essay` steps (a short message and a longer text, like the exam), with requirements that name the epoch's grammar. In A1 the short one may be a form (όνομα, ηλικία, πόλη, τηλέφωνο) followed by a message.
5. **Speaking:** a `speak` step: introduce yourself, describe something, then a role-play from the epoch's themes.

No `words` step in a test.

## Texts: dialogues and readings

The texts are what the learner remembers. They must read as something that happened in Larnaca, not as a grammar display.

- **One genre per text, and never the same genre twice in a row** across the epoch: a conversation at a counter, a phone call, a WhatsApp exchange, a note on the fridge, a menu, a shop sign, a timetable, an advert, a form, a short story about a neighbour, a letter. An epoch with twenty texts has at least eight genres.
- **At most two self-presentation texts per epoch** («Με λένε … Είμαι από … Μένω … Δουλεύω … Η οικογένειά μου …»). Epoch 1 had five; the learner needs other shapes. **Each unit (core×3 + practice + task) has at least one functional non-dialogue text**: a form, a notice, a timetable, a price list, an advert, a note, a message thread.
- **Every text has a reason to exist**: someone wants something (a bigger phone, milk and bread, to not speak Russian today). The reader can answer «what did they want, did they get it?».
- **One imperfection per dialogue**: a hesitation (Ε… να δω), a check (Μόνο αυτά; · Με γάλα;), a correction (Α, όχι, συγγνώμη), a number or a price, a real place. Without it the dialogue is a form-drill.
- **Rotate the closings and openers.** Not every dialogue ends with Ωραία! / Εντάξει! / Τα λέμε! / Καλή όρεξη!. Do not use the same final line twice in an epoch. Rotate with Έγινε, Μάλιστα, Τέλεια, Πάμε, Καλά, Τέλος πάντων, Άντε, or simply end on the content.
- **Untaught words in texts** are allowed only as transparent fixed phrases (Ορίστε, Εμπρός;, Κανένα πρόβλημα, Φιλιά) or as the 1–2 words a scene cannot do without, at most 3 per text, each glossed by the Russian line. They are never typed answers.
- **Untaught grammar** may appear only inside a fixed phrase the learner hears whole (Τι θέλετε; in lesson 5) and never as an exercise answer.
- **Recycling**: every text reuses at least three words from the two previous lessons and one structure from the previous unit. A practice text reuses something from every core lesson of its unit.
- **Russian lines** are translations a Russian would say, not glosses: «Ты где?» for Πού είσαι;, «Беру!» for Το παίρνω!. A Russian line may not explain the gender in brackets («А это (она)?»): if the Greek needs that, the Greek line is wrong.

Good (e1-l19): `Πάω στο σούπερ μάρκετ. Θέλεις κάτι; — Ναι, ευχαριστώ! Ένα γάλα και ψωμί, παρακαλώ. — Εντάξει. Μόνο αυτά; — Και δύο μήλα για τα παιδιά.`
Bad (e1-l06): `Δουλεύω στο σπίτι. Η δουλειά μου είναι εκεί.` — says nothing; nobody says it.
Bad (e1-l13): `Το σπίτι μας είναι μικρό, αλλά η κουζίνα μας είναι μεγάλη.` in a text about Nikos's house — a sentence inserted only to show μας.

## Grammar before typed

The owner's rule for the whole course (audits `docs/reviews/epoch1-…epoch5-grammar-before-typed.md`, December 2026): **every answer the learner must produce** (gap, translate, build, «найди ошибку», and the forms a `write` hint, essay requirement or `speak` goal demands) **comes from a grammar rule explained in this lesson or an earlier one, or from a ready phrase given to learn whole.** If there was no real explanation, there is no exercise on it. Before you write an exercise, name the rule or the phrase table it rests on; if you cannot, change the exercise or teach the phrase first. The patterns the five audits found:

- **The model for an early form is a ready-phrase table with a pointer.** `{ kind: "table", aside: true, head: ["Готовые фразы: выучи целиком", "По-русски"], … }`, then one line «Пока учи эти фразы целиком. Почему так — в правиле «…» (раздел N)». e1-l03 (από τη Ρωσία, στην Κύπρο), e3-l03 (με το αυτοκίνητο, Πάρε με τηλέφωνο!), e5-l12 (Συγγνώμη που άργησα). There are two kinds of phrase table. (1) «Готовые фразы: выучи целиком» (`aside: true`, with the pointer line): short phrases whose words are known and whose grammar comes within a few lessons (από τη Ρωσία, με το αυτοκίνητο, Συγγνώμη που άργησα). An exercise may ask for such a phrase exactly as the table gives it, never for a choice inside it. (2) «Готовые фразы» for hearing and saying (e3-l08: Μπορώ να πληρώσω με κάρτα;), whose grammar is a section away: dialogues and speak goals only, never typed («Not slop», rule 5).
- **A rule stated only in `explain` is not taught**: `explain` is read after the answer. Every `explain` must be traceable to a grammar block.
- **A hint that names the form («ср. р.», «вин. мн.», «τη или την?») often hides a missing rule.** If the hint has to dictate gender or case because no rule lets the learner decide, the exercise is ahead of the grammar. Naming the slot is right when a taught rule decides the form; check that one does.
- **Each rule has one home lesson that can practise it.** Give a form that shows up early as a ready phrase and state the rule in the lesson of its topic (the ν of τη / την lives in e1-l09, not in e1-l03, where the accusative is still unknown).
- **Practice, task and test lessons have no grammar step that teaches something new (e1-l10 has only a summary table), so they cannot introduce a phrase.** Everything their exercises, essay requirements and goals need must already be a rule, a word entry or a phrase table of an earlier core lesson. Their model texts are reading, not teaching: a new idiom of their text may be asked in `choose`, not typed (κάνω τα ψώνια, μάθημα ελληνικών, Συγγνώμη που …).
- **Never practise the next core lesson's rule one lesson early** (`με το αυτοκίνητο` in e3-l05 before «на чём едешь» in e3-l06). If a task needs it, put it in the previous core lesson's ready-phrase table.
- **A translate answer may not hinge on a preposition or collocation that only the text shows** (ρέστα από, το κλειδί για, βλέπει στη θάλασσα, μετά το μάθημα, μαζί σας). Ask which word of the answer the learner could not choose from the rules and word entries; that phrase goes into a word example or a phrase table first.
- **An adverb that starts working as a preposition needs a line when it is first typed** (μετά «потом» → μετά το μάθημα; μαζί «вместе» → μαζί μου). **Place words with από / σε are a closed list** (e2-l13, e3-l03): a new member (δεξιά από, later γύρω από, ανάμεσα σε) is added to a table before a `translate` needs it.
- **A construction with a slot names the case of the slot and shows it in the masculine singular** (εδώ και έναν χρόνο, not only δέκα χρόνια).
- **Preposition + accusative is stated in e1-l09** (σε, από, με, with the Russian contrast); e2-l11 adds για, e3-l06 is the full treatment. **A person's name takes the article** (η φίλη μου η Άννα, με τον Πάβελ) is stated in e1-l13. Phrases with a preposition, a country, a city or a name are ready phrases before those lessons.
- **The three -ος feminines** (η Κύπρος, η Λεμεσός, η οδός; later η είσοδος, η έξοδος) change like masculine nouns with a feminine article: στην Κύπρο, στη Λεμεσό, την οδό; της Κύπρου. Stated in e1-l06 and e3-l03; a new one gets a line where it is first typed.
- **A word card with several forms («τρεις, τρία», «νόστιμος, -η, -ο») is not a rule for choosing between them.** A new adjective, noun or verb is drilled only in the cells of the paradigm taught so far (κλειστά waits for the adjective plural of e2-l12; no adjective genitive such as της αρχαίας Ελλάδας until a lesson declines one).
- **A verb of a type not yet taught gets a full table and a warning, not an inline list** (μπορώ in e2-l01: «не группа A и не группа B», six forms to learn whole, pointer to the type's rule).
- **An aorist form may be typed only if its verb stands in an earlier grammar table or note.** «У большинства глаголов на -ζω и многих на -νω» does not license a verb by itself (χάνω → έχασα had to be added to the e5-l01 table).
- **Imperative + pronoun (πάρε με, γράψε μου, πες μου, δώσε μου) is ready-phrase material until section 7**: fine in dialogues and copied requirements, never the answer of a translate, gap or build unless a table has said «выучи целиком».
- **Build tiles count as drilling.** A distractor that differs from the answer only by an untaught form (`τη` against `την` in e1-l03) turns a ready phrase into a grammar choice; take distractors from the lesson's own topic.
- **Deck examples count as taught phrases** (`src/data/words.json`, field `ex`: `Έχει πολύ κόσμο σήμερα.`). A generator may rely on them; an auditor checks them before reporting a phrase as untaught.
- **When the shown answer is an idiom and the rule-made variant sits in `accept`, add `explain`** (`Είστε ανοιχτά;` with `ανοιχτοί` accepted).
- **Keep doing what e2-l16, e2-l18, e3-l08, e4-l17 and e5-l03 do:** state the limit of the rule («Пока говори так…», «только узнавать»), name the section where the rest comes, test forms for recognition only with `choose`, and keep every exercise, write hint and speak goal inside that limit.

## Typed exercises

### Designing a Russian prompt for `translate`

The Russian sentence must have **one** natural Greek rendering, up to the variants you list. Before writing it, ask: could a good learner translate this differently and be right?

- Tense: Russian perfective future («приедешь») has no A1 Greek equivalent; use present-meaning sentences in A1 («Когда ты приезжаешь?» → `Πότε έρχεσαι;`).
- Articles: Russian has none. If both «Έχω τα κλειδιά» and «Έχω κλειδιά» fit, list both, or make the sentence specific («свои ключи» → `τα κλειδιά μου`).
- Idioms: «Как ты?» is both `Πώς είσαι;` and `Τι κάνεις;` — list both or ask for «Как дела?».
- Word order: Greek adverb and object order is free-ish. Use the neutral order as `answer` (`να μιλάω καλά ελληνικά`, not `ελληνικά καλά`) and list the marked one in `accept`.
- Numbers, names and places remove ambiguity; prefer them.

### `accept` policy (enumerate, do not guess)

**The answer checker (`checkAnswer` in `src/lib/greek.ts`) already accepts these on its own; do not list them:**

- the subject pronoun of a 1st/2nd-person verb, at the start, right after the verb or at the end, added or dropped (`Μένω…` = `Εγώ μένω…` = `Μένω εγώ…`; `Πού δουλεύεις;` = `Εσύ πού δουλεύεις;`). This works for verbs in the deck; 3rd-person pronouns (`αυτός`, `αυτή`) are **not** automatic;
- `μία` / `μια`, `-ουν` / `-ουνε`, the -άω doublets (`μιλάω` / `μιλώ`, `μιλάει` / `μιλά`, `μιλάμε` / `μιλούμε`, `μιλάνε` / `μιλούν` / `μιλάν`), `καινούριος` / `καινούργιος`, `αβγό` / `αυγό`, `επτά` / `εφτά`, `οκτώ` / `οχτώ`, `εννέα` / `εννιά` (also in δεκα- and -κόσια);
- a final ν kept where it is not needed (`την Δευτέρα`, `στην Λεμεσό`, `δεν βλέπω`): tolerated, because most modern grammars allow it. A ν dropped where it is required (`δε καταλαβαίνω`, `τη Κύπρο`) stays wrong.

Everything else is yours. For every `translate` and typed `gap`, go down this list and add each variant that applies:

1. **Subject pronoun** in a second clause or after a topic (`Τα κλειδιά; Εγώ δεν τα βρίσκω.`) is not automatic: the checker only adds it at the start of the whole answer, after the verb or at the end. And for the 3rd person: if the Russian has «он / она / они», accept the form with `αυτός / αυτή / αυτοί` (`Είναι από την Κύπρο.` / `Αυτή είναι από την Κύπρο.`).
2. *(automatic: μία / μια)*
3. *(automatic: 3rd plural doublets)*
4. **Final ν**: `answer` always writes `δεν`, `την`, `στην`, `τον`, `στον` (ν kept before vowels and κ, π, τ, μπ, ντ, γκ, τσ, τζ, ξ, ψ; `τον`/`στον` keep it always). Before the other consonants `answer` writes `τη` / `στη` (`τη Δευτέρα`); the kept ν and `δε` / `δεν` there are handled by the checker. Never accept `δε καταλαβαίνω`, `δε τρώω`, `τη Κύπρο`: those are the mistakes the course teaches against.
5. **Optional words**: `χρονών` after an age, `παρακαλώ` at the end of an order, `κι` for `και` before a vowel.
6. **Order**: time words first or last (`Αύριο θέλουμε…` / `Θέλουμε… αύριο`); «а я — в Ларнаке» with `και εγώ` / `κι εγώ` / `αλλά εγώ μένω`.
7. **Two taught phrasings** of one meaning (`Είναι καλή ταβέρνα;` / `Είναι μια καλή ταβέρνα;`), including `ένα` / `το` when the lesson's own text uses the other.
8. **Gender of the speaker**: when the answer has a 1st-person adjective, accept the feminine too (`άρρωστος` / `άρρωστη`).
9. **Clitic topic**: accept both `Ο χάρτης; Τον έχω.` and `Τον χάρτη; Τον έχω.`
10. **Order with πονάει / αρέσει**: `Με πονάει το κεφάλι` / `Το κεφάλι μου πονάει` / `Πονάει το κεφάλι μου`.

What is **not** accepted: a less-taught synonym (όμορφος for ωραίος in A1), a different tense, Cypriot forms (εν, τζαι, έσσω).

### `gap`

- The answer is one form; the hint names the slot (`"быть: вы"`, `"артикль: вин. мн."`). If two forms fit the slot (`επειδή` / `γιατί`, `είστε` / `είσαστε`), list them in `accept`.
- Everything the learner needs is in the prompt or the hint; never rely on a dialogue line they may not remember.
- A transformation gap shows its source: `"Έχω ένα παιδί. → Έχω δύο ___."`.
- If the gap is followed by μου / σου / σας…, check whether the answer needs the second accent (`η διεύθυνσή σας`); if it does, move the possessive out of the prompt.
- `options` only when choosing is the point (articles); the app records an answer chosen from options as «hinted».

### `build`

A build has at most 9 tiles (the validator's limit), so a long two-clause sentence is a `translate`, not a build. Joining two sentences into one (`που`, `όταν`, `επειδή`) is a `gap` whose prompt prints the two source sentences, never a `translate` with Greek in `ru`. One sentence per build, and no adverbial that can move to the front or the back (`όλη μέρα`, `σε παρακαλώ`, `το βράδυ`, `αύριο`): the first tile is lowercased (`sentenceTiles`), so nothing gives the order away. Tiles must assemble in exactly one natural order. Do not use a sentence whose adverb or object can move (`Μιλάμε λίγο ελληνικά` is borderline), and no yes/no question with είναι + adjective (`Η ομπρέλα σου είναι μεγάλη;` = `Είναι μεγάλη η ομπρέλα σου;`). `extra` tiles are wrong *forms* of answer words (ένας for έναν, τη for την), not unrelated words, and each must make the sentence ungrammatical, not merely different from the Russian: no other person of the verb when the Russian is impersonal, no τον / το for «его». A build is never the same sentence as a translate or listen of the same step.

### `spot`

The learner taps one word, and a tap counts only inside the brackets. So put inside the brackets every word whose replacement would repair the sentence: `[Υπάρχει έναν φούρνο]`, not `Υπάρχει [έναν φούρνο]`, when `Έχει έναν φούρνο` is taught. If the error is a missing word, bracket the two words around the hole: `Μου [αρέσει περπατάω]`. The position of the correct sentence varies from step to step (not always the last of the run), and a step may have none.

The bracketed part must make the sentence **ungrammatical in every reading**, not just wrong for the Russian line. `Θέλω να [πάει] στη θάλασσα` is a correct sentence («хочу, чтобы он пошёл»): not a spot item. `Θέλω [πάω] στη θάλασσα` (no να) is. Watch for readings you did not intend: `Είναι [τρία] και δέκα` is a grammatical price (3,10 €), so a clock item needs `Τι ώρα είναι;` in front. The `explain` names the rule in one line.

### `listen`

3–8 words, with a stress or spelling point in them (double accent, final ς, ει/οι). At most one item per step is a line of this lesson's text; the others are new sentences from the lesson's words, so that the dictation is listening and not memory. Numbers are written in words in `el`; the checker also accepts them typed in digits (`Στις έντεκα` as `Στις 11`, `στις έξι και μισή` as `στις 6:30`, `σαράντα ευρώ και ογδόντα λεπτά` as `40,80 €`, `δεκαέξι βαθμοί` as `16 βαθμοί`), so clock times, prices and ages may appear in `listen`. Not in a lesson whose grammar step has the topic `numbers` or `time`: there the dictation trains the spelling and digits are marked wrong (`digits: false` is the default there; `digits` on the exercise overrides it either way). A lone ένας / μία / ένα is read as the article and is accepted as 1 only before ευρώ or η ώρα. A time is typed 6:30 or 6.30, a price 40,80 €, and the ordinals other than `την πρώτη + month` stay words.

### `choose`

Only comprehension. The question is answerable from the text and not from common sense; distractors are facts from the text about someone else. Ask about details (who, how old, what time, how much, why), not «what is the text about».

## Vocabulary discipline

`npm run validate:program` warns about the rules below. It matches word stems, so an irregular form can slip past it: it is a safety net, not a substitute for the self-review. What it checks:

- every typed word (gap, translate, build, listen) is taught in this or an earlier lesson. Names are skipped only if they are in `NAMES` in `scripts/validate-program.mjs`: **add each new character or place there** (a capital letter alone does not make a word a name: `Σάββατο` and `Κύπρο` are words to teach);
- every new word is in the lesson's dialogue or reading **and** in an exercise or the write model (grammar notes, hints and the word card do not count);
- the longest text of a practice lesson has at least 120 words, of a test at least 80.

Rules:

- A word may be a **typed answer** (gap, translate, build, listen) only if it is in `words` or `extraWords` of this or an earlier lesson. Check every answer against the taught set; in epoch 1, `βλέπω`, `περιμένω`, `γυναίκα`, `έρχεσαι`, `μεγάλη` were typed answers before they were taught — do not repeat that.
- A new word that is used nowhere in its lesson is a bug (epoch 1 had `η πόλη`, `το όνομα`, `κακός`, `κολυμπάω`, `γράφω`). If the lesson cannot use a planned word twice, move it to a later lesson.
- Prefer deck words with low `day` numbers; an A1 lesson should not introduce a day-145 word (`κολυμπάω`) while day-20 words (το πρωί, το βράδυ, η μέρα) are still untaught but used.
- A word that appears in three or more texts must be taught somewhere (the validator only checks typed answers). `το σχολείο` and `η τράπεζα` were taught in epoch 3 (l01, l03). Debt for epoch 4: `η εκκλησία`, `το περίπτερο`, `ανοιχτός`, `η είσοδος` / `η έξοδος`, `η ζωή`, `σημαντικός`, `χιονίζει` (used in e3 texts, never taught), and the ten months that e3-l07 only shows in a table. Epoch 4 paid this debt (l03, l06, l07, l11–l13, l16). Debt for epoch 5, used in e4 texts with a gloss but not taught: `ο τεχνικός`, `φέτος`, `πάλι`, `πρώτα`, `το άτομο`, `η γυμναστική`, `το βόλεϊ`, `το ισόγειο`, `η Καθαρά Δευτέρα`, `ο ένοικος`. Also for epoch 5, words the official A1 sample paper uses and the course has not taught: `η τηλεόραση`, `τα ρούχα`, `τα έπιπλα`, `το υπνοδωμάτιο`, `το ζώο`, `το τρένο`, `το θέατρο`, `τα μαλλιά`, `αγαπημένος`, `παντρεμένος`, `νιώθω`, `η εικόνα`, `εργάζομαι`.
- Each lesson's `write` model and essay requirements use only taught words, and are true to «The people»: the model is what the learner copies (epoch 1 had `γονείς`, `Μόσχα`, `κουζίνα` in models, and a model that gave Pavel a sister).

## Language rules

- Standard Modern Greek (Κοινή), not Cypriot dialect. Monotonic accents; every word of two or more syllables has a stress mark; monosyllables have none except πού, πώς, ή, and the enclitic second accent (η οικογένειά μου, ο γείτονάς μου).
- Final ν as in the `accept` policy above. Final `ς`. The question mark is `;`.
- **No Latin letters inside Greek text** (o/ο, a/α, v/ν and x/χ look the same; the validator checks).
- **Future before epoch 6**: θα + present appears only with a state verb (είμαι, έχω, ξέρω, μένω), a duration (όλη μέρα, μέχρι τις…) or a frequency (κάθε…, από τη Δευτέρα). Never model it for a single completed action (`θα καθαρίζω το Σάββατο`); write `θα είμαι` / `θα έχω` / `θα πάω` / `θα κάνω`, or the present (`Το Σάββατο καθαρίζω`).
- **`να` before epoch 6**: `να` + present only (a) with a frequency or habit marker (`κάθε πρωί`, `πάντα`, `δύο φορές την εβδομάδα`), (b) for a general rule or standing permission, or (c) with a one-stem verb: πάω, κάνω, έχω, είμαι, περιμένω, ξέρω. A single request is a present-tense question (`Λες ξανά το τηλέφωνο;`, `Μου δίνεις το αλάτι;`). A bounded occasion (`τρεις μέρες`, `σήμερα`, `το Σάββατο`, `στις οκτώ`) never follows `να` + present: `Μπορείς να λες ξανά;` and `Πρέπει να μένετε στο σπίτι τρεις μέρες` are wrong Greek. The Russian line uses the imperfective too («приходить», not «прийти»).
- **`όταν` / `αν` before epoch 6** (taught in e4-l12): `όταν` / `αν` + present only for a habit or a general truth (`Όταν βρέχει, μένω σπίτι`, `Αν οδηγείτε, δεν πρέπει να το ξεχνάτε`), or `αν` with a present state of a one-stem verb (`Αν θέλεις…`, `Αν έχεις χρόνο…`, `Αν είσαι ελεύθερος…`). Never model a single future event (`Όταν φτάνω, σε παίρνω τηλέφωνο`, `Αν βρέχει αύριο…`): that needs the perfective subjunctive of epoch 6. No `θα` in the `όταν` / `αν` clause. List every `όταν` / `αν` clause in the self-review, as for `να`.
- **Past and future for recognition** (from e4-l17): the exam-format lessons e4-l18–l20 may show a few aorist and future forms (πήγαμε, είδαμε, φάγαμε, αγοράσαμε, ήμουν, είχα, θα πάω, θα έρθεις; also είπα / θα πω, πήρα / θα πάρω, ήπια, έγινε / θα γίνει, and the imperatives of exam rubrics and notes: διαβάστε, ακούστε, γράψτε, σημειώστε, έλα, δες, πάρε, κλείσε), each glossed in the Russian line or in the step title. The real paper does not observe our limits, so from here on recognition runs one epoch ahead of production. They are never a typed answer and never in `build`, `spot` or `listen`; they do not count against the three-untaught-words limit, but keep them few.
- **Present for other times**: do not narrate a past event in direct speech in the present (`Το πρωί παίρνεις το λάθος κλειδί`) and do not predict in the present (`σε έξι μήνες μιλάτε`); use a present state (`Έχεις το λάθος κλειδί`) or `θα` + state/habit. Pavel does not live in Russia: no present-tense habits of his there.
- **Do not avoid `θα` and `να` where they are allowed** (epoch 4 review: nine foreign-sounding lines). A fact on a named future day in a notice, forecast or plan takes `θα` + state or duration: `Την Τρίτη δεν θα έχουμε νερό`, `Την Κυριακή θα έχει ήλιο`, `Θα είσαι στο σπίτι;`. An instruction to be somewhere or to have something takes `να` + είμαι / έχω: `Να είστε εδώ στις επτά`, `Να έχετε πάντα το κλειδί σας`. The bare present is for timetables and arrangements with an action verb: `Το λεωφορείο φεύγει στις δέκα`, `Γυρίζουμε στις επτά`.
- **Relative days**: `την Κυριακή` is the nearest Sunday; for the one after write `την άλλη Κυριακή` or the date. Check every weekday reference against the lesson's own date.
- **`υπάρχει`** introduces something new to the listener (`υπάρχει ένας φούρνος`, `υπάρχουν δύο περίπτερα`). With a definite, unique thing Greek uses `είναι`: `Στη Λάρνακα είναι το αεροδρόμιο`, not `υπάρχει το αεροδρόμιο`.
- **Floors**: a Russian prompt never names a floor by number without saying whose count it is (ο δεύτερος όροφος is «третий этаж»). Prefer `σε αυτόν τον όροφο`, `στο ισόγειο`, or «на втором этаже (по греческому счёту)». Stairs you walk are plural: `πάω από τις σκάλες`.
- **`μη(ν)`**: `answer` writes `μην`; the checker also takes `μη` before a consonant that does not need ν (`Μη μιλάτε`). A one-word gap `Μην` before such a consonant lists `accept: ["Μη"]`.
- **Build, more movable parts** (each gave a second correct order in epoch 4): a vocative (`…, κυρία Χ;`), `κάθε` + time, a place phrase with `υπάρχει` / `έχει`. Extra tiles are lowercase unless they are names: a capital marks the distractor.
- **Spot is grammar, not register**: a «ты» form beside `κύριε` / `κυρία` is impolite but grammatical, so a learner can rightly call it correct. Use a real clash: `εσείς` + singular verb.
- **Exam-format lessons** (e4-l18–l20, later mocks and A2 tests): questions and options in Greek; at least one item per task is a paraphrase or a one-step inference, not a copy of the text; listening notes ask for words as well as numbers; a «not stated» statement adds information the text does not touch, a «false» one is contradicted by an explicit line; messages are signed with a name that is not the learner's (the paper says «Μη γράψεις το όνομά σου. Γράψε άλλο όνομα!»); show the Greek rubric verbs (Διαβάστε, Ακούστε, Σημειώστε, Γράψτε). The listening `choose` items are in Greek too. State the pass rule (at least 60 % in each of the four parts, 15 of 25; one failed part fails the exam) and the minutes of each part (30 / 25 / 40 / 10–12). A model text for an exam task ends the way the paper demands (`Η νέα σου φίλη` + another name). Use `θα γίνει` in at least one true/false statement. Do not call a short test a mock exam: say how it differs from the paper (four texts, four recordings) and point to the official sample. After epoch 4 the learner knows the format; the tense load and vocabulary of the real A1 paper are reached after epoch 5–6, where a full-length timed mock belongs.
- **`accept`, lessons of the second epoch 4 review** (36 traps, mostly these): (a) if two listed variants change different parts of the sentence, list their combinations too; with more than two free slots, rewrite the Russian so that fewer are free. (b) Never list a form without the enclitic second accent, or any spelling the lesson calls a mistake: the checker answers «accent» and the learner retries. (c) After a fronted time phrase also accept verb–subject order (`Την πρώτη Απριλίου είναι κλειστή η σχολή`). (d) A 3rd-person pronoun is listed at the start as well as mid-sentence; a 1st-person pronoun after a subordinate clause or a vocative is listed by hand (`Όταν βρέχει, εγώ μένω σπίτι`). (e) A known word with the same Russian gloss as the new one (`το πακέτο` / `το δέμα`) goes to `accept`. Do not list what `checkAnswer` already does (see its doc comment: `κι`, `είσαστε`, `εάν`, `ακόμη`, `ανοικτός`, `πάρκινγκ`, `καμιά`, `τίποτε`, -άω doublets).
- **Build, again**: a place phrase with `είναι` moves too (`Κάποιος είναι στην πόρτα` = `Στην πόρτα είναι κάποιος`). An extra tile must not give a grammatical sentence (`προσπαθεί` beside `προσπαθώ`).
- **One sentence, one exercise**: within a step no sentence is asked twice in different exercise kinds (gap, then build, then spot); the third time it is answered from memory. A gap never prints the answer of a later translate or build of the same step.
- **Level the `accept` lists across the epoch**: a variant accepted for a Russian phrase in one lesson is accepted for that phrase in every later lesson (`βρίσκεται` for `είναι`, `να πηγαίνω με τα πόδια` for `να περπατάω`, `Ποιο είναι το όνομά σας;` beside `Πώς λέγεστε;`). Before finishing, grep the epoch for such pairs. An item that needs more than about eight entries has too many free slots: rewrite the Russian so it pins the structure (the bakery question in e4-l07 had 21 entries and still rejected nine natural answers).
- **«Always» claims in grammar notes**: `ο ίδιος` is «always with the article» only before a noun; `ίδιος με …` has none. Check every «всегда» against the epoch's own texts.
- **Final ν of τον / στον / έναν / κανέναν**: the course writes it always; `checkAnswer` also accepts it dropped before a continuant (`το χειμώνα`, `ένα λογαριασμό`), so do not list such variants by hand.
- **`listen` with numbers**: digits are accepted outside the numbers and time lessons (see `listen` above), so a clock time or a price is fine; inside a numbers lesson the dictation is for spelling them out.
- **Gap**: no key `υπάρχει` before a definite noun phrase; the hint shows the lemma only when the answer is a different form of it; an answer with ΐ or ϊ carries the typing instruction in its hint (ι with the accent, then `:`; `¨` on the app keypad).
- **Write hints**: a `check` string that starts with a space matches only at the start of a word (`" αν "` is not ticked by `όταν`; `"αλλ"` would be ticked by `αλλά`). A stem must match every taught doublet (`προτιμ`, not `προτιμω`; `παρκιγκ` and `παρκινγκ`), a bare `που` ticks on almost any text (use `" που "`), and the hint text shows only options that can tick.
- **Fixed imperatives** (`έλα`, `πάρε`, `ελάτε`, `πάρτε`) stay recognition-only until the imperative is taught: never in `listen`.
- **Local fact**: the gym «Ήλιος» is open Mon–Fri from 6:00 (e3-l14); 7:00 is the start of Ira's shift, not the opening hour.
- **Common words**: before paraphrasing around an untaught everyday word (`δωρεάν`, `η είσοδος`, `η ζωή`), check the deck and teach it. `Το νερό δεν κοστίζει` is not Greek for «бесплатно».
- **Grammar claims** are checked against a counter-example before they are written: a rule stated for nouns is tried on a feminine (the genitive stress shift is for -ος / -ο, not `της θάλασσας`), and «так не говорят» only for what natives really do not say (`πονάω το κεφάλι μου` is everyday Greek).
- **Local facts** (fares, timetables, distances, opening hours in Larnaca) are things the learner can check on the street: verify them or keep them vague.
- Grammar appears in the order of the curriculum. Before a form is taught, it may appear in a dialogue only as a fixed phrase, and never as an exercise answer unless a «Готовые фразы: выучи целиком» table of this or an earlier core lesson gives the phrase.
- **Not slop: rules from the quality audits of sections 1–5** (`docs/reviews/epoch*-quality-audit.md`, December 2026). Five independent teachers found the texts and explanations teacher-made and the typed exercises template-made. For every new section:
  1. **The deletion test for text lines.** Delete the line: if the scene loses nothing, the line exists only to host a word. Move the word to another lesson or give the line a job. The rule «every new word twice» never justifies a line nobody would say (`Και τώρα είσαι εδώ, στην Κύπρο; — Ναι, τώρα είμαι εδώ.`).
  2. **Translationese blacklist**, checked in every text and every typed answer: `οι άνθρωποι` for «люди вообще» (→ `ο κόσμος`); `Το όνομά του είναι …` (→ `Τον λένε …`); a subject `αυτός / αυτή` that Russian needs and Greek drops; `Είναι ένα ψωμί` (→ `Είναι ψωμί`); `είναι ο φίλος μου` as a predicate (→ `είναι φίλος μου`); `υπάρχουν πολλοί άνθρωποι / αυτοκίνητα` (→ `έχει πολύ κόσμο`, `έχει πολλή κίνηση`); `Μπορώ να έχω …;` (→ `Μπορείτε να μου κάνετε / δώσετε …;`); `Πληρώνω με κάρτα.` (→ `Με κάρτα, παρακαλώ.`); `το ενοίκιο κάνει` (→ `είναι`); `είναι μπροστά στη θάλασσα` for a view (→ `βλέπει στη θάλασσα`). Add to this list after every review.
  3. **Service scenes use the lines the learner will hear**: `Τι θα πάρετε;`, `Ορίστε;`, `Παρακαλώ;`, `Κάτι άλλο;`, `Τα ρέστα σας.`, `Έχετε ψιλά;`, `σκέτο / μέτριο / γλυκό`. Not `Τι θέλετε;` in every shop. `Καλή όρεξη!` is said when the food arrives.
  4. **A «can do» goal is proven by the write model and the role-play.** If the goal says «заплатить и получить сдачу», the words for it (`τα ρέστα`, `ψιλά`) are taught in the lesson. Before writing a lesson about a place (doctor, bank, bus, a building's signs), list the ten words and five phrases a person needs there and check that the lesson has them: `ραντεβού`, `συνταγή`, `ανοίγω λογαριασμό`, `Πώς πάω στ…;`, `τουαλέτα`, `ταμείο`, `άργησα`, `κίνηση` were all missing.
  5. **A whole-phrase formula may come before its grammar.** When life needs a form the course teaches later (`Μπορώ να πληρώσω με κάρτα;`, `Μπορώ να το δοκιμάσω;`), give it as a ready phrase for hearing and saying, in a table «готовые фразы», never as a typed answer (the typed kind is the «выучи целиком» table, see «Grammar before typed»). Do not write a line nobody says (`Το δοκιμάζω;`) to avoid the form.
  6. **Practice is not one skeleton.** The order and mix of exercise kinds changes from lesson to lesson, and difficulty grows inside the section: by lesson 15 typed answers reach two clauses and 8–12 words. Practice days are harder to type than core lessons, never easier.
  7. **A gap tests the rule, not the dictionary.** The blank is the form the lesson teaches, in a sentence that forces the choice. Do not print the Russian word of the answer next to the blank and repeat it in the hint. No more than two gaps in a row with the same frame.
  8. **Half of the translate and build answers are new sentences**, not lines from the lesson's text; the same holds for the section test, whose items are never copies of core-lesson items.
  9. **Dictation is unseen listening.** At most one `listen` item per step repeats a line of the text; the others recombine the lesson's words into sentences the learner has not read.
  10. **A `spot` item carries a real mistake of a Russian speaker**, best of all the one named in the grammar step's «Типичная ошибка». A sentence that is already correct appears at most once per step; a bare swap of person (`Ο τεχνικός [πήγα]`) is not a mistake anyone makes.
  11. **Every rule in the grammar step has at least one exercise.** If a rule cannot be practised, it does not belong in this step.
  12. **Essays ask for content, not frames**: at most five requirements, and no more than two of them are sentence openers.
  13. **No plot or skeleton twice in a section.** One trip is told once; lost-and-found is a plot once; a person's profile («family, job, likes») is a text once. Each writer in the texts has their own voice: not every text ends on a witty colon line.
  14. **One grammar point per core lesson, at most eight blocks in its step, and 35–45 minutes in total.** Count the new items before writing; a lesson with fifteen new items is two lessons.
  15. **Earlier grammar comes back.** Each section's texts and exercises reuse the main structures of the two sections before it (`πρέπει να`, `μπορώ να`, `μου αρέσει`, `εδώ και`); list them in the report with counts.
  16. **Content is not bent to the grammar.** A rule on a gym's wall is a rule a gym has; advice in a text follows from the facts in it. Forms nobody needs (`τα κεφάλια`, `των γιαγιάδων`) are not drilled because the paradigm has them.
- Every Greek sentence must be natural and correct. Check each one twice: articles agree with gender and case, stress moves where it should (`δάσκαλος → δασκάλου`, `άνθρωποι → ανθρώπους`), verb endings match the person and tense, and the sentence is something a native would say in that situation (`αλλά όχι ακριβό`, not `αλλά δεν θέλω ένα ακριβό`).
- Russian text is natural Russian. Comprehension questions test understanding of the text, not knowledge of the world.

- **Lessons from the review of epoch 5.**
  - **Build:** also movable are two prepositional phrases after one verb (`για διακοπές` / `με μια φίλη της`), a fronted time or place phrase with any verb (`Τον Μάρτιο του 2016 …`, `Μετά τον πόλεμο …`), a manner adverb (`γρήγορα`) and a time adverbial in a wh-question (`Πού ήσουν χθες το βράδυ;`). Safe shapes: negation + clitics + verb, subject + verb + one object, a wh-question without an adverbial. A strong pronoun (`εμένα`) is never an extra tile: clitic doubling makes it grammatical. An extra tile is one word.
  - **Spot:** a verb that is grammatical without an object in another meaning (`[Γέννησα] στη Μόσχα` = «я родила») is not a mistake; give the sentence a subject that excludes the other reading. Not every practice step has exactly one correct spot: vary between none, one and two.
  - **«Через» in the past:** `σε` + time with a past verb means how long it took (`φτάσαμε σε μία ώρα`). «An hour later, a year later» is `μετά από μία ώρα`, `μετά από έναν χρόνο`.
  - **Aorist + ποτέ:** fine for a closed period (`Στη Ρωσία δεν έφαγα ποτέ…`) and life experience; not for «never before now» right after the event happened (that is the pluperfect).
  - **`δεν είχε` / `δεν ήταν`:** `δεν είχε` for existence of things; `δεν ήταν` for a known person or thing not being somewhere; for «nobody was there» both, and both go in `accept`.
  - **«Всегда» in a grammar note** is checked against the verbs of the whole epoch plan, not only of the lesson (`έζησα` broke «always three syllables»).
  - **Write models in Pavel's voice** do not invent a trip, a job or a date; a word used in a write model or an exercise prompt is in `words` / `extraWords` even when a grammar note explains it.
  - **Transcriptions** in `extraWords` follow the deck: θ, ð, γ and `е` (`и́рθа`, `и́ðа`, `э́фаγа`), not т / д / г.
  - **Accept lists, from the learner inwards** (second review): write the answer a Russian speaker would type first, not only the canonical one. Three movable parts (time, place, object or manner) → shorten the Russian to two or list every order. A bare Russian noun new to the context → accept `ο` and `ένας`. Relatives, neighbours, friends, belongings → accept the form with `μου` / `μας` (`τους γείτονές μας`). After a past verb of saying or knowing → accept present and past in the ότι-clause (`είπαν ότι είναι / ήταν`). Duration → accept `για τρεις ώρες` beside `τρεις ώρες`. A definite object is never dropped: `Δεν είδα` is not an accept for `Δεν τον είδα`.
  - **Gap answers `τον` / `στον` / `έναν` / `κανέναν`** are set only before a vowel or κ, π, τ, ξ, ψ, γκ, μπ, ντ, τσ, τζ, where the ν is obligatory: a one-word answer cannot use the dropped-ν rule.
  - **Russian aspect before the imperfect is taught:** a Russian past prompt is an event or a closed stretch (пошёл дождь, проработал десять лет), never a background state (шёл дождь). In a past narrative `σε δέκα λεπτά` is «за десять минут» in the Russian line; «через» is `μετά από`.
  - **Spot sets** must not all have the same number of wrong sentences across an epoch; a build extra must not make a grammatical sentence (`ήξερες` beside `ήξερα`); no fronted negatives in a build.
  - **A word introduced inside a dialogue** and used again later or required in an essay (`κερνάω`) goes into `extraWords` and gets one typed item.
  - The checker now handles past-tense variants (see its doc comment and `PAST_FORMS` in `src/lib/greek.ts`): add a verb to `PAST_FORMS` when a lesson teaches its past, and do not hand-list `-ανε`, `ήμουνα`, `χτες`, `κάθησα`, `πως`, `για αυτό`, `μπύρα`, `κτίζω`.

## Fields

- `title`: a Greek phrase the learner will be able to say (for a test: `Τεστ A1.2`).
- `titleRu`: its translation.
- In Russian text the learner sees, an epoch is «раздел» (тест раздела 3, в разделе 6), never «эпоха»; in Greek titles it is «ενότητα».
- `goal`: begins with «Сможешь: …» and names a concrete situation («заказать два кофе и попросить счёт»), not a grammar label.
- `scene`: the cover, chosen by where the lesson's story happens; never the same as the previous lesson's. One of:
  - `village` (white houses, blue domes), `harbor` (sea, boats), `temple` (ancient columns), `grove` (olive trees, sunset), `mountain` (Troodos, pines);
  - `promenade` (Φοινικούδες: palms, café tables), `market` (λαϊκή stalls), `beach` (umbrellas, sand), `lake` (Larnaca salt lake, flamingos, Hala Sultan Tekke);
  - `church` (Agios Lazaros square), `night` (evening promenade, lamps), `home` (balcony with flowers and a sea view).

## Do not

- Edit, reorder or remove existing lessons, steps or exercises. New material goes at the end.
- Edit `src/data/words.json` or the review prompts in `aiPrompts.ts`.
- Add exercise kinds, step kinds or fields: the app renders only what `types.ts` defines. If something is truly missing, describe it in your summary instead.
- Give a recurring character a new biography, or the learner a family.

## Self-review pass (after the validator passes, before you report)

Re-read every lesson you wrote as the learner, in order, and fix what you find. Report what you changed.

1. **Characters**: every fact about every named person matches «The people», including write models, essay requirements, speak roles and phone numbers. Nobody is introduced to Pavel twice; nobody asks what they already know.
2. **Genres**: list the genre of each text; no genre twice in a row; the test reading is not another personal letter.
3. **Taught-before-typed**: for every typed answer, every word is taught by now. For every new word, find its two uses.
3a. **Grammar before typed**: for every produced answer, name the grammar block or ready-phrase table of this or an earlier core lesson that it rests on (see «Grammar before typed»). In practice, task and test lessons, check that nothing comes only from the lesson's own text.
4. **`accept` walk**: for every `translate` and typed `gap`, go through the seven-point policy. Delete any `δε`/`τη` before κ, π, τ, μπ, ντ, γκ, τσ, τζ, ξ, ψ.
5. **Spot**: each bracketed part is ungrammatical in every reading.
6. **Build**: only one natural order; `extra` are wrong forms of answer words that make the sentence ungrammatical; not a copy of a translate or listen in the same step.
6a. **`να` clauses**: list every `να` + present in the epoch and mark what licenses it: a habit marker, a general rule, or a one-stem verb. Rewrite the rest.
7. **Naturalness**: read each Greek line aloud as a Larnaca local; rewrite anything you would not say. Read each Russian line as a Russian; rewrite glosses.
8. **Tics**: count Ωραία! / Εντάξει! / Τα λέμε! at line ends; keep each at most twice per ten lessons.
9. **Practice and test weight**: count the words of each practice and test reading (≥ 120 and 80–150 in A1); a listening text with its own questions; 18–25 exercises; write down the test's language items against the core lessons they check, and include the mini-cloze.
10. **Hints and prompts** never contain the answer; comprehension distractors come from the text.

## Final checklist

- [ ] Every lesson's `type` matches the curriculum; ids `eN-lNN` follow the plan positions
- [ ] core: words → dialogue/reading → grammar → practice → write; every new word used twice
- [ ] practice: long text (≥ 120 words) and listening text, each with its own comprehension practice; 18–25 exercises
- [ ] task: model text with a real opening and closing → rehearsal exercises → essay and speak with concrete requirements, goals and a complication
- [ ] test: reading in an exam genre, listening, language use covering every core lesson, writing, speaking
- [ ] Exercises use only vocabulary and grammar the learner already has; `accept` policy applied to every typed item
- [ ] Characters and places match «The people»
- [ ] `npm run validate:program` passes
- [ ] `npm run typecheck` passes
- [ ] Self-review pass done; findings fixed and listed
- [ ] Summary for the user: each lesson's type, title, new words and grammar, plus anything you changed in the curriculum

## Vocabulary debt for epoch 6 (from the review of epoch 5)

The epoch 5 debt (`αρχίζω`, `τα χρήματα`, `όμορφος`) is paid in e5 l01–l03.

- Deck words still not taught: `το τρένο`, `το θέατρο`, `τα μαλλιά`, `η εικόνα`, `εργάζομαι`, `τα έπιπλα`, `το υπνοδωμάτιο`, `η γυμναστική`, `το βόλεϊ`, `η Καθαρά Δευτέρα`, `ο ένοικος`, `το πλυντήριο`. (`το ισόγειο`, `το ταμείο`, `η τουαλέτα` are now taught in e4-l16; `το ραντεβού`, `η συνταγή` in e3-l18; `το φανάρι` in e3-l03; `τα ρέστα`, `τα ψιλά` in e2-l06; `η κίνηση` in e5-l11; `το χαλούμι` in e1-l04. `Τι θα πάρετε;`, `Παρακαλώ;`, σκέτο / μέτριο / γλυκό are introduced in e1-l05 and e1-l17, so every later section can use them.)
- Shown with a gloss and never taught, from the audit fixes: `το κάστρο` (e5-l05), `η εγγύηση`, `ενοικιάζεται` (e2-l14, e2-l15), `ο κυκλικός κόμβος` (e3-l03, recognition only); `επιπλωμένο` appears nowhere yet although flat adverts need it.
- Used in epoch 5 texts with a gloss and never taught: `ο σκύλος` (5 uses), `το κείμενο`, `η πτήση`, `μόνος μου / μόνη της`, `κερνάω`, `λοιπόν`, `ο θόρυβος`, `η λίμνη`, `χαλασμένος`, `ύστερα` / `έπειτα`, `το κορίτσι`, `το αγόρι`, `παντού`, `έτοιμος`, `ευτυχώς`, `όπως`.
- **Curriculum overlap:** epoch 5 already teaches double negation (ποτέ / τίποτα / κανένας / καθόλου), the passive aorist of frequent verbs (σηκώθηκα, κοιμήθηκα, γεννήθηκα) and two clitics before the verb (του το είπα). The three later lessons are re-planned in `curriculum.ts` as extensions (e6 «Κανείς δεν ήρθε»: negative words as subject and with a noun, πουθενά; e7 «Θα σου το δώσω»: all clitic pairs with θα / να / δεν; e7 «Χάθηκα, βρέθηκα»: -θηκα types and the true passive). Before writing an epoch, check its plan against what the written epochs already taught.
- **A2 exam timings (official guide 2022):** reading 30, listening 25, speaking 12 minutes; writing 45 minutes (the guide's table; its A2 sample page prints 40, the owner settled on 45). Task essays in A2 epochs stay at 100–130 words on purpose (the exam asks 80–100): the owner wants the extra practice.
