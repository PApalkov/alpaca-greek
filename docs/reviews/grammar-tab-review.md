# Grammar tab review (topics collected from the lessons of sections 1–5)

Reviewer: independent, acting as a teacher of Modern Greek to Russian speakers and an Ελληνομάθεια A1–A2 examiner.
Scope: all 64 `grammar` steps of `src/program/epoch1.ts … epoch5.ts` read per topic in course order, as `RefTopicView` shows them, plus the «Из тренажёра» rules of the five drill topics (`src/grammar/questions.ts`), the topic list (`src/grammar/reference.ts`) and the authoring rules in `docs/LESSON_PROMPT.md`. Nothing in the repo was changed except this file.

Confidence labels: **sure** = I would mark it in an exam script without checking; **suspect** = check against a grammar (Holton–Mackridge–Philippaki, the school Γραμματική) before changing.

## Verdict

The idea works: 58 of the 64 rules sit where a learner would look first, and the Greek in the tables is clean (I found one wrong example and no wrong paradigm form in about 600 forms). The tab is not yet a reference, for four reasons:

1. **A rule has one home, but about ten rules teach two things.** The second thing becomes unfindable: `σε + артикль` is only on «Настоящее время», `δεν` is not on «Вопросы, отрицание, союзы», `μην` is not on «Повелительное наклонение», `μου αρέσει να` is not on «Мне нравится», the weather is under «Числа».
2. **Six statements are wrong or over-general** when read as reference rules («всегда», «только», «остальные не меняются»), three of them in the hand-written «Из тренажёра» rules.
3. **The rules still talk like lessons**: «вчера», «из урока 11», «через два урока», «в разделе 6 будет», plus vocabulary notes (τα χρήματα, όμορφος, οι διακοπές) inside grammar pages.
4. **Three topics are drawers**: `speech` (4 unrelated rules), `numbers` (numbers + clock + calendar + weather + quantities + frequency adverbs), `overview` (one nine-row table from section 1).

Counts: **6 Critical, 14 Major, 16 Minor.**

---

## Critical (wrong Greek or wrong rule)

### C1. e1-l01 «24 буквы»: the example for Η η contains no η (sure)
Quote: `["Η η", "и", "μένει"]`. The word μένει is μ-έ-ν-ε-ι; its [i] is the digraph ει. The first table of the whole reference illustrates a letter with a word that does not have it.
Fix: `["Η η", "и", "η, μέρα"]` (or `Ελένη`, `ζάχαρη`, which are in the course).

### C2. e4-l16 «Все типы существительных»: «Слова на -μα всегда среднего рода» (sure)
Quote: «Слова на -μα всегда среднего рода и во множественном числе получают -τα».
False as written: η μαμά (taught on the same topic page, e1-l08: «η μαμά σου»), η κρέμα, η λίμα. A learner applying it produces το μαμά / τα μαμάτα.
Fix: «Слова на безударное -μα с мн. ч. на -ματα — среднего рода: το δέμα — τα δέματα … (η μαμά, η κρέμα — женские и сюда не относятся)».

### C3. e1-l11 «Числа и возраст»: «Остальные числа не меняются» (sure)
Quote: «1, 3 и 4 меняются по роду: τρεις αδερφές, τρία παιδιά; τέσσερις φίλοι, τέσσερα βιβλία. Остальные числа не меняются».
Contradicted by the rule's own table («13 δεκατρία (δεκατρείς)», «14 δεκατέσσερα (δεκατέσσερις)»), by 21, 23, 24, 31… (είκοσι μία μέρες, e4-l13: «στις είκοσι μία»), by the hundreds (διακόσιοι, διακόσιες, διακόσια; e2-l06 only hints: «Сотни с ευρώ — на -α») and by χίλιοι / χίλιες / χίλια. Nowhere on the «Числа» page is the gender of hundreds stated, although the checker already handles `-κόσια`.
Fix (e1-l11): «1, 3 и 4 меняются по роду — и сами, и внутри составных чисел: δεκατρείς μέρες, είκοσι μία ώρες. Остальные числа до 199 не меняются». Fix (e2-l06, append): «Сотни 200–900 и χίλια — прилагательные: διακόσιοι άνθρωποι, διακόσιες μέρες, διακόσια ευρώ; χίλιοι, χίλιες, χίλια. При счёте и с ευρώ — форма на -α».

### C4. e4-l11 and e4-l12: «только вопрос» / «внутри предложения — всегда …» rules that ban indirect questions (sure)
Quotes:
- e4-l11: «Ποιος — только вопрос («кто? какой?»). Внутри предложения — всегда που».
- e4-l12: «по-русски «что» одно, а по-гречески внутри предложения ότι, не τι. И Πότε βρέχει, μένω σπίτι: πότε — только вопрос, «когда» внутри предложения — όταν».
- e4-l12: «όταν — «когда» внутри предложения (вопрос «когда?» — это πότε;)».

Inside a sentence the question words stay in indirect questions: Δεν ξέρω **τι** θέλει. Ξέρεις **πότε** έρχεται; Δεν ξέρω **ποιος** είναι. Ρώτησα **πού** είναι η τράπεζα. The course itself uses this: e5 «…ξέρεις τι έδωσε στη Μαρία;», «…ξέρεις τι μου είπε ο γιος μου;». A learner following the rule writes \*Δεν ξέρω ότι θέλει (for «не знаю, что он хочет») and \*Δεν ξέρω όταν έρχεται, both real A2 exam errors.
Fix: replace «внутри предложения» by the real test. e4-l12: «τι, πότε, πού, ποιος остаются, когда внутри фразы спрятан вопрос: Δεν ξέρω τι θέλει (= «что он хочет?»), Ξέρεις πότε έρχεται; Союз ότι — когда вопроса нет: Ξέρω ότι έρχεται. όταν — «в то время, когда»: Όταν βρέχει, μένω σπίτι». e4-l11: «Ποιος — вопрос, прямой или косвенный (Δεν ξέρω ποιος είναι). «Который» после существительного — всегда που».

### C5. «Из тренажёра» → Родительный падеж: three over-general statements (sure)
- «Если два существительных стоят рядом, второе — в родительном падеже. Порядок как в русском». Contradicts e2-l07 «Кило, бутылка, пачка»: «В греческом нет «кило чего»: … без родительного падежа: ένα κιλό ντομάτες», and appositions (ο φίλος μου ο Νίκος, η οδός Ερμού is the opposite case). Fix: «Владелец или целое стоит после слова в родительном падеже, как в русском: το όνομα της γυναίκας. Но количество — без родительного: ένα κιλό ντομάτες».
- «ж. -α, -η | на конце: των γυναικών, των αδερφών». Not all feminines move the stress: των μητέρων, των εικόνων, των ελπίδων, των εφημερίδων. e3-l02 says it correctly («у многих женских на -α»). Fix: «ж. -α, -η | часто на конце: των γυναικών, των αδερφών, των ωρών; но των μητέρων, των εφημερίδων».
- «м. -ας | на 2-м слоге с конца: των πατέρων, των γειτόνων». Wrong for the two-syllable -ας nouns the course teaches: ο μήνας → των μηνών (e4-l16 has ο μήνας in its table; e4-l01 «έξι μήνες»), ο άντρας → των αντρών. Fix: «м. -ας: длинные — на 2-м слоге с конца (των πατέρων, των γειτόνων), двусложные — на конце (των μηνών, των αντρών)».

