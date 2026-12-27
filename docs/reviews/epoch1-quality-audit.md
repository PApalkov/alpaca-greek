# Epoch 1 (A1.1): quality audit — slop or teacher-made?

Scope: `src/program/epoch1.ts` as it stands today (20 lessons, 351 exercises, 16 dialogues, 7 readings, 20 role-plays), read lesson by lesson as a teacher of Greek to Russian-speaking adults and an Ελληνομάθεια A1–A2 examiner would read a colleague's course. The three earlier reviews (`epoch1-review.md`, `epoch1-review-2.md`, `epoch1-speaking-review.md`) were skimmed so that their findings are not repeated: character continuity, `accept` lists, taught-before-typed, the closing tics and the «mishear → Όχι» role-play pattern are theirs. This audit asks a different question: does it read as written by someone who teaches, and does each lesson earn its 40 minutes?

Not re-checked here: the answer checker, the `accept` lists, the validator, the facts against «The people» (two slips noticed on the way are listed). Every finding is marked **sure** or **suspect**. Every fix changes text in place or appends at the end of a step; nothing is inserted, deleted or reordered.

## (a) Verdict

- **Not slop. Also not yet the work of a senior teacher throughout.** It is a correct, carefully edited A1.1 course whose grammar notes, hints, error-spotting items and role-plays are genuinely teacher-grade, and whose texts are in large part word-list displays: correct Greek that nobody in Larnaca would say in that situation.
- About a quarter of the lessons (l05, l07, l14, l16, l19) I would teach from as they are. Three (l03, l04, l13) carry a frame or a text I would rewrite before giving them to a student. The other twelve are solid and a little flat.
- The slop residue is concentrated in three places: lines that exist only to host a new word (25 of 216 text lines), six of seven readings being the same «profile of a person», and a final test whose language part re-uses 8 of its 24 items word for word from earlier lessons and four more nearly so.
- Several of the weakest lines were added by the earlier review rounds to satisfy the rule «every new word appears in the text and in an exercise» (`Το όνομά της είναι Μαρία`, `Και ένα ψωμί`, `πολύ παλιό και κακό`). The rule is good; satisfying it with a filler line is how slop gets in.
- **Scores (1–10): authenticity 6 · usefulness 7 · pedagogy 7 · texts 5.**

## (b) The ten worst concrete problems

### 1. e1-l04 trains «Είναι ένα ψωμί»: the indefinite article on mass nouns (sure for ψωμί and τυρί; suspect for καφές, τσάι)

To «Τι είναι αυτό;» a Greek answers `Είναι ψωμί`, `Είναι τυρί`. `Ένα ψωμί` is a loaf, `ένας καφές` is a portion you order. The lesson drills the English «It's a …» pattern in eleven places, and marks it as the correct sentence in a `spot` item:

- translate «Это хлеб.» → `Είναι ένα ψωμί.`
- listen `Αυτό είναι ένα τυρί.`
- build `Είναι μία σαλάτα και ένα τυρί.`
- spot (correct sentence) `Είναι ένα ψωμί.`
- gap `Είναι ___ καφές.`, write model `Είναι ένας καφές.`
- dialogue `Ναι! Και ένα ψωμί, παρακαλώ.` / `Ένα ψωμί και ένα ποτήρι νερό.`
- role-play: `Είναι ένα τυρί. Είναι ένα ψωμί.`, `Αυτό είναι ένα τσάι;`, `Όχι, είναι ένας καφές.`

Replacements (all in place):

| Where | Now | Replace with |
| --- | --- | --- |
| practice, translate «Это хлеб.» | `answer: "Είναι ένα ψωμί."` | `answer: "Είναι ψωμί.", accept: ["Αυτό είναι ψωμί.", "Είναι ένα ψωμί.", "Αυτό είναι ένα ψωμί."]` |
| practice, listen | `Αυτό είναι ένα τυρί.` | `Είναι ένα τυρί, χαλούμι.` (the dialogue line: «a kind of cheese», where ένα is right), ru «Это сыр, халлуми.» |
| practice, build | «Это салат и сыр.» `Είναι μία σαλάτα και ένα τυρί.` | ru «Салат и стакан воды, пожалуйста.», `answer: "Μια σαλάτα και ένα ποτήρι νερό, παρακαλώ."`, `extra: ["ένας", "το"]` |
| practice, last spot | `Είναι ένα ψωμί.` | `Είναι ένα πιάτο.` (fix identical), ru «Это тарелка.», explain «πιάτο — средний род: ένα» |
| practice, gap | `Είναι ___ καφές.` hint «это кофе» | `___ καφές, παρακαλώ.` answer `Ένας`, hint «один кофе (заказ)» |
| write model | `Είναι ένας καφές.` | `Είναι ένας κατάλογος.` |
| dialogue lines 7–8 | `Ναι! Και ένα ψωμί, παρακαλώ.` / `Ένα ψωμί και ένα ποτήρι νερό.` | `Ναι! Και ψωμί, παρακαλώ.` / `Ψωμί και ένα ποτήρι νερό.` |
| speak goals and aiRole | `Είναι ένα τυρί. Είναι ένα ψωμί. Είναι μία σαλάτα.` · `Αυτό είναι ένα τσάι;` · `Όχι, είναι ένας καφές.` | `Είναι τυρί. Είναι ψωμί. Είναι μία σαλάτα.` · `Αυτό είναι τσάι;` · `Όχι, είναι καφές.` |
| grammar, append a `p` | — | «Еда и напитки «вообще» — без ένας: Είναι τυρί. Είναι ψωμί. А ένας καφές, μία σαλάτα — это порция: так заказывают» |

The appended rule is also the missing bridge to l05 (`Έναν καφέ`) and l09 (`Τρώω ψάρι`).

### 2. e1-l13, e1-l19: «είναι ο φίλος μου» (sure)

After είναι, «he is a friend of mine» has no article: `Ο Νίκος είναι φίλος μου`. With the article it means «the friend I mentioned» or, most often, «my boyfriend». The reading opens with it and closes by asking the learner `Ποιος είναι ο φίλος σου;`, which a Greek hears as «who is your boyfriend?».

