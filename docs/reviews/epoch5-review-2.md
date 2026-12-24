# Epoch 5 «Χθες» (A2.1): second independent review

Reviewer role: teacher of Modern Greek to Russian speakers, Ελληνομάθεια A1/A2 examiner.
Scope: `src/program/epoch5.ts` (20 lessons), read in full as a learner and then as an editor, plus the answer checker (`src/lib/greek.ts`) tested with the epoch's real items.
The first review (`docs/reviews/epoch5-review.md`) was not read.

Locations are `lNN s[n] ex[n]`, all 0-based except the lesson number. Every fix below is in place or an append at the end of a step; nothing is inserted, deleted or reordered.

## Verdict

**Good, and close to release. One small fix round is needed, mostly in accept lists and in the checker.**

I found no error in the Greek of any dialogue, reading, grammar table or canonical answer: aorist stems, augments, stress shifts, enclitic accents, articles and cases are all correct, and the language is Standard Modern Greek throughout. The grammar notes say true things and do not over-generalise. The texts are lively, varied in genre and consistent with each other and with «The people». Scope is respected: no imperfect beyond ήμουν, είχα, ήθελα, ήξερα, μπορούσα, and no θα/να with an aorist stem.

What remains is on the checking side: the learner is still marked wrong for correct Greek in about fourteen translate items, one accept list teaches an ungrammatical sentence, and one checker rule misfires on a real item of this epoch.

### Top 5

1. **Checker bug, real item affected (l16 s3 ex9).** The deck words οκτώ, οχτώ, δεκαοκτώ, πίσω, πάνω, κάτω, παραπάνω, παρακάτω and ενώ end in -ω/-ώ, so `verbPersons()` takes them for 1st-person-singular verbs. Result, tested: «Εγώ πριν από οκτώ χρόνια παντρευτήκαμε.» is **correct**, while «Εμείς πριν από οκτώ χρόνια παντρευτήκαμε.» is **wrong**.
2. **Ungrammatical accept (l11 s3 ex8).** «Όχι, δεν είδα.» is accepted as an answer to «Είδες τον Νίκο;». Greek cannot drop a definite object; this is exactly the Russian calque the lesson exists to remove.
3. **About fourteen translate items reject correct Greek**: free word order (l03, l04, l05), an article the Russian does not fix (l03, l07, l19), tense levelling after «είπαν ότι» (l14, although l08 accepts both), «για» + duration, «συγνώμη», and one gap where the dropped ν is refused (l20 s4 ex11).
4. **All 17 `spot` sets have the same shape**, two wrong sentences and one right. After two lessons the learner knows the answer pattern without reading. LESSON_PROMPT asks for variation.
5. **Pavel's `write` models invent facts** (l08: a three-day trip to Limassol with a friend last October; l17: two weeks in a hotel on arrival), against the «no invented trip» rule and not recorded in «The people».

## Counts

| Severity | Count | Meaning |
|---|---|---|
| error | 2 | wrong Greek accepted or taught; checker misjudges |
| trap | 14 (+6 low-probability) | a correct learner answer is marked wrong |
| weak | 8 | pedagogy, consistency, exam value |
| nit | 17 | polish |

## What was checked and passed

- `npm run validate:program` and `npm run test:answers` (106 cases) pass.
- Every `listen` sentence: no digits, no clock times; each is in its text (one near-quote, see l12).
- Every `spot`: brackets cover every tappable word; each wrong sentence is wrong under every reading; each `fix` is correct.
- Every `build`: tiles checked against the exact canonical order; extras reviewed for alternative sentences (two findings below).
- No sentence is asked twice inside a step (exact and near-duplicate scan).
- Every `write` model ticks every hint check of its own task.
- Dates and weekdays: 14 March 2026 Saturday, Easter 12 April, 21 May Thursday, 29 May Friday, 1 June Kataklysmos Monday. All consistent.
- Edited texts and their exercises agree: l06 wallet story, l11 coffee machine, l12 Ira's morning, l15, l16, l17 poster and model, l18 leaflet (facts are right: 1960 independence, 1974, EU 2004, euro 2008), l20 article and title.
- `choose` items: one defensible answer each. The l20 «Το κείμενο δεν το λέει» items are sound; none can be argued into Σωστό or Λάθος.
- Checker probes that behave correctly: pronoun τον never loses its ν («Το είδα» for «Τον είδα» is wrong in 20+ probes); the article drops correctly («στο γάμο», «το Νίκο», «το Μάιο» inside a sentence); «για αυτό / γι αυτό / γι' αυτό»; πως for ότι (and «πώς» gives an accent verdict); -ανε forms («έφαγανε» is rightly wrong); subject pronouns with ήμουν, θέλαμε, μπορούσες.
- Exam facts: pass mark 60 % in each skill (15 of 25) is stated correctly. Writing time 45 minutes and 100–130-word essays are the owner's decisions and were not reviewed.