### C6. e2-l02 «Дни недели и как часто»: «ποτέ — только вместе с δεν» (sure)
Quote: «ποτέ — только вместе с δεν, как русское «никогда не»», and in the table «ποτέ | никогда (с δεν)».
Later rules correct it without saying so: e5-l11 «ποτέ в вопросе без δεν — «когда-нибудь»: Τον είδες ποτέ;», e4-l07 «Без δεν эти слова значат «никто, ничего» только в коротком ответе» (— Ποτέ!). Read as reference, the two pages contradict each other.
Fix: «В предложении с глаголом ποτέ («никогда») требует δεν: Δεν πίνω ποτέ κρασί. Один, в коротком ответе, — без δεν: — Ποτέ! (В вопросе ποτέ значит «когда-нибудь» — см. «Отрицание».)»

---

## Major (misplaced rule, confusing page, contradiction)

### M1. One home is not enough: add a second home (`also`) for about ten rules
Steps cannot be split (progress is positional), so the mechanism has to be in the data: keep `topic` as the primary page and add an optional `also?: GrammarTopicId[]` to the grammar step (`src/program/types.ts`, `topicRules` in `src/grammar/reference.ts`, the validator). On an `also` page show the rule after the primary ones, collapsed or as a one-line link «См. также: «Глаголы группы A и σε + артикль» — раздел 1 · урок 6». Without it the following are unfindable:

| Rule | Primary | Also | What is lost today |
|---|---|---|---|
| e1-l03 «είμαι — быть» | present | articles | «τη или την: ν пишем перед гласной и перед κ, π, τ, μπ, ντ, γκ, τσ, τζ, ξ, ψ»; «Страна — с артиклем». The final-ν rule is not on «Род и артикль» at all |
| e1-l06 «Глаголы группы A и σε + артикль» | present | prepositions | «σε + артикль пишется одним словом: στο κέντρο, στη Λάρνακα…». «Предлоги» starts with «σε сливается с артиклем, как всегда» (e2-l13), referring to a rule that is on another page |
| e1-l07 «Глаголы группы B и отрицание δεν» | present | syntax | «δεν ставится прямо перед глаголом». The page called «Вопросы, отрицание, союзы» has no δεν rule until e5-l11 |
| e1-l09 «Артикль в винительном: кого? что?» | accusative | articles | the only lesson table of all article forms (ο/η/το/οι/τα, τον/τη(ν)/το/τους/τις/τα) |
| e3-l07 «Погода, времена года, месяцы» | see M4 | numbers/time | weather is filed under «Числа» |
| e4-l01 «Профессии, ως и εδώ και» | nouns (see M3) | time | «εδώ και + срок» |
| e4-l02 «Μου αρέσει να…, παίζω и глаголы на -ώ» | present | likes, na | «Μου αρέσει να + глагол», «Перед να всегда αρέσει (не αρέσουν)» are missing from «Мне нравится» and from «Глагол + να» |
| e4-l03 «Обращение и вежливое «вы»» | nouns | speech | the whole ты / вы table (Πώς σας λένε; Τι κάνετε; …), which continues e1-l02 «Ты или вы» |
| e4-l07 «Υπάρχει, κάποιος, κανένας, κάτι, τίποτα» | pronouns | likes (renamed, M4), syntax | υπάρχει / έχει «есть, имеется»; double negation |
| e4-l17 «Настоящее время: все глаголы» | present | imperative, syntax | «μην + настоящее время во 2-м лице — правило «не делай так»: Μην αργείς!» is the only prohibition rule and is not on «Повелительное наклонение»; «Θέλω να μην αργώ» is the only δεν/μην rule |
| e5-l11 «Отрицание в прошедшем…» | syntax | past | «βάζω → έβαλα, στέλνω → έστειλα, αφήνω → άφησα» are irregular aorists missing from «Прошедшее время» |

### M2. e5-l18 «Как рассказывают историю» is in `speech`; it is a numbers rule
Its table is «χίλια χρόνια, τρεις χιλιάδες χρόνια, δέκα χιλιάδες, εκατό χιλιάδες, ένα εκατομμύριο, τέσσερα εκατομμύρια», its rule is «χιλιάδες — женского рода … εκατομμύριο — среднего», plus centuries («τον 9ο αιώνα»). A learner who needs «миллион» opens «Числа».
Fix: `topic: "numbers"`; title → «Тысячи, миллионы, века».

### M3. e4-l01 «Профессии, ως и εδώ και» is in `speech`; it is a nouns rule
The table is masculine–feminine pairs (ο πωλητής — η πωλήτρια, ο γιατρός — η γιατρός) and the rule is word formation («-ος → -α», «-τής → -τρια», «слово одно, меняется только артикль») plus the irregular plural «ένας χρόνος, δύο χρόνια». That is «Существительные».
Fix: `topic: "nouns"`, `also: ["time"]` (or `numbers`) for εδώ και; title → «Профессии: он и она; ως; εδώ και».

### M4. The weather has no page; `likes` is the natural one if it is widened
e3-l07 «Погода, времена года, месяцы» (`numbers`): «Κάνει κρύο. Έχει ήλιο. Βρέχει. Φυσάει.» and «Ответ — безличные формы, только третье лицо». Nobody looks for «холодно» under «Числа, время, календарь» (its hint does not mention weather). Related orphans: e4-l07 «υπάρχει — «есть, имеется»… говорят с έχει», e2-l13 ««Есть» о месте — έχει», e5-l08 «Безличное έχει … είχε», e4-l06 «χιονίζει … только эта форма, без подлежащего» (a stray line on the pronouns page).
For a Russian speaker these are one family with «мне нравится» and «у меня болит»: sentences that Russian builds without «я» as the subject.
Fix: rename `likes` to «Нравится, болит, есть, холодно» (hint: `μου αρέσει, με πονάει, έχει / υπάρχει, κάνει κρύο, βρέχει`); e3-l07 → `likes` with `also` the calendar page (its month table is fully repeated, and better, in e4-l13); e4-l07 `also: ["likes"]`. Alternative if the owner prefers a clean «нравится» page: a new topic `impersonal` «Безличные обороты: есть, холодно, идёт дождь».

