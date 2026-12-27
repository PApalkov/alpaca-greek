# Grammar tab («Грамматика»): quality audit — a teacher's reference or AI slop?

Auditor role: senior teacher of Modern Greek to Russian-speaking adults, Ελληνομάθεια A1–A2 examiner.
Scope: the 18 visible topic pages of the tab, printed exactly as `RefTopicView` shows them («Коротко» from `src/grammar/questions.ts`, then «Из уроков» and «Ещё по теме» from the 64 `grammar` steps of `src/program/epoch1.ts … epoch5.ts`, `aside` blocks left out) and read top to bottom as a learner would. About 1 940 lines of page text. `docs/reviews/grammar-tab-review.md` (both passes) was read first; its applied findings are not repeated. Nothing under `src/` was changed.

The question is not «are there errors» but «does a student who opens a page with a question get the answer quickly, and would a teacher hand the page out».

Locations are lesson id + step title, or `questions.ts` / `reference.ts`. Every content fix is a change in place, a reorder inside a step or an append at the end of a step; no step, lesson or exercise moves. Fixes that need code are in section 4.

## 1. Verdict

1. **Not slop.** The Greek is clean: in every table of the tab, including the blocks added in the «Second pass» (prepositions and full pronouns in e3-l06, the genitive rows in e3-l01 and e4-l16, the short verbs in e4-l17, the full forms in e5-l13), I found no wrong form and no wrong accent. The explanations are a teacher's: real learner errors («για εγώ», «δεν ήταν νερό», «γέννησα»), honest limits («форма для разового действия — в разделе 6»), and Russian contrasts that a generator does not think of («свой», «через» = μετά από / σε, «спросить — попросить», кипрское δίνεις μου).
2. **But it is a reference only on one page.** «Прошедшее время: аорист» was written as one block and reads as a chapter. The other pages are lessons laid end to end: the answer is there, but not where the student looks first.
3. **Weakness 1, order.** Pages run in course order, so the summary a student needs is last (all noun types: 4th of 4 rules; all present-tense types: 6th of 6; the pronoun table: 6th of 6; «все простые предлоги + винительный»: the middle of the 3rd rule, under a table of buses and taxis).
4. **Weakness 2, bulk.** `also` shows a whole step for the sake of one line. 519 of the 1 937 page lines (27 %) are «Ещё по теме»; on «Вопросы, отрицание, союзы» it is half the page, on «Будущее» and «Повелительное» two thirds. The same rule is retold in new words by every lesson that touches it: the aorist endings 5 times on one page, «между δεν / θα / να и глаголом» 3 times, the stress shift 14 times across the tab.
5. **Weakness 3, no synthesis for a Russian speaker.** The lessons teach the pieces; nobody states the whole. Missing as rules: when the article is used at all, the three-syllable stress law that explains every «ударение сдвигается», «after any preposition the accusative, where Russian has five cases», the «у меня / мне → я» family (έχω, είμαι … χρονών, χρειάζομαι).
6. Errors: five, all small, three of them in the drill strings of `questions.ts`. Findings: **5 ERROR, 19 TEACHING, 5 SLOP, 11 MISSING** (40).
7. Grades: **1 A, 11 B, 6 C.**

## 2. The 18 pages

A = a teacher would hand it out as is. B = useful, needs editing. C = confusing or thin.

| # | Topic | Grade | Reason |
|---|---|---|---|
| 1 | Алфавит и произношение | B | Clean and short. No stress law, no «ι перед гласной» (γεια, παιδιά), no double consonants; the question mark «;» is on «Этикет» only |
| 2 | Род и артикль | C | The thinnest page for the hardest topic of a Russian speaker. The same gender table twice; the article forms sit under the paradigms of είμαι and τρώω; «когда артикль нужен» is nowhere |
| 3 | Существительные | B | Everything is there and correct, but «Все типы существительных» is last, after 20 lines on εδώ και and a table of «ты / вы» |
| 4 | Винительный падеж | B | The best «Коротко» of the five. Article table twice; paradigms of θέλω and τρώω in the middle; no list of uses (time, after prepositions) |
| 5 | Родительный падеж | B | Complete after the second pass. The endings are told three times in three wordings, the whole noun-types step is shown again, and the Russian trap (Russian genitive that is not a Greek genitive) is one clause |
| 6 | Предлоги | B | Good content, inverted order: compound prepositions first, the rule «все + винительный» in the middle of the bus lesson, σε + article at the very bottom |
| 7 | Прилагательные и сравнение | B | Six rules, no single paradigm; «гласная перед -ος → -α» and «мужской теряет -ς» are each told three times. «Πολύς, λίγος, αρκετός» is A on its own |
| 8 | Местоимения | B | The richest page and the right contrasts («свой», τον ρώτησα / του απάντησα). Placement rule three times, the Cyprus note twice, the full table last, no subject pronouns |
| 9 | Нравится, болит, есть, холодно | B | The three own rules are good. 46 lines of «Ещё по теме» (παίζω, προτιμώ, κανένας) and a table of months hide them |
| 10 | Настоящее время | B | Complete. Type B is conjugated four times, the summary is last, and the page ends with a table of past and future forms |
| 11 | Глагол + να | C | Honest about the missing perfective, but the page spends more words on what not to say yet than on the rule; the caveat comes three times; the list of what takes να is on another page |
| 12 | Будущее время | C | One rule (the continuous future) and the whole 40-line present-tense step for six forms of θα δω. Thin by the course's design until section 6 |
| 13 | Повелительное наклонение | C | Three verbs. The only prohibition rule (μην + verb) is paragraph 6 of a present-tense step |
| 14 | Прошедшее время: аорист | A | Reads as a chapter: rule, table, paradigm, stress, contrast with Russian aspect, real errors. Needs only an index and one list of the irregular forms |
| 15 | Вопросы, отрицание, союзы | C | Half the page is other topics' steps. δεν / μην has no rule of its own; the indirect question is hidden inside a «Типичная ошибка»; no list of conjunctions; «τι + существительное» is missing |
| 16 | Числа и количество | B | Correct. The tens are split between prose (20–40) and a table (50–90); one sentence twice; the quantity table mixes rules and word lists |
| 17 | Время и календарь | B | The content a learner needs is all here. What is missing is the one-table answer to «когда?» (στις πέντε / τη Δευτέρα / τον Ιούλιο / το 2016) |
| 18 | Этикет и готовые фразы | C | Four lesson fragments. The fixed phrases the title promises (Περαστικά, Με γεια, Καλή όρεξη) are hidden as `aside` on other pages |

## 3. Findings

Most harmful first. ERROR = wrong Greek or a false rule; TEACHING = unclear, misleading order, missing contrast; SLOP = filler or repetition; MISSING = the lessons teach it, the page does not have it.

### 1. MISSING — «Род и артикль» never says when the article is used

`reference.ts` hint: «ο, η, το · ένας, μία, ένα · τη или την». A Russian speaker has no article; the first question is «ставить или нет». The course answers it in fifteen places on ten pages (страна — e1-l03; еда «вообще» — e1-l04, e1-l09; ο φίλος μου — e1-l13; μιλάω ελληνικά — e1-l07; τη Δευτέρα — e2-l02; για καφέ — e2-l17; είμαι προγραμματιστής — e4-l01; обращение — e4-l03; αυτός ο — e4-l06; το 2016 — e5-l17). That people's names take the article (ο Νίκος, τον Νίκο, της Άννας) is used from lesson 2 and stated nowhere; nor is «Μου αρέσει ο καφές» (a thing in general, as a subject, takes the article).

Fix: a second rule in the `gender` topic of `questions.ts` (drill rules are free text, so later vocabulary is allowed):

```
title: "Когда артикль нужен, а когда нет"
table  head: ["С артиклем", "Пример"]
  ["имена людей", "Ο Νίκος είναι εδώ. Βλέπω τον Νίκο"]
  ["страны и города", "η Κύπρος, στη Λάρνακα, από τη Ρωσία"]
  ["перед μου, σου, του…", "ο φίλος μου, η μητέρα της"]
  ["после αυτός, εκείνος, όλος", "αυτό το σπίτι, όλη η μέρα"]
  ["вещь вообще, когда она подлежащее", "Μου αρέσει ο καφές. Η ζάχαρη είναι στο τραπέζι"]
  ["день, месяц, год на вопрос «когда?»", "τη Δευτέρα, τον Ιούλιο, το 2016"]
table  head: ["Без артикля", "Пример"]
  ["обращение", "Νίκο! Κύριε Γιάννη!"]
  ["профессия после είμαι", "Είμαι δασκάλα"]
  ["еда и вещи «вообще» после глагола", "Τρώω ψάρι. Έχω αυτοκίνητο"]
  ["после количества", "ένα κιλό ντομάτες, δύο μπουκάλια νερό"]
  ["με, χωρίς, για + «вообще»", "καφές με γάλα, χωρίς ζάχαρη, πάμε για καφέ"]
  ["язык после μιλάω, игра после παίζω", "Μιλάω ελληνικά. Παίζω ποδόσφαιρο"]
  ["после κάθε", "κάθε μέρα"]
p: "ένας, μία, ένα — «один, какой-то». Его часто опускают: Έχω αδερφό. Είναι γιατρός"
```

and a third rule «Все формы артикля»:

```
table head: ["", "м.", "ж.", "ср."]
  ["кто? что?", "ο · ένας", "η · μία", "το · ένα"]
  ["кого? что?", "τον · έναν", "τη(ν) · μία", "το · ένα"]
  ["чей? чего?", "του · ενός", "της · μιας", "του · ενός"]
  ["мн. ч.: кто?", "οι", "οι", "τα"]
  ["мн. ч.: кого?", "τους", "τις", "τα"]
  ["мн. ч.: чей?", "των", "των", "των"]
p: "την перед гласной и κ, π, τ, μπ, ντ, γκ, τσ, τζ, ξ, ψ: την Κύπρο. Иначе τη: τη Ρωσία. τον и έναν всегда с ν"
```

With these, drop `also: ["articles"]` from e1-l03 and e1-l09: the page loses the paradigms of είμαι and τρώω and nothing else.

### 2. TEACHING — the stress law is never stated, its consequences 14 times

The tab says «ударение сдвигается / переходит / уходит» in 14 different sentences (του ανθρώπου, τους ανθρώπους, ερχόμαστε, η οικογένειά μου, μαθήματα, διάβασα — διαβάσαμε, Φεβρουαρίου…) and never the reason. A learner memorises fourteen facts instead of one.

Fix, e1-l01 «Буквосочетания и ударение», append after the paragraph «Ударение (΄) ставится в каждом слове…»:

> Ударение стоит только на одном из трёх последних слогов. Когда слово становится длиннее, ударение сдвигается к концу: το όνομα — τα ονόματα, έρχομαι — ερχόμαστε

Then each later rule may say «по правилу трёх слогов» instead of a new description (see 5.3).

### 3. TEACHING — «Предлоги»: the rule a learner opens the page for is in the middle, without the contrast

e3-l06 «На чём едешь…»: «Простые предлоги — σε, από, με, για, χωρίς, μέχρι. После каждого из них слово стоит в винительном падеже: από τον φούρνο, με την Άννα, για τον Νίκο, μέχρι τη στάση» is the ninth block of the third rule. The page opens with «σε сливается с артиклем, как всегда» (e2-l13), which refers to a rule shown 100 lines lower. And the sentence that makes the rule stick for a Russian is absent: Russian has five cases after prepositions, Greek has one.

Fix, in place (e3-l06):

> Простые предлоги — σε, από, με, για, χωρίς, μέχρι. По-русски после предлога пять разных падежей (из России, с другом, без сахара, в Ларнаке), по-гречески один — винительный: από τη Ρωσία, με τον φίλο, χωρίς ζάχαρη, στη Λάρνακα

In the paragraph «σε сливается с артиклем: στον, στη(ν)…» add at the end: «С «один / одна» — отдельно: σε ένα διαμέρισμα, σε μια τράπεζα». Then drop `also: ["prepositions"]` from e1-l05 and e1-l06: their only lines for this page are now in e3-l06, and the page loses the paradigms of θέλω, μένω, δουλεύω.

e2-l13: «σε сливается с артиклем, как всегда: δίπλα στην πόρτα…» → «σε сливается с артиклем (στο, στη, στην, στον): δίπλα στην πόρτα, πάνω στο κρεβάτι, μέσα στην τσάντα».

Order: see 4.1 and 4.4.

### 4. TEACHING — «Глагол + να»: the caveat about aspect three times, the rule once

- e1-l18: «Для разового действия у глагола есть особая форма (να δω, να φάω) — она будет в разделе 6. Пока говори о том, что делаешь регулярно…»
- e3-l08: «Так просят о том, что длится или повторяется: να δουλεύω εδώ κάθε πρωί, να έρχομαι κάθε Πέμπτη, να μιλάτε πιο σιγά. Для разового действия («можно открыть окно?») у глагола другая основа — она будет в разделе 6. Пока бери глаголы, у которых основа одна: να πάω, να κάνω, να έχω, να περιμένω, να είμαι. А разовую просьбу проще сказать вопросом в настоящем времени: Λες ξανά το τηλέφωνο; Ανοίγεις το παράθυρο; Четыре самые нужные разовые просьбы — готовыми фразами, в таблице ниже»
- e3-l08 again: «Эти четыре фразы нужны каждый день: в магазине, в кафе, на улице. Выучи их целиком, как Ορίστε: в них форма для разового действия (να πληρώσω, να δοκιμάσω), её правила — в разделе 6. Пока только слушай и говори их; в упражнениях их писать не нужно»
- e3-l13: «Как после μπορώ: настоящее время после να — для того, что длится или повторяется; να πάω, να κάνω, να έχω, να είμαι, να περιμένω подходят и для разового»

Read in a row this is four versions of one limitation, and the table of e3-l08 teaches requests nobody makes («Μπορείς να βοηθάς λίγο, μερικές φορές;»). The honest state of the course is fine; the page should say it once.

Fix. e3-l08, replace the long paragraph by:

> После να здесь настоящее время, поэтому так просят о том, что длится или повторяется: να δουλεύω εδώ κάθε πρωί, να μιλάτε πιο σιγά. У πάω, κάνω, έχω, είμαι, περιμένω форма одна — они годятся и для разовой просьбы. Разовую просьбу с другими глаголами говори вопросом: Ανοίγεις το παράθυρο; или готовой фразой из таблицы ниже

e3-l08, the last paragraph → «В этих фразах форма для разового действия (να πληρώσω, να δοκιμάσω); её правила — в разделе 6. Выучи фразы целиком». e3-l13 → «После να — те же формы, что после μπορώ να». In the e3-l08 table replace the row «Μπορείς να βοηθάς λίγο, μερικές φορές; — Можешь иногда немного помогать?» by «Μπορείς να έρχεσαι κάθε Πέμπτη; — Можешь приходить каждый четверг?» (the form the rule already quotes).

### 5. TEACHING — the indirect question is hidden in a «Типичная ошибка»

e4-l12 «Όταν, αν, ότι, όμως», last paragraph: «Типичная ошибка: Νομίζω τι είναι ακριβό — по-русски «что» одно, а по-гречески союз — ότι, не τι. И Πότε βρέχει, μένω σπίτι: «в то время, когда» — это όταν. Но τι, πότε, πού, ποιος остаются, когда внутри фразы спрятан вопрос: Δεν ξέρω τι θέλει (= «что он хочет?»), Ξέρεις πότε έρχεται; Союз ότι — когда вопроса нет: Ξέρω ότι έρχεται».

The second half is a rule (and an A2 exam point), not a mistake. It was put here by the earlier fix of C4 and is now the hardest sentence on the page to find.

Fix: cut the paragraph after «…это όταν» and append a new block before the example:

> Вопрос внутри фразы остаётся вопросом: Δεν ξέρω τι θέλει — «не знаю, что он хочет». Ξέρεις πότε έρχεται; Δεν ξέρω πού είναι. Проверка: если часть после «что / когда» можно задать как вопрос («что он хочет?») — τι, πότε, πού. Если нельзя («знаю, что он придёт») — ότι и όταν

### 6. MISSING — «Вопросы, отрицание, союзы» has no rule for δεν / μην / όχι and none for the yes/no question

A learner opening the page for «δεν или μην?» reads «Вопросительные слова», «Που», «Όταν…» and finds «δεν ставится прямо перед глаголом» only under «Ещё по теме», inside «Глаголы группы B», and μην inside the 40-line «Настоящее время: все глаголы». The question mark «;» is on «Этикет» (e1-l02).

Fix, e5-l11 «Отрицание: ποτέ, τίποτα…», replace the first paragraph «Отрицание — δεν перед глаголом, как всегда. Приставное έ- при этом остаётся: δεν έγραψα, δεν έβαλα. Вопрос — тот же порядок слов и вопросительная интонация: Πήγες; Δεν πήγες;» by two blocks:

> Три «не». δεν — перед глаголом: Δεν ξέρω. Δεν πήγα. Δεν θα είμαι εκεί. μην — после να и в запрете: Προσπαθώ να μην αργώ. Μην αργείς! όχι — «нет» и «не» без глагола: Όχι σήμερα. Εμένα με είδε, εσένα όχι

> Вопрос «да или нет» — те же слова в том же порядке, меняется только интонация, на письме знак ; : Πήγες; Δεν πήγες; Приставное έ- после δεν остаётся: δεν έγραψα

e1-l12 «Вопросительные слова», append: «Вопрос без вопросительного слова — та же фраза с вопросительной интонацией и знаком ; : Μένεις στη Λάρνακα;»

e4-l12, in the block «Три разных «что»…» add: «И τι перед существительным — «какой?»: Τι ώρα είναι; Τι δουλειά κάνεις; Τι καιρό κάνει;»

### 7. ERROR — `questions.ts`, «Коротко» of «Существительные»: «у слов на -μα сдвигается вправо (μαθήματα)»

Quote: «У слов на ударное -ί ударение уходит на конец (παιδιά), у слов на -μα сдвигается вправо (μαθήματα)».
False for the two-syllable words the course teaches (το δέμα — τα δέματα, το γράμμα — τα γράμματα, το χρώμα — τα χρώματα), and it contradicts e4-l16 on the same page («В длинных словах ударение при этом сдвигается»).
Fix: «У слов на ударное -ί ударение на конце: το παιδί — τα παιδιά. У длинных слов на -μα оно сдвигается на слог вправо: το μάθημα — τα μαθήματα, но το δέμα — τα δέματα».
The table also lacks the classes e4-l16 has; add rows `["м. -ές", "-έδες", "ο καφές → οι καφέδες"]`, `["ж. -ος", "-οι", "η είσοδος → οι είσοδοι"]`, `["ср. -ος", "-η", "το λάθος → τα λάθη"]`.

### 8. ERROR — e4-l16 «Все типы существительных»: the -μα rule is circular and its own exception breaks it

