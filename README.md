# Alpaca Greek

A Greek course for Russian speakers, from zero to a real A2 (the Ελληνομάθεια A2 exam), in daily lessons of about 35–45 minutes. Essays, letters and spoken role-plays are reviewed by an AI. It also has a word deck (Leitner box) and targeted grammar drills. It is a PWA that works offline and installs on iPhone and Mac, and it is ready to wrap with Capacitor for the App Store later.

## Run

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve dist/ (the service worker works here, not in dev)
```

Checks: `npm run typecheck`, `npm run validate:program` (course content), `npm run test:answers` (answer checker), `npm run test:merge` (merging two devices), `npm run test:drills`, `npm run test:support` (the rule card: scheduling, the cards, a simulation of the course), `npm run test:lookup` (the word lookup: tricky pairs and glosses, only met words, what a lookup writes and how it merges, an answer-leak rule over every gap and drill prompt, a golden file of every resolution in `scripts/fixtures/lookup-resolutions.tsv` (`-- --update` after reading its diff), coverage per section), `npm run smoke -- e2` (opens every lesson of an epoch in headless Chrome; run `npm run build` first).

**Deploy:** every push to `main` builds and publishes to GitHub Pages (`.github/workflows/deploy.yml`): https://papalkov.github.io/alpaca-greek/. Install on a device: open that URL in Safari, then **Share → Add to Home Screen** on iPhone, or **File → Add to Dock** on Mac. Progress lives in the browser of each device (IndexedDB), so keep the URL stable.

## Sections

- **Сегодня** — the current lesson of the course. One lesson is a single flow:
  1. Warm-up: due cards and due exercises from earlier lessons (at most 8 exercises: real mistakes first, the newest first, then the lowest boxes; up to 6 of them are ones answered with the rule in view, newest lesson first, wrong before right, see step 5)
  2. New words (from the deck, so they enter the Leitner box)
  3. A dialogue or text that uses those words. Above it, a caption «Новое в диалоге» (or «Собираем вместе…» before a summary) and the rule's name say what comes next, «Правило» opens it in a sheet without leaving the text, and the forms the rule teaches are highlighted in the lines
  4. The grammar that the dialogue used
  5. Practice with only those words and that grammar: typed gaps, translation, dictation, sentence building, finding the mistake. Above the exercises, «Правило»: a short card of the rule, built automatically from the grammar step(s) before the practice (`ruleCard` in `src/program/focus.ts`): the name, one table (the one marked `card: true`, else the first that is not an `aside`; at most 12 rows, those the step's typed answers use first, the rest behind «Ещё N строк — открыть правило целиком»; a table wider than the phone scrolls sideways and says so), up to two short rule lines (paragraphs marked `card: true` first; a long paragraph by as many leading sentences as fit 150 characters). Folded by default on every screen (one line: «Правило», the rule's name, «Целиком»); open or folded as last left on this device (`alpaca.ruleCard` in localStorage, not progress); «Целиком» opens the full rule in a sheet. No card on a practice step without a gap or a translation (a listening step). A typed answer (gap or translation) given while the card was open and on screen, or after opening the full rule, is recorded as «с правилом» (`sup` on the progress record, `src/lib/support.ts`): «Верно, с правилом перед глазами — повторим без него»; a right one does not move the exercise up and brings it back without the rule. Dictation, tiles, finding the mistake and comprehension questions are recorded as usual, card open or not. An exercise already known (box 3 and up, a lesson done again) answered right with the rule leaves its record untouched (only the day's activity counts it) and gets a plain «Верно»
  6. Writing about yourself, with a self-ticking checklist and a model text
  7. «Без правила», after the writing and before the closing role-play: up to six of today's exercises answered with the rule (wrong ones first, then lesson order), with no card and no «Показать варианты» (recall only; «Не знаю» shows the answer); after a mistake the rule's name and «Открыть». Skipped below three, never a gate, not a step (step indexes and exercise keys do not change; a break taken just before it comes back to it). The rest come back in the next warm-ups, newest lesson first: over the written course at a lesson a day, 81% the next day and all within a week (`npm run test:support`)

  In every exercise a Greek word can be tapped (or reached with Tab and Enter) for a small popover: the dictionary form, the transcription, the Russian translation and a speaker. Only words already met: the words of lessons done or started (an exercise of it answered), of the lesson on screen, of the exercise's lesson and of the lesson being resumed (not the next lesson until it is opened), and cards already in the review (a card from a deck day is met by itself; it does not make its lesson met); anything else says «Этого слова ещё не было», and a form the resolver cannot pin down is never guessed (`src/lib/lookup.ts`: forms generated from the met entries, fixed glosses for function words and numbers, short notes for forms such as κάνει «стоит» and for a comparative explained by its positive adjective, «здесь: сравнительная степень»). A looked-up word card comes back in «Слова» the next day in its own box, counters and the day of the last answer unchanged, so an answer given later on another device wins the merge («Повторим в «Словах»»); more taps the same day change nothing; function words and ambiguous forms write nothing (a past card and its own verb count as one word: the past card is reviewed). Never the gap or the tiles; spot words, comprehension questions of a test and dictation only after the answer; once answered, a line is read whole, so a phrase across the gap resolves. While an exercise is open the popover gives nothing of its answer away: no other word or form of the answer, and no article or its transcription when the answer has one (the noun's gender); the Russian always stays. A one-time quiet line «Забыл слово? Нажми на него» under the first exercise with Greek to tap, kept only for the rest of that exercise list and gone for good after its close button or the first lookup (`alpaca.lookupTip` in localStorage: a device preference, not progress). It does not count as rule support (`sup` is untouched). Not in the mock exam

  Leaving mid-lesson remembers the step. «Шаги» in the lesson header opens any step in any order. «Изменить» sets the current lesson by hand, for example when the phone and the Mac are at different lessons.
- **Курс** — 8 epochs («разделы» in the UI) × 20 lessons to A2 (`src/program/curriculum.ts`), about 150 hours with warm-ups and AI tasks. Every epoch has four units: three core lessons, a practice lesson (long texts, listening comprehension, transformations, translation), and a task (an essay and a role-play reviewed by AI). The last lesson is a test in the Ελληνομάθεια format. Every core and practice lesson ends with «Разговор», a short voice role-play for the voice mode of ChatGPT or Claude: the link opens the chat with the prompt filled in, and the prompt can be copied for any other AI. The page shows written lessons, done marks, your texts, and the outline of what is not written yet.
- **AI review** ([docs/AI_REVIEW.md](docs/AI_REVIEW.md)) — essay and speaking steps, plus «Свой текст на проверку» for any text, build a ready prompt for ChatGPT or Claude (copy it, or open the chat with it). You paste the answer back: the app saves the score, and every mistake becomes a personal «Исправь свою ошибку» exercise in the Leitner box («Мои ошибки», and the warm-up).
- **Слова** — the full deck, separate from the course: 1286 words in 216 days from `greek_cards.pdf`, each with transcription, past tense and two examples. Learning a day puts its cards into box 1. Reviews follow the same 5-box Leitner intervals as the paper cards (1, 2, 4, 7, 14 days), and a correct answer from box 5 marks the word as learned. Russian→Greek cards ask you to type the word. «День плана» sets which deck day comes next.
- **Грамматика** — a reference by topic, collected from the `grammar` steps of the lessons (each step names its `topic`, see `src/grammar/reference.ts`), so a new epoch appears there by itself. «Слова → Слова из уроков» lists the words of every started lesson the same way. Sixteen drills are attached to the topics («Тренировать») or listed below them:
  - **Nouns:** gender, plural, accusative, genitive.
  - **Sentences:** case in a sentence, building a sentence from word tiles, and finding the mistake.
  - **Verbs:** present tense (groups A and B, plus irregular verbs), past (the aorist of 94 verbs and the ready forms ήθελα, ήξερα: from the present, the stress and the augment in the plural, «ты / он / они»), future (θα + present where it is the one future or the lesson uses it, and δεν θα).
  - **Pronouns, prepositions, adjectives:** short object pronouns (τον / τη / το…, του / της / τους, με / σε / μας / σας, Δεν τον βλέπω), strong forms after a preposition (για μένα); which preposition (на автобусе → με το λεωφορείο), σε + article, από / με / για / χωρίς / μέχρι, δίπλα σε / απέναντι από; adjective agreement, comparison (πιο… από), πολύς; μου αρέσει / αρέσουν, δεν μου αρέσει, μου αρέσει να…, μου άρεσε, με πονάει.
  - **Numbers and time:** prices, numbers with nouns in gender (τρεις μέρες, τρία παιδιά), ordinals; the clock, days, months, seasons, dates, years; πριν από, εδώ και, σε (через), από … μέχρι.

  The eight newer drills are generated from data tables (`src/grammar/aorist.ts`, `src/grammar/forms.ts`) by `src/grammar/drills.ts`, with a fixed, capped question set each; `npm run test:drills` checks that every word in them is taught in sections 1–5.

  Each topic has a cheat sheet and 10-item drills, and the same Leitner boxes decide what comes back. Answers are typed; «Показать варианты» is a hint, and a hinted answer is not counted as known. Typing is strict about stress: «Почти: ударение» counts as a mistake. Wrong options are the mistakes the homework warns about: wrong article, wrong case, a stress that did not move (`τους άνθρωπους`), and `τη/την`. **Практика** mixes due and weak items from every topic. A wrong answer comes back once at the end of the round.
- **Статистика** — answers over 28 days, accuracy per topic, card direction, and JSON backup and restore.

## Mock exam

«Пробный экзамен A1» (`#/exam/a1`, linked from the course map after section 4) is a full-length paper in the format of the official Ελληνομάθεια sample: reading (30 minutes), listening (25, each text read twice by the device voice), writing (40) and speaking (10–12), 25 points each, 15 to pass a paper and all four to pass the exam. Instructions are in Greek only; translations, transcripts and the key open after a paper is handed in. Reading and listening are marked by the app, writing and speaking by an AI with an examiner's prompt. Content: `src/program/examA1.ts`; types and marking: `src/program/exam.ts`; screens: `src/sections/exam/ExamPage.tsx`; results are kept in meta under `exam`.