### M5. `numbers` is a drawer of nine rules: split numbers from time
Now: numbers and age (e1-l11), clock (e2-l01), weekdays and frequency adverbs (e2-l02), numbers to 1000 and prices (e2-l06), quantities (e2-l07), weather/seasons/months (e3-l07), ordinals and dates (e4-l13), years and order of events (e5-l17). «Когда?» is a different question from «сколько?», and time expressions are a fixed A1–A2 exam area (τη Δευτέρα, τον Ιούλιο, στις πέντε, το 2016, πριν από, σε μία ώρα, εδώ και).
Fix: `numbers` «Числа и количество» (hint: `числа, цены, кило и бутылка, первый — второй, тысячи`): e1-l11, e2-l06, e2-l07, e5-l18. New `time` «Время и календарь: когда?» (hint: `στις πέντε, τη Δευτέρα, τον Ιούλιο, το 2016, πριν από, εδώ και`): e2-l01, e2-l02, e4-l13 (`also: numbers` for the ordinals), e5-l17 (`also: numbers` for reading years); `also` from e3-l07, e4-l01, e5-l08 («Когда это было»: χθες, πέρσι, πριν από).

### M6. `speech` «Речевые обороты» is a drawer and the title says nothing
Four rules: ты / вы (e1-l02), inviting (e2-l17), professions (e4-l01), history and big numbers (e5-l18). After M2 and M3 two remain, both about polite formulas.
Fix: rename to «Этикет и готовые фразы» (hint: `ты и вы, приветствия, приглашение, поздравления`); `also` from e4-l03 (вежливое «вы», Χρόνια πολλά) and e2-l18 (Καλώς ήρθες! — Καλώς σε βρήκα!).

### M7. `overview` «Обзоры — всё пройденное в одной таблице» promises what it does not have
It holds one rule, e1-l10 «Что ты уже знаешь»: nine rows covering lessons 1–9 of section 1 («группа A | Μένω, δουλεύω, θέλω, έχω»). After five sections the page reads as abandoned, and the title «Что ты уже знаешь» is false outside the lesson. The real overviews (e4-l16 «Все типы существительных», e4-l17 «Настоящее время: все глаголы») are correctly on their topic pages.
Fix: retitle the rule «Итог уроков 1–9 раздела 1» and hide `overview` from the tab (a topic flag `hidden: true`, the validator still accepts the id), or drop the topic and file e1-l10 under `present` at the cost of a weak rule there. For later epochs: a revision lesson's table goes to its real topic; `overview` is not used.

### M8. «Настоящее время»: the -ώ / -είς type is referred to before it exists on the page, and the verb types have four naming systems
- e4-l02 table head: «οδηγώ (как μπορώ)». The paradigm of μπορώ is not on this page: it is in e2-l01 «Который час и во сколько» (`numbers`: «μπορώ — «могу»: μπορώ, μπορείς, μπορεί, μπορούμε, μπορείτε, μπορούν») and e3-l08 (`na`: «Спрягается как μπορώ»).
- Names for the same things: e1-l06 / e1-l07 / e1-l10 / e3-l08 / e3-l16 / drill «группа A», «группа B»; e2-l03 «группа на -άμαι»; e4-l02 «глаголы на -ώ», «Как οδηγώ (-είς)», «Как προτιμώ (-άς)»; e4-l17 «Как γράφω», «Как ξεκινάω», «Как προσπαθώ», «Как έρχομαι»; e5-l07 «Глаголы с ударным окончанием»; topic hint «-ω, -άω, -ώ, -μαι». The -ώ/-είς type never gets a group name, so «группа B» silently means only -άω.
- Irregular and model paradigms are spread over nine pages: έχω (nouns, e1-l08), θέλω and τρώω (accusative, e1-l05, e1-l09), πάω (na, e1-l18), μπορώ (numbers, e2-l01), λέω and αργώ (na, e3-l08), ακούω (pronouns, e3-l11), ζω (speech, e4-l01), λέγομαι (nouns, e4-l03), χρειάζομαι and θυμάμαι (na, e3-l13), φοράω (adjectives, e3-l16), πουλάω (syntax, e4-l11).

Fix: (a) in e4-l02 change the head to «οδηγώ (-είς, как μπορώ, αργώ)»; (b) fix one naming in `LESSON_PROMPT.md` and in e4-l17, which is the summary rule: «тип γράφω (группа A)», «тип μιλάω (группа B, -άω)», «тип μπορώ (-ώ, -είς)», «тип έρχομαι», «тип κοιμάμαι»; (c) append to e4-l17 one table of the short verbs in full: λέω, τρώω, πάω, ακούω, ζω (six forms each; έχω and θέλω are regular and need only a mention). Today e4-l17 gives only «λέω — λες, λέει, λέμε, λέτε, λένε; так же τρώω, πάω, ακούω».

### M9. «Предлоги: место и путь» has no rule for the basic prepositions
The page has πάνω σε / κάτω από… (e2-l13), directions (e3-l03), transport με (e3-l06). What a learner looks up and does not find here: σε + article (e1-l06, `present`), από «из / от» (e1-l03), με / χωρίς (e1-l05, `accusative`: «με — с, χωρίς — без, обычно без артикля»), για (e2-l17, `speech`: «για + существительное без артикля — цель»), μέχρι (e2-l16, `future`), πριν από / μετά από (e5-l08, e5-l17), σε = «через» (e3-l06, e5-l17), ως (e4-l01). «All prepositions take the accusative» is stated only as «После всех — винительный падеж» about the six place words.
A second gap, used all over the course and never tabulated: the strong pronouns after prepositions — «για μένα», «από μένα», «σε εμάς», «με εσάς», «για εσένα», and «Εμένα μου αρέσει», «Εσένα;».
Fix: rename the topic «Предлоги» (hint: `σε, από, με, για, χωρίς, μέχρι · δίπλα, πάνω, απέναντι`); `also` from e1-l06 and e1-l05; append to e3-l06 (title → «με: на чём и с кем; все простые предлоги») a table «σε, από, με, για, χωρίς, μέχρι + винительный» and the row «после предлога — εμένα (μένα), εσένα (σένα), αυτόν, αυτή(ν), εμάς, εσάς, αυτούς: για μένα, με εσάς». The strong-pronoun table also belongs on «Местоимения» (append to e5-l13, whose two-series table is the natural place for a third column).

