# Word lookup (tap a word in an exercise): independent review

Reviewed on 2026-12-28 by a separate agent (Fable 5.2, the reviewer model of the owner's rule), acting as a front-end engineer and a teacher of Modern Greek to Russian speakers. Read-only: no file under `src/`, `scripts/` or `docs/` was changed except this report.

Subject: `src/lib/lookup.ts`, `src/lib/lookupTokens.ts`, `src/components/WordLookup.tsx`, `lookedUp` in `src/lib/leitner.ts`, `lookUp` in `src/lib/progress.tsx`, the changes in `Session.tsx`, `LessonPlayer.tsx`, `styles.css`, and `scripts/check-lookup.mjs`.

## Verdict

Not ready to ship as it is; close. The resolver's design (generate forms from met words, never strip endings, accents kept) is sound and I found no case where a generated form lands on a different lemma that it is not also a real form of. The problems are elsewhere:

1. the price of a tap (any card, even a learned one, falls to box 1 on one tap, also after the answer and when the tap was for the speaker);
2. the answer mask covers only the literal answer, so 59 article gaps show the noun's gender and 45 drill questions show the asked form;
3. a handful of glosses that are wrong or misleading in the sentence where they occur (πόδια «пешком», κανένα, από, κάνει, «τι κάνεις»);
4. "already met" is wider than the owner's decision for anyone who also learns the deck by days;
5. the test checks the mask against its own rule, so it cannot see item 2.

All five have small, local fixes (below). Storage format, backup, merge, `sup`, the mock exam and the bundle are clean.

## How it was checked

- Read all the feature code and its diff.
- Regenerated every resolution from the current working tree (the content pass has changed exercises since the builder's dump): every tappable token of every text a `Session` can show (gap prompts by part, filled prompts, answers, dictation lines, spot words one by one as the app renders them, spot fixes, comprehension questions and their texts, explain lines, all drill questions), resolved under three "met" sets: cumulative by lesson, all five sections, the whole deck. 2 410 distinct (form, resolution) rows. I read all of them: 569 are a dictionary form resolving to itself, 167 function words, 304 lemmas with their generated forms, 285 rows with several senses or a phrase, 292 unresolved.
- A collision table over the whole deck (462 rows): every form produced by two entries, and every function-word gloss that shadows a deck entry.
- An independent leak check that does not reuse `shown`'s own rule (token level, and a separate check of article gaps).
- A simulation of the "met" set for a learner who learns deck days, and of the merge on the same day.
- `npm run test:lookup` (passes), `npm run typecheck` (passes), a build into the scratchpad for chunk sizes, the builder's 24 screenshots and browser script.

Scripts and outputs (scratchpad `/private/tmp/claude-504/-Users-pavelapalkov-IdeaProjects-alpaca-greek/cb8cd6c2-0047-4277-a37d-01558f5f9914/scratchpad/`): `lkr_dump.mjs` → `lkr_resolutions.txt`, `lkr_collisions.txt`, `lkr_forms.txt`, `lkr_leaks.txt`; `lkr_gender.mjs`; `lkr_met.mjs`; `lkr_perf.mjs`.

**Not verified:** a real iPhone (whether the keyboard stays open on a tap, long-press selection, VoiceOver), and I did not drive my own browser session; the UI section rests on the code, the builder's screenshots and what the builder's script asserts.

---

## Findings, by severity

### 1. One tap sends any card to box 1 (design error; `src/lib/leitner.ts` `lookedUp`)

`lookedUp` sets `box: 1` whatever the box was. Confirmed: a learned card (box 6, due in two months) → `{box: 1, due: tomorrow}`; it then needs five right answers over about four weeks to come back.

Why this is wrong for this feature:

- **A tap is weak evidence.** The words are tap targets everywhere in a sentence, with no confirmation and no undo. Scrolling a reading text with a thumb, tapping to hear the word (the popover has a speaker, so "how is it pronounced?" is a natural reason to tap), or checking a word one is 90 % sure of all count as "forgot".
- **It also fires after the answer.** `Feedback` (answer line, explain line), the filled gap, spot words, the dictation line and the fix line are tappable once the exercise is answered, and each tap demotes. That is reading with interest, not a failed recall.
- **The app already has a precedent** for help that is not a failure: an answer with the rule in view keeps its box and is due tomorrow (`sup: "right"`). A lookup is the vocabulary twin of that.
- The only feedback is a grey «Повторим в «Словах»»; the learner cannot see that a learned word was reset.

Proposed fix (keeps "the looked-up word goes to the review", drops the penalty):

```ts
export function lookedUp(prev: ItemState | undefined, key: string, on: DateStr): ItemState | null {
  if (!prev) return introduce(key, on);
  const due = addDays(on, BOX_INTERVAL_DAYS[1]);
  if (prev.due <= due) return null;      // already coming back by tomorrow
  return { ...prev, due, last: on };     // same box: tomorrow's answer decides
}
```

Tomorrow a right answer moves the card up from its own box (no loss), a wrong one sends it to box 1 by the normal rule. An accidental tap then costs one extra card tomorrow.

This also repairs the one merge case that loses a lookup today (see finding 9): with the same box, `fresher` falls through to "the sooner due date wins", so the lookup survives.

If the owner prefers to keep a real penalty before the answer, then at least: no write for taps made after the exercise is answered, and never below `box - 1`.

### 2. The mask hides only the literal answer: gender and asked forms leak (`shown` in `src/lib/lookup.ts`)

`shown` drops the dictionary form only when it contains the whole answer as a run of words. Three kinds of leak pass:

**a. Article gaps.** Of 128 gaps whose answer is a determiner (ο, η, το, τον, την, του, της, των, τους, τις, ένας, έναν, μία, ένα, στο, στη(ν), στον…), the popover of the noun after the gap is masked in 69 and **shows the noun with its article in 59** (36 in lessons, 23 in drills). It is masked only when the answer happens to be the same word as the dictionary article. Examples, all confirmed on the current tree:

| exercise | prompt | answer | tap → popover |
|---|---|---|---|
| e1-l04.3.4 | Είναι ___ ποτήρι. | ένα | ποτήρι → «το ποτήρι» |
| e1-l04.3.5 | ___ καφές, παρακαλώ. | Ένας | καφές → «ο καφές» |
| e1-l05.3.0 | Θέλω ___ καφέ. | έναν | καφέ → «ο καφές» |
| e1-l06.3.5 | Δουλεύω ___ κέντρο. | στο | κέντρο → «το κέντρο» |
| e1-l09.3.2 | ___ κατάλογο, παρακαλώ! | Τον | κατάλογο → «ο κατάλογος» |
| e1-l16.3.1 | Δεν βλέπω ___ κάρτες μου. | τις | κάρτες → «η κάρτα» |
| e2-l13.3.4 | Είναι δίπλα ___ υπολογιστή. | στον | υπολογιστή → «ο υπολογιστής» |
| e3-l01.3.0 | Είναι το σπίτι ___ φίλου μου. | του | φίλου → «ο φίλος / η φίλη» (the builder's own screenshot `phone_light_2_inflected_next_to_gap.png`) |
| drill acc.n.πόρτα | Βλέπω ___ πόρτα. | την | πόρτα → «η πόρτα» |

e1-l04 and e1-l05 teach exactly this (which gender, hence which article), so there the tap is the answer. The full list: run `lkr_gender.mjs`.

**b. Adjective drills (39 questions) and e3-l17.3.2.** «καλός + το εστιατόριο → ___», answer «το καλό εστιατόριο»: the popover of καλός shows «καλός, καλή, καλό», which contains the form asked. Same for μεγάλος, μικρός, ωραίος, καινούριος, παλιός, νέος, φτηνός, ακριβός, νόστιμος, ήσυχος, μαύρος, άσπρος, πράσινος in their nominative and accusative singular questions.

**c. Number + noun drills (5 questions).** «14 · ο άνθρωπος → ___», answer «δεκατέσσερις άνθρωποι»: the translation of the card is «человек (мн. οι άνθρωποι — люди)» and is shown whole. The Greek inside a translation is replaced by «…» only on the same whole-answer condition.

**d. A hint, not a full leak** (e5-l06.3.6 «έφαγα → Τι ___ στην ταβέρνα; (εσείς)», answer φάγατε): the popover of έφαγα shows the card «έφαγα, φάγαμε», i.e. the plural stem without the augment, which is the point of the exercise. Same shape wherever an aorist card lists a second form (έβαλα, έδωσα, έμεινα, έστειλα, έφυγα).

Proposed fix, in `shown`:

1. Hold the dictionary form (and transcription) back when it shares **any content token** with an answer: a token of four letters or more that is not a function word and is not the tapped form itself. Apply the same test to Greek inside `ru`. This closes b, c and d.
2. When any answer contains a determiner (the set above), show noun senses **without their article**: «ποτήρι — стакан», no transcription (it spells the article too). This closes a. Over-masking costs nothing here: the translation stays.

### 3. Wrong or misleading glosses (the resolver and its tables)

Each was reproduced with the all-sections index (`lkr_perf.mjs` prints them).

| # | Sentence (location) | Tap | Popover now | What is wrong | Fix |
|---|---|---|---|---|---|
| a | Τον πονάνε τα πόδια. (e3-l18.3.12); also «Ουφ! Τα πόδια μου!» (e5-l04 text) | πόδια | «τα πόδια (με τα πόδια) — пешком», then «το πόδι — нога» | "У него болят ноги" gets «пешком» first. Between e3-l06 and e3-l18 a lone «πόδι» (e3-l06.3.16, spot word) gets **only** «пешком» | In `parseEntry`: when the bracket holds a phrase that contains the entry's own words (the `t.some((x) => base.includes(x))` branch), make the entry phrase-only: no head, no generated forms, no singular. «το κινητό (τηλέφωνο)» is not affected (other branch); «ως (δουλεύω ως…)» loses its head, which the function table covers |
| b | Υπάρχει κανένα περίπτερο εδώ κοντά; (e4-l07.3.0); Ξέρετε κανένα τεχνικό; (e4-l10) | κανένα | «ни одно, ни одного» | In a question it means «какой-нибудь»; the lesson's own hint says «какого-нибудь» | `κανένα: "ни одно, ни одного; в вопросе — какой-нибудь"`, `κανέναν: "никого, ни одного; в вопросе — кого-нибудь"` |
| c | Η Λάρνακα είναι καλύτερη από τη Λεμεσό. (e3-l17, 15+ sentences) | από | «из, от, с» | The comparison sense is missing in the lesson that teaches it | `από: "из, от, с; чем (в сравнении)"` |
| d | Πόσο κάνει ο καφές; · Η τσάντα κάνει ___ ευρώ · δεν κάνει κρύο | κάνει, κάνουν | «κάνω — делать» | Right lemma, wrong meaning here. About 144 of the 310 κάνει / κάνουν in sections 1–5 are a price or the weather; the deck has no card for either use | A small table of notes by form, appended to the translation (no Greek in it): `κάνει: "также: стоит (о цене); о погоде — жарко, холодно"`, `κάνουν: "также: стоят (о цене)"`, `έχει: "также: есть, имеется"` (έχει ήλιο, έχει πολύ κόσμο) |
| e | Εσύ; Τι κάνεις το βράδυ; (e2-l05.1.8) | κάνεις | «τι κάνεις; — как дела?» first, «κάνω — делать» second; **the phrase card `v:τι κάνεις;` goes to the review** | "Что ты делаешь вечером?" is not «как дела?»; the wrong card is scheduled | In `reviewKey`: a phrase followed by a word sense of another card is ambiguous too → write nothing. Optionally match a formula whose entry ends in «;» or «!» only when it ends the clause, with «τι λες;» exempt («Τι λες για την Κυριακή;» is the phrase) |
| f | Χθες έβρεξε όλη μέρα. (e5-l02, 11 occurrences) | έβρεξε | «Нет в твоих словах» with the lesson words; «βρέχω — мочить» once the deck card βρέχω is met | The weather entry «βρέχει» has no past; the deck verb answers instead | `ENTRY_FORMS["βρέχει"] = "έβρεξε βρέξει έβρεχε"` |
| g | Πάω στη δουλειά με το λεωφορείο. | με | «с; или «меня»» | Transport is «на» | `με: "с; на (о транспорте); или «меня»"` |

Smaller, same family (taste more than error): «Ωραία!», «Τέλεια!», «Βέβαια» as replies resolve through the adjective when only the adjective is met («красивый, классный» for «Ωραία!»); «για» lacks «в (о направлении: φεύγω για…)».

Checked and right: μένω / μένα, πόλη / πολύ, άλλα / αλλά, η / ή, που / πού, πως / πώς, πότε / ποτέ, γιατί, φορά / φοράω (φοράς shows both, correctly: it is the genitive too), τρίτη / Τρίτη and πέμπτη / Πέμπτη (capital only), ζέστη / ζεστή, μέρα / μέρος (μέρη only μέρος; μερών both), ανοίξεις, απαντήσεις, κρατήσεις, συναντήσεις, συζητήσεις, μετακομίσεις (noun plural and verb, both shown, both real), μέτρα (το μέτρο and the imperative), τέταρτο, λεπτό, γλυκό, κρύο, μόνο, λίγο, πολύ, the neuter-plural / adverb pairs (καλά, γρήγορα, κοντά, πρώτα, σίγουρα…), all aorists and να-forms in the texts (φάω, δω, πω, πιω, βρω, πάρω, έρθω, κάτσε, δες, πες…), all -ώ verbs of the deck (the -άς / -είς split is right for each of the 22), all noun paradigms that occur in the texts (stress shifts ανθρώπου, αυτοκινήτου, ονόματα, πόλεων, μαΐου, τσάγια, καφέδες, παππούδες, γιαγιάδες). The wrong forms of «найди ошибку» (πήγησα, έβλεψα, μιλάουν, κάθω, πρέπω, νέη, μπλέο…) resolve to nothing, as they should. The generator does over-produce non-words (μήνων, πελάτηδες, βρύσεις, μητερών) but none of them is a real word of another lemma, and none occurs in a text.

### 4. "Already met" is wider than decided (`metEntries`)

A lesson counts as met when «one of its words has a card». Lesson words are deck words, and the deck is also learned by days («Слова»). So a card from a deck day marks a whole lesson as met although it was never opened. Simulated (`lkr_met.mjs`), section 1 done plus deck days:

| deck days learned | lessons counted as met, never opened | words "met" with no card |
|---|---|---|
| 1–10 | 8 | 80 |
| 1–30 | 25 | 209 |
| 1–60 | 36 | 263 |

Effects: the popover translates words the learner has never seen (against the decision), and `lookUp` then **creates** a card for such a word (`introduce`), which the learner meets tomorrow in «Слова» as a "review" of something never learned.

Fix: drop the `ws.some((w) => items.has(wordKey(w)))` clause. Nothing is lost: a lesson really started has introduced all its words at its words step, so each has its own card and is picked up by the second loop (deck and course-only cards with progress); the lesson on screen, `current` and `resume` are already passed by id. If "started" must stay a lesson-level notion, test for an exercise key `g:lesson.<id>.` instead.

No race with lazy chunks: `App.tsx` waits for `allLoaded(neededEpochs(...))` before it renders any section, and the deck is static. Verified by reading; not by a throttled run.

### 5. Phrases are lost where the line is rendered in pieces (`Session.tsx`)

`Prompt` gives each part around the gap, and the filled gap, to its own `Tappable`; `SpotView` gives each word its own. `resolve` sees only that piece, so a phrase never matches across them:

- e1-l02.3.2, after a right answer «Με λένε Άννα»: λένε → «Нет в твоих словах» in e1 (λέω is not met yet), «λέω — говорить» later; never «με λένε — меня зовут». This is the lesson that teaches the phrase. (After a wrong answer the feedback line holds the whole sentence and resolves it.)
- Spot sentences after the answer: «Καλή όρεξη!» → όρεξη «Нет в твоих словах»; «με τα πόδια» → πόδια alone.

Fix: once the exercise is answered, tokenize the whole line once (`text.replace("___", answer)`, or `q.words.join(" ")`) and render the pieces from those tokens; or give `Tappable` a `line` and an offset so `api.open` passes the full line.

### 6. The test does not test the mask (`scripts/check-lookup.mjs`)

- `checkGap` calls `L.shown(...)` and then asserts with `gives`, which is the same containment rule as inside `shown`. It can only fail if `shown` stops applying its own rule. Findings 2a–2c (104 exercises) pass it.
- Coverage counts any resolution as good: «πόδια → пешком» raises the percentage.
- Storage: three cases of `lookedUp` and one merge (against an older answer). No same-day case, no test of what `metEntries` treats as started.
- The tricky-pair block is real (expected lemmas are stated, not derived) and worth keeping.

Proposed:

1. An independent leak rule in the test: for every gap and drill question, no shown Greek shares a content token with an answer, and no article is shown when the answer is a determiner (the two checks of `lkr_dump.mjs` / `lkr_gender.mjs`).
2. A golden file of resolutions (`form → dictionary form` for every exercise token, about 2 400 lines), compared in the test. A new section then shows its new resolutions as a diff that the section's reviewer reads. This is the only durable guard against finding 3.
3. Merge cases on the same day (finding 9) and the "deck day does not start a lesson" case.

### 7. Text selection with the mouse is blocked (`Tappable`)

`onMouseDown` / `onPointerDown` call `preventDefault()` on every word, so on the Mac a drag that starts on a Greek word selects nothing; a sentence can be selected only by starting in the gap between words. Copying a sentence out of an exercise is a real use for a learner. Fix: prevent the default only when an input has the focus (`document.activeElement` is an `input` / `textarea`), which is the case the comment is about (keep the caret and the phone keyboard).

### 8. Small things

- **Tokens that are not words are tappable:** «χν» in the aorist drill's explain line (14 occurrences: «γ, χ, χν, κ»), «ος» of «1ος όροφος», «Τηλ», «συμ…», «Μμ». All show «Нет в твоих словах». Fix: in `tokenize`, not a word when the previous character is a digit; add χν to `DIGRAPHS` or skip tokens with no vowel.
- **`NAMES` is a second copy** of the validator's list. Names of the drills and of section 4 are missing (Δήμητρα, Νατάσα, Νικολάου, Πέτρος, Σπύρος, Ανδρέας…): harmless today («Нет в твоих словах»), but a future name that is also a noun (Ζωή, Ελπίδα is listed, Χαρά, Αγάπη) will be translated as the noun. One shared list, or a validator check that every `who` and every capitalised non-initial word is known.
- **A failed chunk load is remembered:** `loadResolver` caches the promise, so one failed `import()` makes every later tap do nothing until reload, with an unhandled rejection. The chunk is precached by the service worker (checked in the build's `sw.js`), so this needs a broken update, not just being offline. Fix: reset `p` in a `catch`.
- **Accessibility:** every word is `role="button"` with `tabIndex=0`: a screen reader reads a sentence as a row of buttons, and Shift+Tab from the field walks every word of a reading text. After a pointer tap the popover is appended to `body` without focus and without a live region, so a screen-reader user hears nothing. Suggest `aria-live="polite"` on the popover body (or `role="status"`), and one tab stop per line with arrow keys if keyboard use matters. The popover is `role="dialog"` but not modal and not focus-trapped: for a pointer tap `role="tooltip"`-like semantics are closer.
- **The popover can cover the «Правило» card** above the prompt (visible in `phone_light_2…png`): placed above because below would hit the answer zone. Acceptable; it closes on any outside tap.
- **Aorist cards are never reviewed through a lookup** when the verb's own card is met too (έφαγα → two senses → "ambiguous" → nothing written). Both senses are one verb; the aorist card is the one forgotten. Could review the sense whose head is the tapped form's own card.

### 9. Merge on the same day (`src/storage/merge.ts`, unchanged)

Commutative and idempotent in every case I ran (`lkr_met.mjs`). Outcomes:

| this device | the other copy | result |
|---|---|---|
| lookup today | older answer | lookup wins (box 1) |
| lookup today | wrong answer today | the wrong answer (box 1, counters higher): fine |
| lookup today | lookup today | same record |
| lookup today | right answer today | the right answer wins (more `seen`): the lookup is lost. Order within a day is unknown, so acceptable |
| right answer today, **then** lookup | a copy made after the answer, before the lookup | **the copy wins** (same `last`, same `seen`, higher box): the lookup is undone when the file comes back the same day |
| lookup today | right answer tomorrow | the answer wins, as it should |

The fifth row is the only wrong one and it is rare (export, tap, import back within a day). The fix of finding 1 removes it (same box, sooner due date wins).

No new field, no new key family, backup format unchanged, `sup` never written or read by the feature, the day's activity untouched, `keepsKnown` not involved (word cards never carry `sup`). No `localStorage` or IndexedDB access in the new files.

---

## Answer leaks by exercise kind (item 2 of the brief)

| Kind | Before the answer | After |
|---|---|---|
| gap (lessons, warm-up, «Без правила», drills) | words around the gap tappable; the gap is not; mask as in finding 2 (**leaks a–d**) | all tappable, no leak possible |
| translate | Russian prompt, nothing tappable | answer and explain |
| personal mistake («Исправь свою ошибку») | off (`off={!result}`) | on |
| build | tiles are buttons, untouched | answer line (if wrong) and explain |
| dictation | nothing shown | the line |
| find the mistake | words are the answer buttons; no lookup | words, fix, explain |
| comprehension, lesson | text and a Greek question tappable; a question with Russian in it is off; options never | all |
| comprehension, test lesson | everything off | all |
| mock exam | `ExamPage.tsx` does not use `Session`, `LookupScope` or `Tappable` | untouched |

The mask cannot be bypassed by timing: `answers` is read at resolve time from a ref, `reset` closes the popover when the result appears, the accent retry keeps `result` null (mask still on), a requeued item carries the same answers. In a lesson's comprehension step a tap on a text word can of course give the answer to a Russian question («Что купила Анна?» → ψωμί → «хлеб»); that is reading with a dictionary and is the purpose of the feature.

## UI (item 5), from code and the builder's screenshots

- Light, dark, phone and desktop screenshots are consistent with the app's style; no layout shift (the word has no padding; the mark is a `box-shadow`).
- Tap does not move the focus (both `pointerdown` and `mousedown` prevented; the builder's script asserts `document.activeElement` is still the input). On iOS this should keep the keyboard; **not verified on a device**.
- Placement uses `visualViewport`, avoids `.answer-zone`, closes on scroll, resize, outside tap, Esc and the next exercise. The scroller is the window (`.focus` has no overflow), so the scroll listener is the right one.
- Esc is caught in the capture phase and stopped, so it does not also leave the lesson.
- Tap target: a short word (ο, η, το, σε) at the prompt's size is roughly 20–30 px wide and one line high; below the 44 px guideline, unavoidable for words in running text. In the smaller `.explain` and `.context-text` lines it is tighter; mis-taps on a neighbour are likely there, which matters only because of finding 1.
- Discoverability: nothing shows that words can be tapped; on a phone there is no hover. See the recommendation below.
- Russian texts: «Нет в твоих словах», «Повторим в «Словах»», «Произнести», `aria-label="Слово …"`: natural, no «эпоха», no points. «Нет в твоих словах» reads a little bare; «Этого слова пока нет в твоих словах» is clearer.

## Performance and bundle

- Lazy chunk `lookup-*.js`: 23.6 kB (8.2 kB gzip), precached. The deck and the program are already in the main bundle, so nothing else moves.
- First tap with everything met (1 392 entries): `metEntries` 0.9 ms + `buildIndex` 33 ms in Node on this Mac; expect about 100–150 ms once on a phone. Later taps 0.5 ms (index cached by the set of keys). Fine.

## Future sections

New vocabulary works without registering anything. Authors must only add what the rules cannot make: irregular plurals (`NOUN_EXTRA`), irregular imperatives and να-forms (`VERB_EXTRA`, `DEPENDENT_IRREGULAR`), -ώ verbs that go like μιλάω (`A_TYPE`), names (`NAMES`). A verb that is only in `extraWords` and not in the aorist table has no past forms: they show «Нет в твоих словах» (safe). The coverage floor catches a drop; it does not catch a wrong resolution, hence the golden file of finding 6.

---

## The builder's open questions: recommendation as a teacher

1. **Off in a test lesson's comprehension until answered.** Keep. A test measures; the same rule as the mock exam.
2. **Due tomorrow or today.** Tomorrow. The same day is short-term memory and proves nothing. But keep the box (finding 1).
3. **Function words never reviewed.** Agree. They have no useful card; their meaning is the rule, not a translation. Numbers are shadowed by the number table and so never reviewed either: fine.
4. **Ambiguous forms show up to three senses and write nothing.** Agree for real homographs. Two exceptions: an aorist card plus its own verb is one word (review the aorist card); a phrase plus a word of another card is ambiguous and should write nothing (finding 3e).
5. **No visual hint.** Add a one-time line under the first prompt («Забыл слово? Нажми на него»), remembered as a device preference next to `alpaca.ruleCard` in `localStorage` (not in the progress store). No permanent underline: it would pull the eye to every word and away from the gap.
6. **Explain lines tappable.** Keep: the examples there are Greek the learner reads. With finding 1 fixed they cost nothing; without it, taps there should not write.
7. **Words used before the lesson that teaches them show «Нет в твоих словах».** This is where help is needed most (ευρώ 12 times in e1-l11, κάνει 10 times in e1-l10–11, σήμερα, μόνο, υπάρχουν, κείμενο 20 times in the e4-l18 test). The rule itself is right: a translation here would hide a gap in the course. Treat `lk_unresolved.txt` as a to-do list for the content pass (teach the word where it first appears, or add it to that lesson's `extraWords`), and add it to the validator as a warning: a word of an exercise that no lesson up to this one teaches. Until then the popover could say «Этого слова ещё не было» so that the learner does not think they forgot it.

## Checked and found clean

- No generated form in any exercise text resolves to a lemma it does not belong to (2 410 rows read).
- Accent-distinguished pairs, η / ή, που / πού, πως / πώς, capitalised weekdays against ordinals, names not tappable, letters and suffix notation not tappable, elided words (σ', μ', γι', απ') tappable and glossed.
- Function-word and number glosses: correct apart from findings 3b, 3c, 3g; no Greek inside any gloss.
- Words in capitals (ΝΕΡΟ) match without accents only when one entry fits; held back when the answer.
- `sup`, `keepsKnown`, the «Без правила» round, the warm-up order: untouched by the feature. `Session` passes nothing about lookups to `answer`.
- Backup format and merge code unchanged; no new storage key.
- The mock exam is untouched.
- The lookup chunk is lazy and precached; typecheck and `test:lookup` pass.

---

## What was applied

Applied on 2026-12-28 by the executor (Opus 5.5). No lesson content, drill table, `src/grammar/*` or `docs/LESSON_PROMPT.md` was changed; no new record kind, field or storage key; backup and merge formats unchanged.

**1. Price of a tap: applied as proposed.** `lookedUp` keeps the box and only brings the due date to tomorrow when it is later; no record → `introduce`; `seen`, `correct`, `box`, `sup` untouched; `last` → today. A second tap the same day returns `null` (idempotent). The merge cases of finding 9 now all come out right, including the fifth row (answer, then lookup, against a copy taken in between: the lookup survives, same box and sooner date); all six rows are in `test:lookup`, each checked in both directions and for idempotence.

**2. Leaks: applied, wider than proposed.** `shown(res, answers, { index, determiners })`: the tapped word is on screen, so it is never a leak (compared with accents, so «ΝΕΡΟ» still hides «νερό»). Held back (dictionary form and transcription; Greek inside the Russian, by dropping the bracket or the «; …» part that holds it): any other word of an answer, and, when an answer is a form of the card's own entry (the met words' index tells), any other Greek of that card («έφαγα, φάγαμε» for φάγατε, «ο άνθρωπος» for τους ανθρώπους, the adjective's forms line in the drills). When an answer has an article, ένας / μία / ένα or σε + article, nouns are shown without the article and the transcription without it («φίλος / φίλη [фи́лос / фи́ли]»); a card that still has an article inside («με τα πόδια», «τα λέμε») is held back. Comprehension questions keep the articles (`determiners: false`: their options are on screen anyway). The Russian always stays; after the answer everything is shown. Leaks under the independent rule of `test:lookup` (every gap and drill choice prompt, each word, with the lesson's met words and with the whole deck): **3 995 popovers in 840 exercises before** (article 3 198, another form 484, a word of the answer 313; 103 lesson gaps, 737 drill questions; stricter than the counts above: any article anywhere in the prompt, both met sets), **0 after** (14 660 popovers). Cost in lesson gap prompts: of 2 231 senses with Greek, 79 are held back and 153 lose their article.

**3. Glosses: all seven applied as proposed**, plus «για» gets «в (куда едешь: уезжаю в…)» (in Russian, glosses stay free of Greek). a: a card whose brackets repeat its own word is phrase-only (`parseEntry`), so «πόδια» alone is «το πόδι — нога» and a lone πόδι never «пешком». d: `FORM_NOTES` (κάνει, κάνουν, κάνουνε, έχει) appended to the card's translation. e: both parts: a set phrase written with «;» or «!» matches only where the clause ends (comma included; «τι λες;» exempt), and a phrase plus a word of another card writes nothing. Not applied: the «Ωραία! / Τέλεια!» taste note.

**4. Met words: applied.** The deck clause is gone. Checked first: every lesson with words has a words step that puts all of them into the box (e1-l01 at step 2, all others at step 0), so a started lesson's words are cards. As a safety net for a lesson whose words step was skipped through the step menu, a lesson with any exercise record `g:lesson.<id>.…` also counts as started. The lesson on screen, the exercise's lesson, `resume` and `current` are still passed by id. Tested: a deck card of e5-l07 is met alone; an exercise record of e5-l07 makes its words met.

**5. Phrases across pieces: applied.** `Tappable` takes `line` and `from`: a piece is drawn from the tokens of the whole line, and a tap resolves in the whole line. The gap prompt passes the line with «___» before the answer (phrases still stop at the gap) and with the answer in it after; «найди ошибку» passes the sentence. Checked in the browser: e1-l02 «Με λένε Άννα» → «με λένε — меня зовут».

**6. Tests: applied.** `scripts/check-lookup.mjs` now has: a leak rule written in the test (its own normaliser; "same word" from the drill tables' `paradigms()` or the same stem with a different two-letter ending; articles and their transcription when an answer has a determiner), run on `shown`'s output; the golden file `scripts/fixtures/lookup-resolutions.tsv` (2 325 rows, form → what the popover says, lessons with their cumulative met words, drills with sections 1–5; refresh with `npm run test:lookup -- --update` and read the diff, documented in the script header, README and CLAUDE.md); the merge rows; the deck-day and exercise-record cases; the wrong-gloss cases of finding 3; the tokenizer cases of finding 8; a check that every capitalised word inside a line is a card or a name. The coverage now counts what a practice screen shows (whole lines, the answer filled in); floors set to the new values (e1 97.4, e2 99.4, e3 99.5, e4 99.1, e5 99.1).

**7. Text selection: applied.** `pointerdown` / `mousedown` are prevented only while an `input` or `textarea` has the focus (also on the speaker and the tip's close button).

**8. Small things.**
- Non-words: applied. Not a word after a digit (2ος, 9ο), with no vowel (χν, Μμ; elided σ' stays), «Τηλ.», and a word broken off and said again («συμ… συμβόλαιο»). A word before «…» otherwise stays a word.
- `NAMES`: applied differently. Not shared with the validator: its list matches stems at any position and any case, so the inflected list here would loosen its checks. The list here is completed instead (drills: Πέτρος, Σπύρος, Ανδρέας; section 4: Δήμητρα, Νατάσα, Σοκολόβα; places: Αγία Νάπα, Άγιος Λάζαρος, Μεσόγειος, Κατακλυσμός, Λονδίνο, Ουκρανία, Πιαλέ Πασά, Μόλος, «Το Κύμα», Ανεξαρτησίας, Κυπριακής Δημοκρατίας, Τάφοι των Βασιλέων…), and `test:lookup` fails on any capitalised word inside a line that is neither a card nor a name (four untaught words are listed as such on purpose: Φραπέ, Κύπριοι, Κύπριο, Έλληνες).
- Failed `import()`: applied; the promise is reset in a `catch`, and the tap's rejection is caught.
- Accessibility: applied in part. After a pointer tap a visually hidden `aria-live="polite"` region of the scope reads the word and its meaning; the popover is a `dialog` only when opened from the keyboard (it takes the focus then). Not done: one tab stop per line with arrow keys.
- Aorist card: applied. A past card and its own verb (the verb named in «(аорист от …)») are one word; the past card is reviewed.
- Covering the «Правило» card: left as it is (acceptable, as the review says).

**9. Merge on the same day:** fixed by item 1 (see above).

**Owner's decisions applied with it:** the unmet-word text is «Этого слова ещё не было» (also for a form the resolver does not know); «Повторим в «Словах»» kept. A one-time line «Забыл слово? Нажми на него» with a close button under the prompt of the first gap (or Greek comprehension question) with Greek to tap; gone for good after the close button or the first lookup; stored as `alpaca.lookupTip` in localStorage like `alpaca.ruleCard` (never in the progress store, backup or merge); the mock exam does not use `Session`, so it never shows there.

**Checked:** `typecheck`, `validate:program`, `test:answers`, `test:drills`, `test:support`, `test:merge`, `test:lookup`, `build`, `smoke` e1–e5: all pass. Headless Chrome at 390×844, light and dark (16 checks each, no console errors): the tip once and not after a reload; e3-l01 «το σπίτι ___ φίλου μου» → «φίλος / φίλη [фи́лос / фи́ли]», the field keeps the focus, after the answer «ο φίλος / η φίλη»; a box-4 card looked up stays in box 4, due tomorrow, a second tap changes nothing; e1-l04.3.4 «ποτήρι» with no article; «Με λένε Άννα» → «με λένε»; an adjective drill shows only the tapped form and «большой», no speaker. **Not verified:** a real iPhone (keyboard kept open on a tap, long-press, VoiceOver reading the live region) and mouse text selection on a desktop.

---

## Verification

Verified on 2026-12-28 by a separate agent (Fable 5.2, the reviewer model), from the code and the data, not from «What was applied». Read-only except this section. No build, no preview server, no browser run.

**Verdict: ready to ship after two small code fixes (V1, V2 below); nothing in the content or the storage format blocks it.** All nine findings are fixed in substance. The mask holds under a second, wider leak rule of my own; the golden file has no wrong resolution; the new test is honest.

### How it was checked

- Read `lookup.ts`, `lookupTokens.ts`, `WordLookup.tsx`, `leitner.ts`, `merge.ts`, the diffs of `Session.tsx`, `LessonPlayer.tsx`, `progress.tsx`, `settings.ts`, the styles, `check-lookup.mjs`, and the screenshots in `lk2_shots/`.
- `npm run typecheck`, `test:lookup` (0 leaks in 14 660 popovers, 2 325 golden rows unchanged, floors met), `test:support`, `test:merge`: all pass.
- `lkv_mask.mjs` (scratchpad): every word of every gap prompt, drill prompt and Greek comprehension question (15 784 popovers, lesson-cumulative index and whole deck), what `shown` leaves on the card, checked with a rule wider than the test's: any answer word; any word sharing a 4-letter stem with an answer word; when the answer has a determiner, any gendered determiner in any case (τον, την, στον, του, της, των… not only ο / η / το / οι / τα), any article-like head in the transcription, gender notes in the Russian, and what the speaker button would say.
- `lkv_merge.mjs`: `lookedUp` and the merge for eleven two-device histories, same day and across days, both directions.
- Three scratch copies of the test with the mask weakened (`lkv_sim_*.mjs`).
- The golden file read in full: 438 rows where a dictionary form resolves to its own card, 229 unresolved forms, and the other 1 658 rows line by line.

### Remaining errors, by severity

**V1. A lookup erases a real answer made earlier on another device (medium; `lookedUp` in `src/lib/leitner.ts`).** `lookedUp` sets `last` to today, and the merge gives the card to the copy with the later `last`. A tap is not an answer, but it now outranks one. Reproduced (`lkv_merge.mjs`): card `w:5` in box 4, last answered 20 December on both devices. 27 December, iPhone: wrong in «Слова» → box 1, due the 28th. 28 December, Mac (not merged yet): the word is tapped in an exercise → box 4, due the 29th, `last` the 28th. Merge → **box 4, due the 29th**: the mistake is gone. (A right answer of the 27th loses its promotion the same way: box 5 → box 4.) The same-day rows of finding 9 are all right, in every order.
Fix: do not move `last`. `return { ...prev, due };` With it all eleven histories come out right: against an older copy of the same state the sooner due date wins (the lookup survives); against any real answer the other device made after this device's last one, the answer wins; answer then lookup against a copy taken in between still keeps the lookup. Update the comment, the two expectations in `check-lookup.mjs` (`{ ...known, due: "2026-12-29" }`), and add the row «lookup today, wrong answer yesterday on the other device → box 1».

**V2. After the answer, a mouse click on a word takes the focus from «Дальше», and Enter no longer goes on (medium on the Mac; `keepCaret` / `Tappable` in `src/components/WordLookup.tsx`). Reasoned from the code, not run in a browser.** Fix 7 prevents the default of `mousedown` only while an input has the focus. Once the exercise is answered the field is disabled and «Дальше» holds the focus (`autoFocus`), so a click on a word (answer line, explain line, filled prompt, spot words, dictation line) is not prevented and the `tabIndex=0` span takes the focus. Enter then reaches the span's `onKeyDown` and re-opens the popover in keyboard mode instead of going to the next exercise; Esc returns the focus to the word, so Enter loops. The button says «Дальше Enter». Before fix 7 the focus never moved.
Fix (keeps drag selection): in `Tappable`, give the focus back after the press when it was not in a field:
```ts
onMouseDown={(e) => {
  const prev = document.activeElement;
  keepCaret(e);
  if (!e.defaultPrevented && prev instanceof HTMLElement && prev !== document.body)
    setTimeout(() => prev.isConnected && prev.focus({ preventScroll: true }), 0);
}}
```
(the same on `onPointerDown` is not needed; focus moves on `mousedown`). Focusing a button does not clear a text selection. Worth one browser check: answer a gap, click a word in the feedback, press Enter.

**V3. Words of a lesson never opened count as met (low; `open` in `WordLookup.tsx`, `LessonPlayer.tsx`).** `course.current` is passed as a met lesson, and `useLesson.ts` sets it to the next lesson when one is finished. Simulated: sections up to e1-l05 done, `current = e1-l06` never opened: in the drills σπίτι, σπίτια, μένω, μένει, δουλεύω, δουλεύει, δούλεψα, έμεινα, δουλειά are translated, and the tap creates the card (`lookedUp(undefined)` → box 1, due tomorrow): a "review" of a word not taught yet, the effect finding 4 removed for deck days. The same in a lesson's own warm-up (`lesson={id}` on the warm-up `Session`, before the words step).
Fix: drop `course?.current` from `ids` in `open` (keep `resume`), and do not pass `lesson` to the warm-up `Session`.

**V4. In a comprehension question the answer's own articles hide noun cards (low; `shown`).** `determiners: false` keeps the articles, but `ans` still holds every word of the answer, function words included. 9 popovers: e4-l20.1.3 «Από τον Μάρτιο το ενοίκιο είναι πιο ακριβό.», answer «Το κείμενο δεν το λέει»: tap ενοίκιο → no «το ενοίκιο», only «арендная плата»; e5-l19.1.1 answer «Έγινε ο πόλεμος» hides «ο μήνας», «ο γάμος». (It also tells, faintly, that the answer has «το» in it.) Fix: when `determiners` is false, leave the `DETERMINERS` out of `ans`.

### Taste

- Comparatives resolve to the positive with its gloss: μεγαλύτερο → «μεγάλος — большой», ακριβότερο, φτηνότερη, μικρότερη, ζεστότερη (καλύτερος has its own card). In e3-l17, which teaches them, «большой» for «больше» reads oddly. A note like `FORM_NOTES` for forms made through `COMPARATIVE` («здесь: сравнительная степень») would do.
- The tip is "one-time" only if the learner closes it or taps a word; ignored, it stays under every gap exercise for good. Consider dismissing it after the first session that showed it.
- `aria-label="Скрыть подсказку"`: «подсказка» is reserved for «Показать варианты» in this app; «Закрыть» is enough.
- «Τι κάνεις σήμερα;» is no longer the formula (the clause does not end after κάνεις): «κάνω — делать». Harmless.
- The test's leak rule copies `DETERMINERS` and `SHOWN_ARTICLES` from `shown`; an oblique article inside a phrase card (a future «στην τράπεζα» card in a «___ τράπεζα» gap) would pass both. None exists today (my wider rule: 0). Widen the test's set to all determiners when convenient.
- `test:lookup` is not run by the deploy workflow (none of the tests are).

### Checked and found clean

- **Finding 1 (`lookedUp`):** box kept (learned box 6 too), due tomorrow only if later, `null` on a second tap, `seen` / `correct` / `sup` untouched, the day's activity untouched, a missing card → `introduce`. Same-day merge with a real answer: right in every order (lookup against right, wrong, lookup; answer then lookup against a copy in between; lookup then answer), commutative and idempotent. Only V1 (across days) is wrong.
- **Finding 2 (mask):** 0 leaks under my wider rule. Article gaps with ο / η / το, τον / την, του / της / των, τους / τις, στο(ν) / στη(ν), ένας / έναν / μία / ένα: the noun is shown bare («ποτήρι», «φίλος / φίλη»), the transcription bare, a card with an article left inside is held back whole, Greek inside the Russian is dropped, the Russian has no gender notes, the speaker reads the bare form or is absent when Greek is held back, the screen-reader line is built from the masked senses. Adjective, number and aorist drills: only the tapped form and the Russian. An answer word that is itself on screen is not hidden. The mask is read at tap time, the popover closes when the result appears, a tap still loading when the answer is given is dropped, the accent retry and a requeued mistake stay masked, «Без правила» and the warm-up use the same `Session`. After the answer everything is shown.
- **Over-masking is acceptable.** Lesson gaps and Greek comprehension questions: 88 senses with the dictionary form held back (79 in gaps, 9 are V4), listed in `lkv_held.txt`. They are transformation exercises (μένει → μένουμε, καλή → καλός, οι φίλοι → φίλους) where the dictionary form is a step towards the answer; the Russian always stays. Hiding ψάχνω for «έψαξα → εμείς ___» is right: the tap answers "what does έψαξα mean", which is all a learner needs there.
- **Finding 3 and the golden file:** no wrong or misleading resolution found. The seven fixes are in the data: πόδια alone → «το πόδι — нога», «пешком» only inside «με τα πόδια»; κανένα / κανέναν with the question sense; από «чем (в сравнении)»; κάνει / κάνουν / έχει with their notes; «τι κάνεις;» only at the end of a clause and never reviewed next to κάνω; έβρεξε → βρέχει; με «на (о транспорте)»; για «в (куда едешь…)». No gloss or note has Greek in it. Homograph rows show both readings (κάθισε, απαντήσεις, καλά, κοντά, πρώτα, τέταρτο, χρονών, μερών, πέμπτη / Τρίτη by capital).
- **Finding 4:** the deck clause is gone; a lesson is started by an exercise record; apart from V3.
- **Finding 5:** `Tappable` draws a piece from the tokens of the whole line; offsets are right for prompts (no prompt has a gap glued to a stem or a gap of other than three underscores) and for spot sentences.
- **Finding 6 (test):** the leak rule is its own code (own normaliser, drill paradigms and stems instead of the index). Weakened in scratch copies it fails as it should: no mask → 4 791 leaks; no article stripping → 2 602; no index (forms of the answer's word) → 413. The golden refresh cannot write when an earlier check fails and never writes without `--update`; it relies on the diff being read, which README and CLAUDE.md say.
- **Finding 7:** selection works when no field has the focus; see V2 for its side effect.
- **Finding 8:** tokenizer cases, the retry after a failed `import()`, the live region, the aorist card rule: as described.
- **The tip:** `alpaca.lookupTip` goes through `deviceSetting` (localStorage only); nothing in `src/storage/` reads localStorage, so it is not in the store, the backup or the merge. The mock exam imports neither `Session` nor `WordLookup`. The close button keeps the caret in the field and has a label. In the screenshot it is one quiet line (about 40 px) between the prompt and the field.
- **`Session.tsx`:** `report`, `supportCounts`, `keepsKnown` and the `sup` path are untouched; nothing about a lookup reaches `answer`. The rule card's on-screen measure is geometric (`RuleCard.tsx`) and is not affected by the popover (appended to `body`) or the tip (below the prompt). Tokenizing is memoized per line; `hasWords` runs per keystroke on one short line. Spot words become spans only after the answer; their styles exist (`.spot-word.done`).

### Not verified

- A real iPhone: keyboard kept open on a tap, long press, VoiceOver reading the live region.
- V2 in a browser (derived from how `tabIndex` elements take the focus on `mousedown`).
- Whether closing the tip on the first tap can close that first popover: the tip's 40 px disappear while the popover opens, and the popover closes on any `scroll`; if the page is scrolled to its end (phone keyboard open), the browser may clamp the scroll position. The executor's headless run at 390×844 did not show it.

## Verification: what was applied

Applied on 2026-12-28 by the executor (Opus 5.5). No lesson content, drill table, `src/grammar/*` or `docs/LESSON_PROMPT.md` changed; no new record field or storage key (`alpaca.lookupTip` gets one more value, «shown»).

**V1: applied, plus one case it led to.** `lookedUp` returns `{ ...prev, due }`: `last` stays the day of the last answer. In `test:lookup` the expectations are `{ ...known, due: "2026-12-29" }`, and new rows, each checked in both directions and for idempotence: a lookup today against a mistake yesterday on the other device → that card, box 1; against a right answer yesterday → box 5 stays; against a copy of the same answers → the sooner date (the lookup survives). Checked as asked, a card this device never had, put into the box by a lookup (`introduce`: box 1, `last` today, `seen` 0), still beat an answered copy on the other device (box 4 → box 1, and a mistake there was hidden the same way). Fixed in `fresher` (`src/storage/merge.ts`): a copy never answered (`seen` 0) yields to a copy with answers, whatever the dates; two unanswered copies merge as before. The same applies to a words step on one device after answers on the other, which is right for the same reason. `test:merge` now draws `seen` from 0 in its 200 000 arbitrary pairs (commutative and idempotent) and has the row. Nothing else read `last` of a word card: `support.ts`, `topicStats.ts` and the «Без правила» count read exercise records only; «Повторим в «Словах»» comes from the review key; the day's activity was never touched.

**V2: applied, wider than proposed.** A mouse press on a word outside a field is let through (drag selection) and the focus goes back to where it was after it (`keepFocus`, `restoreFocus`). A mouse press on empty space that closes the popover gives the focus back the same way (without it, «click outside, Enter» still lost «Дальше»: the browser moves the focus to the page on any press). With the mouse only; a press on a control works as usual. Headless Chrome 1280×820 (`lk3_browser.mjs desktop`, 24/24, no console errors): e3-l01.3.0 answered, click on «φίλου» in the filled prompt → popover open, focus on «Дальше»; Esc → closed, focus still on «Дальше»; Enter → 2 / 20. Second exercise («Не знаю»): click a feedback word → focus on «Дальше»; click outside → closed, focus on «Дальше»; drag over the words → text selected, focus on «Дальше»; Tab reaches a word, Enter opens the popover as a dialog with the focus, Esc returns to the word, a second Esc opens nothing; word click, click outside, Enter → next exercise.
**The first tap on the phone:** 390×844 (`lk3_browser.mjs phone`) the first popover stays open. With a short screen scrolled to its end, as with the keyboard open (390×560, `phonekb`), it closed: the tip's line was taken out, the page got shorter, the browser clamped the scroll and the popover closed on `scroll`. Fixed: after the first lookup the tip goes blank (`visibility: hidden`, `aria-hidden`) but keeps its place until the next exercise; the close button still takes it out at once. Re-run: the popover stays open, the tip is gone, «seen» stored (7/7 in both phone runs).

**V3: applied.** `metLessonIds` (`lookup.ts`) gives the lessons passed by the screen and `resume`, not `current`; the warm-up `Session` gets no `lesson`. The lesson's own practice steps and the «Без правила» round still pass `lesson={id}`, and their exercises name their lesson too. Test: up to e1-l05 done, `current` e1-l06: no word new in e1-l06 is met, μένω and δουλεύω say nothing; the lesson on screen and the resumed one still count.

**V4: applied.** Without `determiners`, the answer's articles are left out of the words `shown` holds back. Test: e4-l20.1.3, tap ενοίκιο → «το ενοίκιο».

**Taste: three applied.** (a) A comparative found only through its positive adjective gets «здесь: сравнительная степень» (`COMPARATIVE_NOTE`, via a new `comparative` map of the index); not when a card of its own explains it (καλύτερο with καλύτερος met). (b) The tip is marked «shown» the moment it is first displayed; it stays for the rest of that exercise list (the scope that showed it) and does not come back after a reload, even if never closed or tapped (checked in the browser). (c) The close button is «Закрыть». Not applied: the «Τι κάνεις σήμερα;» note, widening the test's determiner set, tests in the deploy workflow.

**Golden file:** refreshed; +10 −10, only the comparatives, each now ending «; здесь: сравнительная степень»: ακριβότερα, ακριβότερο, ζεστότερη, μεγαλύτερη, μεγαλύτερο, μικρότερη, μικρότερο, φτηνότερες, φτηνότερη, and καλύτερος when only καλός is met. 2 325 rows.

**Checked:** `typecheck`, `validate:program` (one old warning, e4-l19 role-play length), `test:answers`, `test:drills`, `test:support`, `test:merge`, `test:lookup` (0 leaks in 14 660 popovers), `build`, `smoke` e1–e5: all pass. **Not verified:** a real iPhone (keyboard, long press, VoiceOver), Safari's focus behaviour on a mouse click (macOS Safari does not focus buttons on click, so «Дальше» may not hold the focus there to begin with).

## Final check

Reviewer (Fable 5.2), 2026-12-28, of the last fix round only: the `seen` 0 rule in `fresher`, `lookedUp`, the focus handlers, the tip, `metLessonIds`. Read from the code; `typecheck`, `test:merge`, `test:lookup` pass; no browser run.

**Verdict: safe to ship. No progress can be lost by the new merge rule. One small focus gap is left (F1), a one-line fix.**

**The `seen` 0 rule: clean.** A record with `seen` 0 is written only by `introduce` (words step, «Слова» day, catch-up, a personal mistake, a lookup of a card not in the box) and is always box 1 with no `sup`; `answer` always raises `seen`; `lookedUp` on such a card moves only `due`. No app version wrote anything else (`leitner.ts` since the first commit), there is no per-card reset, and nothing but `progress.tsx` saves cards. So an unanswered copy holds nothing but a due date, and yielding to an answered copy loses nothing. The order is still a plain ranking (answered or not, `last`, weight, `seen`, box, sooner due, no mark), and the counters' union cannot move a copy between the two classes. Simulation `lkf_sim.mjs` / `lkf_sim2.mjs` (scratchpad): 300 000 three-device histories of words steps, lookups, right and wrong answers (a second run with answers with the rule) and merges in between, with the real functions: 0 pairs not commutative, 0 not idempotent; the card after a full sync always carries the day of the last answer given anywhere; when every answer of that day was wrong it is always in box 1; no counter shrinks. `test:merge` is an honest test of the rule: its row fails without it, and the arbitrary pairs now include `seen` 0. Its random histories still use `answer` only (no `introduce`, no `lookedUp`); `test:lookup` has those rows.

**Older than this round, not caused by it:** with three devices the result can depend on the order of merging (190 of 300 000 histories, 404 with rule answers; none involves an unanswered copy). Example: A answered right on the 7th for the first time (box 1, `seen` 1), B the same day from an older copy (box 2, `seen` 1), C last answered on the 3rd (`seen` 2). (A + B) + C → box 2; (A + C) + B → box 1: the union gives A the counter of C, and A then beats B on «more answers». A same-day tie between two right answers, one box apart; no mistake is lost by it.

**A lookup's date: as designed, with one limit worth knowing.** It never overrides an answer (0 cases). It survives against a copy with the same answers. It is lost when the other device holds any answer this device did not have, even an older one (the looking device had a stale card), and always when the card was never answered on the looking device and was answered on the other. Also between two unanswered copies the later `last` wins, not the sooner date (a lookup on the 3rd of a card put in on the 1st, against a catch-up on the 2nd with a date ten days on: the lookup is lost). All of it costs only a sooner review, never an answer. Optional: for two unanswered copies compare the due date first.

**F1 (low to medium, reasoned from the code, not run). A press inside the popover's own text still takes the focus.** The popover is `tabIndex={-1}` and has no press handler; only its speaker button has `keepCaret`. A mouse click on the translation (or on the speaker after the answer) moves the focus from the answer field or from «Дальше» into the popover: typing stops, and after Esc the focus is on the page, so Enter does nothing. On a phone a tap there may close the keyboard, and the popover closes on the resize. Fix, on the `.lk-pop` div: `onPointerDown={keepCaret} onMouseDown={keepFocus}` (the speaker's press bubbles to it, so that case is covered too; from the keyboard the popover is the focused element and nothing changes).

**The focus handlers: otherwise clean.** The document listeners live only while a popover is open and are removed with it. `restoreFocus` skips the page itself and a detached element; focusing a disabled field does nothing. A press on a button, link, field, label or anything with `tabindex` is left alone, so the rule card, «Показать варианты», the options, «Дальше» and the Greek keypad (it prevents the press itself) work as before; no `details` or clickable `div` exists inside `Session`. Small effects, none harmful: a click on empty space while typing now keeps the caret in the field (with the compact keypad it may blink once); a mouse press on a second word while a keyboard-opened popover has the focus leaves the focus in the popover, and Esc then drops it to the page.

**The tip: clean.** «new» → shown and marked «shown» at once; «shown» is visible only in the exercise list that first showed it; a lookup or the close button stores «seen». The blank line lasts until the next exercise only (`focus-body` is keyed by position, so the tip is mounted anew). **`metLessonIds`: clean**, with one edge: `resume` is saved when the first step of a lesson is opened, so a lesson left on its first step and reopened shows its warm-up with that lesson's words counted as met.

**Not verified:** F1 and every focus claim in a browser; Safari; a real iPhone.
