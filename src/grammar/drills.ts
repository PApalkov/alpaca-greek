/**
 * Generated drills for the topics past, pronouns, numbers, time, prepositions, adjectives, future and
 * likes: each is a data table (`aorist.ts`, `forms.ts`, `nouns.ts`, `verbs.ts`) and a generator here.
 * The question set of a drill is fixed and deterministic; only the order of the options is random.
 * Question ids are progress keys (`g:<id>`), built from the data (a verb and a person, a noun key, a
 * number), never from a position. Choose options are the answer plus forms the checker rejects.
 */
import { checkAnswer } from "../lib/greek";
import { shuffle } from "../lib/random";
import { AORISTS, AORIST_RULE, hasAugment, type Aorist } from "./aorist";
import {
  ACHES,
  ADJECTIVES,
  CLOCK,
  CLOCK_PROMPTS,
  COMPARATIVE,
  COMPARE,
  COUNTED,
  DATES,
  DAYS,
  DIRECT,
  EUROS,
  FULL_FORMS,
  FULL_PREPS,
  FUTURE_FRAMES,
  FUTURE_VERBS,
  HALF_EURO,
  INDIRECT,
  LIKED,
  LIKE_NA,
  LIKE_NOT,
  LIKE_PAST,
  MANY,
  ME_FRAMES,
  MONTHS,
  ORDINALS,
  ORDINAL_END,
  ORDINAL_NOUNS,
  PLACES,
  POLYS,
  PREP_FRAMES,
  PREP_NOUNS,
  PRICES,
  SEASONS,
  SE_NOUNS,
  TIME_FRAMES,
  WHO,
  YEARS,
  numberWords,
  type Adjective,
} from "./forms";
import { NOUN, article, form, needsN, withArticle, withSe, type Gender, type Noun, type Slot } from "./nouns";
import type { Question } from "./questions";
import { PERSONS, PERSON_RU, VERBS } from "./verbs";

// ---------- helpers ----------

/** A stable number from a string: picks persons and slots without depending on table positions. */
function hash(s: string): number {
  let h = 5381;
  for (const c of s) h = ((h * 33) ^ c.codePointAt(0)!) >>> 0;
  return h;
}

// Not toLocaleUpperCase("el"): it drops the accent (έξι → Εξι).
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const strip = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").normalize("NFC");
const TONOS: Record<string, string> = { α: "ά", ε: "έ", η: "ή", ι: "ί", ο: "ό", υ: "ύ", ω: "ώ" };

/**
 * A question typed into the gap; the options (a hint) are the answer and up to three forms the checker rejects.
 * `digits`: a number typed in digits is accepted (dates and years, where the number is not what is tested; clock
 * times are asked in words: the hour in the feminine, και / παρά, μισή and τέταρτο are what the clock tests).
 */
function choice(
  id: string,
  prompt: string,
  hint: string,
  answer: string,
  candidates: (string | null | undefined | false)[],
  explain: string,
  say?: string,
  accept?: string[],
  digits?: boolean,
): Question {
  const answers = [answer, ...(accept ?? [])];
  const options = [answer];
  for (const c of candidates) {
    if (options.length >= 4) break;
    if (c && !options.includes(c) && checkAnswer(c, answers, { digits }) !== "correct") options.push(c);
  }
  return { kind: "choice", id, prompt, hint, options: shuffle(options), answer, ...(accept?.length ? { accept } : {}), ...(digits ? { digits } : {}), explain, say };
}

/** "φίλος+" → the noun φίλος in the plural. */
function spec(s: string): { noun: Noun; pl: boolean; id: string } {
  const pl = s.endsWith("+");
  const key = pl ? s.slice(0, -1) : s;
  const noun = NOUN.get(key);
  if (!noun) throw new Error(`drills: no noun ${key}`);
  return { noun, pl, id: pl ? `${key}.pl` : key };
}

const sl = (pl: boolean, c: "nom" | "acc" | "gen"): Slot => `${c}${pl ? "Pl" : "Sg"}` as Slot;
const art = (noun: Noun, slot: Slot) => withArticle(noun, slot)!;
const nounRu = (x: { noun: Noun; pl: boolean }) => `${x.noun.ru}${x.pl ? ", мн. ч." : ""}`;

// ---------- past: the aorist ----------

/** The stress on the next-to-last syllable: διάβασα → διαβάσα (a stress that did not move back). */
function penultStress(word: string): string {
  const plain = [...strip(word)];
  const nuclei: number[] = [];
  for (let i = 0; i < plain.length; i++) {
    if (!"αεηιουω".includes(plain[i])) continue;
    // ου, ει, οι, αι, αυ, ευ are one vowel; the mark goes on the second letter (ού, εί, οί, αί).
    if (i > 0 && "αεηιουω".includes(plain[i - 1]) && "ιυ".includes(plain[i])) nuclei[nuclei.length - 1] = i;
    else nuclei.push(i);
  }
  if (nuclei.length < 2) return word;
  const at = nuclei[nuclei.length - 2];
  plain[at] = TONOS[plain[at]];
  return plain.join("");
}

/** έγραψα → γράψα: the приставное έ- dropped where it is needed. */
function dropAugment(word: string): string {
  const rest = [...word.slice(1)];
  const i = rest.findIndex((c) => "αεηιουω".includes(c));
  if (i < 0) return word;
  // A diphthong takes the mark on its second letter: έδειξα → δείξα; so does ι before a vowel (φτιάξα).
  const next = rest[i + 1] ?? "";
  const j = ("ιυ".includes(next) && "αεο".includes(rest[i])) || (rest[i] === "ι" && "αεοω".includes(next)) ? i + 1 : i;
  rest[j] = TONOS[rest[j]];
  return rest.join("");
}

const PERSON_EL = (p: number) => PERSONS[p];

function aoristExplain(v: Aorist): string {
  const shown = v.forms.filter(Boolean);
  const rule = v.rule ?? `${AORIST_RULE[v.type]}: ${v.key} → ${shown[0]}`;
  return shown.length > 1 ? `${rule}. Все лица: ${shown.join(", ")}` : rule;
}

function stressNote(v: Aorist): string {
  const [sg, , , pl] = v.forms;
  if (v.key === "είμαι") return `είμαι: ${v.forms.join(", ")}`;
  if (hasAugment(sg)) return `Приставное έ- нужно, только когда без него два слога: ${sg} — но ${pl}`;
  if (v.onlyPast) return `Ударение остаётся на месте: ${sg} — ${pl}`;
  if (pl.startsWith(sg.slice(0, -1))) return `В этом неправильном аористе ударение остаётся на месте: ${sg} — ${pl}`;
  return `Ударение — на третьем слоге от конца: в «мы», «вы» слог прибавляется, и ударение сдвигается: ${sg} — ${pl}`;
}

function aoristTraps(v: Aorist, p: number): (string | undefined)[] {
  const f = v.forms[p];
  const sg = v.forms[0];
  if (v.key === "είμαι") return [];
  if (p === 3 || p === 4) {
    const kept = sg.slice(0, -1) + (p === 3 ? "αμε" : "ατε");
    return hasAugment(sg) ? ["ε" + f, kept] : [kept];
  }
  if (p === 5) return [];
  if (hasAugment(sg)) return [dropAugment(f)];
  return v.type === "irr" ? [] : [penultStress(f)];
}