### M10. «Родительный падеж»: the singular rule has no -ης, -ές, -ση, feminine -ος
e3-l01: «Окончания: мужской -ος → -ου, -ας → -α; женский -α → -ας, -η → -ης; средний -ο → -ου, -ι → -ιού, -μα → -ματος». Missing although the course uses them: ο μαθητής / ο πελάτης / ο Γιάννης → του μαθητή, του πελάτη, του Γιάννη (only in the drill rule); ο καφές → του καφέ; η πρόσκληση → της πρόσκλησης; η Κύπρος → της Κύπρου (the title of e5-l18 is «Η ιστορία της Κύπρου»), της οδού; το λάθος → του λάθους; indefinite ενός, μιας (only in the drill rule).
Also e4-l16 «Все типы существительных» has columns «ед. ч. | мн. ч. | кого? что?» and no genitive, so no page shows a noun in all its forms.
Fix: add the rows to the e3-l01 table and endings line; add a «чей? (род.)» column to the three tables of e4-l16 (του ορόφου — των ορόφων, του μήνα — των μηνών, του πελάτη — των πελατών, του καφέ — των καφέδων, της σκάλας — των σκαλών (rare, may be left blank), της γιορτής — των γιορτών, της πρόσκλησης — των προσκλήσεων, της εισόδου — των εισόδων, του ταχυδρομείου — των ταχυδρομείων, του κουτιού — των κουτιών, του δέματος — των δεμάτων, του λάθους — των λαθών). I am sure of these forms; των σκαλών is correct but unusual, so omit it rather than teach it.

### M11. Lesson-relative references make no sense on a topic page
The page shows «Раздел 3 · урок 18» above each rule, so «урок 11» or «вчера» inside the text cannot be resolved. Quotes:
- e5-l02: «Правила те же, что вчера» («вчера» = the previous lesson).
- e3-l18 (`likes`): «местоимение-дополнение из урока 11».
- e5-l08: «μπόρεσα из прошлого урока».
- e5-l03: «такие аористы разберём в уроке 7»; e5-l07: «ζω → έζησα (урок 16)»; e5-l11: «Подробно — через два урока»; e5-l16: «Как назвать год, разберём в следующем уроке».
- e1-l16: «Мн. ч. вещей из урока: η κάρτα → οι κάρτες…»; e4-l02: «а дальше в разделе встретятся απαντώ и συναντώ».
- e5-l06: «Ещё восемь глаголов, без которых не рассказать ни об одном вечере».
- e2-l11: «Родительный падеж (чей?) будет в разделе 3»; e2-l07: «все формы — в разделе 4» (both already written, and on other pages).

Fix: name the rule or the topic instead of the lesson: «окончания и ударение — как у аористов на -σα», «короткое местоимение (με, σε, τον, την…)», «μπόρεσα — «смог» (один раз)», «см. «Родительный падеж»», «см. «Прилагательные»: πολύς». Forward references to unwritten sections («форма для разового действия — в разделе 6») are honest and can stay until that section exists; then they become «см. тему …».

### M12. Vocabulary and culture notes drown the grammar on the page
On the lesson screen they are welcome; on a reference page they are noise between two tables. Examples: e5-l02 «τα χρήματα — «деньги», то же, что τα λεφτά…», e5-l03 «όμορφος — «красивый», почти то же, что ωραίος…», e5-l06 «αγαπημένος — «любимый»…», e5-l08 «το άτομο — «человек» при счёте… η θέα — «вид»», e5-l16 «οι διακοπές — всегда во множественном числе… η κοπέλα — «девушка»», e5-l17 «Про экзамен: δίνω εξετάσεις…», e4-l08 «ο ιδιοκτήτης — хозяин… Τα μετρητά… Το πράγμα», e4-l16 «Этажи считают не как в России…», e4-l03 «Χρόνια πολλά! — «многая лета»…», e3-l13 «ακόμα — ещё… η φορά — раз… δωρεάν», e3-l18 the body-parts table and «ο γιατρός… το φαρμακείο», e4-l06 «χιονίζει…», e4-l11 «Месяц на вопрос «когда?»… Το Πάσχα… πουλάω… το πιο σημαντικό», e2-l16 «μέχρι — «до»», e2-l18 «φέρνω — приносить».
«Прошедшее время» is nine rules long and about a third of its paragraphs are of this kind.
Fix without touching positions: an optional flag on a block, e.g. `{ kind: "p", text, aside: true }`; the lesson shows it, the tab skips it (or shows it small under «Слова урока»). Mark the quoted blocks. For future epochs: lexical notes in a grammar step are written as separate `aside` blocks, never mixed into a rule paragraph.

### M13. «Из тренажёра» rules duplicate the lesson rules, in another voice
- articles: the drill table (ο / ένας -ος, -ας, -ης…) repeats e1-l04's table; «Учите слово сразу с артиклем: от рода зависят и артикль, и окончания…» repeats e1-l04 «Учи слово сразу с артиклем: по нему видно род…» — «вы» in the drill, «ты» in the lessons.
- accusative: the drill table repeats e1-l09's; nouns: the drill table repeats e1-l08 and e4-l16; present: the drill table repeats e1-l06 / e1-l07.
- Differences between the two: the drill final-ν rule lists «κ, π, τ, μπ, ντ, γκ, ξ, ψ», e1-l03 lists «κ, π, τ, μπ, ντ, γκ, τσ, τζ, ξ, ψ».
The drill rules are in fact good one-screen summaries; at the bottom of the page under «Из тренажёра» they look like leftovers.
Fix: show them first, under «Коротко», before the lesson rules; switch them to «ты»; align the final-ν list (add τσ, τζ); apply C5.

### M14. The accusative page says «меняется только мужской род» and then changes the feminine article
e1-l05: «Меняется только мужской род: ένας → έναν, ο → τον, а слово теряет -ς». Next rule, e1-l09: «Женский — только артикль: η σαλάτα → τη σαλάτα». e2-l11 (`adjectives`) again: «В винительном меняется только мужской род» and in the next block «В женском и среднем роде слово не меняется, меняется только артикль: η → τη(ν), το → το» («το → το» is not a change).
Fix: e1-l05 «У самого слова окончание меняется только в мужском роде (теряет -ς); артикль меняется в мужском (ο → τον, ένας → έναν) и женском (η → την)». e2-l11: «…меняется только артикль женского рода: η → τη(ν); средний род не меняется совсем».

---

## Minor (wording, order, hints)