Quote: «Слова на безударное -μα с множественным числом на -ματα — среднего рода (η μαμά, η κρέμα — женские и сюда не относятся)».
η κρέμα ends in unstressed -μα, so the exception contradicts the condition; and a rule that needs the plural to tell the gender tells nothing (the earlier fix of C2 repaired «всегда» by making the sentence empty).
Fix: «Слова на -μα почти всегда среднего рода, и во множественном числе у них -ματα: το δέμα — τα δέματα, το γράμμα — τα γράμματα, το πρόβλημα — τα προβλήματα, το όνομα — τα ονόματα, το μάθημα — τα μαθήματα, το μήνυμα — τα μηνύματα. Женских на -μα мало: η μαμά, η κρέμα. В длинных словах ударение сдвигается на слог вправо: όνομα — ονόματα, μάθημα — μαθήματα».

### 9. ERROR — `questions.ts`, drill feedback for the feminine genitive plural

`GEN_RULE.f`: «ж. р.: добавляем -ς (της … -ς). Мн.: των … -ών, ударение на конце». The drill asks η απόδειξη → των αποδείξεων and then shows this text. It also contradicts the corrected «Коротко» («часто на конце… но των μητέρων»).
Fix: «ж. р.: добавляем -ς (της … -ς). Мн.: των … -ών, часто с ударением на конце; -ση, -ξη → -σεων, -ξεων».
Same file, `ACC_RULE` feedback «την: слово начинается с гласной или с κ, π, τ, μπ, ντ, γκ, ξ, ψ» lacks τσ, τζ, which the rule on the page has. Fix: add «τσ, τζ».

### 10. ERROR — `questions.ts` topic `sent` and `sentences.ts`: «Родительный — второе существительное»

Table row `["Родительный", "чей?", "второе существительное"]` and `WHOSE = "Род.: чей? — второе существительное"`. The first review (C5) removed this claim from the `gen` topic because of ένα κιλό ντομάτες, η οδός Ερμού, ο φίλος μου ο Νίκος; it survived here and is shown after every answer of «Падеж в предложении».
Fix: row `["Родительный", "чей? чего?", "владелец или целое, после слова: το σπίτι του φίλου"]`; `WHOSE = "Род.: чей? — владелец стоит после слова"`.

### 11. ERROR — e3-l02 «Родительный падеж во множественном числе»: «переходит» where nothing moves

Quote: «На окончание -ών оно переходит у средних на -ι (των παιδιών, των σπιτιών), у мужских на -τής и двусложных на -ας (των μαθητών, των αντρών, των μηνών) и у многих женских (των γυναικών, των ωρών, των αδερφών)».
In παιδιά, μαθητές, αδερφές the stress is already on the last syllable; the sentence explains a shift with examples that do not shift.
Fix: «Ударение на окончании -ών: у средних на -ι (των παιδιών, των σπιτιών), у мужских на -τής и двусложных на -ας (των μαθητών, των αντρών, των μηνών) и у многих женских (των γυναικών, των ωρών, των αδερφών). У σπίτι, άντρας, μήνας, γυναίκα, ώρα оно для этого переходит на конец».

### 12. TEACHING — e1-l04 «Род: ο, η, το» and the «Коротко» above it: the first masculine noun of the course is outside the listed endings

Both tables give «мужской: -ος, -ας, -ης», and the lesson's example in that row is «ένας καφές». Add -ές to both (`questions.ts` row: «-ος, -ας, -ης, -ές», example «ο φίλος, ο ταμίας, ο πωλητής, ο καφές»; e1-l04 row: «-ος, -ας, -ης, -ές»).
The two tables are otherwise the same table; with finding 1 the «Коротко» becomes the page's rule and e1-l04 keeps its examples. Append to the «Коротко» paragraph the one hint a Russian ear needs: «Мужские слова кончаются на -ς. На слух -η и -ι одинаковы («и»): род показывает буква — η τιμή, το παιδί».

### 13. MISSING — «Нравится, болит…»: the reverse family (Russian «у меня / мне» → Greek «я») is not collected

The page is defined (LESSON_PROMPT) as «sentences Russian builds without «я» as the subject». Half of them go the other way in Greek, and that half produces the errors «σε μένα είναι», «μου είναι σαράντα χρόνια»: έχω, είμαι … χρονών, χρειάζομαι, έχω πυρετό. Each is taught; the page does not say it.
Fix, e3-l18 «Что болит», append (all words taught by that lesson):

> Наоборот: где по-русски «у меня, мне», по-гречески часто обычное «я». Έχω έναν αδερφό — у меня есть брат. Είμαι σαράντα χρονών — мне сорок лет. Χρειάζομαι ένα τετράδιο — мне нужна тетрадь. Έχω πυρετό — у меня температура

The past of μου αρέσει (μου άρεσε, μου άρεσαν) is on the aorist page only (e5-l07). It cannot be added to e2-l08, which may use only its own lesson's words. Give e5-l07 `also: ["likes"]` once block tags exist (4.2), tagged to the block «μου αρέσει → μου άρεσε…»; until then put the line in the page's «Коротко» (4.1).

### 14. TEACHING — «Местоимения»: three rules retell the placement, and the table that orders them is last

Placement before the verb: e3-l11 («стоит перед глаголом», «С δεν, θα и να… между ними и глаголом», «Типичная ошибка: Βλέπω τον»), e3-l12 («С δεν, θα и να — между ними и глаголом», «Типичная ошибка: Δίνεις μου…»), e5-l13 («стоят там же… прямо перед глаголом», «С δεν местоимение стоит между δεν и глаголом», «Типичная ошибка: поставить местоимение после глагола»). The Cyprus note is in e3-l12 and e5-l13. Inside e5-l13 the full-form rule is told twice: «Полная форма… нужна в трёх случаях. После предлогов σε, από, με, για, χωρίς: για μένα, με εσάς…» and, two blocks later, «Типичная ошибка: για εγώ, με εσύ, από αυτός — после предлога нужна полная форма: για μένα, με σένα, από αυτόν».

Fix, e5-l13:
- first table: add a first data column «кто?» (εγώ, εσύ, αυτός, αυτή, αυτό, εμείς, εσείς, αυτοί / αυτές / αυτά). The subject pronouns are then on «Местоимения» at last, and the table is the complete one.
- merge the two «Типичная ошибка» blocks into the last one: «Типичная ошибка: местоимение после глагола, как в русском (Είδα τον вместо Τον είδα); την είπα вместо της είπα; εγώ после предлога (για εγώ вместо για μένα). На Кипре услышишь είπα της, на севере Греции — την είπα; в стандартном языке и на экзамене — της είπα. После μαζί, δίπλα, κοντά, μπροστά стоит короткое μου, σου, του: μαζί μου, δίπλα σου, κοντά μας»
- e3-l12: cut «На Кипре услышишь δίνεις μου, λέω σου — это кипрский диалект; в стандартном греческом и на экзамене — Μου δίνεις» to «На Кипре услышишь δίνεις μου — это диалект» (the full note stays in e5-l13).
- pin e5-l13 first on the page (4.4).

### 15. TEACHING — «Настоящее время»: the «Коротко» lacks two of the five types the page teaches

`questions.ts`, `present`: the table has γράφω, μιλάω, είμαι; «тип μπορώ» is three forms in prose; the -μαι verbs are absent. The complete table is 130 lines lower (e4-l17).
Fix, replace the table and the two paragraphs:

```
table head: ["", "тип γράφω (A)", "тип μιλάω (B)", "тип μπορώ", "тип έρχομαι", "тип κοιμάμαι"]
  ["я", "γράφω", "μιλάω", "μπορώ", "έρχομαι", "κοιμάμαι"]
  ["ты", "γράφεις", "μιλάς", "μπορείς", "έρχεσαι", "κοιμάσαι"]
  ["он, она", "γράφει", "μιλάει", "μπορεί", "έρχεται", "κοιμάται"]
  ["мы", "γράφουμε", "μιλάμε", "μπορούμε", "ερχόμαστε", "κοιμόμαστε"]
  ["вы", "γράφετε", "μιλάτε", "μπορείτε", "έρχεστε", "κοιμάστε"]
  ["они", "γράφουν(ε)", "μιλάνε", "μπορούν", "έρχονται", "κοιμούνται"]
p: "В словаре тип μιλάω часто записан на -ώ (απαντώ, προτιμώ), как тип μπορώ. Тип виден по форме «ты»: απαντάς, но μπορείς"
p: "είμαι: είμαι, είσαι, είναι, είμαστε, είστε, είναι. Короткие: λέω — λες, τρώω — τρως, πάω — πας, ακούω — ακούς"
```

Six columns are wide for a phone; if so, split into two tables (active, -μαι).

### 16. SLOP — e2-l03 «Глаголы на -μαι»: the six forms of κοιμάμαι twice in one step, and «немного иначе»

The table has the column κοιμάμαι; the paragraph below repeats it: «Тип κοιμάμαι (на -άμαι) — немного иначе: κοιμάμαι, κοιμάσαι, κοιμάται, κοιμόμαστε, κοιμάστε, κοιμούνται». e4-l17 says the same sentence a third time.
Fix (e2-l03): «Окончания типа κοιμάμαι: -άμαι, -άσαι, -άται, -όμαστε, -άστε, -ούνται». e4-l17: «Тип κοιμάμαι — немного иначе: κοιμάμαι, κοιμάσαι, κοιμάται, κοιμόμαστε, κοιμάστε, κοιμούνται; так же θυμάμαι» → «Тип κοιμάμαι (-άμαι, -άσαι, -άται, -όμαστε, -άστε, -ούνται): так же θυμάμαι».