/** «он ___», «они ___»: the subject pronoun typed with the verb is right too (αυτός ήρθε). */
const THIRD: Record<number, string[]> = { 2: ["αυτός", "αυτή"], 5: ["αυτοί", "αυτές"] };
/** The answers and, in «он», «они», each of them with the pronoun before it. */
const withThird = (p: number, forms: string[]) => [...forms, ...(THIRD[p] ?? []).flatMap((s) => forms.map((f) => `${s} ${f}`))];

function aoristQuestion(v: Aorist, p: number, kind: "present" | "person" | "stress"): Question {
  const answer = v.forms[p];
  const others = [1, 3, 2, 4, 5, 0].map((d) => v.forms[(p + d) % 6]).filter(Boolean);
  const traps = [...(p === 0 && v.trap ? [v.trap] : []), ...aoristTraps(v, p)];
  const candidates = [...traps.slice(0, 2), ...others];
  const tense = v.type === "impf" || v.onlyPast ? "прошедшее" : "аорист";
  if (v.frame) {
    const wrong = [dropAugment(answer), v.key, answer.slice(0, -1) + "αν"];
    return choice(`past.${v.key}.${p}`, v.frame, `${v.key} — ${v.ru}: ${tense}`, answer, wrong, aoristExplain(v), v.frame.replace("___", answer));
  }
  const accept = [...(v.alt ? [v.alt[p]] : []), ...(THIRD[p] ?? []).flatMap((s) => [`${s} ${answer}`, ...(v.alt ? [`${s} ${v.alt[p]}`] : [])])];
  const say = `${cap(PERSON_EL(p))} ${answer}.`;
  if (kind === "stress")
    return choice(`past.${v.key}.${p}`, `${v.forms[0]} → ${PERSON_EL(p)} ___`, `${v.key} — ${v.ru}: ${PERSON_RU[p]}, ${tense}`, answer, candidates, stressNote(v), say, accept);
  const prompt = kind === "present" ? `${v.key} → ${PERSON_EL(p)} ___` : `${PERSON_EL(p)} ___`;
  const hint = kind === "present" ? `${v.ru}: ${PERSON_RU[p]}, ${tense}` : `${v.key} — ${v.ru}: ${PERSON_RU[p]}, ${tense}`;
  return choice(`past.${v.key}.${p}`, prompt, hint, answer, candidates, aoristExplain(v), say, accept);
}

function pastQuestions(): Question[] {
  const qs: Question[] = [];
  const irregular = AORISTS.filter((v) => v.type === "irr");
  for (const v of AORISTS) {
    const allowed = v.persons ?? [0, 1, 2, 3, 4, 5];
    const h = hash(v.key);
    const first = allowed[0];
    qs.push(aoristQuestion(v, first, "present"));
    // ήθελα — θέλαμε is not the aorist's stress rule, so the other past is asked only by person.
    const plural = v.type === "impf" ? [] : [3, 4].filter((p) => allowed.includes(p));
    if (plural.length) qs.push(aoristQuestion(v, plural[h % plural.length], "stress"));
    // Every verb also in «ты», «он» or «они»: the forms of every narrative.
    const rest = [1, 2, 5].filter((p) => allowed.includes(p) && p !== first);
    if (rest.length) qs.push(aoristQuestion(v, rest[h % rest.length], "person"));
  }
  // Irregular aorists: which verb is it?
  irregular.forEach((v) => {
    const h = hash(v.key);
    const pool = irregular.filter((o) => o.key !== v.key);
    const candidates = [0, 7, 13, 19, 23].map((d) => pool[(h + d) % pool.length].key);
    // A verb asked only in some persons is shown in the first of them (πέθανε, not πέθανα).
    const shown = v.forms[(v.persons ?? [0])[0]];
    qs.push(
      choice(
        `past.from.${v.key}`,
        `___ → ${shown}`,
        "Какой это глагол? Напиши его настоящее время (я)",
        v.key,
        candidates,
        v.onlyPast
          ? `${shown} — прошедшее от ${v.key}: прошедшее время у него одно, его нужно запомнить`
          : `${shown} — аорист от ${v.key}${v.alsoPresent ? ` и ${v.alsoPresent}` : ""}: неправильный аорист, его нужно запомнить`,
        `${v.key} — ${shown}`,
        v.alsoPresent ? [v.alsoPresent] : undefined,
      ),
    );
  });
  return qs;
}

// ---------- pronouns ----------

const ACC_CLITIC: Record<Gender, [string, string]> = { m: ["τον", "τους"], f: ["την", "τις"], n: ["το", "τα"] };
const GENDERS: Gender[] = ["m", "f", "n"];

/** The short «кого? что?» before a verb: την loses its ν by the article's rule (τη βλέπω, την ξέρω). */
function accClitic(g: Gender, pl: boolean, verb: string): string {
  const c = ACC_CLITIC[g][pl ? 1 : 0];
  return c === "την" && !needsN(verb) ? "τη" : c;
}

const toClitic = (g: Gender, pl: boolean) => (pl ? "τους" : g === "f" ? "της" : "του");