## Writing the next epochs

Epochs 1–2 (A1.1, A1.2) are written and reviewed (`src/program/epoch1.ts`, `epoch2.ts`); epochs 3–8 are planned in `curriculum.ts`. Ask Claude Code «generate epoch 3»: the project skill [`.claude/skills/epoch`](.claude/skills/epoch/SKILL.md) runs the whole pipeline. It generates with a background agent following [`docs/LESSON_PROMPT.md`](docs/LESSON_PROMPT.md) (lesson types, task sizes, exam-format tests, language rules, character facts, checklist). Then it validates, runs an independent review by a Greek-teacher agent (`docs/reviews/`) and applies verified fixes. The checks:

```sh
npm run validate:program   # types match the plan, deck words exist, exercises are solvable, no Latin letters in Greek
npm run typecheck
```

Lesson, step and exercise positions are progress keys: once an epoch is in use, add material at the end and never reorder.

## Typing Greek

You don't need a Greek keyboard. In answer fields, Latin keys type Greek letters using the standard Greek layout (a→α, h→η, u→θ, c→ψ, v→ω, j→ξ). Press `;` and then a vowel to add stress, or `;` twice for the Greek question mark. `:` after ι or υ adds the two dots (ΐ, ϋ). Final σ becomes ς automatically. Touch screens use the phone's own keyboard. The αβγ button (or the setting in Статистика) adds the app's on-screen Greek keypad on any device, and the device remembers the choice. The keypad has a second layer («123»: digits, punctuation, apostrophe, the two dots) and a ⇧ key for one capital letter. On a laptop it sits under the field next to physical typing; on a phone it replaces the system keyboard, for phones without a Greek layout. Practice shortcuts: `1`–`4` choose an option, `Enter` checks and moves on, and `Space` reveals a word card.