| Where | Now | Replace with |
| --- | --- | --- |
| l13 reading, line 1 | `Ο Νίκος είναι ο φίλος μου.` | `Ο Νίκος είναι φίλος μου.` |
| l13 reading, last line | `Και εσύ; Ποιος είναι ο φίλος σου;` | `Και εσύ; Έχεις φίλους εδώ;` — «А у тебя? Есть здесь друзья?» |
| l13 write model, line 1 | `Η φίλη μου είναι η Άννα.` | `Η Άννα είναι φίλη μου.` |
| l13 speak | aiRole `Ποιος είναι ο Νίκος; Ο φίλος σου;`, goal `Είναι ο φίλος μου.` | `Ποιος είναι ο Νίκος; Φίλος σου;`, `Είναι φίλος μου.` |
| l19 practice, translate «Андреас — мой новый друг.» | `answer: "Ο Αντρέας είναι ο καινούριος φίλος μου."` | `answer: "Ο Αντρέας είναι καινούριος φίλος μου.", accept: ["Ο Αντρέας είναι ο καινούριος φίλος μου.", "Ο Αντρέας είναι ο καινούριος μου φίλος.", "Ο Αντρέας είναι ένας καινούριος φίλος μου."]` |
| l13 grammar, append a `p` | — | «После είναι артикль обычно не нужен: Ο Νίκος είναι φίλος μου. Είναι ο φίλος μου чаще значит «мой парень»» |

Same lesson, **suspect**: `Το όνομά της είναι Μαρία` is the English «her name is». Greek says `Τη λένε Μαρία`, the sister of the `με λένε` / `σε λένε` the learner already has. Keep the sentence for the double accent, and append to the grammar: «В разговоре чаще: Τη λένε Μαρία».

### 3. One profile, six times; one sentence, three people (sure)

Readings: l08 Anna about her family, l10 Nikos about himself, l13 «my friend Nikos», l14 Katya's letter, l15 Eleni about herself, l19 «my new neighbour». Only the l20 menu is another genre. The earlier reviews said this; what they did not see is how far the copying goes:

- l08 Anna: `Η οικογένειά μου είναι μεγάλη. Έχω έναν αδερφό και δύο αδερφές.`
- l10 Nikos: `Η οικογένειά μου είναι μεγάλη: έχω δύο αδερφούς και μία αδερφή.`
- l15 Eleni: `Η οικογένειά μου είναι μεγάλη: έχω δύο αδερφούς και μία αδερφή.` (identical to Nikos, word for word)

And the learner writes the same full self-presentation three times (l10 write, l15 essay, l20 essay). The exam needs it; three times in eleven lessons with no other writing genre is filler.

Replacements:

| Where | Now | Replace with |
| --- | --- | --- |
| l15 reading, line 6 | `Η οικογένειά μου είναι μεγάλη: έχω δύο αδερφούς και μία αδερφή.` | `Η οικογένειά μου μένει στην Αθήνα, αλλά εδώ έχω φίλους — και εσάς!` — «Моя семья живёт в Афинах, но здесь у меня есть друзья — и вы!» (`εσάς` glossed by the Russian line) |
| l15 reading, line 4 | `Είμαι δασκάλα και δουλεύω σε ένα σχολείο.` (she tells her own students that she is a teacher) | `Είμαι η δασκάλα σας και δουλεύω στο σχολείο το βράδυ.` — «Я ваша учительница и работаю в школе по вечерам.» Then the `choose` «Кем работает Элени?» stays valid |
| l10 write task | «Напиши такой же текст о себе для группы…» | «Никос спрашивает: «Από πού είσαι και τι κάνεις στη Λάρνακα;» Ответь ему: 5–6 предложений…» (same hints and model; the text becomes an answer to a person, and l15 is then the first «letter») |

For the future the rule in `LESSON_PROMPT.md` («at most two self-presentation texts per epoch») must also count third-person profiles (l13, l19) and writing tasks.

### 4. e1-l03: three of eight dialogue lines say nothing; one translate nobody would say (sure)

```
Μαρία: Και αυτός είναι ο Νίκος. Αυτός είναι από την Κύπρο.
Νίκος: Γεια σου! Και τώρα είσαι εδώ, στην Κύπρο;
Πάβελ: Ναι, τώρα είμαι εδώ. Και εσείς;
Μαρία: Και εμείς! Τώρα είμαστε εδώ: Ελλάδα, Κύπρος και Ρωσία!
```

The second `Αυτός` contradicts the lesson's own rule («местоимение часто опускают»). The next three lines pass `τώρα` and `εδώ` around. Replace the four lines in place:

```
Μαρία: Και αυτός είναι ο Νίκος. Είναι από εδώ, από την Κύπρο.   — А это Никос. Он местный, с Кипра.
Νίκος: Γεια σου! Είσαι τουρίστας;                                — Привет! Ты турист?
Πάβελ: Όχι, τώρα είμαι εδώ, στη Λάρνακα. Και εσείς;             — Нет, я теперь здесь, в Ларнаке. А вы?
Μαρία: Και εμείς είμαστε εδώ, στη Λάρνακα! Ο Νίκος είναι από εδώ.   — И мы здесь, в Ларнаке! Никос отсюда.
```

(`τουρίστας` is transparent to a Russian and glossed by the Russian line; the dictation `Τώρα είμαι εδώ.` still comes from the text.)

Practice, last item: translate «Он и она из Греции.» → `Αυτός και αυτή είναι από την Ελλάδα.` No one says this in either language. Replace in place: `ru: "А они откуда?"`, `answer: "Και αυτοί από πού είναι;"`, `accept: ["Αυτοί από πού είναι;", "Και αυτοί; Από πού είναι;", "Από πού είναι αυτοί;"]`. It keeps `αυτοί`, and it is a question the learner will ask.

### 5. e1-l12: the dialogue is a parade of question words (sure)

Eleni has just greeted Pavel by name at his own door and asks `Ποιος μένει εδώ; Εσύ;`. He invites her for coffee by the sea and she asks `Πόσο κάνει ο καφές εκεί;`. Each question is there for its question word.