- **m1. Topic hints: «кого?» is in both case hints.** accusative «кого? что? — τον, την, το», genitive «чей? кого? — του, της, των», and e3-l01's title «Родительный падеж: чей? кого?», table head «Чей? Кого? Чего?». Russian genitive «кого / чего» after negation is the accusative in Greek (e5-l08 itself: «Δεν είχε νερό»). Fix: genitive hint «чей? чего? — του, της, των»; e3-l01 title «Родительный падеж: чей? чего?».
- **m2. e2-l16 title «Будущее: θα + настоящее время»** reads on the «Будущее время» page as *the* future. The body is honest («действие будет длиться или повторяться»). Fix: «Будущее длительное: θα + настоящее время — «буду делать»». The only list of the simple future forms (θα δω, θα φάω, θα πω, θα πάρω, θα πιω, θα έρθω) is in e4-l17 on «Настоящее время»; add `also: ["future", "past"]` to e4-l17 or accept the gap until section 6.
- **m3. Titles that say nothing out of the lesson.** e3-l03 «Как пройти» → «Дорога: ευθεία, δεξιά, απέναντι από, κοντά σε». e5-l16 «Биография в аористе» → «Аористы биографии: γεννήθηκα, μεγάλωσα, παντρεύτηκα». e5-l11 «Отрицание в прошедшем: ποτέ, ακόμα, πια, καθόλου» → «Отрицание: ποτέ, τίποτα, ακόμα, πια, καθόλου» (its examples include the present: «Δεν παίζει πια ποδόσφαιρο»). e3-l16 «Цвета и размер» → «Цвета: изменяемые и неизменяемые (μπλε, γκρι, καφέ)». e1-l08 «Множественное число и μου» → «Множественное число: οι и τα; μου, σου; έχω». e1-l10 see M7.
- **m4. Names for the weak pronouns drift.** e3-l11 «Местоимения-дополнения», e3-l18 «местоимение-дополнение», e5-l13 «Короткие местоимения», e3-l12 no name. Fix: «короткие местоимения» everywhere (it is the term a Russian learner will meet in textbooks as «слабые / краткие формы»), with the two series named «кого? что?» and «кому?» as e5-l13 does.
- **m5. Names for the augment drift.** e5-l01 «ударное έ-», e5-l03 and e5-l06 «έ- обычное», e5-l11 and e5-l12 «приставное έ-». «έ- обычное» is unclear on its own. Fix: one term, «приставное έ-».
- **m6. e3-l02: «У слов на -ί, -ά, -ής и у многих женских на -α оно переходит на -ών: των παιδιών, των σπιτιών…»** σπίτι does not end in stressed -ί, and «-ά» is contradicted by the next paragraph (των γιαγιάδων). Fix: «У всех средних на -ι (παιδιών, σπιτιών), у мужских на -ής и двусложных на -ας (μαθητών, μηνών) и у многих женских (γυναικών, ωρών, δουλειών)».
- **m7. e3-l02 holds «όλοι, όλες, όλα — «все»»**, which is a pronoun rule and not on «Местоимения». Mark `aside` or repeat one line in e4-l06.
- **m8. e1-l01: stress rule against its own example.** «Ударение (΄) ставится в каждом слове из двух и более слогов» and then «Ударение различает слова: πού — где?, που — который» (one-syllable words). Fix: add «Односложные слова пишутся без ударения, кроме нескольких: πού; πώς; ή («или»)».
- **m9. e1-l01: «αυ, ευ | ав / аф, эв / эф»** gives no rule for the choice. Fix: «аф, эф — перед глухими (κ, π, τ, χ, φ, θ, σ, ξ, ψ): αυτός, ευχαριστώ; ав, эв — в остальных случаях: αύριο, Ευρώπη».
- **m10. e1-l01: «σ перед β, γ, δ, λ, μ, ν, ρ читается как з»** (suspect). Voicing before β, γ, δ, μ, ν, ρ is standard; before λ it is not regular in Standard Greek. Remove λ unless a source confirms.
- **m11. No table gives 30 and 40.** e1-l11's table ends at 20 and says «Дальше десятки + число: είκοσι ένα, τριάντα πέντε, σαράντα δύο»; e2-l06's tens start at 50. The lesson practice types «τριάντα». Fix: add a row «30 τριάντα · 40 σαράντα» to e1-l11, or start the e2-l06 tens at 20.
- **m12. εφτα- / επτα- drift.** e2-l06 «εξακόσια, εφτακόσια, οχτακόσια, εννιακόσια», e5-l17 «εξακόσια, επτακόσια, οκτακόσια, εννιακόσια». Both are right; say it once: «εφτακόσια = επτακόσια, οχτακόσια = οκτακόσια».
- **m13. e2-l07 «Типичная ошибка — русский родительный: ένα κιλό ντομάτας, ένα μπουκάλι νερού»** (suspect on the second). ένα μπουκάλι νερού / ένα ποτήρι νερού exists in formal Greek; it is not what a learner should produce, but «ошибка» is too strong. Fix: «…в разговорном греческом так не говорят».
- **m14. e1-l17: «Если перед -ος стоит гласная или ι (ωραίος, καινούριος, παλιός)…»**: ι is a vowel; and όγδοος → όγδοη (listed in e4-l13 as declining «как καλός») is the exception. Fix: «Если перед -ος стоит гласная (ωραίος, νέος, καινούριος, παλιός)…, почти всегда -α».
- **m15. Adjectives have no genitive anywhere** although the course reads and writes «η σχολική χρονιά», «στο τέλος της χρονιάς», «το σπίτι της μικρής». If it is planned for section 6–7, say so in e2-l11 instead of «Родительный падеж (чей?) будет в разделе 3»; otherwise append a row «чей?: του μεγάλου / της μεγάλης / του μεγάλου» to e2-l11.
- **m16. Topic order and small hint fixes.** Put `prepositions` right after `genitive` (the case block ends there), and `likes` right after `pronouns` (it is built on the short pronouns). `adjectives` hint: add «цвета». `nouns` hint: add «профессии: он и она» after M3. `past`: rename now to «Прошедшее время: аорист» (hint `διάβασα, πήγα, σηκώθηκα · ήμουν, είχα`), because `LESSON_PROMPT.md` already plans a separate page for the imperfect; when it is created, e5-l08 (ήμουν, είχα, ήθελα, ήξερα, μπορούσα are imperfects) gets `also: ["imperfect"]`. `syntax`: before section 6 split it into «Вопросы и отрицание» (e1-l12, e5-l11, also e1-l07, e4-l07) and «Союзы и придаточные» (e4-l11, e4-l12: που, όταν, αν, ότι, later για να, πριν, μόλις, επειδή); with four rules today it still works as one page.

### Things I checked and found correct (no change)
- All aorist tables of section 5 (about 150 forms), including ήπιαμε, φύγαμε / έφυγαν, καταλάβαμε, σηκωθήκαμε, παντρευτήκαμε, χάρηκα, πέθανα, έζησα; ήμουν / ήμασταν / ήσασταν; ήθελα — θέλαμε.
- e3-l11 «Перед β, γ, δ, ζ, θ, λ, μ, ν, ρ, σ, φ, χ женское την теряет ν: τη βλέπω. Мужское τον — всегда с ν»: agrees with the current school grammar; the checker accepts a kept ν, which is right, since many writers keep it in the pronoun.
- e3-l18 «Говорят и Πονάει το κεφάλι μου, и Πονάω το κεφάλι μου»: both are in use.
- e4-l03 vocatives (Νίκο, Γιώργο, Αλέξανδρε, κύριε Γιάννη, γιατρέ); e4-l13 dates and month genitives (Μαΐου, Αυγούστου); e5-l17 years; e4-l08 πολύς; e4-l07 κανένας / καμία / κανέναν; e2-l03 and e4-l17 -μαι paradigms; e3-l17 comparatives.
- e2-l16 «У είμαι, έχω, ξέρω будущее только такое» and e3-l08 «глаголы, у которых основа одна: να πάω, να κάνω, να έχω, να περιμένω, να είμαι»: true. The να + present and θα + present simplifications are stated as such inside each rule, which is the right way to do it.
- The Cypriot notes (δίνεις μου, είπα της; north-Greek την είπα) are accurate and useful in Larnaca.