function pronounQuestions(): Question[] {
  const qs: Question[] = [];
  for (const [verb, objects] of DIRECT) {
    for (const o of objects) {
      const x = spec(o);
      const { g } = x.noun;
      const obj = art(x.noun, sl(x.pl, "acc"));
      const c = accClitic(g, x.pl, verb);
      const answer = `${cap(c)} ${verb}`;
      const otherGenders = GENDERS.filter((o2) => o2 !== g).map((o2) => `${cap(accClitic(o2, x.pl, verb))} ${verb}`);
      const fem = c === "τη" || c === "την";
      const form = fem ? `τη(ν): ν решает следующее слово, здесь глагол — ${c} ${verb}` : `${c}, как артикль (${obj})`;
      qs.push(
        choice(
          `pron.${verb}.${x.id}`,
          `${cap(verb)} ${obj}. → ___`,
          `Скажи короче: короткое местоимение вместо слова (${nounRu(x)})`,
          answer,
          [`${cap(toClitic(g, x.pl))} ${verb}`, `${cap(verb)} ${c}`, ...otherGenders],
          `Кого? что? — ${form}. Короткое местоимение стоит перед глаголом`,
          `${answer}.`,
        ),
      );
    }
    // With δεν: δεν first, then the short pronoun, then the verb (one object per verb, picked by a hash).
    const o = objects[hash(verb) % objects.length];
    const x = spec(o);
    const obj = art(x.noun, sl(x.pl, "acc"));
    const c = accClitic(x.noun.g, x.pl, verb);
    const answer = `Δεν ${c} ${verb}`;
    qs.push(
      choice(
        `pron.neg.${verb}.${x.id}`,
        `Δεν ${verb} ${obj}. → ___`,
        `Скажи короче, с отрицанием (${nounRu(x)})`,
        answer,
        [`${cap(c)} δεν ${verb}`, `Δεν ${verb} ${c}`, ...GENDERS.filter((g2) => g2 !== x.noun.g).map((g2) => `Δεν ${accClitic(g2, x.pl, verb)} ${verb}`)],
        `Порядок: δεν — короткое местоимение — глагол: Δεν τον βλέπω, Δεν το ξέρω`,
        `${answer}.`,
      ),
    );
  }
  for (const row of INDIRECT) {
    const tail = row.object ? ` ${row.object}` : "";
    for (const t of row.to) {
      const x = spec(t);
      const to = withSe(x.noun, sl(x.pl, "acc") as "accSg" | "accPl")!;
      const c = toClitic(x.noun.g, x.pl);
      const answer = `${cap(c)} ${row.verb}${tail}`;
      const acc = ACC_CLITIC[x.noun.g][x.pl ? 1 : 0];
      // «Το δίνω το κλειδί», «Τις δείχνω τις φωτογραφίες» are grammatical (the object doubled): not offered.
      const doubles = (w: string) => row.object.split(" ")[0] === w.toLocaleLowerCase("el");
      qs.push(
        choice(
          `pron.to.${row.verb}.${x.id}`,
          `${cap(row.verb)}${tail} ${to}. → ___`,
          `Кому? — скажи короче: короткое местоимение вместо «${to}» (${nounRu(x)})`,
          answer,
          [
            !doubles(acc) && `${cap(acc)} ${row.verb}${tail}`,
            `${cap(row.verb)} ${c}${tail}`,
            x.pl ? !doubles("τις") && `Τις ${row.verb}${tail}` : `${cap(x.noun.g === "f" ? "του" : "της")} ${row.verb}${tail}`,
            `${x.pl ? "Του" : "Τους"} ${row.verb}${tail}`,
          ],
          `Кому? — короткое «кому?»: ${to} → ${c}. Оно стоит перед глаголом: ${answer}`,
          `${answer}.`,
        ),
      );
    }
    // With δεν: Δεν του τηλεφωνώ (the first person of the row).
    const x = spec(row.to[0]);
    const to = withSe(x.noun, sl(x.pl, "acc") as "accSg" | "accPl")!;
    const c = toClitic(x.noun.g, x.pl);
    const answer = `Δεν ${c} ${row.verb}${tail}`;
    qs.push(
      choice(
        `pron.neg.to.${row.verb}.${x.id}`,
        `Δεν ${row.verb}${tail} ${to}. → ___`,
        `Кому? — скажи короче, с отрицанием (${nounRu(x)})`,
        answer,
        [`${cap(c)} δεν ${row.verb}${tail}`, `Δεν ${row.verb} ${c}${tail}`, `Δεν ${ACC_CLITIC[x.noun.g][x.pl ? 1 : 0]} ${row.verb}${tail}`],
        `Порядок: δεν — короткое местоимение — глагол: ${answer}`,
        `${answer}.`,
      ),
    );
  }
  // με, σε, μας, σας as «кого?»
  const NOM = ["εγώ", "εσύ", "αυτός", "εμείς", "εσείς", "αυτοί"];
  for (const f of ME_FRAMES) {
    const w = WHO[f.who];
    const atStart = f.prompt.startsWith("___");
    const fix = (t: string) => (atStart ? cap(t) : t);
    const answer = fix(w.whom);
    const line = (t: string) => f.prompt.replace("___", fix(t));
    qs.push(
      choice(
        `pron.me.${f.key}`,
        f.prompt,
        `«${f.ru}» — короткое местоимение`,
        answer,
        [fix(w.to === w.whom ? WHO[(f.who + 1) % 6].whom : w.to), fix(NOM[f.who]), fix(WHO[(f.who + 1) % 6].whom)],
        `«Кого?» — με, σε, τον, την, το, μας, σας, τους, τις, τα, перед глаголом: ${line(w.whom)}`,
        line(w.whom),
      ),
    );
  }
  for (const { prep, ru, who } of FULL_PREPS) {
    FULL_FORMS.forEach((f, i) => {
      if (!who.includes(f.who)) return;
      const full = (w: string) => (prep === "χωρίς" && (w === "μένα" || w === "σένα") ? "ε" + w : w);
      const answer = `${prep} ${full(f.full)}`;
      const wrongPerson = [1, 2, 4].map((d) => `${prep} ${full(FULL_FORMS[(i + d) % FULL_FORMS.length].full)}`);
      const elided = prep !== "χωρίς" && (f.full === "μένα" || f.full === "σένα");
      qs.push(
        choice(
          `pron.full.${prep}.${f.who}`,
          `${prep} + ${f.who} → ___`,
          `${ru} + «${f.ru}»: полная форма после предлога`,
          answer,
          [`${prep} ${f.who}`, f.short && `${prep} ${f.short}`, ...wrongPerson],
          `После предлога — полная форма: εμένα, εσένα, αυτόν, αυτή(ν), εμάς, εσάς, αυτούς, αυτές${elided ? `. После гласной ε- часто пропадает: ${prep} μένα = ${prep} εμένα` : ""}`,
          answer,
          f.also ? [`${prep} ${f.also}`] : undefined,
        ),
      );
    });
  }
  return qs;
}

// ---------- numbers ----------

function numberNotes(n: number, g: Gender, counted: boolean): string {
  const notes: string[] = [];
  const last = n % 10;
  const teen = n % 100;
  if ([1, 3, 4].includes(last) || [13, 14].includes(teen)) {
    notes.push(g === "n" ? "1, 3, 4 в среднем роде: ένα, τρία, τέσσερα (и в составных)" : g === "f" ? "1, 3, 4 в женском роде: μία, τρεις, τέσσερις (и в составных)" : "1, 3, 4 в мужском роде: ένας, τρεις, τέσσερις (и в составных)");
  }
  const h = Math.floor((n % 1000) / 100);
  if (h === 1 && n % 100) notes.push("100 перед следующим числом — εκατόν");
  if (h > 1 || Math.floor(n / 1000) === 1) notes.push("сотни 200–900 и χίλια согласуются по роду, как прилагательные: διακόσιοι, διακόσιες, διακόσια");
  if (n >= 2000) notes.push("χιλιάδες — женского рода: δύο, τρεις χιλιάδες");
  if (n > 20 && n % 10 && n < 100) notes.push("составные — без «и»");
  if (counted && n > 1) notes.push("после любого числа, кроме 1, — множественное число");
  return notes.length ? cap(notes.join("; ")) : "";
}

