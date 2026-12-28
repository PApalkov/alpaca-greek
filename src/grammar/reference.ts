import type { Epoch, Lesson } from "../program/types";
import type { RuleBlock } from "./questions";

/**
 * The «Грамматика» tab is a reference by topic. Its rules are not written by hand: every `grammar`
 * step of every lesson names its topic (`topic`, and `also` for a second page when the step teaches
 * two things), and the tab collects the rules from the course files. A new epoch therefore appears
 * in the tab by itself; the validator rejects a grammar step with no topic.
 * Three fields say where a rule shows. A block with `aside` is lesson help and stays off the tab. A
 * block with `on` shows only on the pages it names; on an `also` page tagged blocks replace the
 * whole step. A step with `pin` is a summary step and comes first on its own page.
 * The one hand-written part is «Коротко» at the top of every page (`summaries.ts`): an epoch that
 * adds a rule to a topic updates its summary in the same change.
 * To add a topic, add it here (the order is the order on screen) and use its id in the lessons.
 * `hidden`: the id stays valid for old steps, but the tab does not show the page.
 */
export const REF_TOPICS = [
  { id: "sounds", title: "Алфавит и произношение", hint: "буквы, буквосочетания, ударение" },
  { id: "articles", title: "Род и артикль", hint: "ο, η, το · ένας, μία, ένα · когда артикль нужен · τη или την", drill: "gender" },
  { id: "nouns", title: "Существительные", hint: "множественное число, типы склонения, обращение, профессии: он и она", drill: "plural" },
  { id: "accusative", title: "Винительный падеж", hint: "кого? что? — τον, την, το", drill: "acc" },
  { id: "genitive", title: "Родительный падеж", hint: "чей? чего? — του, της, των", drill: "gen" },
  { id: "prepositions", title: "Предлоги", hint: "σε, από, με, για, χωρίς, μέχρι · δίπλα, πάνω, απέναντι", drill: "prepositions" },
  { id: "adjectives", title: "Прилагательные и сравнение", hint: "согласование, цвета, πολύς, πιο … από", drill: "adjectives" },
  { id: "pronouns", title: "Местоимения", hint: "μου, τον, εμένα, αυτός, κάποιος, κανένας", drill: "pronouns" },
  { id: "likes", title: "Нравится, болит, есть, холодно", hint: "μου αρέσει, με πονάει, έχει / υπάρχει, κάνει κρύο, βρέχει", drill: "likes" },
  { id: "present", title: "Настоящее время", hint: "είμαι, глаголы на -ω, -άω, -ώ, -μαι", drill: "present" },
  { id: "na", title: "Глагол + να", hint: "θέλω να, μπορώ να, πρέπει να" },
  { id: "future", title: "Будущее время", hint: "θα + настоящее: буду делать", drill: "future" },
  { id: "imperative", title: "Повелительное наклонение", hint: "готовые формы: έλα, κάθισε, πάρε, δώσε μου · μην + глагол" },
  { id: "past", title: "Прошедшее время: аорист", hint: "διάβασα, πήγα, σηκώθηκα · ήμουν, είχα", drill: "past" },
  { id: "syntax", title: "Вопросы, отрицание, союзы", hint: "τι, πού, δεν, ποτέ, που, όταν, αν, ότι" },
  { id: "numbers", title: "Числа и количество", hint: "числа, цены, кило и бутылка, первый — второй, тысячи", drill: "numbers" },
  { id: "time", title: "Время и календарь: когда?", hint: "στις πέντε, τη Δευτέρα, τον Ιούλιο, το 2016, πριν από, εδώ και", drill: "time" },
  { id: "speech", title: "Этикет и готовые фразы", hint: "ты и вы, приветствия, приглашение, пожелания: Χρόνια πολλά, Περαστικά, Με γεια" },
  { id: "overview", title: "Обзоры", hint: "итоги первых уроков", hidden: true },
] as const satisfies readonly { id: string; title: string; hint: string; drill?: string; hidden?: boolean }[];

export type GrammarTopicId = (typeof REF_TOPICS)[number]["id"];

export interface RefRule {
  title: string;
  blocks: RuleBlock[];
  lesson: Lesson;
  /** The rule's main page is another topic; it is shown here because it also teaches this one. */
  fromTopic?: string;
  /** 1-based numbers for «раздел 2 · урок 5». */
  epochNumber: number;
  lessonNumber: number;
}

/** The blocks of a lesson rule that the page of `topic` shows: no asides, and only what is tagged for it. */
function pageBlocks(blocks: RuleBlock[], topic: string, viaAlso: boolean): RuleBlock[] {
  const shown = blocks.filter((b) => !b.aside && (!b.on || b.on.includes(topic)));
  const tagged = shown.filter((b) => b.on);
  return viaAlso && tagged.length > 0 ? tagged : shown;
}

/**
 * The rules of one topic from the given epochs: pinned summary steps, then its own in course order,
 * then those that name it in `also`.
 */
export function topicRules(epochs: Epoch[], topic: string): RefRule[] {
  const pinned: RefRule[] = [];
  const own: RefRule[] = [];
  const also: RefRule[] = [];
  for (const epoch of epochs) {
    epoch.lessons.forEach((lesson, li) => {
      for (const step of lesson.steps) {
        if (step.kind !== "grammar") continue;
        const isOwn = step.topic === topic;
        if (!isOwn && !step.also?.some((t) => t === topic)) continue;
        const blocks = pageBlocks(step.blocks, topic, !isOwn);
        if (blocks.length === 0) continue;
        const rule = { title: step.title, blocks, lesson, epochNumber: Number(epoch.id.slice(1)), lessonNumber: li + 1 };
        if (isOwn) (step.pin ? pinned : own).push(rule);
        else also.push({ ...rule, fromTopic: REF_TOPICS.find((t) => t.id === step.topic)?.title });
      }
    });
  }
  return [...pinned, ...own, ...also];
}