---

## Gaps per topic (sections 1–5): looked up, not found

| Topic | Missing on the page, although the course uses it |
|---|---|
| sounds | αυ / ευ choice (m9); unstressed ι before a vowel (παιδιά, μια); the diaeresis is only in e4-l13 («В Μαΐου две точки…»); monosyllables without accent (m8) |
| articles | all article forms in one table (e1-l09); final ν (e1-l03); article with names and countries, no article with a profession (e4-l01), article after αυτός (e4-l06). One lesson rule only: the thinnest page for the most basic topic |
| nouns | genitive column (M10); οι παππούδες, οι γιαγιάδες, οι γονείς (only in e3-l02); a link to «Таблицы склонения» on the tab's home |
| accusative | time in the accusative (τη Δευτέρα, τον Ιούλιο, το 2016); Με λένε Νίκο (e1-l02) |
| genitive | -ης, -ές, -ση, fem. -ος, neuter -ος (M10); uses beyond the owner: dates, στην αρχή / στο τέλος + gen. (e5-l17), χρονών |
| adjectives | genitive (m15); superlative is split between e3-l17 and e4-l11 (`syntax`: «το πιο σημαντικό»); adverbs from adjectives (καλά, γρήγορα) have no rule, only «Наречия тоже: πιο γρήγορα» |
| pronouns | subject pronouns (only inside e1-l03); strong forms εμένα, εσένα… (M9); όλος (m7) |
| present | short verbs in full (M8c); the -ω ↔ -μαι pairs (ετοιμάζω — ετοιμάζομαι, σηκώνω — σηκώνομαι): e2-l03 says «У этих глаголов нет формы на -ω», true of its three models but ετοιμάζομαι follows in the next line and ετοιμάζω is taught in e5-l01 |
| na | μου αρέσει να, προτιμώ να, προσπαθώ να (e4-l02, e4-l17); να μην (e4-l17) |
| likes | μου αρέσει να (e4-l02); μου άρεσε / μου άρεσαν (e5-l07) |
| future | θα δω, θα φάω… (m2) |
| imperative | μην + verb (e4-l17); δώσε μου (e3-l12); the exam commands διαβάστε, γράψτε, σημειώστε, δες (e4-l17) |
| past | έβαλα, έστειλα, άφησα (e5-l11), κάλεσα, συνάντησα, έκρυψα (e5-l13), έχτισα (e5-l18); one alphabetical list of the irregular aorists (append to e5-l16) |
| syntax | δεν, δεν θα, μην; yes/no questions by intonation and «;» (e1-l02, e5-l11); «τι + существительное = какой» (Τι ώρα, Τι δουλειά, Τι καιρό, Τι χρώμα, Τι μέγεθος) is used in five lessons and never stated; και, αλλά, ή (e2-l07), επειδή, γι' αυτό (e5-l07) |
| prepositions | the basic six, strong pronouns after them (M9) |
| numbers | 30, 40 (m11); gender of hundreds and thousands (C3) |

---

## All 64 rules

«also» = second page if the `also` field of M1 is adopted. «→ time» assumes the split of M5; «likes» is the widened page of M4.

| Lesson | Title | Current | Recommended |
|---|---|---|---|
| e1-l01 | 24 буквы | sounds | ok (fix C1) |
| e1-l01 | Буквосочетания и ударение | sounds | ok |
| e1-l02 | Ты или вы | speech | ok |
| e1-l03 | είμαι — быть | present | ok; also articles |
| e1-l04 | Род: ο, η, το | articles | ok |
| e1-l05 | Хочу что? — винительный падеж | accusative | ok; also prepositions (με, χωρίς) |
| e1-l06 | Глаголы группы A и σε + артикль | present | ok; also prepositions |
| e1-l07 | Глаголы группы B и отрицание δεν | present | ok; also syntax |
| e1-l08 | Множественное число и μου | nouns | ok (retitle, m3) |
| e1-l09 | Артикль в винительном: кого? что? | accusative | ok; also articles |
| e1-l10 | Что ты уже знаешь | overview | hide the topic, retitle (M7) |
| e1-l11 | Числа и возраст | numbers | ok (fix C3) |
| e1-l12 | Вопросительные слова | syntax | ok |
| e1-l13 | Мой, твой, его, наш, их | pronouns | ok |
| e1-l16 | Кого? что? — во множественном числе | accusative | ok |
| e1-l17 | Прилагательное — по роду существительного | adjectives | ok |
| e1-l18 | θέλω να + глагол | na | ok |
| e2-l01 | Который час и во сколько | numbers | → time |
| e2-l02 | Дни недели и как часто | numbers | → time (fix C6) |
| e2-l03 | Глаголы на -ομαι и -άμαι | present | ok |
| e2-l06 | Числа до 1000 и цены | numbers | ok |
| e2-l07 | Кило, бутылка, пачка | numbers | ok (hint must say «количество») |
| e2-l08 | Мне нравится: μου αρέσει / μου αρέσουν | likes | ok |
| e2-l11 | Прилагательное в именительном и винительном | adjectives | ok |
| e2-l12 | Прилагательные: -ος / -α / -ο и мн. ч. | adjectives | ok |
| e2-l13 | Где? На, под, в, рядом, перед, за | prepositions | ok |
| e2-l16 | Будущее: θα + настоящее время | future | ok (retitle, m2) |
| e2-l17 | Пригласить, согласиться, отказаться | speech | ok |
| e2-l18 | Повелительное: έλα, κάθισε, πάρε | imperative | ok; also speech |
| e3-l01 | Родительный падеж: чей? кого? | genitive | ok (M10, m1) |
| e3-l02 | Родительный падеж во множественном числе | genitive | ok |
| e3-l03 | Как пройти | prepositions | ok (retitle, m3) |
| e3-l06 | На чём едешь: με + винительный | prepositions | ok |
| e3-l07 | Погода, времена года, месяцы | numbers | **→ likes (widened)**; also time |
| e3-l08 | Просьба: μπορώ να + глагол | na | ok |
| e3-l11 | Местоимения-дополнения: τον, την, το, τους, τις, τα | pronouns | ok |
| e3-l12 | Мне, тебе, ему: μου, σου, του… + глагол | pronouns | ok |
| e3-l13 | Нужно: πρέπει να, χρειάζομαι | na | ok |
| e3-l16 | Цвета и размер | adjectives | ok |
| e3-l17 | Сравнение: πιο … από, -τερος | adjectives | ok |
| e3-l18 | Что болит: με πονάει, με πονάνε | likes | ok |
| e4-l01 | Профессии, ως и εδώ και | speech | **→ nouns**; also time |
| e4-l02 | Μου αρέσει να…, παίζω и глаголы на -ώ | present | ok; also likes, na |
| e4-l03 | Обращение и вежливое «вы» | nouns | ok; also speech |
| e4-l06 | Αυτός, εκείνος, ο ίδιος, άλλος | pronouns | ok |
| e4-l07 | Υπάρχει, κάποιος, κανένας, κάτι, τίποτα | pronouns | ok; also likes, syntax |
| e4-l08 | Πολύς, λίγος, αρκετός | adjectives | ok |
| e4-l11 | Που — «который» | syntax | ok (fix C4) |
| e4-l12 | Όταν, αν, ότι, όμως | syntax | ok (fix C4) |
| e4-l13 | Первый, второй, третий и даты | numbers | → time; also numbers |
| e4-l16 | Все типы существительных | nouns | ok (fix C2, M10) |
| e4-l17 | Настоящее время: все глаголы | present | ok; also imperative, syntax, future |
| e5-l01 | Аорист: что сделал вчера | past | ok |
| e5-l02 | Аорист на -ψα и -ξα | past | ok |
| e5-l03 | Неправильные аористы: πήγα, ήρθα, είδα | past | ok |
| e5-l06 | Неправильные аористы: έφαγα, ήπια, είπα | past | ok |
| e5-l07 | Аорист глаголов на -άω и -ώ: -ησα | past | ok |
| e5-l08 | Прошедшее от είμαι и έχω | past | ok; also time; later also the imperfect page |
| e5-l11 | Отрицание в прошедшем: ποτέ, ακόμα, πια, καθόλου | syntax | ok; also past (retitle, m3) |
| e5-l12 | Аорист глаголов на -μαι: -ηκα | past | ok |
| e5-l13 | Его, её, ему, ей — перед глаголом | pronouns | ok |
| e5-l16 | Биография в аористе | past | ok (retitle, m3) |
| e5-l17 | Годы и порядок событий | numbers | → time; also numbers |
| e5-l18 | Как рассказывают историю | speech | **→ numbers** |