function numbersQuestions(): Question[] {
  const qs: Question[] = [];
  const other = (g: Gender) => GENDERS.filter((o) => o !== g);
  for (const n of EUROS) {
    const words = numberWords(n, "n");
    const parts = words.split(" ");
    const candidates = [
      ...other("n").map((g) => `${numberWords(n, g)} ευρώ`),
      words.includes("εκατόν ") && `${words.replace("εκατόν ", "εκατό ")} ευρώ`,
      n >= 2000 && `${words.replace(/χιλιάδες/, "χίλια")} ευρώ`,
      parts.length > 1 && `${[...parts.slice(0, -1), "και", parts[parts.length - 1]].join(" ")} ευρώ`,
      `${numberWords(n + 1, "n")} ευρώ`,
      `${numberWords(n + 10, "n")} ευρώ`,
    ];
    qs.push(
      choice(
        `num.eur.${n}`,
        `${n} € → ___`,
        "Сколько стоит? Напиши словами",
        `${words} ευρώ`,
        candidates,
        [`Το ευρώ — средний род и не меняется`, numberNotes(n, "n", false)].filter(Boolean).join(". "),
        `${cap(words)} ευρώ.`,
      ),
    );
  }
  for (const [e, c] of PRICES) {
    const E = numberWords(e, "n");
    const C = numberWords(c, "n");
    const answer = `${E} ευρώ και ${C} λεπτά`;
    const half = c === 50 ? HALF_EURO[e] : undefined;
    if (c === 50 && !half) throw new Error(`drills: no HALF_EURO for ${e}`);
    qs.push(
      choice(
        `num.price.${e}.${c}`,
        `${e},${c} € → ___`,
        "Сколько стоит? Евро и центы словами",
        answer,
        [...other("n").map((g) => `${numberWords(e, g)} ευρώ και ${C} λεπτά`), `${E} ευρώ και ${C} λεπτό`, `${numberWords(e + 1, "n")} ευρώ και ${C} λεπτά`, `${E} ευρώ και ${numberWords(c + 10, "n")} λεπτά`],
        `Центы — λεπτά: ${answer}; в речи короче: ${E} και ${C}${half ? `, или ${half} ευρώ` : ""}. Το ευρώ не меняется`,
        `${cap(answer)}.`,
        [`${E} και ${C}`, `${E} ευρώ και ${C}`, ...(half ? [`${half} ευρώ`, half] : [])],
      ),
    );
  }
  for (const { noun: key, numbers } of COUNTED) {
    const noun = NOUN.get(key)!;
    for (const n of numbers) {
      const nounForm = form(noun, n === 1 ? "nomSg" : "nomPl")!;
      const answer = `${numberWords(n, noun.g)} ${nounForm}`;
      const otherForm = form(noun, n === 1 ? "nomPl" : "nomSg")!;
      qs.push(
        choice(
          `num.noun.${n}.${key}`,
          `${n} · ${art(noun, "nomSg")} → ___`,
          `Сколько? Число и слово (кто? что?)`,
          answer,
          [
            ...other(noun.g).map((g) => `${numberWords(n, g)} ${nounForm}`),
            `${numberWords(n, noun.g)} ${otherForm}`,
            // «τρεις χιλιάδες ανθρώπων» is formal Greek, not a mistake: no genitive after thousands.
            n > 1 && n < 2000 && `${numberWords(n, noun.g)} ${form(noun, "genPl") ?? ""}`,
            `${numberWords(n + 1, noun.g)} ${nounForm}`,
          ],
          `${art(noun, "nomSg")} — ${noun.g === "m" ? "мужской" : noun.g === "f" ? "женский" : "средний"} род. ${numberNotes(n, noun.g, true)}`,
          `${cap(answer)}.`,
        ),
      );
    }
  }
  ORDINALS.forEach((stem, i) => {
    for (const x of ORDINAL_NOUNS) {
      const answer = stem + ORDINAL_END[x.g];
      qs.push(
        choice(
          `num.ord.${i + 1}.${x.key}`,
          `${x.article} ___ ${x.key}`,
          `${i + 1}-й`,
          answer,
          [...GENDERS.filter((g) => g !== x.g).map((g) => stem + ORDINAL_END[g]), numberWords(i + 1, x.g)],
          "Порядковые числительные изменяются как καλός: πρώτος, πρώτη, πρώτο; δεύτερος, δεύτερη, δεύτερο",
          `${cap(x.article)} ${answer} ${x.key}.`,
        ),
      );
    }
  });
  return qs;
}

// ---------- time ----------

const MIN_AND: Record<number, string> = { 10: "δέκα", 15: "τέταρτο", 20: "είκοσι", 30: "μισή" };
const MIN_TO: Record<number, string> = { 20: "είκοσι", 15: "τέταρτο", 10: "δέκα", 5: "πέντε" };
/** 1:30 … 12:30 in one word (τεσσερισήμισι is taught; the others are accepted too). */
const HALF = ["", "μιάμιση", "δυόμισι", "τρεισήμισι", "τεσσερισήμισι", "πεντέμισι", "εξίμισι", "εφτάμισι", "οχτώμισι", "εννιάμισι", "δεκάμισι", "εντεκάμισι", "δωδεκάμισι"];

const hourWord = (h: number) => numberWords(h, "f");
const at = (h: number) => `${h === 1 ? "στη" : "στις"} ${hourWord(h)}`;

function clockPhrase(h: number, m: number): string {
  if (m === 0) return at(h);
  if (m <= 30) return `${at(h)} και ${MIN_AND[m]}`;
  return `${at((h % 12) + 1)} παρά ${MIN_TO[60 - m]}`;
}