| Line | Now | Replace with |
| --- | --- | --- |
| 3 | `Καλά, ευχαριστώ. Ποιος μένει εδώ; Εσύ;` | `Καλά, ευχαριστώ. Και ποιος μένει εκεί;` — «Хорошо, спасибо. А там кто живёт?» (the next door: what a new neighbour really asks) |
| 4 | `Ναι, εγώ! Εδώ, στο κέντρο.` | `Εκεί; Δεν ξέρω! Εγώ μένω εδώ.` — «Там? Не знаю! Я живу здесь.» |
| 9 | `Εντάξει! Πόσο κάνει ο καφές εκεί;` | `Εντάξει! Αλλά πόσο κάνει ο καφές εκεί; Πέντε ευρώ;` — «Хорошо! Только сколько там кофе стоит? Пять евро?» (the seafront is expensive; now the question has a motive and recycles l11) |
| 10 | `Δύο ευρώ.` | `Όχι, όχι! Δύο ευρώ.` |

**Suspect** (fact, not style): `Επειδή δουλεύω εδώ` here and in the write model sits badly with l06 `Η δουλειά μου είναι στη Ρωσία`. The owner should decide which one Pavel says.

### 6. e1-l20: the test's language part copies earlier items word for word (sure)

Eight of 24 prompts are identical to prompts the learner has already met (and, with Leitner, met several times): `Θέλω ___ καφέ.` (l05), `Μένω ___ Λάρνακα.` (l06), `Η Άννα ___ αγγλικά.` (l07), `Περιμένω ___ φίλους μου.` (l16), `___ μαθαίνεις ελληνικά;` (l12), `Πώς ___ λένε;` (l02), `Είναι ___ σαλάτα.` (l04), `Ο Νίκος μένει με τη γυναίκα ___.` (l13). Four more are near copies (`Έχω δύο ___. — το παιδί` l19, `Θέλω ___ κατάλογο, παρακαλώ.` l09, `Αύριο θέλουμε [πάμε]…` l18, `Δεν τρώω ψάρι.` l09). A test of memory, not of the rule. Replace the prompts in place and keep every answer, so nothing moves:

| Now | New prompt (answer unchanged) |
| --- | --- |
| `Θέλω ___ καφέ.` | `Η Μαρία πίνει ___ καφέ το πρωί.` |
| `Μένω ___ Λάρνακα.` | `Οι αδερφοί μου μένουν ___ Λευκωσία.` |
| `Η Άννα ___ αγγλικά.` | `Η Σοφία ___ λίγο ρωσικά με τη μαμά της.` |
| `Έχω δύο ___. — το παιδί` (near copy) | `Ο Αντρέας και η Σοφία έχουν δύο ___. — το παιδί` |
| `Περιμένω ___ φίλους μου.` | `Το Σάββατο βλέπουμε ___ φίλους μας.` |
| `___ μαθαίνεις ελληνικά; — Почему?` | `___ δεν πίνεις κρασί; — Почему?` |
| `Πώς ___ λένε; — Как вас зовут?` | `Το κινητό ___, παρακαλώ; — ваш (вежливо)` |
| `Είναι ___ σαλάτα.` | `___ σαλάτα και δύο νερά, παρακαλώ.` (answer `Μία`, accept `Μια`) |
| `Ο Νίκος μένει με τη γυναίκα ___. — его` | `Ο Γιώργος είναι εκεί με τον φίλο ___. — его` |