Without the optional splits, three rules are plainly misfiled (e3-l07, e4-l01, e5-l18) and one page should be hidden (e1-l10).

---

## Rules for authors of future epochs (for `docs/LESSON_PROMPT.md`)

1. **File a rule where the learner would look for its table**, not by the lesson's theme. A lesson about history that teaches thousands and millions is `numbers`; a lesson about jobs that teaches -τής → -τρια is `nouns`. `speech` is only for etiquette and fixed phrases; `overview` is not used.
2. **One grammar point per step, named in the title by its Greek forms** («Аорист на -ψα и -ξα», not «Как пройти», «Что ты уже знаешь»). If a step must carry a second point, list its page in `also` and name both points in the title.
3. **Write the rule so that it stands alone.** No «вчера», «в прошлом уроке», «из урока 11», «через два урока», «ещё восемь глаголов». Refer to a rule by its topic and title. A forward reference names the form, not only the section («форма для разового действия, να δω, — в разделе 6»), and is rewritten as «см. тему …» when that section is written.
4. **Vocabulary, culture and exam tips are `aside` blocks**, separate from rule paragraphs, so the tab can skip them.
5. **Before writing «всегда», «только», «остальные не меняются», «внутри предложения», search the earlier rules of the same topic and a dictionary for a counter-example.** Section 1–5 examples that failed: «Слова на -μα всегда среднего рода» (η μαμά), «Остальные числа не меняются» (δεκατρείς, διακόσιες), «ποτέ — только вместе с δεν», «πότε — только вопрос».
6. **When a later rule widens an earlier simplification, edit the earlier rule in the same commit** (one clause is enough: «в вопросе — иначе, см. …»). Read the whole topic page top to bottom after adding a rule to it.
7. **One name per thing across epochs**: verb types «тип γράφω (группа A) / тип μιλάω (группа B) / тип μπορώ (-ώ, -είς) / тип έρχομαι / тип κοιμάμαι»; «короткие местоимения» with the series «кого? что?» and «кому?»; «приставное έ-»; cases by the questions «кто? что? / кого? что? / чей? чего?». New terms are added to this list.
8. **A full paradigm of a model or irregular verb belongs in a `present` (or the tense's) rule.** If a lesson on another topic needs it (μπορώ in a lesson about the clock), give it there as an `aside` and also add it to the summary rule of the tense.
9. **A table shows every form the topic's practice and the earlier lessons use** (all tens, all noun classes with their genitive, every gender where a word declines). A summary rule («Все типы…», «Все глаголы…») is checked against the section's word lists for missing classes.
10. **A new tense or mood gets its own topic** (imperfect, simple future and subjunctive, passive), and rules that pre-taught it (`e5-l08` ήμουν / ήθελα, `e4-l17` θα δω) get `also` for the new page. Rename a topic when its title stops being true («Прошедшее время» → «Прошедшее время: аорист»).
11. **The hand-written «Из тренажёра» rules follow the same bar**: «ты», no claim the lesson rules contradict, the same lists (final ν: κ, π, τ, μπ, ντ, γκ, τσ, τζ, ξ, ψ).
12. **The independent review of an epoch includes reading every touched topic page as a whole**, not only the new lessons.

---

## What was applied (December 2026)

Applied after checking each finding against the lesson files:

- **Critical:** C1–C6, all.
- **Major:** M1 (the `also` field, with the second homes of the table above), M2, M3, M4 (the widened `likes` page), M5 (new topic `time`), M6, M7 (`overview` hidden, e1-l10 retitled), M8a (the `οδηγώ` table head), M11 (all lesson-relative references quoted), M13 (drill rules first, under «Коротко», in «ты», with the same final-ν list), M14.
- **Minor:** m1, m2, m3, m8, m9, m10 (λ removed), m11 (30 and 40 named in e1-l11), m12, m13, m14, m16 (order, hints, «Прошедшее время: аорист»).

Not applied yet (content to write, each needs its own check):

- M8b, M8c: one naming of the verb types inside the rules of sections 1–5, and a full table of the short verbs (λέω, τρώω, πάω, ακούω, ζω) in e4-l17.
- M9: a rule for the simple prepositions (σε, από, με, για, χωρίς, μέχρι) and the strong pronouns after them (για μένα, με εσάς).
- M10: -ης, -ές, -ση, feminine -ος in the genitive singular rule; a genitive column in e4-l16.
- M12: marking vocabulary and culture notes so that the tab can skip them (needs an `aside` flag on a block).
- m4, m5 (one name for the short pronouns and for the augment in the existing rules), m6, m7, m15, and the «Gaps per topic» table.

---

## Second pass (December 2026)

Done by a second editor on the state of the lesson files after the quality-audit fixes. Only `title`, `also` and `blocks` of `grammar` steps were touched; no step, exercise or `topic` was moved. All 64 steps were read per topic before and after. `typecheck`, `validate:program` and `test:answers` pass.

### What was written, by lesson

**M9, prepositions and strong pronouns**
- **e3-l06** (retitled «На чём едешь: με το λεωφορείο; простые предлоги; για μένα, με εσάς»), appended at the end: the statement «σε, από, με, για, χωρίς, μέχρι + винительный»; a table of the six prepositions (meaning, examples; σε has two rows, place and «через»); «σε сливается с артиклем, остальные пишутся отдельно; με и χωρίς часто без артикля»; a table of the full pronouns after a preposition (εμένα (μένα), εσένα (σένα), αυτόν, αυτή(ν), εμάς, εσάς, αυτούς, αυτές); «για μένα = για εμένα, χωρίς εμένα»; «Εσένα; Και εμένα! Εμένα μου αρέσει…»; the typical mistake «για εγώ, με εσύ» and μαζί μου / σου / μας.
- **e5-l13** (retitled «Короткие местоимения перед глаголом: τον είδα, του είπα; полные εμένα, εσένα»): the two-series table got a third column «полная форма»; appended: the three uses of the full form (after σε, από, με, για, χωρίς; one-word answer; emphasis with the short pronoun kept: Εμένα με είδε, εσένα όχι), «кому» in the third person with σε (Σε αυτόν το έδωσα), and the mistake block with the contrast μαζί μου, δίπλα σου, κοντά μας. The cross-reference in e5-l11 follows the new title.

**M10, genitive**
- **e3-l01**: table rows added for ο Γιάννης, ο υπολογιστής, ο καφές, η τάξη, η Κύπρος, ένας φίλος / ένα παιδί → ενός, μια φίλη → μιας; the endings paragraph rewritten (-ας, -ης, -ές lose -ς; -ση, -ξη → -σης, -ξης; feminine -ος → -ου; neuter -ος → -ους; ενός, μιας); «чей? кого? чего?» → «чей? чего?» in the text.
- **e3-l02**: head «Чей? Кого?» → «Чей? Чего?»; m6 applied (stress on -ών: neuters in -ι, masculines in -τής and two-syllable -ας, many feminines).
- **e4-l16**: a «чей? чего?» column in all three tables (των σκαλών left out, as advised); `also: ["genitive"]`, so that the page «Родительный падеж» shows a noun of every type in all its forms; appended a summary of the genitive by type and the stress rule (ο όροφος — του ορόφου, των ορόφων, τους ορόφους).

**M8b, M8c, verb types**
- One naming, changed in place: e2-l03 (title «Глаголы на -μαι: тип έρχομαι и тип κοιμάμαι», text), e3-l08 (αργώ), e3-l13 (χρειάζομαι, θυμάμαι), e4-l01 (ζω), e4-l02 (table head and the list of -ώ verbs), e4-l03 (λέγομαι), e4-l11 (πουλάω), e4-l12 (νομίζω), e4-l17 (table head and the four paragraphs), e5-l07 and e5-l12 (first paragraphs). Steps that only say «группа A / группа B» were left.
- **e4-l17**: appended the full present of λέω, τρώω, πάω, ακούω, ζω (six forms each); the paragraph on «тип μπορώ» now carries the forms of μπορώ itself; έχω and θέλω are named as regular.
- e2-l03: «У этих глаголов нет формы на -ω» now names the three verbs (ετοιμάζω exists).

**m4, m5, m7 and leftovers of M11**
- m4: e3-l11 and e3-l12 are titled «Короткие местоимения «кого? что?»…» and «Короткие местоимения «кому?»…»; «местоимение-дополнение» is gone from the text.
- m5: «приставное έ-» in e5-l01, e5-l02, e5-l03, e5-l06, e5-l07. In e5-l03 «во множественном числе пропадает» was also wrong (έφυγαν keeps it): now «в формах «мы» и «вы»».
- m7: όλος, όλη, όλο is appended to e4-l06 (retitled «…, άλλος, όλος»); the line in e3-l02 is an aside.
- e5-l06: «Ещё восемь глаголов, без которых не рассказать ни об одном вечере» → «Восемь частых глаголов с неправильным аористом».

### Marked `aside` (55 blocks)

| Section | Blocks |
|---|---|
| 1 | 3 |
| 2 | 8 |
| 3 | 14 |
| 4 | 14 |
| 5 | 16 |

Three examples: e5-l02 «τα χρήματα — «деньги», то же, что τα λεφτά…»; e4-l16 «Этажи считают не как в России…» (its last sentence, the stress rule, moved into the new final block); e3-l18 «ο γιατρός — врач… το φαρμακείο — аптека…».

### Decided not to do

- **Blocks from the M12 list left unmarked.** e4-l03 «Χρόνια πολλά!…», e2-l18 «У двери: Καλώς ήρθες!…» and the exam commands in e4-l17 are the reason these steps have `also` for «Этикет» and «Повелительное наклонение»: as asides they would vanish from those pages. Mixed paragraphs (rule + word) stay unmarked: e4-l07 «κάτι άλλο… ΑΝΟΙΚΤΟ», e3-l17 «φρέσκος — φρέσκια…», e5-l07 «μου άρεσε… γι' αυτό», e5-l11 «βάζω…», e5-l13 «Новые аористы…», e3-l12 «δίνω… Στέλνω σε κάποιον = του στέλνω». The body-parts table of e3-l18 is a table and cannot carry the flag.
- **Verb paradigms on other pages are not asides** (μπορώ in e2-l01, έχω in e1-l08, τρώω in e1-l09, λέγομαι in e4-l03): they are grammar, and a learner in section 2 has no other place for μπορώ yet. Exceptions: the lines with ακούω (e3-l11) and ζω (e4-l01) are asides, because their paradigms are now in e4-l17.
- **No `also: ["pronouns"]` on e3-l06**: it would put the whole transport rule on «Местоимения». The series is on that page through e5-l13.
- **e3-l01 has no table row for the neuter -ος**: no such noun is taught before that lesson. The ending is in the endings paragraph with one glossed word (το λάθος («ошибка») → του λάθους); the table row is in e4-l16. του μαθητή and της πρόσκλησης were replaced by του υπολογιστή and της τάξης for the same reason; της οδού is left to e3-l03.
- **m15** (genitive of adjectives) and the rest of «Gaps per topic» are not written: each is new content with its own practice, better done with section 6.
- **Not edited, outside the brief:** `reference.ts` (the hint of «Предлоги» should name για and μέχρι; the hint of «Местоимения» should name εμένα), the drill rule «Настоящее время» in `questions.ts` (should use «тип γράφω (группа A)… тип μπορώ»), `LESSON_PROMPT.md` (its `also` example can stay; rule 4 could say that `aside: true` is the mechanism).