function timeQuestions(): Question[] {
  const qs: Question[] = [];
  for (const [h, m] of CLOCK) {
    const answer = clockPhrase(h, m);
    const next = (h % 12) + 1;
    const shown = m > 30 ? next : h;
    const neuter = numberWords(shown, "n") !== hourWord(shown) ? answer.replace(hourWord(shown), numberWords(shown, "n")).replace(/^στη /, "στο ") : null;
    const candidates = [
      neuter,
      shown === 1 && answer.replace(/^στη /, "στις "),
      m > 30 && `${at(h)} παρά ${MIN_TO[60 - m]}`,
      m > 30 && `${at(next)} και ${MIN_TO[60 - m]}`,
      m > 0 && m <= 30 && `${at(h)} παρά ${MIN_AND[m]}`,
      m > 0 && m <= 30 && `${at(next)} και ${MIN_AND[m]}`,
      m === 30 && `${at(h)} και μισό`,
      m === 0 && `${at(next)}`,
      m === 0 && `${at(h)} και μισή`,
    ];
    // 6:30 in one word is spelled both εξίμισι and εξήμισι.
    const halves = m === 30 ? [HALF[h], ...(h === 6 ? ["εξήμισι"] : [])] : [];
    const accept = m === 0 ? [] : [`${at(h)} και ${numberWords(m, "n")}`, ...halves.map((w) => `${h === 1 ? "στη" : "στις"} ${w}`)];
    const notes = ["Во сколько — στις + время, в час — στη μία", "час — женского рода: μία, τρεις, τέσσερις"];
    if (m > 0) notes.push(m <= 30 ? "до половины — και" : "после половины — παρά и следующий час (говорят и как на цифровых часах: πέντε και σαράντα)");
    const ask = CLOCK_PROMPTS[hash(`${h}.${m}`) % CLOCK_PROMPTS.length];
    qs.push(
      choice(
        `time.clock.${h}.${m}`,
        `${ask} — ___`,
        `${h}:${String(m).padStart(2, "0")} — во сколько? Напиши словами`,
        answer,
        candidates,
        notes.join("; "),
        `${cap(answer)}.`,
        accept.filter((a) => a !== answer),
      ),
    );
  }
  for (const d of DAYS) {
    const a = d.g === "n" ? "το" : needsN(d.el) ? "την" : "τη";
    const answer = `${a} ${d.el}`;
    const nom = `${d.g === "n" ? "το" : "η"} ${d.el}`;
    qs.push(
      choice(
        `time.day.${d.el}`,
        "Έρχομαι ___.",
        d.ru,
        answer,
        ["σ" + answer, d.g === "f" && a === "την" ? `τη ${d.el}` : `σε ${d.el}`, nom, `σε ${d.el}`],
        `«Когда?» — день с артиклем в винительном, без σε: τη Δευτέρα, το Σάββατο${a === "την" ? ". Перед τ, π, κ — την" : ""}`,
        `Έρχομαι ${answer}.`,
      ),
    );
    qs.push(
      choice(
        `time.every.${d.el}`,
        "Δουλεύω ___.",
        d.every,
        `κάθε ${d.el}`,
        [`κάθε ${answer}`, `κάθε ${nom}`, answer],
        "«Каждый» — κάθε без артикля: κάθε Δευτέρα, κάθε μέρα",
        `Δουλεύω κάθε ${d.el}.`,
      ),
    );
  }
  for (const mo of MONTHS) {
    const answer = `τον ${mo.acc}`;
    qs.push(
      choice(
        `time.month.${mo.nom}`,
        "Πάμε στην Ελλάδα ___.",
        mo.ru,
        answer,
        [`στον ${mo.acc}`, `τον ${mo.nom}`, `τον ${mo.gen}`, `ο ${mo.nom}`],
        "Месяц — τον + винительный, без σε, как τη Δευτέρα: τον Ιούλιο",
        `Πάμε στην Ελλάδα ${answer}.`,
      ),
    );
  }
  for (const s of SEASONS) {
    const [a, w] = s.when.split(" ");
    qs.push(
      choice(
        `time.season.${w}`,
        s.frame,
        s.ru,
        s.when,
        [`σ${a} ${w}`, s.nom, `σε ${s.nom}`],
        "Время года — артикль в винительном, без σε: τον χειμώνα, το καλοκαίρι",
        s.frame.replace("___", s.when),
      ),
    );
  }
  for (const [d, m] of DATES) {
    const mo = MONTHS[m - 1];
    const fem = numberWords(d, "f");
    const answer = d === 1 ? `την πρώτη ${mo.gen}` : `στις ${fem} ${mo.gen}`;
    const candidates =
      d === 1
        ? [`στις πρώτη ${mo.gen}`, `στις μία ${mo.gen}`, `την πρώτη ${mo.nom}`]
        : [
            `στις ${fem} ${mo.nom}`,
            // «στις είκοσι ένα Μαρτίου» is what many Greeks say: the neuter is not offered as wrong for 21, 31.
            numberWords(d, "n") !== fem && !(d > 20 && d % 10 === 1) && `στις ${numberWords(d, "n")} ${mo.gen}`,
            `στις ${fem} ${mo.acc}`,
            `στις ${fem} τον ${mo.acc}`,
          ];
    qs.push(
      choice(
        `time.date.${d}.${m}`,
        "Τα γενέθλιά μου είναι ___.",
        `${d} ${mo.ruGen} — когда?`,
        answer,
        candidates,
        d === 1
          ? "Первое число — порядковое, с την: την πρώτη Μαΐου; месяц — в родительном"
          : "Дата — στις + число в женском роде (στις τρεις, στις είκοσι μία) + месяц в родительном: Μαΐου, Δεκεμβρίου",
        `Τα γενέθλιά μου είναι ${answer}.`,
        undefined,
        true,
      ),
    );
  }
  for (const y of YEARS) {
    const words = numberWords(y, "n");
    const answer = `το ${words}`;
    qs.push(
      choice(
        `time.year.${y}`,
        "Αυτό έγινε ___.",
        `в ${y} году`,
        answer,
        [`στο ${words}`, y >= 2000 && `το ${words.replace("χιλιάδες", "χίλια")}`, `το ${numberWords(y, "f")}`, `στο ${y}`, `το ${numberWords(y + 1, "n")}`],
        `Год — το + число, без предлога${y >= 2000 ? "; две тысячи — δύο χιλιάδες" : ""}`,
        `Αυτό έγινε ${answer}.`,
        undefined,
        true,
      ),
    );
  }
  for (const f of TIME_FRAMES) {
    qs.push(choice(`time.frame.${f.key}`, f.prompt, f.ru, f.answer, f.wrong, f.note, f.prompt.replace("___", f.answer), f.accept));
  }
  return qs;
}

// ---------- prepositions ----------

const SE_ARTICLES = ["στον", "στην", "στη", "στο", "στους", "στις", "στα"];

function prepositionQuestions(): Question[] {
  const qs: Question[] = [];
  for (const s of SE_NOUNS) {
    const x = spec(s);
    const acc = sl(x.pl, "acc") as "accSg" | "accPl";
    const answer = withSe(x.noun, acc)!;
    const f = form(x.noun, acc)!;
    const wrong = SE_ARTICLES.map((a) => `${a} ${f}`).sort((a, b) => hash(a) - hash(b));
    const fem = x.noun.g === "f" && !x.pl;
    // The real mistake first: στη / στην (the checker accepts a kept ν, so «στην Λάρνακα» drops out).
    const twin = answer.startsWith("στην ") ? `στη ${f}` : answer.startsWith("στη ") ? `στην ${f}` : null;
    qs.push(
      choice(
        `prep.σε.${x.id}`,
        `σε + ${art(x.noun, sl(x.pl, "nom"))} → ___`,
        `в, на, к — ${nounRu(x)}`,
        answer,
        [twin, `σε ${art(x.noun, acc)}`, ...wrong],
        `σε + артикль пишется слитно: στον, στη(ν), στο, στους, στις, στα${fem ? ". στην — перед гласной и κ, π, τ, μπ, ντ, γκ, τσ, τζ, ξ, ψ, иначе στη" : ""}`,
        answer,
      ),
    );
  }
  for (const { prep, ru, nouns } of PREP_NOUNS) {
    for (const s of nouns) {
      const x = spec(s);
      const answer = `${prep} ${art(x.noun, sl(x.pl, "acc"))}`;
      const gen = withArticle(x.noun, sl(x.pl, "gen"));
      qs.push(
        choice(
          `prep.${prep}.${x.id}`,
          `${prep} + ${art(x.noun, sl(x.pl, "nom"))} → ___`,
          `${ru} — ${nounRu(x)}`,
          answer,
          prep === "μέχρι"
            ? // «μέχρι στο» (colloquial) and «μέχρι της» (formal) both occur, so neither is offered as wrong.
              [
                `${prep} ${art(x.noun, sl(x.pl, "nom"))}`,
                `${prep} σε ${art(x.noun, sl(x.pl, "acc"))}`,
                ...GENDERS.filter((g) => g !== x.noun.g).map((g) => {
                  const f = form(x.noun, sl(x.pl, "acc"))!;
                  return `${prep} ${article(g, sl(x.pl, "acc"), f)} ${f}`;
                }),
              ]
            : [`${prep} ${art(x.noun, sl(x.pl, "nom"))}`, gen && `${prep} ${gen}`, `${prep} σ${art(x.noun, sl(x.pl, "acc"))}`],
          `После любого предлога — винительный (кого? что?): ${answer}. По-русски падежи разные, по-гречески один`,
          answer,
          // «μέχρι στην πλατεία» is colloquial and correct.
          prep === "μέχρι" ? [`${prep} ${withSe(x.noun, sl(x.pl, "acc") as "accSg" | "accPl")}`] : undefined,
        ),
      );
    }
  }
  for (const p of PLACES) {
    for (const s of p.nouns) {
      const x = spec(s);
      const acc = art(x.noun, "accSg");
      const nom = art(x.noun, "nomSg");
      const answer = p.with === "σε" ? `${p.adv} ${withSe(x.noun, "accSg")}` : `${p.adv} από ${acc}`;
      const candidates =
        p.with === "σε"
          ? [`${p.adv} ${acc}`, `${p.adv} σε ${acc}`, `${p.adv} ${nom}`]
          : [`${p.adv} από ${nom}`, `${p.adv} ${acc}`, `${p.adv} από ${art(x.noun, "genSg")}`];
      const also = p.also === "σε" ? `${p.adv} ${withSe(x.noun, "accSg")}` : p.also === "από" ? `${p.adv} από ${acc}` : null;
      qs.push(
        choice(
          `prep.${p.adv}.${x.id}`,
          "Είναι ___.",
          `${p.ru} — ${nom}`,
          answer,
          candidates,
          `${p.adv} ${p.with}${p.also ? ` (или ${p.adv} ${p.also})` : ""} + винительный: ${answer}${p.with === "σε" || p.also === "σε" ? "; σε сливается с артиклем" : ""}`,
          `Είναι ${answer}.`,
          also ? [also] : undefined,
        ),
      );
    }
  }
  for (const f of PREP_FRAMES) {
    qs.push(choice(`prep.which.${f.key}`, f.prompt, f.ru, f.answer, f.wrong, f.note, f.prompt.replace("___", f.answer), f.accept));
  }
  return qs;
}