## Issues by lesson

### l01

- **trap (low), s3 ex8.** «Τελείωσα στις έξι τη δουλειά.» is rejected. Optional:
  ```ts
  accept: ["Τελείωσα τη δουλειά μου στις έξι.", "Στις έξι τελείωσα τη δουλειά.", "Στις έξι τελείωσα τη δουλειά μου.", "Τελείωσα στις έξι τη δουλειά."]
  ```

### l02

- **nit, s1 (Katya's line).** «…και η Ελένη έπαιξε κιθάρα δίπλα μου όλη την ώρα!» An aorist with «όλη την ώρα» is grammatical (a closed stretch of time) but a native would say έπαιζε. Inside the epoch's scope it is the best available; if you want it cleaner: `…και η Ελένη έπαιξε κιθάρα δίπλα μου όλο το πρωί!`

### l03

- **trap, s3 ex7.** Current accept has no «Πήγαμε την Κυριακή στο Τρόοδος.» Add it:
  ```ts
  accept: ["Πήγαμε στο Τρόοδος την Κυριακή.", "Πήγαμε την Κυριακή στο Τρόοδος.", "Την Κυριακή πήγαμε εκδρομή στο Τρόοδος.", "Πήγαμε εκδρομή στο Τρόοδος την Κυριακή."]
  ```
- **trap, s3 ex9.** «Мы пробыли в горах три часа.» «Μείναμε στο βουνό για τρεις ώρες.» is rejected. «για» + duration is correct and common, and Russian speakers who know English reach for it. See the systemic note; if not solved in the checker, add `"Μείναμε στο βουνό για τρεις ώρες."` and `"Μείναμε για τρεις ώρες στο βουνό."`
- **trap, s3 ex11.** Verb-first order, the unmarked order with ήρθε, is rejected:
  ```ts
  accept: ["Ένας φίλος του Κώστα ήρθε από τη Λευκωσία.", "Ήρθε ο φίλος του Κώστα από τη Λευκωσία.", "Ήρθε ένας φίλος του Κώστα από τη Λευκωσία."]
  ```

### l04

- **trap, s1 ex11.** Three movable parts (day, place, time), four orders listed out of the natural seven. Rejected now: «Φύγαμε από τη Λάρνακα στις τέσσερις την Παρασκευή.», «Φύγαμε την Παρασκευή στις τέσσερις από τη Λάρνακα.», «Φύγαμε την Παρασκευή από τη Λάρνακα στις τέσσερις.» Either add the three, or shorten the task so it has two movable parts (better):
  ```ts
  { kind: "translate", ru: "В пятницу мы уехали из Ларнаки.", answer: "Την Παρασκευή φύγαμε από τη Λάρνακα.", accept: ["Φύγαμε από τη Λάρνακα την Παρασκευή.", "Φύγαμε την Παρασκευή από τη Λάρνακα."] }
  ```

### l05

- **trap, s1 ex7.** «Γυρίσαμε στις έξι σπίτι.» and «Γυρίσαμε στις έξι στο σπίτι.» are rejected. Add both.

### l06

- **weak, vocabulary.** `κερνάω` is glossed inside the dialogue (s1) but is in neither `words` nor `extraWords`, and it is never practised. It then closes three texts (l06 s1, l15 s0, l19 s2) and is a required phrase of the l20 essay («Κερνάω εγώ!», s5). Add to `extraWords`:
  ```ts
  { el: "κερνάω", tr: "керна́о", ru: "угощать, платить за другого", example: { el: "Κερνάω εγώ!", ru: "Я угощаю!" } },
  ```
  and append one item at the end of s3:
  ```ts
  { kind: "gap", prompt: "Σήμερα δεν πληρώνεις: ___ εγώ! — угощаю", answer: "κερνάω", accept: ["κερνώ"], hint: "угощать: я" },
  ```

### l07

- **trap, s3 ex9.** «Мы спросили всех соседей.» has no accept list. A learner who thinks «наших соседей» writes «Ρωτήσαμε όλους τους γείτονές μας.» and is marked wrong.
  ```ts
  { kind: "translate", ru: "Мы спросили всех соседей.", answer: "Ρωτήσαμε όλους τους γείτονες.", accept: ["Ρωτήσαμε όλους τους γείτονές μας."] }
  ```
- **trap, s3 ex10.** The Russian «ребёнок» has no article; «ένα παιδί» is the first reading for a child not mentioned before. Either add `"Ξαφνικά ένα παιδί φώναξε: «Εκεί!»"` and `"Ξαφνικά φώναξε ένα παιδί: «Εκεί!»"`, or fix the Russian: `ru: "Вдруг этот ребёнок крикнул: «Там!»"` is clumsy, so prefer the accepts.
- **weak, s3 ex11.** «Шёл дождь, поэтому кошка сразу пришла.» → «Έβρεξε, …». «Шёл дождь» is a background state; its Greek is έβρεχε, which is outside the epoch. The item trains the learner to map Russian imperfective background onto the aorist, the exact mistake epoch 6 will have to undo. Change the Russian to an event:
  ```ts
  ru: "Пошёл дождь, поэтому кошка сразу пришла.",
  ```

### l08

- **weak, s4 model.** «Πέρσι τον Οκτώβριο ήμουν τρεις μέρες στη Λεμεσό με έναν φίλο μου.» invents a trip, a hotel and a friend. Use the recorded school trip to Nicosia (Sunday 14 December 2025, e3-l09–l11); please check the details against those lessons before applying:
  ```ts
  model: [
    "Πέρσι τον Δεκέμβριο ήμουν μία μέρα στη Λευκωσία με τη σχολή.",
    "Ήμασταν δέκα άτομα.",
    "Η παλιά πόλη ήταν πολύ ωραία, και είχε πολλά μικρά μαγαζιά.",
    "Δεν είχε πολύ κόσμο, επειδή ήταν Κυριακή.",
    "Ήθελα να πάω και στο μουσείο, αλλά δεν μπορούσα: ήταν κλειστό.",
    "Φέτος θέλω να πάω πάλι.",
  ],
  ```
  (All four hint checks still pass: ημουν, ηταν, ειχε, ηθελα.)
- **weak, s3 ex15.** Build «Δεν ήξερα τη διεύθυνσή σου.» with extra `ήξερες`: «Δεν ήξερες τη διεύθυνσή σου.» is a grammatical sentence, and the tile check will call it wrong only because of the Russian. Extras must not form a correct sentence:
  ```ts
  extra: ["ηξέρα", "ξέρα"]
  ```
- **note, s3 ex11.** Accepts both «έχει» and «είχε» after «Δεν ήξερα ότι». Correct; keep, and apply the same to l14 (below).

### l09

- **trap, s1 ex13.** «συγνώμη» with one γ is a dictionary-recognised spelling and widespread; it is rejected. Fix in the checker (DOUBLETS: `συγνώμη` → `συγγνώμη`) rather than in the item.
- **nit, s0 text[4].** «Ήρθαν σε τρία λεπτά» is translated «пришли через три минуты». The l17 note says σε + time in a story means «за» (how long it took). Align: `ru: "Я сразу позвонил двум коллегам. Они приехали за три минуты, с собакой (ο σκύλος)."`

### l10

- **trap (low), s1 ex6.** «Ήρθαμε χθες πρωί.» is rejected, while l01 accepts «χθες βράδυ» beside «χθες το βράδυ». Level it: add `"Ήρθαμε χθες πρωί."`, `"Φτάσαμε χθες πρωί."`
- **nit, s0 text.** «βγήκε σε δύο λεπτά» / «вышел через две минуты»: acceptable Russian, but see l09; «уже через две минуты вышел» is fine to keep.
- **nit, s3 aiRole.** Anna's wrong guess is «το ξενοδοχείο κοντά στο λιμάνι»; her letter in l05 puts her hotel «κοντά στη θάλασσα». Use the same words: `Μείνατε κι εσείς στο ξενοδοχείο κοντά στη θάλασσα;`

### l11

- **error, s3 ex8.** Current:
  ```ts
  { kind: "translate", ru: "Ты видел Никоса? — Нет, не видел.", answer: "Είδες τον Νίκο; — Όχι, δεν τον είδα.", accept: ["Είδες τον Νίκο; — Όχι, δεν είδα.", "Τον Νίκο τον είδες; — Όχι, δεν τον είδα."] }
  ```
  «Όχι, δεν είδα.» is not Greek for a definite person. Replace:
  ```ts
  accept: ["Τον Νίκο τον είδες; — Όχι, δεν τον είδα.", "Τον είδες τον Νίκο; — Όχι, δεν τον είδα."]
  ```
- **nit, s1.** Nikos says «Χθες άνοιξα τη μηχανή στις επτά», but «The people» has the café working from 7:45 and Pavel there at 8:30. Not a contradiction (he may come early), but `στις επτά και μισή` removes the question.

### l12

- **nit, s3 ex12 (listen).** «Το πρωί δεν άκουσα το ξυπνητήρι.» The text has «Την Πέμπτη το πρωί…». Fine for dictation; for strict «matches the text» use `el: "Την Πέμπτη το πρωί δεν άκουσα το ξυπνητήρι."`, `ru: "В четверг утром я не услышала будильник."`
- **nit, s3 ex14.** Build with nine tiles plus two extras is the longest in the epoch; on a phone it wraps to four rows. Acceptable.
- **trap (low), s3 ex7.** No accept list. «όμως» for «но» (taught in epoch 4) is rejected: «Ξύπνησα στις έξι, όμως σηκώθηκα στις επτά.» Same in l15 s1 ex8, l20 s4 ex4 and ex5. See the systemic note.

### l13

- **nit, s3 ex3.** `hint: "его (το δώρο)"` shows the answer's form. Use `hint: "его: το δώρο — какого рода?"` or simply `hint: "местоимение: его"`.
- **trap (low), s3 ex8.** The six accepts are a cross-product with one cell missing: «Το είπες σε αυτή(ν); — Όχι, είναι ένα μυστικό.» Rare; add only if cheap.

### l14

- **trap, s1 ex11.** «рассказала ей о празднике»: «της μίλησα για τη γιορτή» is the closer translation and is rejected in all five variants. Add at least:
  ```ts
  "Πήρα τηλέφωνο τη γιαγιά μου και της μίλησα για τη γιορτή.", "Τηλεφώνησα στη γιαγιά μου και της μίλησα για τη γιορτή."
  ```
- **trap, s3 ex7.** «Μου είπαν ότι το πρόβλημα ήταν σε όλη τη γειτονιά.» is rejected; l08 s3 ex11 accepts the past in the same construction. Also three of the four accepts (πως, είπανε) are produced by the checker anyway. Replace the list:
  ```ts
  accept: ["Μου είπαν ότι το πρόβλημα ήταν σε όλη τη γειτονιά.", "Μου είπαν ότι είναι πρόβλημα σε όλη τη γειτονιά."]
  ```
  (Drop the second if you find it too loose.)
- **nit, s1 ex5 (choose).** Options «Πολύ κουρασμένη / Πολύ καλά / Φοβήθηκε»: the third is a verb among two predicates, which marks it as a distractor. Use `"Πολύ χαρούμενη"` if χαρούμενος is taught, else `"Πολύ άρρωστη"`.

### l15

- **trap (low), s1 ex7.** «Άφησα το κινητό στο σπίτι μου.» is rejected (eight variants listed, this one missing).
- **nit, s0.** George lives near the airport yet the text gives him an hour and a half on the road; if this is the joke, fine, otherwise check against «The people».
- **nit, s3 aiRole.** «Αύριο, από τις δύο μέχρι τις τέσσερις. Είστε στο σπίτι;» A Greek speaker asks about tomorrow with the future: `Θα είστε στο σπίτι;` (θα + είμαι is in scope).

### l16

- **error (checker), s3 ex9.** See Top 5, item 1, and the checker section. No change to the item.
- **weak, s1.** Nikos asks «Και εσύ, Πάβελ; Είσαι παντρεμένος;» He has served Pavel coffee every morning for months and had him to Sunday lunch; he knows. Make the question one he could really ask:
  ```ts
  { who: "Νίκος", el: "Πριν από έξι χρόνια. Και εσύ, Πάβελ; Στη Ρωσία ήσουν παντρεμένος;", ru: "Шесть лет назад. А ты, Павел? В России ты был женат?" },
  { who: "Πάβελ", el: "Όχι, δεν παντρεύτηκα ακόμα. Αλλά το κείμενο είναι για σένα, όχι για μένα!", ru: "Нет, я пока не женился. Но текст про тебя, а не про меня!" },
  ```
  Check any exercise that quotes «Είσαι παντρεμένος;» before applying.
- **nit, s1.** «σπουδάζει τον καφέ» is a joke with an article, while the note (s2) says the subject of study takes no article («σπούδασα ιστορία»). One line in the note saves a question: «в шутке брата артикль есть: речь о конкретном «кофе Никоса», а не о предмете».

### l17

- **weak, s4 model.** «Τότε έμεινα δύο εβδομάδες σε ένα ξενοδοχείο.» A new lasting fact about Pavel that «The people» does not have. Either record it there, or use a fact already known:
  ```ts
  "Τότε δούλεψα πολλές φορές στη «Θάλασσα», επειδή δεν είχα ίντερνετ στο σπίτι.",
  ```
  («τοτε» still satisfies the hint check.) Also: «Τον Μάιο έδωσα εξετάσεις για το Α1.» agrees with l19 and «The people».
- **trap (low), s3 ex7.** «Ήρθα το 2025 στην Κύπρο.» is rejected. Add.

### l18

- **trap, s3 ex8.** «Война была в 1974 году.» Seven answers are listed, and these natural ones are still rejected: «Έγινε πόλεμος το 1974.», «Το 1974 είχε πόλεμο.», «Το 1974 ήταν πόλεμος.» The Russian sentence is the cause: it can mean «the war took place in 1974» or «there was a war in 1974». Fix the Russian so that one reading remains, and trim the list:
  ```ts
  { kind: "translate", ru: "Эта война произошла в 1974 году.", answer: "Ο πόλεμος έγινε το 1974.", accept: ["Αυτός ο πόλεμος έγινε το 1974.", "Το 1974 έγινε ο πόλεμος.", "Ο πόλεμος ήταν το 1974.", "Ο πόλεμος έγινε το χίλια εννιακόσια εβδομήντα τέσσερα."] }
  ```
- **nit, s3 ex1 and ex7.** The gap «Το 1960 η Κύπρος ___ ανεξάρτητη χώρα» shows the phrase that ex7 then asks to translate («Η Κύπρος είναι ανεξάρτητη χώρα.»). Harmless, but ex7 could test something the step has not shown: `ru: "Кипр — известный остров."`, `answer: "Η Κύπρος είναι γνωστό νησί."`, `accept: ["Η Κύπρος είναι ένα γνωστό νησί."]`.

### l19

- **trap, s1 ex11.** «Δούλεψε εκεί για τριάντα πέντε χρόνια.» is rejected (για + duration; systemic).
- **trap, s1 ex12.** «Άνοιξαν μαγαζί το 1980.» and «Αυτοί άνοιξαν ένα μαγαζί το 1980.» are rejected; the pronoun variant is hand-listed for one order only. Replace:
  ```ts
  accept: ["Άνοιξαν ένα μαγαζί το 1980.", "Το 1980 άνοιξαν μαγαζί.", "Άνοιξαν μαγαζί το 1980.", "Το 1980 αυτοί άνοιξαν ένα μαγαζί.", "Αυτοί άνοιξαν ένα μαγαζί το 1980.", "Το χίλια εννιακόσια ογδόντα άνοιξαν ένα μαγαζί.", "Άνοιξαν ένα μαγαζί το χίλια εννιακόσια ογδόντα."]
  ```
  («ανοίξανε» is automatic.)
- **weak, s2 last line.** «Την Κυριακή έρχεσαι στη Λεμεσό, και κερνάω εγώ!» is the third text of the epoch that ends on «κερνάω εγώ», and the second with Anna inviting Pavel to Limassol (l06 s1). Vary the ending:
  ```ts
  { who: "Άννα", el: "Εγώ το ξέρω ήδη: πέρασες. Την Κυριακή έρχεσαι στη Λεμεσό, και τρώμε ψάρι δίπλα στη θάλασσα!", ru: "А я уже знаю: сдал. В воскресенье ты приезжаешь в Лимасол, и едим рыбу у моря!" },
  ```
  Check the s3 exercises for a question about who pays before applying.
- **nit, s1 ex2 (choose).** «Με μία βαλίτσα, χωρίς το σπίτι τους»: one cannot arrive «without a house». Say what the text says: `"Με μία βαλίτσα μόνο"`.

### l20

- **trap, s4 ex11.** Gap «Η σχολή άνοιξε ___ Μάρτιο του 2016.», answer `τον`. «το» is rejected, although the checker accepts «το Μάρτιο» inside a sentence (the dropped-ν rule needs a following token, which a one-word gap answer does not have). Choose a vowel-initial month, where the ν is obligatory and there is one answer:
  ```ts
  { kind: "gap", prompt: "Η σχολή είναι κλειστή ___ Αύγουστο. — в августе", answer: "τον", hint: "артикль: кого? что?" },
  ```
- **weak, s1 title.** «На экзамене: «Διαβάστε το κείμενο και σημειώστε ΣΩΣΤΟ ή ΛΑΘΟΣ»» while the step has three options, and the app shuffles them, so «Το κείμενο δεν το λέει» may appear first. Say it plainly in the title: `"Часть 1. Верно, неверно или в тексте этого нет? На экзамене вариантов два (ΣΩΣΤΟ / ΛΑΘΟΣ); третий здесь — чтобы не угадывать"`. A fixed option order for such items would need a flag in the app; note for the backlog.
- **nit, s0 text[5].** «τους βρήκε σε δέκα λεπτά» / «нашёл их через десять минут» → `…но нашёл их за десять минут, возле мороженого.`
- **nit, s4 ex15.** Build «Δεν μου είπε τίποτα.» The tiles also make «Τίποτα δεν μου είπε.», a correct (emphatic) sentence that the exact-order check rejects. Not fixable in the data; see systemic.
- **nit, s0.** The reading has 152 words, the bottom of the A2 range (150–300). Fine for a mock; the real paper's texts sit nearer 200.

## The checker (`src/lib/greek.ts`)

1. **error: pseudo-verbs.** `verbPersons()` builds its map from every deck lemma matching `/^[^\s,()]+(ω|ώ|μαι)$/`. Nine deck words that are not verbs match: `οκτώ, οχτώ, δεκαοκτώ, πίσω, πάνω, κάτω, παραπάνω, παρακάτω, ενώ`. With one of them in a sentence, the checker offers «εγώ» variants and stops offering the true subject's pronoun. Fix: a small exclusion set applied when the map is built.
   ```ts
   const NOT_VERBS = new Set(["οκτω", "οχτω", "δεκαοκτω", "δεκαοχτω", "πισω", "πανω", "κατω", "παραπανω", "παρακατω", "ενω", "εγω", "εδω"]);
   ```
   Test cases for `scripts/check-answers.mjs`:
   ```js
   ["Εγώ πριν από οκτώ χρόνια παντρευτήκαμε.", ["Παντρευτήκαμε πριν από οκτώ χρόνια.", "Πριν από οκτώ χρόνια παντρευτήκαμε."], "wrong"],
   ["Εμείς πριν από οκτώ χρόνια παντρευτήκαμε.", ["Παντρευτήκαμε πριν από οκτώ χρόνια.", "Πριν από οκτώ χρόνια παντρευτήκαμε."], "correct"],
   ["Εμείς παντρευτήκαμε πριν από οκτώ χρόνια.", ["Παντρευτήκαμε πριν από οκτώ χρόνια."], "correct"],
   ```
   The same bug is latent in every epoch with πάνω, κάτω, πίσω or οκτώ in a typed answer; worth a scan after the fix.
2. **trap: συγνώμη.** Add the doublet `συγνώμη` ↔ `συγγνώμη`. Case: `["Είπε «συγνώμη» δέκα φορές.", ["Είπε «συγγνώμη» δέκα φορές."], "correct"]`.
3. **trap: για + duration.** «Έμεινα (για) τρεις ώρες», «Δούλεψε εκεί (για) τριάντα πέντε χρόνια». A general rule is risky («για» has many uses). Safer: add the variants by hand in the three items (l03 s3 ex9, l19 s1 ex11, and any similar item of epoch 6) and write the rule into LESSON_PROMPT.
4. **gap: `πόνεσα`** is taught in the l07 table and missing from `PAST_FORMS`, so it gets no pronoun or -ανε variants.
5. **gap: dropped ν at the end of the input.** `dropNu` needs a next token, so a one-word gap answer `τον` / `στον` / `έναν` never accepts the ν-less form, and «κανένα» is accepted mid-sentence but not sentence-finally. Either let the gap checker see the word after the blank, or keep to the authoring rule in the next section.
6. **cleanup.** About 25 hand-written accepts duplicate what the checker does (-ανε, ήμουνα, ήτανε, πως, Κάθησα, subject pronouns). They do no harm, but they hide the lists that matter. Remove them when the lists are next edited.

## Systemic observations

1. **Accept lists are written from the canonical answer outwards, not from the learner inwards.** The misses fall into four classes, and each can be searched for: (a) three movable constituents (time, place, manner): every order must be listed, or the task shortened to two; (b) a Russian noun without a determiner where Greek allows ο / ένας / zero; (c) a possessive the Russian leaves implicit (соседей → τους γείτονές μας); (d) tense after είπα ότι / ήξερα ότι. Class (a) is the largest; shorter Russian sentences are the cheapest cure.
2. **`spot` is predictable.** 17 sets, all «two wrong, one right». Change at least five sets to one wrong or three wrong (in place: edit the sentences, not their number), and say «ошибок может быть от нуля до трёх» in the first spot title of the epoch.
3. **Practice steps have one skeleton** (7–8 gap, 4–5 translate, 2 listen, 1 build, 3 spot). It is sound, and the positional rule forbids reshuffling now. For epoch 6, plan two or three core lessons with a different mix (for example a short reading inside practice with choose items, or a transformation chain present → aorist) so that the routine does not carry the learner.
4. **Translate carries the aorist almost alone in production.** The A2 paper tests production through a letter and a note. The `write` steps are good; in the four practice lessons (l04, l09, l14, l19) the ratio of typed production to recognition is right. No change needed, only keep it.
5. **Russian aspect is the hidden syllabus of this epoch.** With no imperfect, every Russian prompt in the imperfective past (шёл, работал, играл) has to be an event or a closed stretch, or it trains a wrong mapping. I found one (l07 s3 ex11); the rest are safe («проработала тридцать пять лет», «пробыли три часа»). Make this an explicit authoring check until epoch 6 introduces the imperfect.
6. **Transcriptions.** 15 `extraWords` write an unstressed or mid-word ε as «э» (э́мина, ми́намэ, пэ́раса, ксэ́хаса, прохθэ́с, и́θэла, и́ксэра, ва́ламэ, сти́ламэ, тэхнико́с, сико́номэ, йэни́θика, пэ́θанэ, пандрэмэ́нос, ðекаэти́а, архэ́ос), where the deck writes «е» (as in э́фаγа, фа́γаме in the same epoch). Pick one convention; I recommend the deck's: «э» only at the start of a word.
7. **Build cannot accept a second correct order.** The check is an exact string match. Until the engine takes `accept` for build, build sentences should have one possible order: no free adverbs and no negative words that can be fronted (τίποτα, ποτέ, κανένας).
8. **Texts.** Twelve genres over twenty lessons (dialogue, message thread, postcard, police report, poster, leaflet, life story, newspaper article and more), real Cyprus facts, a running timeline that holds. This is the strongest part of the epoch and well above the usual level of A2 material. The one repetition to remove is the «κερνάω εγώ» ending.

## Recommended changes to `docs/LESSON_PROMPT.md`

1. **Accept lists, rule of three.** «If a translate sentence has three movable parts (time, place, object or manner), shorten it to two, or list every order. Before finishing a step, write the answer a Russian speaker would type first, not only the canonical one.»
2. **Bare Russian nouns.** «When the Russian noun has no determiner and is new to the context, accept ο and ένας (and zero where Greek allows it), or add «этот / один» to the Russian.»
3. **Implicit possessives.** «For relatives, neighbours, friends, body parts and belongings accept the form with μου / μας as well as the bare one, with the enclitic accent where needed (τους γείτονές μας).»
4. **Tense after a past verb of saying or knowing.** «Accept both the present and the past in the ότι-clause (είπαν ότι είναι / ήταν).»
5. **Duration.** «Accept για + duration beside the bare accusative (έμεινα τρεις μέρες / για τρεις μέρες).»
6. **Object drop is never an accept.** «A definite object is never dropped in Greek: «Δεν τον είδα», never «Δεν είδα» as an answer about a known person or thing.»
7. **Gap answers τον / στον / έναν / κανέναν** «are set only before a vowel or κ, π, τ, ξ, ψ, γκ, μπ, ντ, τσ, τζ, where the ν is obligatory; before other consonants the gap would need two answers.»
8. **Spot.** «Count the wrong sentences per set across the epoch before finishing: the sets must not all have the same number.» A validator check is easy: fail when every spot set of an epoch has the same count.
9. **Build.** «One possible order only: no fronted negatives or free adverbs; an extra tile must not make a grammatical sentence with any subset of the others (ήξερες for ήξερα does).»
10. **Russian aspect before the imperfect is taught.** «Until epoch 6, a Russian prompt in the past is an event or a closed stretch (пошёл дождь, проработал десять лет), never a background state (шёл дождь).»
11. **σε + time in the Russian line.** «In a past narrative σε δέκα λεπτά is «за десять минут»; «через» is for the future and for μετά από.»
12. **Model texts.** «A `write` model is checked against «The people» like any other text: no new trip, hotel, friend or date unless it is added there in the same change.»
13. **A word introduced inside a dialogue** «and used again in later lessons or required in an essay goes into `extraWords` and gets one typed item.»
14. **Checker section.** Record the non-verb exclusion list, the συγνώμη doublet and the end-of-input limit of the dropped ν, with the test cases above.
15. **«The people».** If the l17 model keeps the hotel, add: «Pavel spent his first two weeks in Cyprus in a hotel (e5-l17)». If l08 keeps Limassol, add that trip; I recommend replacing both instead.

## Status: applied

Verified in the main session and applied with one patch script (backup kept in the session scratchpad).

- **Applied:** both errors (the non-verb exclusion set in `verbPersons()` with test cases; the ungrammatical accept in l11), all 14 traps (accept lists in l03, l04, l05, l07, l14, l19; l18 ex[8] with the Russian fixed; the l20 gap moved to `Αύγουστο`; `συγνώμη` as a checker doublet), `κερνάω` as an extra word with a gap appended to l06, the l07 «Пошёл дождь» prompts, the l08 model (Nicosia school trip, no invented details) and build extra, the l16 question, the l19 ending, the l20 step title, «за … минут» in l09 and l20, `πόνεσα` in `PAST_FORMS`.
- **Spot variety:** five sets changed in place (l02 and l08 and l18 now have one wrong sentence, l12 and l17 three).
- **Deviations:** l04 ex[11] keeps its sentence and lists the missing orders instead of being shortened; l14 ex[7] accepts only the `ήταν` variant; the l17 model keeps the hotel and the fact is recorded in «The people»; l14 choose uses `Πολύ άρρωστη`.
- **Not applied:** the low-probability traps except l01 (l10, l12, l13, l15, l17), the nits (l02, l10, l11, l12, l13, l15, l16 note, l18 ex[7], l19 choose), the mid-word «э» transcriptions, removal of redundant accepts, the dropped ν at the end of a one-word answer (covered by an authoring rule instead).
- **Recorded in `docs/LESSON_PROMPT.md`:** recommendations 1–7, 9–13 and 15.