## Code map

| Path | What |
| --- | --- |
| `src/program/` | The course: `types.ts` (format), `curriculum.ts` (road to A2), `epochN.ts` (lessons, loaded lazily per epoch), `index.ts` (exercise → item conversion) |
| `src/sections/lesson/` | Lesson player, step screens (words, text, grammar, practice, write, essay, speak), course progress |
| `src/program/aiPrompts.ts` | Review prompts for essays, role-plays and free texts |
| `src/lib/mistakes.ts` | Reads the AI reply, the personal error bank |
| `scripts/validate-program.mjs` | Content checks for the course |
| `src/data/words.json` | Word deck, generated by `scripts/extract_cards.py` |
| `src/grammar/nouns.ts` | Noun tables (6 forms each) and article rules (`τη/την`, `στη/στην`) |
| `src/grammar/sentences.ts` | Homework sentences with `{noun:slot}` gaps |
| `src/grammar/practice.ts` | "Find the mistake" and "build the sentence" items |
| `src/grammar/verbs.ts` | Present tense: group A, group B, irregular |
| `src/grammar/aorist.ts` | The aorist table: 94 verbs by type (-σα, -ψα, -ξα, -ησα, -ασα, -ηκα, irregular) and ήθελα, ήξερα; append-only |
| `src/grammar/forms.ts` | Tables for the generated drills: numbers, clock and dates, pronoun frames, prepositions, adjectives, future verbs, «нравится / болит»; append-only |
| `src/grammar/drills.ts` | Generators of the eight generated drills (ids are derived from the data) |
| `src/grammar/questions.ts` | Item types (choice / build / spot / translate / listen), topics, cheat sheets |
| `scripts/check-drills.mjs` | Drill checks: old ids unchanged (`scripts/fixtures/`), answers accepted, wrong options really wrong, only taught words |
| `src/sections/practice/Session.tsx` | The practice engine for every exercise type |
| `src/components/GreekInput.tsx` | Greek input: Latin→Greek mapping, accent key, on-screen keypad |
| `src/lib/greek.ts` | Answer checking (strict about stress, reports accent-only mistakes; numbers in digits where they are not what is tested: dictation, the time drill) |
| `src/lib/leitner.ts` | Box intervals and scheduling (a supported right answer keeps its box, due tomorrow; from box 3 it only counts) |
| `src/lib/support.ts` | «С правилом, потом без правила»: what can be supported (gaps, translations), the end-of-lesson round's choice and the warm-up's share; tested by `scripts/check-support.mjs` |
| `src/lib/lookup.ts`, `src/lib/lookupTokens.ts` | The word lookup: which words are met, their generated forms, resolving a tapped word in its line, holding back answers; tokens and names (eager, small); tested by `scripts/check-lookup.mjs` |
| `src/components/WordLookup.tsx` | Tappable words in exercises and the popover; the resolver is loaded on the first tap |
| `src/sections/lesson/RuleCard.tsx` | The rule card above a practice step, whether it is open and on screen, and «Правило» after a mistake in the round |
| `src/storage/` | `ProgressStore` interface + IndexedDB (Dexie) implementation |
| `src/components/Alpaca.tsx` | The mascot (laurel, sunglasses, meander bandana; moods: calm, happy, sad, think) and the round brand badge |
| `src/components/Scene.tsx` | 12 lesson covers (Larnaca and Cyprus places), chosen per lesson by `scene` |
| `src/components/StepMenu.tsx` | «Шаги»: the lesson contents in the focus header |
| `src/lib/settings.ts` | Practice settings (in progress) and device settings (keypad, side menu; in localStorage) |
| `.claude/skills/epoch/` | The epoch pipeline skill for Claude Code |
| `docs/reviews/` | Independent reviews of each epoch, with what was applied |

To add a grammar topic, add nouns or sentences and a `Topic` entry in `questions.ts` (append it at the end of `TOPICS`), or a generator in `drills.ts`, and set `drill` on its entry in `reference.ts`. Question ids are stored in progress, so append new sentences and table rows at the end instead of inserting them in the middle, and run `npm run test:drills`.

## Updating the word deck

```sh
python3 -m pip install pypdf
npm run extract:cards -- ~/Desktop/Греческий/greek_cards.pdf
```

## Storage and native apps

All progress goes through `ProgressStore` (`src/storage/progressStore.ts`). Today that is IndexedDB, and the app calls `navigator.storage.persist()` so that Safari keeps the data. For a Capacitor build, add another implementation backed by `@capacitor-community/sqlite` or `@capacitor/preferences` and switch it in `src/storage/index.ts`. Cross-device sync, for example through Supabase, would be another implementation of the same interface.

## Icons

The source is `AlpacaBadge` in `src/components/Alpaca.tsx`. After changing it, run `npm run render:icons` (it needs Google Chrome). That rewrites `public/favicon.svg`, `scripts/icon.svg` and the PNG icons, including a maskable one with the badge inside the safe zone. iPhones keep the icon from when the app was added to the home screen.