// ---------- adjectives ----------

/** The adjective in a gender and slot (no genitive: the course has not taught it yet). */
function adjForm(a: Adjective, g: Gender, slot: Slot): string {
  if (a.fixed) return a.key;
  const stem = a.key.slice(0, -2);
  const pl = slot.endsWith("Pl");
  // καλός, ακριβός: the stress is on the ending and stays there (καλό, καλοί, καλές, καλά).
  const STRESSED: Record<string, string> = { ος: "ός", ο: "ό", οι: "οί", ους: "ούς", α: "ά" };
  const end = (e: string) => (a.key.endsWith("ός") ? STRESSED[e] : e);
  if (g === "f") return pl ? a.f.slice(0, -1) + (/[άή]$/.test(a.f) ? "ές" : "ες") : a.f;
  if (g === "n") return stem + end(pl ? "α" : "ο");
  return stem + end({ nomSg: "ος", accSg: "ο", nomPl: "οι", accPl: "ους" }[slot as "nomSg"]!);
}

/** Every inflected form the drill tables generate → its dictionary form, for the «only taught words» test. */
export function paradigms(): Map<string, string> {
  const map = new Map<string, string>();
  for (const v of AORISTS) v.forms.forEach((f) => f && map.set(f, v.forms.find(Boolean)!));
  for (const v of VERBS) v.forms.forEach((f) => map.set(f, v.key));
  for (const x of NOUN.values()) for (const f of x.forms) if (f) map.set(f, x.key);
  for (const a of ADJECTIVES)
    for (const g of GENDERS) for (const s of ["nomSg", "accSg", "nomPl", "accPl"] as Slot[]) map.set(adjForm(a, g, s), a.key);
  for (const g of GENDERS) for (const f of POLYS[g]) map.set(f, "πολύς");
  for (const n of [200, 300, 400, 500, 600, 700, 800, 900, 1000]) for (const g of GENDERS) map.set(numberWords(n, g), numberWords(n, "n"));
  for (const [stem, g] of ORDINALS.flatMap((s) => GENDERS.map((g) => [s, g] as const))) map.set(stem + ORDINAL_END[g], stem + "ος");
  for (const [k, stem] of Object.entries(COMPARATIVE)) for (const g of GENDERS) for (const e of ENDING[g]) map.set(stem + e, k);
  return map;
}

const SLOT_Q: Partial<Record<Slot, string>> = {
  nomSg: "кто? что?",
  accSg: "кого? что?",
  nomPl: "мн. ч.: кто? что?",
  accPl: "мн. ч.: кого? что?",
};

const phrase = (a: Adjective, noun: Noun, slot: Slot, g: Gender = noun.g) => {
  const af = adjForm(a, g, slot);
  return `${article(noun.g, slot, af)} ${af} ${form(noun, slot)}`;
};

const ENDING: Record<Gender, [string, string]> = { m: ["ος", "οι"], f: ["η", "ες"], n: ["ο", "α"] };

function adjectiveQuestions(): Question[] {
  const qs: Question[] = [];
  for (const a of ADJECTIVES) {
    for (const k of a.nouns) {
      const sgOnly = k.endsWith("!");
      const noun = NOUN.get(sgOnly ? k.slice(0, -1) : k)!;
      const all: Slot[] = sgOnly || !form(noun, "nomPl") ? ["nomSg", "accSg"] : ["nomSg", "accSg", "nomPl", "accPl"];
      // The masculine nominative is the dictionary form itself (ο νέος δάσκαλος): nothing to agree.
      const slots = noun.g === "m" && !a.fixed ? all.filter((x) => x !== "nomSg") : all;
      const slot = slots[hash(`${a.key}.${noun.key}`) % slots.length];
      const answer = phrase(a, noun, slot);
      const pl = slot.endsWith("Pl");
      const af = adjForm(a, noun.g, slot);
      const art0 = article(noun.g, slot, af);
      const candidates = a.fixed
        ? [`${art0} μπλέα ${form(noun, slot)}`, `${art0} μπλέο ${form(noun, slot)}`, `${art0} μπλέ ${form(noun, slot)}`]
        : [
            ...GENDERS.filter((g) => g !== noun.g).map((g) => `${art0} ${adjForm(a, g, slot)} ${form(noun, slot)}`),
            noun.g === "m" && slot.startsWith("acc") && `${art0} ${adjForm(a, "m", pl ? "nomPl" : "nomSg")} ${form(noun, slot)}`,
            `${art0} ${adjForm(a, noun.g, pl ? "nomSg" : "nomPl")} ${form(noun, slot)}`,
            ...GENDERS.flatMap((g) => (["nomSg", "nomPl", "accPl"] as Slot[]).map((s) => `${art0} ${adjForm(a, g, s)} ${form(noun, slot)}`)),
          ];
      const notes = [`Прилагательное повторяет род, число и падеж существительного: ${answer}`];
      if (a.fixed) notes.push("μπλε, γκρι, καφέ, ροζ не меняются");
      else if (noun.g === "m" && slot.startsWith("acc"))
        notes.push(
          !pl
            ? "в винительном мужской род теряет -ς — и прилагательное, и существительное"
            : form(noun, "accPl")!.endsWith("ους")
              ? "мн. ч.: -οι → -ους у обоих слов"
              : `мн. ч.: у прилагательного -οι → -ους; существительное — по своему типу (οι ${form(noun, "nomPl")} → τους ${form(noun, "accPl")})`,
        );
      else if (noun.g === "f" && /[αά]$/.test(a.f)) notes.push("если перед -ος гласная, женский род на -α");
      qs.push(
        choice(
          `adj.${a.key}.${noun.key}.${slot}`,
          `${a.key} + ${art(noun, "nomSg")} → ___`,
          `${a.ru}: ${SLOT_Q[slot]}`,
          answer,
          candidates,
          notes.join("; "),
          answer,
        ),
      );
    }
  }
  for (const [subj, ak, than] of COMPARE) {
    const s = spec(subj);
    const t = spec(than);
    const a = ADJECTIVES.find((x) => x.key === ak) ?? { key: ak, ru: ak, f: ak.slice(0, -2) + (ak.endsWith("ός") ? "ή" : "η"), nouns: [] };
    const slot = sl(s.pl, "nom");
    const af = adjForm(a, s.noun.g, slot);
    const subject = cap(art(s.noun, slot));
    const thanAcc = art(t.noun, sl(t.pl, "acc"));
    const comp = COMPARATIVE[ak] ? COMPARATIVE[ak] + ENDING[s.noun.g][s.pl ? 1 : 0] : null;
    // «Чем» (από + винительный) is drilled in «Предлоги»; here the comparative form only.
    qs.push(
      choice(
        `adj.cmp.${s.id}.${ak}.${t.id}`,
        `${subject} είναι ___ από ${thanAcc}.`,
        `${ak} — «более»`,
        `πιο ${af}`,
        [...GENDERS.filter((g) => g !== s.noun.g).map((g) => `πιο ${adjForm(a, g, slot)}`), comp && `πιο ${comp}`, af],
        `Сравнение: πιο + прилагательное в роде и числе того, что сравнивают${comp ? `; можно и ${comp}, но не πιο ${comp}` : ""}. «Чем» — από + винительный: από ${thanAcc}`,
        `${subject} είναι πιο ${af} από ${thanAcc}.`,
        comp ? [comp] : undefined,
      ),
    );
  }
  for (const r of MANY) {
    const i = (r.pl ? 2 : 0) + (r.acc ? 1 : 0);
    const answer = `${POLYS[r.g][i]} ${r.noun}`;
    qs.push(
      choice(
        `adj.many.${r.lemma.split(" ")[1]}`,
        r.frame,
        `${r.ru} (πολύς + ${r.lemma})`,
        answer,
        [`πολύ ${r.noun}`, ...GENDERS.filter((g) => g !== r.g).map((g) => `${POLYS[g][i]} ${r.noun}`), `πολύς ${r.noun}`, `${POLYS[r.g][r.pl ? i - 2 : i + 2]} ${r.noun}`]
          // «πολύ ζέστη / δουλειά», «πολύ κόσμος» are common in speech, so they are not offered as wrong.
          .filter((c) => !(!r.pl && (r.g === "f" || !r.acc) && c === `πολύ ${r.noun}`)),
        `Перед существительным «много» — πολύς в его роде, числе и падеже: πολύς, πολλή, πολύ — πολλοί, πολλές, πολλά; «кого? что?» — πολύ χρόνο, πολλούς φίλους. Две λ — в женском роде и во всём мн. ч${r.acc ? "." : ". После υπάρχει, υπάρχουν — «кто? что?»"}`,
        r.frame.replace("___", answer),
      ),
    );
  }
  return qs;
}