### 17. TEACHING — «Прилагательные»: no single paradigm, and «Иногда -ιά»

A student asking «как склоняется καλός» assembles it from e1-l17 (nominative singular), e2-l11 (accusative singular) and e2-l12 (plural). «Если перед -ος стоит гласная… -α» is in e1-l17 and e2-l12; «мужской теряет -ς» in e1-l17 and twice in e2-l11.
Fix, e2-l12 table, add the row `["ед. ч.: кого?", "ψηλό, νέο", "ψηλή, νέα", "ψηλό, νέο"]` after the two singular rows and relabel them «ед. ч.: кто?», so that this table is the paradigm.
e2-l12: «Иногда -ιά: ξανθός — ξανθιά» → «У нескольких слов женский род на -ιά / -ια: ξανθός — ξανθιά» (and in e3-l17, where φρέσκος — φρέσκια is taught, «как ξανθιά» already links back).
e1-l17: cut «В винительном мужской род теряет -ς, как и существительное: Θέλω έναν μεγάλο καφέ» to «В винительном мужской род теряет -ς: έναν μεγάλο καφέ» (the full rule follows in e2-l11).

### 18. MISSING — the genitive of adjectives (carried over, m15 of the first review)

Still absent, while readings have «στο τέλος της χρονιάς», «η σχολική χρονιά», and the exam's A2 texts are full of it. This is «not taught yet» only formally; a learner who can say του φίλου will try του καλός φίλου. Write it with section 6 as its own step; until then one line in the adjectives «Коротко» (4.1): «чей?: του καλού φίλου, της καλής φίλης, του καλού παιδιού; των καλών».

### 19. TEACHING — «Существительные»: 20 lines on time and 12 on «вы» stand between the plural and the summary

e4-l01 «Профессии: он и она; ως; εδώ και» is filed under `nouns` (rightly, for -τής → -τρια), but five of its nine blocks are about εδώ και, χρόνια / χρονών, Πόσο καιρό. e4-l03 «Обращение и вежливое «вы»» brings the «ты / вы» table and Χρόνια πολλά. Then comes «Все типы существительных», which is the page.
Fix: pin e4-l16 first (4.4) and tag the blocks (4.2). Without code: nothing safe; do not re-file e4-l01.

e4-l16, first paragraph: «Ты знаешь уже почти все типы существительных. Соберём их вместе. Главный помощник — артикль: он показывает род, а по роду и окончанию понятно множественное число» → «Все типы существительных вместе. Артикль показывает род, а род и окончание — множественное число и падежи».
e4-l16, feminine row -α: «της σκάλας» alone looks like a missing form next to its neighbours; write «της σκάλας, των σκαλών (редко)» or put a dash.

### 20. TEACHING — «Родительный падеж»: the endings in three wordings, the Russian trap in one clause

Endings of the singular: «Коротко → Единственное число» (four lines), e3-l01 «Окончания. Мужской род: -ος → -ου…» (one long paragraph), e4-l16 «Родительный падеж («чей? чего?») по типам…» (another). They agree, which is good, and a reader has to check that they do.
What is thin is where Russian genitive is not a Greek genitive. The «Коротко» has only «Но количество — без родительного: ένα κιλό ντομάτες».
Fix, `questions.ts` `gen`, first rule: delete the `ex` block (it repeats the phrase of the paragraph above it word for word: «το όνομα της γυναίκας») and append:

> Русский родительный — не всегда греческий. После предлога — винительный: από τη Ρωσία, χωρίς ζάχαρη, για τον Νίκο. После количества — без падежа: ένα κιλό ντομάτες, πέντε χρόνια. «Нет чего-то» — δεν έχει + винительный: Δεν έχει νερό. «У меня есть» — έχω

`questions.ts` `gen`, third rule, table head `["Слово", "Род. мн."]` → `["Слово", "Где ударение"]` (the column is about stress, not forms). Titles and row labels of the three noun «Коротко» use «Им. ед. / Вин. ед. / Род. ед.» and «Отвечает на вопрос «чей?»», while the lessons and LESSON_PROMPT rule 7 name cases by questions. Fix: «кто? что? / кого? что? / чей? чего?» in the row labels; title «Отвечает на вопрос «чей? чего?»».
e4-l16 on this page: tag only the three tables and the two last paragraphs (4.2).

### 21. MISSING — one list of the irregular aorists

A learner looks up «аорист от βάζω» and has to know that it is in the negation lesson. The irregular forms are in e5-l03 (8), e5-l06 (8), e5-l11 (βάζω, στέλνω; primary page «Вопросы…»), e5-l12 (κάθισα, έγινα), e5-l13 (κάλεσα, έκρυψα; on «Местоимения» only), e5-l16 (πέθανα, έζησα).
Fix, e5-l16 «Аористы биографии», append (every form taught by that lesson or before):

> Все неправильные аористы разделов 1–5, по алфавиту

```
table head: ["Сейчас", "Аорист", "Сейчас", "Аорист"]
  ["βάζω", "έβαλα", "μαθαίνω", "έμαθα"]
  ["βγαίνω", "βγήκα", "μένω", "έμεινα"]
  ["βλέπω", "είδα", "μπαίνω", "μπήκα"]
  ["βρίσκω", "βρήκα", "παίρνω", "πήρα"]
  ["γίνομαι", "έγινα", "πάω / πηγαίνω", "πήγα"]
  ["δίνω", "έδωσα", "πεθαίνω", "πέθανα"]
  ["έρχομαι", "ήρθα", "πίνω", "ήπια"]
  ["κάθομαι", "κάθισα", "στέλνω", "έστειλα"]
  ["καλώ", "κάλεσα", "τρώω", "έφαγα"]
  ["καταλαβαίνω", "κατάλαβα", "φεύγω", "έφυγα"]
  ["λέω", "είπα", "είμαι · έχω", "ήμουν · είχα"]
```

Then `also: ["past"]` can come off e5-l11 (its three verbs are in the list; the page loses 24 lines of negation).

### 22. SLOP — the aorist page repeats its two rules in every step