Also in l20, **sure**: Nikos ends a message to a friend with his own number (`Το κινητό μου είναι 96 73 15 40`), which exists only to put a number in the text. Move the number where a number belongs: line 1 → `ΚΑΦΕΤΕΡΙΑ «ΘΑΛΑΣΣΑ» · Λάρνακα, Φοινικούδες · Τηλ. 24 65 43 21` (the café's landline from «The people»), last line → `Τα λέμε το βράδυ! Νίκος`. No `choose` depends on it.

### 7. The service language is not what the learner will hear (sure for the facts, suspect as a priority call)

- `Τι θέλετε;` opens all three service scenes (l05 café, l17 shop, l20 taverna). It exists, and it is blunt. What staff in Larnaca say is `Παρακαλώ;`, `Τι θα πάρετε;`, `Ορίστε;`, `Κάτι άλλο;`. `Τι θα πάρετε;` does not occur once in sections 1–5; `Παρακαλώ;` as «слушаю вас» never; `Ορίστε;` once (section 2).
- Coffee, the learner's one daily transaction, is taught as `έναν καφέ με γάλα … με ζάχαρη / χωρίς ζάχαρη`. The question he gets back is `Σκέτο, μέτριο, γλυκό;` and the menu says φραπέ, φρέντο, κυπριακός. None of these words occurs in sections 1–5.

Fixes inside section 1, in place:

- l17 dialogue line 1: `Καλημέρα! Τι θέλετε;` → `Καλημέρα! Παρακαλώ;` — «Доброе утро! Слушаю вас.» The word is taught (l02); this is its third everyday meaning.
- l05 grammar, append a `p`: «В кафе услышишь: Τι θα πάρετε; — «Что будете?». А про сахар спрашивают так: σκέτο — без сахара, μέτριο — средний, γλυκό — сладкий»
- l20 menu line 3: `Καφές 2 € · Καφές με γάλα 2,50 € · Τσάι 1,50 €` → `Καφές 2 € · Φραπέ με γάλα 2,50 € · Τσάι 1,50 €`, and the `choose` «Сколько стоит кофе с молоком?» → «Сколько стоит фраппе с молоком?». A menu is the place for a menu word.

### 8. e1-l09 and e1-l20: «Καλή όρεξη!» when the order is taken, and two robot lines (sure)

`Καλή όρεξη` is said when the food is put on the table. In l09 (`Ωραία. Καλή όρεξη!`) and in the l20 listening (`Εντάξει. Καλή όρεξη!`) the waiter says it while writing the order down. In l09 two more lines are displays: `Το φαγητό σήμερα είναι πολύ καλό.` (no waiter says «the food today is very good») and `Εγώ δεν τρώω ψάρι, τρώω κρέας.`

| Where | Now | Replace with |
| --- | --- | --- |
| l09 line 2 | `Καλησπέρα! Ορίστε ο κατάλογος. Το φαγητό σήμερα είναι πολύ καλό.` | `Καλησπέρα! Ορίστε ο κατάλογος. Για φαγητό ή μόνο για κρασί;` — «Добрый вечер! Вот меню. Поесть или только вина?» (`ή` glossed; το φαγητό stays in the text) |
| l09 line 6 | `Εγώ δεν τρώω ψάρι, τρώω κρέας. Θέλω το κοτόπουλο.` | `Εγώ δεν τρώω ψάρι. Θέλω κρέας: το κοτόπουλο.` |
| l09 line 9 | `Ωραία. Καλή όρεξη!` | `Ορίστε το ψάρι και το κοτόπουλο. Καλή όρεξη!` — «(Позже) Вот рыба и курица. Приятного аппетита!» |
| l20 listening, last line | `Εντάξει. Καλή όρεξη!` | `Εντάξει. Ψωμί, σαλάτα, ψάρι — και μετά οι καφέδες.` — «Хорошо. Хлеб, салат, рыба — а потом кофе.» (a waiter repeating the order is the most real line there is; no `choose` depends on the old one) |

### 9. e1-l11: numbers are practised as ages, and the scene's first line is not Greek (sure)

- `Καλημέρα! Για την τάξη: πώς σε λένε;` — «Για την τάξη:» does not mean «для списка группы». → `Καλημέρα! Μια λίστα για την τάξη: πώς σε λένε;` — «Доброе утро! Список группы: как тебя зовут?»
- `Όχι, η οικογένειά μου είναι στη Ρωσία. Ο αδερφός μου είναι είκοσι οκτώ χρονών.` The brother's age answers no question. Make the teacher ask for it: line 5 `Έχεις οικογένεια εδώ;` → `Έχεις οικογένεια εδώ; Αδερφό, αδερφή;`, line 6 → `Όχι, είναι στη Ρωσία. Έχω έναν αδερφό, είναι είκοσι οκτώ χρονών.`
- Of 17 exercises, 12 are about someone's age or number of children. An adult in Larnaca uses numbers for prices and phone numbers every day and for ages almost never. Append at the end of the practice step (words all taught; `ευρώ` is in the prompt, not typed):
  - `{ kind: "gap", prompt: "Πόσο κάνει ο καφές; — ___ ευρώ. — 3", answer: "Τρία", hint: "3: ευρώ — средний род" }`
  - `{ kind: "gap", prompt: "Το ψάρι κάνει ___ ευρώ. — 14", answer: "δεκατέσσερα", hint: "14: средний род" }`
  - `{ kind: "gap", prompt: "Το ψωμί με τυρί κάνει ___ ευρώ. — 4", answer: "τέσσερα", hint: "4: средний род" }`
  - `{ kind: "listen", el: "Δύο καφέδες; Τέσσερα ευρώ.", ru: "Два кофе? Четыре евро." }` (suspect: `καφέδες` is typed here before any rule; drop the item if the validator objects)

### 10. e1-l18: the goal promises more than the lesson can deliver (sure about the gap; the cure is a design decision)

Goal: «сказать, что хочешь делать сегодня, завтра и вообще». The lesson rightly keeps να to the forms that equal the present (`να πάω`, `να μιλάω`, `να μένω`) and says so honestly. The result is that the learner can say where he wants to go and nothing else: not «хочу поесть», «выпить кофе», «купить», «посмотреть». The write task («Что ты хочешь делать сегодня и завтра?») invites exactly those sentences, and he will build `θέλω να τρώω`, `θέλω να πίνω έναν καφέ`, the classic fossil of A1. Sections 2–5 do not close the gap either (`να φάω` 4 times, `να πιω` and `να πάρω` never).

- In place, now: goal → «Сможешь: сказать, куда хочешь пойти сегодня и завтра и чего хочешь вообще»; write task → «Куда ты хочешь пойти сегодня и завтра? И чего хочешь вообще — в жизни на Кипре?»
- Dialogue line 6: `Τέλεια. Ξέρεις, θέλω να μιλάω καλά ελληνικά.` comes from nowhere. → `Τέλεια. Αλλά στο σινεμά μιλάνε αγγλικά, και εγώ θέλω να μιλάω ελληνικά!` — «Супер. Только в кино говорят по-английски, а я хочу говорить по-гречески!» Now Nikos's answer (`Τότε αύριο μιλάμε μόνο ελληνικά!`) answers something.
- Design decision for the owner (**suspect**): teach four ready-made chunks here as vocabulary, not as grammar: `θέλω να φάω`, `να πιω`, `να δω`, `να πάρω` («хочу поесть, выпить, посмотреть, взять»). Every A1 coursebook I have taught from does this within the first twenty hours; waiting for section 6 costs the learner five sections of not being able to say «I want to eat».

## (c) All twenty lessons

| id | Judgment | Grade | Main fix |
| --- | --- | --- | --- |
| e1-l01 | Honest alphabet lesson, good tables, the kiosk role-play with six words is inventive. Reading practice is thin: six words, and capitals are never practised although every sign and menu in Cyprus is in capitals without accents | B | Append gaps at the end of practice: `ΝΕΡΟ → ___ (строчными, с ударением)` → `νερό`; the same for `ΚΑΦΕΣ`, `ΓΑΛΑ`, `ΤΣΑΙ` |
| e1-l02 | Useful phrases, good «ты / вы» table, the `Με λένε [Νίκος]` spot is a real error. The dialogue is a phrase list: a stranger asks the name before giving his own, then `Τι κάνεις;` ten seconds after `Χαίρω πολύ`. The rule «καλησπέρα — вечером» is imprecise: it is said from about noon | B | Lines 3–7 → `Με λένε Νίκο. Εσένα πώς σε λένε;` / `Με λένε Άννα. Χαίρω πολύ!` / `Επίσης!` and move `Τι κάνεις; — Καλά, ευχαριστώ. Εσύ;` to the morning meeting. Rule → «καλημέρα — до полудня, καλησπέρα — после полудня и вечером, καληνύχτα — прощаясь на ночь» |
| e1-l03 | Excellent notes (τη / την, η Κύπρος is feminine). Half the dialogue is empty; one translate is nonsense | C | Problem 4 |
| e1-l04 | The gender table is clear; the whole lesson teaches «Είναι ένα ψωμί». A grown man asks what a glass of water is | C | Problem 1; dialogue line 5 `Και αυτό εδώ;` / `Ένα ποτήρι νερό. Θέλεις;` → `Και αυτό εδώ; Κρασί;` / `Όχι, ένα ποτήρι νερό. Θέλεις;` (`κρασί` glossed by the Russian line) |
| e1-l05 | The best early lesson: order, correction (`Όχι, τρία!`), the waiter repeats, the bill. «Хочу что?» is the right hook for a Russian speaker | A | Problem 7 (the note); write model `σαλάτα χωρίς ψωμί` → `χωρίς τυρί` |
| e1-l06 | Real content (Limassol commuter, working from home), good taxi role-play. Two padded lines | B | `Ναι, μένω εκεί, σε ένα σπίτι στο κέντρο.` → `Ναι, εκεί: σε ένα σπίτι στο κέντρο.` `Η δουλειά μου είναι στη Ρωσία.` → suspect, see problem 5 |
| e1-l07 | Has a voice: `Και αγγλικά μιλάς;`, `Καταλαβαίνεις τι λέω;`, `Δεν πειράζει! Σιγά σιγά.` Exactly what the learner needs in week two | A | Last line `Ξέρω! Και αγαπάω τα ελληνικά.` → `Ξέρω, ξέρω… Αλλά αγαπάω τα ελληνικά!` Spot `[Μιλάω δεν] αγγλικά.` is an error nobody makes → `[Όχι μιλάω] αγγλικά.`, explain «Όχι — это «нет». «Не» перед глаголом — δεν» |
| e1-l08 | Useful topic, natural bakery role-play. Three grammar points in one step (plural, μου / σου with the second stress, έχω); the text is a list with no listener | B | Split the load by trimming the table to the six forms the practice uses (drop `οι πατέρες`, `οι σαλάτες`). Spot `[Μου ο αδερφός]` → `[Μου αδερφός] μένει εδώ.` (the real error: possessive first and no article). **Suspect, owner's call:** `οι γονείς` is first taught in e3-l01, so Pavel says `Ο μπαμπάς μου και η μαμά μου μένουν εκεί`; it belongs here |
| e1-l09 | The right scene and an excellent note (`Τρώω ψάρι` in general, `Θέλω το ψάρι` from the menu). Three unnatural lines; only 13 exercises | B | Problem 8 |
| e1-l10 | Solid recycling; Nikos's text has one real Larnaca detail (`Στην καφετέρια μιλάω αγγλικά, αλλά στο σπίτι μιλάμε ελληνικά`). The 142-word reading has no task of its own. In the listening Nikos asks a regular where he lives | B | Problem 3 (write task). Listening lines 7–8 → `Ευχαριστώ! Πού δουλεύεις σήμερα; Εδώ;` / `Όχι, στο σπίτι. Το διαμέρισμά μου είναι εδώ, στο κέντρο.`; the two `choose` items → «Где сегодня работает Павел? — Дома» and «О чём Никос спрашивает в конце? — Где Павел сегодня работает» |
| e1-l11 | The form-filling frame and the phone-number role-play are right for real life. Practice is ages only; first line is not Greek | B | Problem 9 |
| e1-l12 | Good table, good `Έλα κι εσύ! Πίνουμε και καφέ εκεί.`, excellent write task (questions to a neighbour). Three forced questions | B | Problem 5 |
| e1-l13 | The weakest text of the section: ten sentences, one possessive each, nothing happens. `ο άντρας της` about the man the text is about. Seven of 17 exercises are the same operation. No word about «свой», the one thing a Russian speaker needs here | C | Problem 2. Line 4 → `Η Μαρία δουλεύει το βράδυ σε μια ταβέρνα. Ο άντρας της δουλεύει το πρωί.` (the contrast gives `ο άντρας της` a reason) Line 6 → `Το αυτοκίνητό τους είναι μικρό, αλλά πάμε μαζί στη θάλασσα: ο Νίκος, η Μαρία, η κόρη τους κι εγώ.` Grammar, append: «Русское «свой» — это μου, σου, του… по лицу: Βλέπω τον φίλο μου — «вижу своего друга»; Μένει με τη γυναίκα του — «со своей женой»» |
| e1-l14 | Katya's letter has a person in it (`Το ψάρι μας είναι πολύ νόστιμο, αλλά εγώ δεν τρώω ψάρι!`); the phone call is how people phone. Transformations show their source | A | `Οι άνθρωποι τρώνε ψάρι…` → `Εδώ τρώνε ψάρι, σαλάτα και πατάτες και πίνουν κρασί.`; `Στην ταβέρνα οι άνθρωποι μιλάνε…` → `Στην ταβέρνα μιλάνε ελληνικά και αγγλικά.` («люди» = 3rd plural or ο κόσμος, not οι άνθρωποι). Fact: `στην ταβέρνα «Θάλασσα»` — «Θάλασσα» is the café → `Το βράδυ τρώμε στην ταβέρνα με τη Μαρία.` |
| e1-l15 | Exam-relevant task with good requirements; the role-play trains asking for repetition. The model letter is generic and tells students their teacher is a teacher | B | Problem 3 |
| e1-l16 | A scene with a reason (leaving, where are the cards), high-frequency words, real errors in the spots, a first-class role-play (prove the bag is yours) | A | Goal is grammar-speak: «перечислить вещи во множественном числе после глагола» → «Сможешь: сказать, что у тебя с собой, и спросить, где твои вещи» |
| e1-l17 | Good antonym set, good rule for -α after a vowel, `Δεν είναι φτηνό… Αλλά είναι καλό. Εντάξει, το παίρνω!` is alive. `κακό` about a phone is forced, and Anna wants a bag in a phone shop | B | Line 2 → `Θέλω ένα καινούριο κινητό. Το κινητό μου είναι πολύ παλιό.` Line 4 → `Δεν είναι κακό, αλλά είναι λίγο μικρό. Έχετε ένα μεγάλο;` (`δεν είναι κακό` = «неплохо» is how the word is really used). Title «В магазине телефонов» → «В торговом центре». Problem 7 (line 1) |
| e1-l18 | Honest and correct about να; `Και μετά πάμε για φαγητό;` is natural. The goal over-promises | B | Problem 10 |
| e1-l19 | The best lesson: the neighbour text ends on a point (`Τελικά μιλάμε και τα δύο`), `πίνει τον καφέ της στο μπαλκόνι` is real Greek, the yard dialogue is real life | A | Problem 2 (one translate) |
| e1-l20 | Menu and message are the right genres; the essay (form + reply) is exam-shaped. Language part is a re-run; the listening orders one beer and one water for a birthday table of five | B | Problem 6; problem 8 (last line); listening line 2 `Μια μπίρα και ένα νερό, παρακαλώ.` → `Τρεις μπίρες και δύο νερά, παρακαλώ.` with the `choose` options adjusted (suspect: `μπίρες` is a new plural) |

Grades: **A × 5** (l05, l07, l14, l16, l19) · **B × 12** · **C × 3** (l03, l04, l13).

## (d) Recurring slop patterns, with counts

| Pattern | Count | Where |
| --- | --- | --- |
| A text line that exists only to host a word or a form (delete it and nothing is lost) | 25 of 216 dialogue and reading lines | l03 ×4, l04 ×2, l06 ×2, l09 ×2, l10 ×2, l11 ×2, l12 ×3, l13 ×3, l15 ×1, l17 ×2, l18 ×1, l20 ×1 |
| Reading = profile of a person («is from…, lives…, works…, family…») | 6 of 7 readings | l08, l10, l13, l14, l15, l19 |
| The same fact sentence for different people | 3 | «Η οικογένειά μου είναι μεγάλη: έχω…» l08, l10, l15 |
| Stock evaluations | `πολύ νόστιμο` ×7 (five times about fish), `μικρό / μικρή, αλλά … ωραίο / ωραία` ×5, `στη θάλασσα` ×30, `στο κέντρο` ×20 | whole section |
| Translationese frames | `Είναι ένα` + mass noun ×11 (l04); `είναι ο φίλος μου` ×5 (l13, l19); explicit `Αυτός…` where Greek drops it ×2 (l03); `οι άνθρωποι` for «люди» ×2 (l14); `Το όνομά της είναι` ×2 (l13) | |
| Service lines no one says in that moment | `Καλή όρεξη` at the order ×2; `Τι θέλετε;` as the only opener ×3 | l05, l09, l17, l20 |
| Exercise prompt repeated word for word in a later lesson | 12 (8 of them in the test, which has four near copies more) | l09←l05, l10←l03 ×2, l13←l11, l20←l02, l04, l05, l06, l07, l12, l13, l16 |
| Typed sentences with no communicative sense | about 11 of 313 typed items | l03 `Αυτός και αυτή είναι από την Ελλάδα`, `Εμείς ___ εδώ τώρα`; l04 ×5; l05 `Ο σερβιτόρος είναι από την Κύπρο`; l06 `Αυτοί ___ εδώ`; l17 `Η σαλάτα είναι φτηνή`, `Ο καφές εδώ είναι κακός` |
| `spot` with an error invented by scrambling, not one a learner makes | 3 of 30 | l07 `[Μιλάω δεν]`, l09 `[την ψάρι]`, l14 `Η Ελένη [είσαι]` |
| Bare-frame gaps (a noun phrase, no sentence) | 17 of 149 gaps | l04 ×4, l08 ×5, l11 ×2, l14, l17 ×3, l19, l20 |
| Role-play complication = «partner gets it wrong → Όχι, …» | 11 of 18 (already reported; still in the text) | see `epoch1-speaking-review.md` |
| Café or taverna as the setting | 8 of 20 lessons | l02, l04, l05, l06, l09, l10, l14, l20 |

Read the counts both ways. Eleven senseless sentences in 313 and three invented errors in 30 are low numbers: the exercises are not slop. The texts are where the machine shows.

**Progression and balance.** Recycling is real and deliberate (the people, Larnaca, earlier structures in every practice lesson). Each lesson has writing and speaking. Listening is 42 one-sentence dictations plus four hidden dialogues of 6–8 lines; nothing longer, and nothing with a number to catch. Core lessons fit 35–45 minutes; l10 (28 exercises) and l20 (36 exercises, essay, oral) are nearer an hour, which is right for a test and heavy for l10. By the end the learner can introduce himself, order, talk about home, work, family and plans. He cannot yet say «извините» (`συγγνώμη` is absent from the section; first taught in e2-l03), understand a price above 49, or order the coffee he actually drinks.

## (e) What is really good and must be kept

- **Grammar notes written for a Russian head**, short and exact: «После θέλω слово отвечает на вопрос «что?»» (l05); «Возраст — с είμαι, не с έχω» (l11); «В греческом нет инфинитива: вместо «хочу пойти» — «хочу, чтобы я пошёл»» (l18); «Без артикля — «вообще»: Τρώω ψάρι. С артиклем — конкретное блюдо» (l09); «η Κύπρος — женский род, хоть и на -ος» (l03); the τη / την list; the second accent. No padding, adult tone, correct terminology. This is the strongest layer of the section.
- **The honesty of l18** about the form it is not teaching yet. A slop course would have taught `θέλω να τρώω`.
- **`spot` items built on what Russian speakers really write:** `Με λένε [Νίκος]`, `[τη Ελλάδα]`, `Θέλω [ένας καφές]`, `[σε τη] Λάρνακα`, `δύο [παιδί]`, `[τρεις] παιδιά`, `με [η κόρη] της`, `[αυτοκίνητο μου]`, `[τους φίλοι]`, `Θέλω [πάω]`.
- **Hints that name the slot** («хотеть: мы», «3: средний род») and transformation gaps that show their source (l14, l19).
- **Role-plays that are tasks, not recitations:** prove the lost bag is yours (l16), exchange phone numbers and catch the wrong digit (l11), sell your old phone and bargain (l17), the taxi driver (l06), the bakery owner (l08), agreeing who brings what to the beach (l19). The asymmetric «he says εσύ, you say εσείς» with older Cypriots is true to life.
- **Lines with a real ear:** `Και αγγλικά μιλάς;` · `Δεν πειράζει! Σιγά σιγά.` · `Όχι, τρία! Ο Νίκος είναι εδώ.` · `Εμπρός; — Ο Νίκος είμαι.` · `Έλα κι εσύ!` · `Και για φαγητό;` · `Θέλεις κάτι; — Μόνο αυτά;` · `Κάθε πρωί η Σοφία πίνει τον καφέ της στο μπαλκόνι.` · `Τελικά μιλάμε και τα δύο.`
- **Writing tasks that are personal and small** (names in Greek letters, what is in your bag, questions to a new neighbour), with models in Pavel's voice that stay inside the taught words.
- **Russian lines that are Russian:** «Ты местный?», «Он маловат», «Ладно, беру!».

## (f) Rules for the authoring guide

1. **The deletion test.** For every text line ask: what does the other person lose if this line is cut? A line that only hosts a new word is rewritten so that someone in the scene needs the word. The «two uses» rule is met by an exercise or the model, never by a filler line; a reviewer who adds a line to satisfy the validator applies the same test.
2. **A translationese blacklist, checked line by line:** `ένας / μία / ένα` + a mass noun after είναι (`Είναι ψωμί`; `ένας καφές` only as a portion); `είναι ο φίλος μου` (predicate: `είναι φίλος μου`); a third-person `αυτός / αυτή` as a plain subject (only for contrast); `οι άνθρωποι` for «люди» (3rd plural or `ο κόσμος`); `το όνομά του είναι` (`τον λένε`).
3. **Service scenes use the lines staff really say** and at the moment they say them: `Παρακαλώ;`, `Τι θα πάρετε;`, `Ορίστε;`, `Κάτι άλλο;`, `Αυτά;` as glossed chunks the learner hears; `Καλή όρεξη` only when food arrives; what is ordered is what is on a Larnaca menu (φραπέ, φρέντο, σκέτο / μέτριο / γλυκό, μεζέδες), not a dictionary gloss.
4. **A fact sentence belongs to one person.** Search the epoch for every sentence of a character's profile before writing another profile; the cap on self-presentation texts also counts third-person profiles and full self-presentation writing tasks (two per epoch, of each).
5. **A test item is a new sentence.** No prompt in a `test` lesson, and no `translate` in a `practice` lesson, may equal an earlier prompt of the epoch; the validator can check exact matches.
6. **`spot` errors come from a list of attested Russian-speaker errors** (όχι for δεν, possessive before the noun without an article, έχω for age, nominative after θέλω or με, a missing να, τη before a vowel), never from scrambling a correct sentence.
7. **The goal is a thing done in life, and the write model proves it.** Write the goal without grammar terms; then check that the model and the role-play can express everything the goal names. If they cannot, shrink the goal (l18) or teach the missing chunk.
8. **Practise a form where life uses it:** numbers through prices, phone numbers and times, not ages; possessives through «свой»; question words through questions the speaker has a reason to ask. Where a Russian word has no Greek twin (свой, нравится, люди, «у меня есть»), the grammar step says so in one line.

## What was applied

Applied in `src/program/epoch1.ts` only: 164 edits (about 94 named by the audit, about 70 fixes of the recurring patterns). Nothing was inserted, deleted or reordered; new exercises and grammar notes stand at the end of their step. `npm run typecheck`, `npm run validate:program` (no error or warning for an `e1-` lesson) and `npm run test:answers` pass. Build and smoke were not run.

### Applied, by lesson

- **e1-l01:** four gaps appended (ΝΕΡΟ, ΚΑΦΕΣ, ΓΑΛΑ, ΤΣΑΙ → lower case with the accent); a note on capitals without accents appended to the second grammar step so that the gaps can be answered.
- **e1-l02:** dialogue rewritten in place (Nikos gives his name first; `Τι κάνεις;` moved to the morning in the café); rule for καλημέρα / καλησπέρα / καληνύχτα corrected; the `παρακαλώ` gap now tests the answer to `Ευχαριστώ!`.
- **e1-l03:** problem 4: four dialogue lines replaced (the last one is `Καλά είναι εδώ!`, not the audit's second `Ο Νίκος είναι από εδώ`); the translate «Он и она из Греции» → «А они откуда?»; three gaps of one frame and `Εμείς ___ εδώ τώρα` given a context.
- **e1-l04:** problem 1 in full: dialogue, translate, listen, build, spot, gap, write model, role-play, grammar note on mass nouns; `Κρασί; — Όχι, ένα ποτήρι νερό`; the four bare article gaps and the three `Είναι ___` gaps put into sentences; `το χαλούμι` added to `extraWords` (it is now a dictation).
- **e1-l05:** grammar note `Τι θα πάρετε;` and σκέτο / μέτριο / γλυκό; write model `χωρίς τυρί`; the gap `Ο ___ είναι από την Κύπρο` replaced by a θέλει gap.
- **e1-l06:** the padded line (`Και μένεις εκεί στο κέντρο; — Ναι, σε ένα σπίτι στο κέντρο.`); `Αυτοί ___ εδώ` → a sentence about Nikos and Maria; spot with the real error `[σε] Λεμεσό`; the δουλειά gap no longer repeats «моя работа в России».
- **e1-l07:** last line; spot `[Όχι μιλάω]`.
- **e1-l08:** spot `[Μου αδερφός]`; five bare plural gaps put into sentences; two hints no longer print the answer's Russian word.
- **e1-l09:** problem 8: three dialogue lines, plus Anna's answer `Για φαγητό!`; the gap that repeated an e1-l05 prompt; spot `[τον καφές]` instead of `[την ψάρι]`; a new dictation and a translate with τρώτε appended (the step had 13 exercises).
- **e1-l10:** write task is now an answer to Nikos's question (model opens `Γεια σου, Νίκο!`); listening lines 7–8 and both `choose` items; the two prompts copied from e1-l03; the dictation that repeated the gap before it; spot `[ένας καφές]` instead of `[είμαι]`.
- **e1-l11:** problem 9: first line (`Έχω μια λίστα για την τάξη.`), lines 5–6, three price gaps appended; `15 = ___` and `8 = ___` put into sentences; the dictation copied by e1-l13 replaced; the correct-sentence spot replaced by `[Έχω] τριάντα δύο χρονών`.
- **e1-l12:** problem 5: four dialogue lines; seven question-word gaps now have an answer line that forces the word instead of a Russian gloss; το πρωί / το βράδυ gaps forced by contrast; second dictation is a new sentence.
- **e1-l13:** problem 2: `είναι φίλος μου` in the reading, write model and role-play; reading lines 4, 6 and the last one (`Οι φίλοι σου είναι εδώ, στην Κύπρο;`, so that σου stays in the text); two grammar notes appended («свой»; article after είναι, with `Είναι ο άντρας μου` as the case that keeps it); seven gaps rebuilt around «свой» and context; a «свой» translate appended.
- **e1-l14:** `οι άνθρωποι` removed twice; `στην ταβέρνα «Θάλασσα»` → `με τη Μαρία`; spot `[έχει] τριάντα χρονών` instead of `[είσαι]`; half a sentence added to keep the text at 120 words.
- **e1-l15:** problem 3: reading lines 4 and 6.
- **e1-l16:** goal.
- **e1-l17:** step title, lines 1, 2 and 4; three bare-frame gaps, `Η σαλάτα είναι φτηνή` and `Ο καφές εδώ είναι κακός` replaced by contrast sentences.
- **e1-l18:** problem 10: goal, write task, dialogue line 6; `Θέλω να πάω στη θάλασσα` was asked three times in one step (gap, dictation, spot): the gap and the dictation are new sentences.
- **e1-l19:** problem 2: the translate «Андреас — мой новый друг».
- **e1-l20:** problem 6: nine prompts replaced, answers unchanged; the phone number moved to the café's menu line; Φραπέ on the menu and in its `choose`; the waiter repeats the order instead of `Καλή όρεξη`. Also: three more near copies replaced (the two spots, «Я не ем рыбу», «Я хочу жить на Кипре»), the bare gap `μια ___ σαλάτα`, and the waiter opens with `Τι θα πάρετε;`.

### Skipped, with the reason

- **e1-l08, trim the plural table:** it contradicts rule 9 of the grammar-tab review (a table shows every noun class the topic uses; `οι σαλάτες` is the -α class of κάρτες, τσάντες). Left for the owner.
- **e1-l11, dictation `Δύο καφέδες; Τέσσερα ευρώ.`:** the guide forbids prices in `listen` (digits are marked wrong), and the audit itself marks it suspect.
- **e1-l10, a task for the 142-word reading:** it could only be appended after 21 exercises of a lesson the audit already calls too long.
- **Patterns not touched:** the role-play complication «mishear → Όχι» (11 of 18; belongs to the speaking review); café or taverna as the setting of 8 lessons; stock evaluations (`πολύ νόστιμο`, `μικρό, αλλά ωραίο`); the readings of e1-l08, l10, l13 and l19 are still profiles; vocabulary gaps that print the Russian word in e1-l02 (3), l06 (2), l15, l18 (2); the mini-cloze of e1-l20 quotes the letter of e1-l14; pattern fixes in the A lessons l05, l16, l19.

### Left for the owner (suspect items and decisions)

1. **e1-l06 / e1-l12:** `Η δουλειά μου είναι στη Ρωσία` against `Επειδή δουλεύω εδώ` (also in the l12 grammar example and write model): which one Pavel says.
2. **e1-l13:** `Το όνομά της είναι Μαρία` stays; whether to add «В разговоре чаще: Τη λένε Μαρία» to the grammar.
3. **e1-l08:** teach `οι γονείς` here (now first in e3-l01).
4. **e1-l18:** teach `θέλω να φάω / να πιω / να δω / να πάρω` as ready phrases.
5. **e1-l20:** `Τρεις μπίρες και δύο νερά` for a table of five (a new plural).
6. **Problem 7 as a priority:** coffee words are only a note in e1-l05; `Τι θέλετε;` still opens the café scene of e1-l05, where θέλω is the lesson.
7. **e1-l04:** καφές and τσάι were marked suspect as mass nouns; the audit's replacements were applied because they are right either way (`Όχι, είναι καφές.`, `Ένας καφές, παρακαλώ.`).

### Changes needed in other files (not made)

- `docs/LESSON_PROMPT.md`, «The people»: Ελένη's family lives in Athens (e1-l15); the menu of «Θάλασσα» prints the landline 24 65 43 21 and has Φραπέ με γάλα at 2,50 € (e1-l20).
- `docs/LESSON_PROMPT.md`, rules: the cap on self-presentation texts should count third-person profiles and writing tasks; add `οι άνθρωποι` for «люди», `το όνομά του είναι` and a plain-subject `αυτός` to the translationese blacklist; `Τι θα πάρετε;`, `Παρακαλώ;` and σκέτο / μέτριο / γλυκό are now introduced in e1-l05 and e1-l17, so later sections can use them.
- `src/program/curriculum.ts`: the «can do» of e1-l16 («перечислить предметы во мн. ч.») and e1-l18 no longer match the lesson goals.
- `scripts/validate-program.mjs`: no name is needed in `NAMES`. Optional: the check for a prompt repeated word for word inside a section (audit rule 5).
- «Грамматика» tab: new notes appear on the pages `sounds`, `speech`, `articles`, `accusative`, `pronouns`; the next review of the tab should read them in place.