// ---------- future ----------

const FUTURE_ONE =
  "у είμαι, έχω, ξέρω, κάνω будущее только такое (θα κάνω — и «сделаю», и «буду делать»). θα πάω — «пойду, поеду»; «буду ходить» регулярно — θα πηγαίνω";
const FUTURE_LONG = "θα + настоящее — «буду делать»: долго или регулярно. «Сделаю один раз» (θα δω, θα φάω) — другая форма, в разделе 6";

function futureQuestions(): Question[] {
  const qs: Question[] = [];
  const verb = (key: string) => {
    const v = VERBS.find((x) => x.key === key);
    if (!v) throw new Error(`drills: no verb ${key}`);
    return v;
  };
  // By person: only the verbs whose future has one form. Two persons and one with δεν, picked by a hash.
  for (const key of FUTURE_VERBS) {
    const v = verb(key);
    const h = hash(key);
    const pos = [h % 6, (h + 3) % 6];
    const neg = (h + 1) % 6;
    for (const p of pos) {
      const f = v.forms[p];
      const others = [1, 2, 4].map((d) => v.forms[(p + d) % 6]).filter((o) => o !== f);
      qs.push(
        choice(
          `fut.${key}.${p}`,
          `${PERSONS[p]} ___`,
          `${key} — ${v.ru}: ${PERSON_RU[p]}, будущее`,
          `θα ${f}`,
          [f, ...others.map((o) => `θα ${o}`)],
          `θα + настоящее время: θα не меняется и стоит перед глаголом, лицо показывает глагол. ${cap(FUTURE_ONE)}`,
          `${cap(PERSONS[p])} θα ${f}.`,
          withThird(p, [`θα ${f}`, ...(v.alt?.[p]?.map((x) => `θα ${x}`) ?? [])]).slice(1),
        ),
      );
    }
    const f = v.forms[neg];
    qs.push(
      choice(
        `fut.neg.${key}.${neg}`,
        `${PERSONS[neg]} ___`,
        `${key} — ${v.ru}: ${PERSON_RU[neg]}, будущее, отрицание`,
        `δεν θα ${f}`,
        [`θα δεν ${f}`, `δεν ${f}`, ...[1, 3].map((d) => `δεν θα ${v.forms[(neg + d) % 6]}`).filter((o) => o !== `δεν θα ${f}`)],
        "Отрицание — δεν θα, не θα δεν: Δεν θα είμαι στο σπίτι",
        `${cap(PERSONS[neg])} δεν θα ${f}.`,
        withThird(neg, [`δεν θα ${f}`, ...(v.alt?.[neg]?.map((x) => `δεν θα ${x}`) ?? [])]).slice(1),
      ),
    );
  }
  // In the lessons' sentences.
  for (const r of FUTURE_FRAMES) {
    const v = verb(r.verb);
    const f = v.forms[r.p];
    const atStart = /(^|[.!?] )___/.test(r.prompt);
    const fix = (t: string) => (atStart ? cap(t) : t);
    const cl = r.clitic ? `${r.clitic} ` : "";
    const answer = fix(`${r.neg ? "δεν " : ""}θα ${cl}${f}`);
    const otherPersons = [1, 3].map((d) => v.forms[(r.p + d) % 6]).filter((o) => o !== f);
    const candidates = r.wrong
      ? r.wrong
      : r.neg
      ? [`θα δεν ${cl}${f}`, ...otherPersons.map((o) => `δεν θα ${cl}${o}`)]
      : r.clitic
        ? [`θα ${f} ${r.clitic}`, `${r.clitic} θα ${f}`, ...otherPersons.map((o) => `θα ${r.clitic} ${o}`)]
        : otherPersons.map((o) => `θα ${o}`);
    const one = FUTURE_VERBS.includes(r.verb) || r.verb === "περιμένω";
    const notes = [
      r.neg ? "Отрицание — δεν θα, не θα δεν" : r.clitic ? "Короткое местоимение — после θα, перед глаголом: Θα σου γράφω" : "θα + настоящее время, лицо показывает глагол",
      one ? (r.verb === "περιμένω" ? "у περιμένω будущее одно: θα περιμένω" : FUTURE_ONE) : FUTURE_LONG,
      ...(r.accept?.length ? [`здесь можно и ${r.accept.join(", ")}`] : []),
    ];
    qs.push(
      choice(
        `fut.f.${r.verb}.${r.p}${r.neg ? ".neg" : ""}`,
        r.prompt,
        `${r.verb} — ${r.ru}, будущее с θα`,
        answer,
        candidates.map(fix),
        cap(notes.join("; ")),
        r.prompt.replace("___", answer),
        r.accept?.map(fix),
      ),
    );
  }
  return qs;
}

// ---------- нравится, болит ----------

const HAS_RU = ["у меня", "у тебя", "у него", "у неё", "у нас", "у вас", "у них"];
/** «Мне нравится» with stress (Εμένα μου αρέσει, e3-l06): right for я, ты, мы, вы. */
const STRESSED_TO: Record<number, string> = { 0: "Εμένα", 1: "Εσένα", 4: "Εμάς", 5: "Εσάς" };