«-α, -ες, -ε, -αμε, -ατε, -αν» is written out in e5-l01, e5-l02, e5-l03, e5-l07, e5-l12; «ударение на третьем слоге от конца» in e5-l01, e5-l02, e5-l07, e5-l12. In a lesson spiral this is right; on one page it is the same sentence five times. Low harm; fix in place, keeping the lesson usable: e5-l02 «Правила те же, что у аористов на -σα: окончания -α, -ες, -ε, -αμε, -ατε, -αν; ударение на третьем слоге от конца (δούλεψα…» → «Окончания и ударение — как у аористов на -σα: δούλεψα, μαγείρεψα, άνοιξα — но δουλέψαμε, ανοίξατε; двусложная форма получает приставное έ-: έγραψα, έψαξα, έπαιξα, έφτιαξα — но γράψαμε, ψάξατε». e5-l03 «Окончания те же: -α, -ες, -ε, -αμε, -ατε, -αν. В πήγα…» → «Окончания те же. В πήγα…». e5-l07 «Окончания обычные: -α, -ες, -ε, -αμε, -ατε, -αν» → delete. e5-l12 keep (a new verb class).

Filler on the same page: e5-l08 «Эти формы нужны в каждом рассказе: где ты был, какой была погода, что там было» → delete the sentence. e5-l16 «Вот глаголы, из которых она состоит» → delete. e5-l06 «Его запоминают как слово» repeats e5-l03 «эти формы запоминают как слова» → «Восемь частых глаголов с неправильным аористом».

### 23. TEACHING — «Числа»: tens in two places, one sentence twice, a table with three kinds of rows

- 20, 30, 40 are prose in e1-l11; the table of e2-l06 starts at 50. Fix (e2-l06 table, in place): first rows `["20", "είκοσι", "", ""]`, `["30", "τριάντα", "", ""]`, `["40", "σαράντα", "", ""]` so that one table has every ten.
- e2-l06: «Сотни с ευρώ — на -α: διακόσια ευρώ» and, in the next paragraph, «При счёте и с ευρώ — форма на -α». Delete the first.
- e1-l11: after «…δεκατρείς μέρες, είκοσι μία ώρες» add the contrast: «После любого числа, кроме 1, — множественное: είκοσι μία ώρες (по-русски «двадцать один час»)».
- e2-l07 table «Сколько | Чего | Пример»: rows 1–2 state a rule («то, что считают штуками, — во мн. ч.»), rows 3–4 are word lists («νερό, λάδι, γάλα, κρασί»), row 5 is «число | мн. ч.». Fix:

```
table head: ["Сколько", "Чего", "Как"]
  ["ένα κιλό", "ντομάτες, πατάτες, μήλα", "то, что считают штуками, — во мн. ч."]
  ["μισό κιλό", "τυρί", "то, что не считают, — в ед. ч."]
  ["δύο μπουκάλια", "νερό, λάδι, κρασί", "ед. ч."]
  ["ένα πακέτο", "καφέ, ζάχαρη", "ед. ч."]
  ["έξι", "αβγά", "после числа — мн. ч."]
```

- e2-l07 «Мн. ч. продуктов: η ντομάτα → οι ντομάτες, η πατάτα → οι πατάτες, το αβγό → τα αβγά, το μήλο → τα μήλα» → `aside: true` (lesson help, not a number rule).

### 24. MISSING — «Время и календарь»: the answer to «когда?» in one table

The page has it all, in four rules and three more under «Ещё по теме». The insight a Russian needs is never said: Russian uses «в» + three different cases, Greek uses the bare accusative with the article for day, month, season and year, and σε only for the hour and the date.
Fix: a «Коротко» for the page (4.1):

```
title: "Когда? — без предлога, кроме часа и числа"
table head: ["Когда", "Как", "Пример"]
  ["час", "στις + число (στη μία)", "στις πέντε, στις έξι και μισή"]
  ["число", "στις + число + месяц в род. п.", "στις δεκαπέντε Μαΐου; την πρώτη Μαΐου"]
  ["день, часть дня", "артикль в вин. п.", "τη Δευτέρα, το Σάββατο, το πρωί"]
  ["месяц, время года", "артикль в вин. п.", "τον Ιούλιο, το καλοκαίρι, τον χειμώνα"]
  ["год", "το + число", "το 2016"]
  ["каждый", "κάθε без артикля", "κάθε μέρα, κάθε Δευτέρα"]
  ["назад", "πριν από", "πριν από δύο χρόνια"]
  ["через (потом)", "σε / μετά από", "σε μία ώρα; μετά από έναν χρόνο"]
  ["уже столько-то", "εδώ και + настоящее", "Μένω στη Λάρνακα εδώ και δύο χρόνια"]
  ["с … до", "από … μέχρι", "από τις εννιά μέχρι τις πέντε"]
```

«Сколько раз» (μία φορά την εβδομάδα, δύο φορές τη μέρα) is hidden from this page as an `aside` of e3-l13. e2-l02 has only «μερικές φορές» as a fixed phrase, so do not append it there; add a row to the «Коротко»: `["сколько раз", "φορά / φορές + артикль в вин. п.", "δύο φορές την εβδομάδα"]`.
e2-l01: «μπορώ — «могу»: μπορώ, μπορείς, μπορεί, μπορούμε, μπορείτε, μπορούν. Μπορείς στις έξι; — Ты можешь в шесть?» → `aside: true` now that the paradigm is in e4-l17 and in the present «Коротко» (finding 15); the second pass kept it because section 2 had no other place.

### 25. MISSING — «Этикет и готовые фразы» hides the fixed phrases

Marked `aside` on other pages and so invisible everywhere on the tab: «Περαστικά! — Выздоравливайте!» (e3-l18), «С покупкой поздравляют: Με γεια!» (e2-l06), «Καλό Πάσχα!» (e4-l11), «Στην υγειά μας!» (aside in e3-l18; shown once inside e2-l18). The page a learner opens for exactly these has greetings and an invitation.
Fix, e4-l03 «Обращение и вежливое «вы»» (it already has `also: ["speech"]`), append a table (every phrase occurs in or before that lesson):

```
table head: ["Когда", "Что говорят"]
  ["за столом", "Καλή όρεξη! · Στην υγειά μας!"]
  ["гостю у двери — и ответ", "Καλώς ήρθες! — Καλώς σε βρήκα!"]
  ["именины, день рождения, праздник", "Χρόνια πολλά!"]
  ["больному", "Περαστικά!"]
  ["тому, кто купил новую вещь", "Με γεια!"]
  ["перед дорогой", "Καλό ταξίδι!"]
  ["на Рождество", "Καλά Χριστούγεννα!"]
  ["прощаясь", "Τα λέμε! · Καληνύχτα!"]
```

e4-l03: «Старший может говорить тебе «ты», а ты ему «вы» — это нормально: господин Яннис говорит Павлу Πάρε, Έλα, а Павел ему — γιορτάζετε, Χρόνια σας πολλά» → keep the first clause, move the rest out: «Старший может говорить тебе «ты», а ты ему «вы» — это нормально» (the characters make sense only inside the lesson).
e1-l02: «Вопросительный знак в греческом — ; (как наша точка с запятой): Πώς σε λένε;» stays, and the same line goes to e1-l01 «Буквосочетания и ударение» (append): «Вопросительный знак — ; (как наша точка с запятой): Τι; Точка с запятой — точка сверху: ·».

### 26. MISSING — «Алфавит и произношение»: two reading rules every textbook has on page one

- Unstressed ι (also ει, οι) before a vowel is not a syllable. Without it a learner reads γεια as «ги-а», παιδιά as «пэ-ди-а», and cannot see why μια has no accent. The Γ row («γεια») relies on it silently.
- Double consonants are read as one.
Fix, e1-l01 «Буквосочетания и ударение», append:

> Безударное ι (и ει, οι) перед гласной не слог, а «й» или мягкость согласного: γεια — «я», παιδιά — «пэдья́», μια — «мня», ποιος — «пьос». Двойные согласные читаются как одна: Ελλάδα — «эла́ða», Σάββατο — «са́вато»

e1-l01 «24 буквы»: «Многие буквы знакомы по русскому или по математике. Смотри на звук и читай пример вслух» → `aside: true` (a lesson instruction). «Печатать греческие буквы можно латинскими клавишами: a → α, h → η…» → `aside: true` (keyboard help; on the phone it is wrong anyway).

### 27. MISSING — ποιος is used in cases the page never shows

The tests of section 5 ask «Ποιον είδαν…;», «Με ποιον πήγε…;», «Σε ποιον το είπατε;»; e5-l13 answers «Ποιον είδες; — Εσένα». The only rule (e1-l12) has ποιος; ποια; ποιο; in the nominative.
Fix, e5-l13, append: «Вопрос к человеку меняется так же: кто? — ποιος; ποια; кого? — ποιον; ποια(ν); с кем? кому? — με ποιον; σε ποιον; чей? — τίνος; Ποιον είδες; Με ποιον πήγες; Σε ποιον το έδωσες;»

### 28. MISSING — a real rule marked `aside`: μου after the adjective

e5-l06, hidden: «αγαπημένος — «любимый»: το αγαπημένο μου φαγητό, η αγαπημένη μου ταβέρνα. Притяжательное μου стоит после прилагательного». The second sentence is grammar (and e4-l03 uses it: «Αγαπητέ μου φίλε»); e1-l13 says only «после существительного».
Fix, e1-l17 «Прилагательное — по роду существительного», append: «μου, σου, του… стоят после существительного или сразу после прилагательного: ο καλός φίλος μου = ο καλός μου φίλος». Do not add `also: ["pronouns"]` for one line; repeat it in the pronouns «Коротко» (4.1).

### 29. TEACHING — blocks shown on the tab that are lesson help (mark `aside: true`)

Each is a paragraph of its own, so the flag is enough:
- e2-l08: «Мн. ч. на -ες: η βόλτα → οι βόλτες, η παραλία → οι παραλίες»
- e1-l07: «Языки — τα ελληνικά, τα ρωσικά. После μιλάω и μαθαίνω артикль обычно не нужен: Μιλάω ελληνικά» (after finding 1 the rule is in the articles «Коротко»)
- e1-l18: «σήμερα, αύριο, μετά обычно стоят в начале: Αύριο θέλω να πάω στη θάλασσα» (also not true as a rule: the place of time adverbs is free)
- e3-l03: «στρίβω — поворачивать, группа A: στρίβω, στρίβεις, στρίβει, στρίβουμε, στρίβετε, στρίβουν. Просто στρίβω δεξιά, без артикля»
- e3-l08: «αργώ — опаздывать, и ещё «тормозить»…» and «λέω: λέω, λες, λέει, λέμε, λέτε, λένε. ρωτάω, βοηθάω — группа B…» (both paradigms are in e4-l17)
- e3-l13: «θυμάμαι — помнить, тип κοιμάμαι: θυμάμαι, θυμάσαι, θυμάται, θυμόμαστε, θυμάστε, θυμούνται»
- e2-l01: «κάθε не меняется: κάθε μέρα, κάθε πρωί, κάθε βράδυ» (e2-l02 has the rule)
- e1-l09: «τρώω — есть: τρώω, τρως, τρώει, τρώμε, τρώτε, τρώνε» (in e4-l17)
- e5-l17: «η χρονιά — год как прожитый отрезок: … Десять лет вместе — η δεκαετία»

Mixed paragraphs to split first (grammar stays, words become a new `aside` block at the end of the step):
- e3-l17: «φρέσκος — свежий: женский род φρέσκια (как ξανθιά), мн. ч. φρέσκα ψάρια. η χώρα — страна, το νησί — остров, η τιμή — цена, το εστιατόριο — ресторан (ταβέρνα — проще и дешевле)» → keep «φρέσκος — φρέσκια (как ξανθιά), мн. ч. φρέσκα»; the rest aside.
- e4-l07: «…это то же самое. На дверях магазинов часто пишут ΑΝΟΙΚΤΟ: ανοικτός и ανοιχτός — одно и то же слово» → the last sentence aside.
- e5-l13: «Новые аористы: καλώ → κάλεσα…, συναντώ → συνάντησα, κρύβω → έκρυψα. καλώ — «приглашать, звать»: Τους κάλεσα στη γιορτή. φυσικά — «конечно, естественно», σίγουρα — «наверняка, точно»» → all of it aside once finding 21 is applied.
- e5-l07: «…φωνάζω («кричать, звать») — ещё один глагол на -ζω с -ξα: φώναξα. γι' αυτό — «поэтому»…» → the γι' αυτό sentence aside.
- e3-l06: «φτάνω — прибывать, добираться: Σε είκοσι λεπτά φτάνεις. «Через двадцать минут» — σε είκοσι λεπτά. περπατάω — идти пешком, группа B: περπατάω, περπατάς, περπατάει, περπατάμε» → keep «Через двадцать минут» — σε είκοσι λεπτά: Σε είκοσι λεπτά φτάνεις»; the verbs aside.

The other 55 `aside` choices are right; the two I would undo are in findings 25 and 28.

### 30. TEACHING — e3-l18 «Что болит»: a table that says one sentence five times, and an example off the rule

The table «Тело | Пример» repeats «Με πονάει το κεφάλι» / «Με πονάνε τα πόδια» from the table above it; its second column adds nothing. The last example, «Καλημέρα σας. Θέλω ένα ραντεβού με τον γιατρό, για αύριο το πρωί», shows no part of the rule.
Fix: second column of the body table → the plural and the article only (`["το κεφάλι — голова", "τα κεφάλια"]`… or simply one column joined: «το κεφάλι, ο λαιμός, το στομάχι; το χέρι — τα χέρια, το πόδι — τα πόδια»). The appointment example cannot be flagged (`ex` has no `aside`, see 4.3); until then move it to the end of the step, after the mistake block, where it reads as a phrase and not as an illustration.

### 31. SLOP — lesson voice on a reference page

- e4-l02: «Μου αρέσει + существительное ты знаешь: Μου αρέσει η θάλασσα. Если нравится действие…» → «Μου αρέσει + существительное: Μου αρέσει η θάλασσα. Если нравится действие…»
- e5-l08: «…всё это время целиком — в следующем разделе» → «…всё это время целиком — в разделе 6» (a relative reference; rule 3 of LESSON_PROMPT)
- e4-l13: «Набрать ΐ: сначала ι с ударением, затем «:» (на клавиатуре приложения — кнопка ¨)» → its own `aside` block
- e3-l08, e3-l13, e1-l18: see finding 4

### 32. TEACHING — e3-l11 and the «τη / την» rule are two rules that look like one contradiction

«Род и артикль» / «Винительный»: «την перед гласной и κ, π, τ, μπ, ντ, γκ, τσ, τζ, ξ, ψ… Иначе τη». e3-l11: «Перед β, γ, δ, ζ, θ, λ, μ, ν, ρ, σ, φ, χ женское την теряет ν: τη βλέπω». Both are correct and are the same rule from two ends, but one lists the letters that keep ν and the other the letters that drop it; a learner compares the lists.
Fix (e3-l11): «Женское την теряет ν по тому же правилу, что артикль (остаётся перед гласной и κ, π, τ, μπ, ντ, γκ, τσ, τζ, ξ, ψ): την ξέρω, την περιμένω, но τη βλέπω. Мужское τον — всегда с ν: τον βλέπω».

### 33. TEACHING — «Повелительное» and «Будущее» promise more than the course has

Both are thin by a decision of the curriculum, not by neglect, and each says so («Как образуется повелительное от других глаголов — в разделе 7», «Будущее «сделаю один раз» — в разделе 6»). The page titles do not. Until sections 6–7:
- `reference.ts`, `imperative` hint «έλα, κάθισε, πάρε · μην + глагол» → «готовые формы: έλα, κάθισε, πάρε, δώσε μου · μην + глагол»
- `reference.ts`, `future` hint «θα + глагол» → «θα + настоящее: буду делать»
- e2-l18 itself needs no new text (δώσε μου comes later, in e3-l12). Tag in e4-l17 the two blocks «μην + настоящее время…» and «Тоже только узнавать: задания экзамена…» for `imperative`, and the block «Только узнавать…» with its table for `future` (4.2). Today each of these pages shows 42 lines of present tense to deliver 3.

### 34. TEACHING — e3-l12: «Θα σου έχω το βιβλίο αύριο»

Quote: «С δεν, θα и να — между ними и глаголом: Δεν μου δίνει το αλάτι. Μπορείς να μου κάνεις έναν καφέ; Θα σου έχω το βιβλίο αύριο».
The θα example is Greek, but it is a sentence found to host a form (the only θα available is θα + present), and «буду иметь тебе книгу» is not something a learner will reuse. e3-l11 does it better («Θα τις στέλνω κάθε μέρα»).
Fix: «Θα σου γράφω κάθε μέρα» (γράφω is known from section 1).

### 35. TEACHING — e3-l07: «Не είναι κρύο»

Quote: «Ответ — безличные формы, только третье лицо: βρέχει, φυσάει, κάνει κρύο, κάνει ζέστη, έχει ήλιο. Не είναι κρύο», and in the mistake block «είναι κρύο, είναι ζέστη — по-русски «холодно», по-гречески κάνει κρύο».
As a reference rule this bans a correct sentence: Το νερό είναι κρύο, Ο καφές είναι κρύος (the adjective κρύος, κρύα, κρύο is taught ten lessons later, in e3-l17, and then meets this «не»).
Fix: «…έχει ήλιο. О погоде не говорят είναι κρύο: это «(что-то) холодное» — Το νερό είναι κρύο».

### 36. SLOP — e1-l04 and the «Коротко» give the same advice in two wordings on one screen

«Учи слово сразу с артиклем: от рода зависят и артикль, и окончания во всех падежах» (`questions.ts`) and, 11 lines lower, «Учи слово сразу с артиклем: по нему видно род, а от рода зависят все формы» (e1-l04). Keep the lesson's; in the «Коротко» replace it by the hint of finding 12.

### 37. TEACHING — «Коротко» of «Винительный»: «Окончание меняется только у мужского рода» against the feminine -ος

`questions.ts`, `acc`, second rule title. e4-l16 teaches την είσοδο, τις εισόδους, and the course's own place names do it daily (στην Κύπρο, στη Λεμεσό, στην Πάφο).
Fix: title «Окончание меняется у слов на -ς»; add a fourth line: «Женские на -ος — как мужские: η Κύπρος → την Κύπρο, η είσοδος → την είσοδο». Add a rule «Где нужен винительный»: «после глагола (кого? что?): Βλέπω τον φίλο · после всех предлогов: από τον φίλο, με τη Μαρία · время без предлога: τη Δευτέρα, τον Ιούλιο · Με λένε Νίκο».

### 38. TEACHING — table heads that are empty

Tables with a blank or missing head, read on a phone as a list of unrelated cells: e5-l11 (`["", "", ""]`), e5-l17 second table, e5-l18, e2-l13 (`["", "", "Пример"]`), e3-l06 pronoun table first cell. Fix: e5-l11 `["Слово", "Значение", "Пример"]`; e5-l17 `["Когда", "По-русски"]`; e5-l18 `["Число", "По-русски"]`; e2-l13 `["Где", "По-русски", "Пример"]`. e4-l07, second table: the row labels «кто? что? / кого? что?» come twice with nothing to tell κανένας from κάποιος at a glance; label them «никто: кто? / никто: кого? / кто-то: кто? / кто-то: кого?».

### 39. SLOP — the drill makes forms a teacher would not ask for (outside the tab, same file family)

`src/grammar/nouns.ts` gives genitive plurals των φουστών, των μπιρών, των ντοματών, των πατατών, των σαλατών, των τσαντών, των καρτών. They are correct and almost never said; a drill that asks for them trains the stress shift on words where Greeks avoid the form. Not part of this audit's scope; noted because «Коротко» and the drill share the page. Suggest «-» for these as for μητέρα.

### 40. MISSING — small things looked for and not found (the lessons use them)

| Page | Missing | Where it could go |
|---|---|---|
| Прилагательные | adverbs from adjectives (καλά, γρήγορα, ωραία, σιγά): used from section 1, only «Наречия тоже: πιο γρήγορα» in e3-l17 | e3-l17, in that paragraph: «Наречие — форма на -α: καλός → καλά, γρήγορος → γρήγορα, ωραίος → ωραία» |
| Местоимения | μόνος μου («Μόνη της, με τη γάτα της» in the section 5 test) | section 6 |
| Вопросы… | και, αλλά, ή, επειδή, γι' αυτό, όμως, όταν, αν, ότι, που as one list | «Коротко» (4.1) |
| Числа | μισός / μισή / μισό (μισό κιλό, μισή ώρα, και μισή) as one word | e2-l07, append: «μισός, μισή, μισό — «пол-»: μισό κιλό, μισή ώρα» if η ώρα is known there (it is: e2-l01) |
| Глагол + να | the verbs that take να (θέλω, μπορώ, πρέπει, μου αρέσει, προτιμώ, προσπαθώ, χρειάζεται) and να μην | «Коротко» (4.1); the sentence exists in e4-l17 «Четыре маленьких слова» |

Not taught yet, correctly absent (sections 6–8): the perfective stem after να and θα, the imperfect as a tense, the imperative of ordinary verbs, the passive present beyond the two types, για να, πριν να, relative clauses with prepositions, the comparative of adverbs, conditionals about one future event.

## 4. Structural suggestions for the tab

Ordered by value for cost.

**4.1 A hand-written «Коротко» on every page — do it.**
Today five pages have one because they have a drill. Decouple it: a file `src/grammar/summaries.ts` with `{ [topicId]: { title, blocks }[] }`; `RefTopicView` shows the summary if there is one, else the drill rules. Cost: about 30 lines of code and 13 short texts (findings 1, 15, 20, 24, 37 are five of them; the rest are one table and two or three lines each). Benefit: the largest of all. Every page answers its question on the first screen; the summary is not shown in lessons, so it is free of «only words taught by that lesson» and of positional risk; it is where later knowledge joins earlier (μου άρεσε on «Нравится», του καλού on «Прилагательные»). Cost in upkeep: one more thing for an epoch to update; put it in the `/epoch` checklist and in rule 5.1. It bends the owner's rule «the tab is not edited by hand»; the five existing «Коротко» already do, and they are the best-read part of their pages.

**4.2 Block tags for `also` pages — do it.**
`also` shows the whole step. Let a block carry `on?: GrammarTopicId[]`; on an `also` page, if any block of the step is tagged for that page, show only those. Cost: one optional field in `RuleBlock`, a filter in `Rules`, one validator check (a tag must be in the step's `also`), tagging 17 steps. Benefit: removes most of the 519 «Ещё по теме» lines; «Будущее» and «Повелительное» shrink from 60 lines to 25, «Вопросы…» from 149 to about 90; lets e5-l07 give «μου άρεσε» to «Нравится» and e4-l17 give «να — после θέλω, μπορώ…» to «Глагол + να» without flooding them. The same field can serve the primary page in reverse (`on: ["time"]` on the εδώ και blocks of e4-l01 hides them on «Существительные»): decide whether you want that; I would.

**4.3 `aside` on tables and examples — do it.**
Type and filter only. Needed for the months table on «Нравится…» (e3-l07), the body table and the appointment example of e3-l18, the recognition table of e4-l17 on «Настоящее время».

**4.4 `pin: true` on a summary step — do it if 4.1 is not done; cheap either way.**
A pinned step is shown first among «Из уроков». Three steps: e4-l16 on «Существительные», e4-l17 on «Настоящее время», e5-l13 on «Местоимения»; and e3-l06 on «Предлоги» if its preposition blocks are moved to the top of the step. Cost: one field, a stable sort. Benefit: the page opens with its table.

**4.5 A list of rule titles at the top of pages with five or more rules — do it.**
Anchors to the panels. «Прошедшее» has 9 rules and 250 lines; «как образовать аорист от -άω» is the fifth title, and nobody scrolls five screens on a phone to learn that. Cost: 15 lines.

**4.6 Validator warnings — do it.**
(a) the same `p` text or the same table rows in two steps of one topic page; (b) an `also` step longer than 8 blocks with no tags (after 4.2); (c) a table with an empty head; (d) the final-ν list and the case names in `questions.ts` equal to the canonical strings. Cost: 40 lines. Benefit: stops the repetition coming back with section 6.

**4.7 Collapsing each lesson rule to its title and first table — not now.**
It would cut the scroll, and it hides the mistake blocks, which are the best part of the rules. Try 4.1 and 4.5 first.

**Would not do:**
- Automatic de-duplication by text similarity: fragile, and the repeats differ in wording, not in letters.
- Hiding rules of lessons not yet done: a reference is read ahead; the label «урок ещё не пройден» is enough.
- Rewriting the tab as a hand-made grammar detached from the lessons: it doubles the maintenance and loses the link to the lesson, which is the tab's real strength.
- Re-filing steps to fix order (e4-l01 off «Существительные», e3-l06 split by topic): `topic` is one value and the steps are mixed by design; tags (4.2) solve it without loss.
- Splitting «Вопросы, отрицание, союзы» now: do it with section 6, as the first review said, when για να, πριν, μόλις, επειδή arrive.

## 5. Rules to add to `docs/LESSON_PROMPT.md`, «The grammar tab»

Not restating rules 1–11 there.

12. **Every topic page has a «Коротко», and an epoch that adds a rule to a page updates it in the same change.** One screen: one table and at most four lines. It answers the question the page is opened with and may use any taught vocabulary.
13. **The first block of a grammar step is the rule or the table.** No openers in the lesson's voice: «Ты уже знаешь…», «Соберём их вместе», «Эти формы нужны в каждом рассказе», «Вот глаголы, из которых…».
14. **Do not retell a rule the page already has: cite it.** «Окончания и ударение — как у аористов на -σα», «по правилу трёх слогов», «ν — по правилу артикля». A law is stated once, in the first step that needs it (the stress law in e1-l01, the aorist endings in e5-l01).
15. **For every new rule ask «what does Russian do here?»** and, where it differs, say it in one sentence with the Russian next to the Greek: cases after prepositions, the article, «у меня / мне» against έχω / είμαι / χρειάζομαι, plural after 21, «через», «свой». Write «как в русском» only after checking a counter-case.
16. **One «Типичная ошибка» block per step, at most two errors, and never a new rule inside it.** If the correction needs a rule, the rule gets its own block above.
17. **A workaround for an untaught form is written once per topic page**, in the first rule that needs it; later rules of that page say «те же формы, что после μπορώ να». It names what to say instead, in one sentence.
18. **«Иногда», «обычно», «часто», «немного иначе» are followed at once by the list or the condition**; if you cannot give it, cut the word and the claim.
19. **A table has a filled head, one meaning per column and rows of one kind.** No column that repeats one sentence; no table inside which rules and word lists alternate.
20. **Every `ex` shows the rule of its step.** A useful phrase that does not is a dialogue line or an `aside`.
21. **A verb's paradigm in a step of another topic is an `aside` as soon as the tense page has it**; check this when a summary step («все глаголы», «все типы») is written.
22. **Tag the blocks of an `also` step** (once block tags exist): the second page shows the tagged blocks only, so tag exactly what that page lacks.
23. **Wishes and fixed formulas are collected**: each new one is added to the table on «Этикет и готовые фразы», not left in an `aside` of the lesson that met it.
24. **A summary step replaces reading the earlier ones**: it carries the full table (all classes, all cases taught), and after writing it the earlier steps of the page are trimmed of what it now says better.
25. **The drill strings in `questions.ts`, `nouns.ts`, `sentences.ts` (feedback shown after an answer) follow the page's rules word for word**: same lists, same case names; a change to a rule is searched for in these files in the same change.

## What was applied

Applied in December 2026 by a second agent (teacher and editor), after the code for 4.1–4.5 was written: `aside` on any block, `on: [topic…]` on a block, `pin: true` on a step, `src/grammar/summaries.ts`, the list of rule titles on long pages. Every finding was checked against the current files and the other lessons, and every Greek form of the new texts was checked again. The edits were made by scripts that address a step by its title and a block by its number, from backups, so they can be rerun. Lessons, steps, exercises and the `topic` of every grammar step are unchanged (checked: everything outside the 64 grammar steps is byte-identical).

Result: **30 applied, 9 adapted, 1 skipped.**

### By finding

| # | Decision | What was done |
|---|---|---|
| 1 | adapted | The rule «Когда артикль нужен, а когда нет» and the table of all article forms are the «Коротко» of «Род и артикль» in `summaries.ts`, not drill rules: two rules, one table each (the forms table starts with a row of endings; «есть / нет» is one table with a first column). «Η ζάχαρη είναι στο τραπέζι» was replaced by «Τα φρούτα είναι ακριβά»: sugar on the table is a definite thing, not «вещь вообще». `also: ["articles"]` dropped from e1-l03 and e1-l09 |
| 2 | applied | e1-l01, with translations of the two examples. Cited as «по правилу трёх слогов» in e2-l03 and in the accusative drill rule |
| 3 | adapted | «пять разных падежей» became «разные падежи»: the four examples show three cases. e3-l06: the preposition blocks moved to the top, the step pinned and retitled «Простые предлоги: σε, από, με, για, χωρίς, μέχρι; για μένα, με εσάς; на чём едешь: με το λεωφορείο»; its two «Типичная ошибка» blocks merged into one, the μαζί sentence became a rule block. `also: ["prepositions"]` dropped from e1-l05 and e1-l06. e2-l13 as proposed |
| 4 | applied | e3-l08 (three paragraphs and the table row; the examples of the first paragraph now match the table), e3-l13. e1-l18 keeps the one full statement of the limit |
| 5 | applied | e4-l12; the test sentence got a second counter-example for όταν («когда идёт дождь, я дома») |
| 6 | applied | e5-l11, e1-l12, e4-l12. «Εμένα με είδε, εσένα όχι» was replaced by «Όχι εγώ, ο Νίκος»: the full forms come two lessons after e5-l11 |
| 7 | applied | `questions.ts` (plural rule and three rows) and the «Коротко» of «Существительные» |
| 8 | applied | e4-l16 |
| 9 | applied | `GEN_RULE.f` and the τη / την feedback |
| 10 | applied | `questions.ts` topic `sent` and `WHOSE` in `sentences.ts`: «чей? чего? — владелец или целое, после слова» |
| 11 | applied | e3-l02 |
| 12 | applied | -ές in e1-l04, in the drill rule and in the «Коротко»; the hint about -ς and -η / -ι |
| 13 | applied | e3-l18 «Наоборот…»; e5-l07 got `also: ["likes"]` with the one block «μου αρέσει → μου άρεσε» tagged; both are also in the «Коротко» of «Нравится…» |
| 14 | adapted | e5-l13: the column «кто?» added (the table now has five columns); one «Типичная ошибка» block with two errors, at the end; the μαζί / δίπλα sentence is a rule block of its own, not part of the mistake (rule 16); «για εγώ» stays in e3-l06 only. e3-l12: the Cyprus note cut to «это диалект; на экзамене так не пиши». e5-l13 pinned |
| 15 | adapted | Two tables in the «Коротко» of «Настоящее время» (three types on -ω with είμαι; the two -μαι types) instead of one of six columns. The drill rule keeps its three-column table (the drill asks no verb of the type μπορώ) with the type names of rule 7 and a line for έρχομαι, which it does ask |
| 16 | applied | e2-l03, e4-l17 |
| 17 | adapted | e2-l12: the two singular rows became one («ψηλός, νέος») and the row «ед. ч.: кого?» was added, so the table has four rows of one shape. «-ιά / -ια» and e1-l17 as proposed |
| 18 | adapted | The forms are already in lesson texts («της αρχαίας Ελλάδας» in section 5, «των μεγάλων παιδιών» and «του Αγίου Λαζάρου» in section 3), so the «Коротко» of «Прилагательные» has the rows «чей? чего?» of καλός and one line. A step of its own waits for section 6 |
| 19 | applied | e4-l16 pinned and reworded, «των σκαλών (редко)» added; e4-l01 and e4-l03 tagged (see below) |
| 20 | applied | `questions.ts` `gen` (the repeated `ex` removed, the Russian trap, the head, the case names, a row for -ση / -ξη) and a table «Русский родительный — не всегда греческий» in the «Коротко»; e4-l16 shows three tables and two paragraphs on «Родительный падеж» |
| 21 | adapted | The alphabetical list is the second rule of the «Коротко» of «Прошедшее время», not a block of e5-l16: it is found first, and it is not bound to the words of one lesson. ζω → έζησα added. e5-l11 keeps `also: ["past"]`, but «Прошедшее» now gets only its aorist table and the note on βάζω / αφήνω (6 lines instead of 21) |
| 22 | applied | e5-l02, e5-l03, e5-l06, e5-l07, e5-l08, e5-l16 |
| 23 | applied | e2-l06: one table with every ten from 20 (realigned, not three rows with empty cells); e1-l11; e2-l07 table; the plural of products is an aside |
| 24 | applied | The «Коротко» of «Время и календарь» with the row «сколько раз»; μπορώ and κάθε in e2-l01 are asides |
| 25 | adapted | The table of wishes is the second rule of the «Коротко» of «Этикет», not a block of e4-l03: there it can also hold the later ones (Καλό Πάσχα, Χάρηκα, Καλή εβδομάδα, Καλό Σαββατοκύριακο). e4-l03: the sentence about the characters cut. e1-l01: the line on «;» and «·» |
| 26 | applied | e1-l01, with ð in the transcriptions as in the table of letters; the two lesson instructions are asides |
| 27 | applied | e5-l13; the block is also shown on «Вопросы…» (`also: ["syntax"]`, tagged) |
| 28 | applied | e1-l17, and in the «Коротко» of «Местоимения» |
| 29 | applied | All nine asides and all five splits. One more: the paradigm of λέγομαι in e4-l03 |
| 30 | adapted | e3-l18: the body table is now «Слово / По-русски / Много» and an aside (words, not a rule); the appointment example is an aside |
| 31 | applied | e4-l02, e5-l08, e4-l13 |
| 32 | applied | e3-l11 |
| 33 | applied | The two hints in `reference.ts`; e4-l17 tagged for «Повелительное» (3 blocks) and «Будущее» (2 blocks) |
| 34 | applied | e3-l12 |
| 35 | applied | e3-l07 |
| 36 | applied | The «Коротко» has the hint instead; the drill rule keeps the advice in the lesson's wording (the drill's page has no lesson rule under it) |
| 37 | applied | `questions.ts` `acc` and the «Коротко» of «Винительный падеж» («Где нужен винительный» is a table there) |
| 38 | applied | The five named heads, the row labels of e4-l07, and every other empty head cell of a grammar step: 54 tables in all, so the validator warning is gone |
| 39 | skipped | Putting «-» for των φουστών, των μπιρών… in `nouns.ts` removes seven questions, and question ids are progress keys. Waits for the owner |
| 40 | applied | Adverbs in e3-l17 («καλός → καλά, ωραίος → ωραία»; γρήγορος is not a taught adjective there); μισός in e2-l07; the list of conjunctions and the verbs that take να are in the «Коротко» of their pages. μόνος μου waits for section 6 |

### «Коротко» written (`src/grammar/summaries.ts`, 18 topics, 31 rules)

| Topic | Rules |
|---|---|
| Алфавит и произношение | Что читается не так, как пишется |
| Род и артикль | Род видно по артиклю и окончанию · Когда артикль нужен, а когда нет |
| Существительные | Множественное число: οι для м. и ж. рода, τα для среднего · Он и она; обращение |
| Винительный падеж | Где нужен винительный · Окончание меняется у слов на -ς |
| Родительный падеж | Отвечает на вопрос «чей? чего?» · Русский родительный — не всегда греческий |
| Предлоги | После любого предлога — винительный · Где? когда? — наречие + σε или από |
| Прилагательные и сравнение | Прилагательное повторяет род, число и падеж существительного · Сравнение: πιο … από |
| Местоимения | Я, меня, мне, мой: четыре ряда · Этот, тот, весь, кто-то, никто |
| Нравится, болит, есть, холодно | Мне нравится, у меня болит, есть, холодно · Наоборот: по-русски «у меня, мне», по-гречески «я» |
| Настоящее время | Глаголы на -ω: три типа и είμαι · Глаголы на -μαι |
| Глагол + να | να + глагол там, где по-русски инфинитив |
| Будущее время | θα + настоящее время — «буду делать» |
| Повелительное наклонение | Готовые формы и запрет с μην |
| Прошедшее время: аорист | Аорист: что сделал — как один факт · Неправильные аористы по алфавиту |
| Вопросы, отрицание, союзы | Вопрос и три «не» · Союзы |
| Числа и количество | Числа от 1 до 1000 · Количество: без родительного падежа |
| Время и календарь: когда? | Когда? — без предлога, кроме часа и числа |
| Этикет и готовые фразы | Ты или вы · Что говорят, когда… |

On the five pages with a drill the summary replaces the drill's rules; the drill's own rules (shown on the drill's page) were corrected in the same change and say the same things.

### Tags, pins, asides

- **Pinned (4):** e3-l06, e4-l16, e4-l17, e5-l13.
- **`also` (17 → 15 steps):** dropped from e1-l03, e1-l05, e1-l06, e1-l09; added to e5-l07 (`likes`) and e5-l13 (`syntax`).
- **Blocks tagged with `on` (51)** in 15 steps: e1-l07, e2-l18, e3-l07, e4-l01, e4-l02, e4-l03, e4-l07, e4-l13, e4-l16, e4-l17, e5-l07, e5-l08, e5-l11, e5-l13, e5-l17. Blocks that left their own page: εδώ και and Πόσο καιρό (e4-l01, now on «Время»); the seasons and the rule of months (e3-l07, «Время»); «вы», Χρόνια πολλά (e4-l03, «Этикет»); υπάρχει / έχει (e4-l07, «Нравится…»); Μου αρέσει να (e4-l02, «Нравится…» and «Глагол + να»); the recognition table of past and future and the exam commands (e4-l17, «Будущее» and «Повелительное»); the aorists of βάζω, στέλνω, αφήνω (e5-l11, «Прошедшее»); Καλώς ήρθες (e2-l18, «Этикет»).
- **Asides: 55 → 79** (24 more, three of them a table or an example: the months table of e3-l07, the body table and the appointment example of e3-l18).
- **Page text:** 1 684 lines before, 1 621 after, of which 391 are the new summaries (62 before, the drill rules of five pages); the lesson rules under them went from 1 622 lines to 1 230, and «Ещё по теме» from 465 lines to 141.

### Rules added to `docs/LESSON_PROMPT.md`

Rules 12–24 of section 5, as rules 12–24 there (12 reworded for `summaries.ts`, 22 for the `on` field, 23 for the table in the «Коротко» of «Этикет», 24 mentions `pin`). The audit's rule 25 (drill strings) was merged into the existing rule 10, which was no longer true («shown as «Коротко» at the top of five pages»); the new rule 25 is about the alphabetical list of irregular aorists. A bullet on `aside`, `on` and `pin` was added. The header comment of `src/grammar/reference.ts` now says that the summaries are the one hand-written part.

### Waiting for the owner

- **Finding 39:** the seven rare genitive plurals in the noun drill (των φουστών, των μπιρών, των ντοματών, των πατατών, των σαλατών, των τσαντών, των καρτών). Removing them deletes questions, which are progress keys.
- **e3-l06 in the lesson:** the grammar step now opens with the simple prepositions and comes to the bus after them, and its title changed. Read it once in the lesson player.
- **Width on a phone:** the pronoun table of e5-l13 and two summary tables («Местоимения», «Настоящее время») have five columns. They scroll sideways like the six-column table of e4-l17; not looked at in a browser (build and smoke were not run).
- **`CLAUDE.md`** («The tabs follow the lessons… Neither is edited by hand») and its open item «Grammar tab, from its review» are out of date: the summaries are hand-written, and the simple prepositions, the full pronouns and the genitive classes now have rules. Not edited here.
- **`src/grammar/verbs.ts`** (`VERB_RULES`, feedback of the verb drill) still says «Группа A», «Неправильный глагол»: outside the files of this change.
- **Validator, 4.6:** (c) is written (empty head cells). (a) repeated paragraphs on one page, (b) a long untagged `also` step and (d) the canonical strings of the drill are not.

### Waiting for section 6

- The genitive of adjectives as a step of its own (finding 18); then the line in the «Коротко» of «Прилагательные» is rewritten.
- μόνος μου (finding 40).
- Splitting «Вопросы, отрицание, союзы» when για να, πριν, μόλις arrive.
- The «Коротко» of «Глагол + να», «Будущее время», «Повелительное наклонение» and «Прошедшее время» each end with a sentence about what comes later; rewrite them when the forms are taught (rule 3 of LESSON_PROMPT).