/**
 * The other right ways to type an answer of this drill: the stressed full form before the short one
 * (Εμένα μου αρέσει, Εμάς μας άρεσαν, Εμένα με πονάει — я, ты, мы, вы; e3-l06, e5) and άρεσαν → αρέσανε.
 * `shorts` are the short pronouns that are right (με and μου for πονάει), `rest` the words after them.
 */
function likeVariants(i: number, shorts: string[], rest: string, answer: string, neg = false): string[] {
  const tails = [rest, ...(rest.endsWith("άρεσαν") ? [rest.replace(/άρεσαν$/, "αρέσανε")] : [])];
  const out: string[] = [];
  for (const s of shorts)
    for (const t of tails) {
      out.push(neg ? `Δεν ${s} ${t}` : `${cap(s)} ${t}`);
      if (STRESSED_TO[i]) out.push(`${STRESSED_TO[i]} ${neg ? "δεν " : ""}${s} ${t}`);
    }
  return [...new Set(out)].filter((x) => x !== answer);
}

function likesQuestions(): Question[] {
  const qs: Question[] = [];
  for (const [s, who] of LIKED) {
    const x = spec(s);
    const subj = art(x.noun, sl(x.pl, "nom"));
    const verb = x.pl ? "αρέσουν" : "αρέσει";
    const otherVerb = x.pl ? "αρέσει" : "αρέσουν";
    for (const i of who) {
      const w = WHO[i];
      const answer = `${cap(w.to)} ${verb}`;
      qs.push(
        choice(
          `like.${x.id}.${i}`,
          `___ ${subj}.`,
          `${x.pl ? "нравятся" : "нравится"}: ${w.ru}`,
          answer,
          [`${cap(w.to)} ${otherVerb}`, w.whom !== w.to && `${cap(w.whom)} ${verb}`, `${cap(WHO[(i + 1) % 7].to)} ${verb}`, `${cap(WHO[(i + 2) % 7].to)} ${verb}`],
          `Кому нравится — короткое «кому?»: ${w.to}. ${x.pl ? "Нравится многое — αρέσουν" : "Нравится одно — αρέσει"}: глагол согласуется с тем, что нравится`,
          `${answer} ${subj}.`,
          likeVariants(i, [w.to], verb, answer),
        ),
      );
    }
    const acc = art(x.noun, sl(x.pl, "acc"));
    const gen = withArticle(x.noun, sl(x.pl, "gen"));
    const otherNumber = withArticle(x.noun, sl(!x.pl, "nom"));
    qs.push(
      choice(
        `like.what.${x.id}`,
        `Μου ${verb} ___.`,
        `${nounRu(x)} — что нравится?`,
        subj,
        [acc, gen, otherNumber],
        `То, что нравится, — подлежащее, в именительном: Μου αρέσει η θάλασσα (не τη θάλασσα). ${x.pl ? "Много — αρέσουν" : "Одно — αρέσει"}`,
        `Μου ${verb} ${subj}.`,
      ),
    );
  }
  for (const r of LIKE_NOT) {
    const w = WHO[r.who];
    const verb = r.pl ? "αρέσουν" : "αρέσει";
    const answer = `Δεν ${w.to} ${verb}`;
    qs.push(
      choice(
        `like.not.${r.el.split(" ")[1]}.${r.who}`,
        `___ ${r.el}.`,
        `не ${r.pl ? "нравятся" : "нравится"}: ${w.ru} (${r.ru})`,
        answer,
        [`${cap(w.to)} δεν ${verb}`, w.whom !== w.to && `Δεν ${w.whom} ${verb}`, `Δεν ${w.to} ${r.pl ? "αρέσει" : "αρέσουν"}`, `Όχι ${w.to} ${verb}`],
        `δεν стоит перед коротким местоимением: Δεν μου αρέσει η ζέστη. ${r.pl ? "Много — αρέσουν" : "Одно — αρέσει"}`,
        `${answer} ${r.el}.`,
        likeVariants(r.who, [w.to], verb, answer, true),
      ),
    );
  }
  for (const r of LIKE_NA) {
    const w = WHO[r.who];
    const tail = r.tail ? ` ${r.tail}` : "";
    const answer = `να ${r.right}`;
    qs.push(
      choice(
        `like.na.${r.right}.${r.who}`,
        `${cap(w.to)} αρέσει ___${tail}.`,
        `${w.ru} нравится ${r.ru}`,
        answer,
        [r.right, ...r.wrong.map((x) => `να ${x}`)],
        `«Нравится делать» — αρέσει να + глагол в лице того, кому нравится: Μου αρέσει να περπατάω, Της αρέσει να μαγειρεύει. Инфинитива в греческом нет`,
        `${cap(w.to)} αρέσει ${answer}${tail}.`,
      ),
    );
  }
  for (const r of LIKE_PAST) {
    const w = WHO[r.who];
    const verb = r.pl ? "άρεσαν" : "άρεσε";
    const answer = `${cap(w.to)} ${verb}`;
    // The gap first (Μου άρεσε η ταινία): after a noun the short pronoun would read as «мой фильм».
    const subj = r.el.charAt(0).toLowerCase() + r.el.slice(1);
    qs.push(
      choice(
        `like.past.${r.el.split(" ")[1]}.${r.who}`,
        `___ ${subj}.`,
        `${w.ru} ${r.ru}`,
        answer,
        [`${cap(w.to)} ${r.pl ? "αρέσουν" : "αρέσει"}`, `${cap(w.to)} ${r.pl ? "άρεσε" : "άρεσαν"}`, w.whom !== w.to && `${cap(w.whom)} ${verb}`, `${cap(WHO[(r.who + 1) % 7].to)} ${verb}`],
        `«Понравилось» — μου άρεσε (одно), μου άρεσαν (много): Μου άρεσε η ταινία`,
        `${answer} ${subj}.`,
        likeVariants(r.who, [w.to], verb, answer),
      ),
    );
  }
  for (const a of ACHES) {
    const verb = a.pl ? "πονάνε" : "πονάει";
    for (const i of a.who) {
      const w = WHO[i];
      const answer = `${cap(w.whom)} ${verb}`;
      qs.push(
        choice(
          `like.ache.${a.el.split(" ")[1]}.${i}`,
          `___ ${a.el}.`,
          `${a.pl ? "болят" : "болит"}: ${HAS_RU[i]}${i === 5 ? ", вежливо" : ""} (${a.ru})`,
          answer,
          [`${cap(w.whom)} ${a.pl ? "πονάει" : "πονάνε"}`, `${cap(WHO[(i + 1) % 7].whom)} ${verb}`, `${cap(w.whom)} πονάω`, `${cap(WHO[(i + 2) % 7].whom)} ${verb}`],
          `У кого болит — короткое «кого?» (με, σε, τον, την, μας, σας, τους); говорят и «кому?»: Μου πονάει το κεφάλι. Глагол — по тому, что болит: одно — πονάει, много — πονάνε`,
          `${answer} ${a.el}.`,
          likeVariants(i, [w.whom, w.to], verb, answer),
        ),
      );
    }
  }
  return qs;
}

export const GENERATED = {
  past: pastQuestions,
  pronouns: pronounQuestions,
  numbers: numbersQuestions,
  time: timeQuestions,
  prepositions: prepositionQuestions,
  adjectives: adjectiveQuestions,
  future: futureQuestions,
  likes: likesQuestions,
};
