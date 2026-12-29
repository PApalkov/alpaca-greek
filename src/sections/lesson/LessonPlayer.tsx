import { useEffect, useState } from "react";
import { Alpaca } from "../../components/Alpaca";
import { Scene } from "../../components/Scene";
import { StepMenuContext } from "../../components/StepMenu";
import { plural } from "../../components/ui";
import { go, href } from "../../lib/router";
import { wordKey } from "../../data/words";
import { questionKey, type Item } from "../../grammar/questions";
import { today } from "../../lib/dates";
import { useProgress } from "../../lib/progress";
import { endRoundPick, supportCounts } from "../../lib/support";
import { LESSON, LESSON_ITEMS, lessonEpoch, lessonNumber, lessonWords, practiceItems } from "../../program";
import { lessonHasCard, ruleCard, textFocus } from "../../program/focus";
import type { Lesson, Step } from "../../program/types";
import { Session } from "../practice/Session";
import { Flashcards } from "../words/Review";
import { EssayStep, GrammarStep, SpeakStep, StepFrame, TextStep, WordsStep, WriteStep } from "./LessonBlock";
import { RuleCard, RulePeek, useRuleCard } from "./RuleCard";
import { useCourse } from "./useLesson";

/**
 * `round`: «Без правила», the exercises answered today with the rule in view, once more without it.
 * A virtual part: not a step of the lesson, so stored step indexes and exercise keys stay as they are.
 */
type Part = { kind: "warm-words" } | { kind: "warm-items" } | { kind: "step"; index: number } | { kind: "round" } | { kind: "finish" };

/** The lesson's exercises that have a rule card, in lesson order, with their progress. */
function cardExercises(lesson: Lesson): Item[] {
  return lesson.steps.flatMap((s, si) =>
    s.kind === "practice" && ruleCard(lesson, si) ? s.exercises.map((_, ei) => LESSON_ITEMS.get(`lesson.${lesson.id}.${si}.${ei}`)!) : [],
  );
}

/** The grammar steps behind an exercise of the lesson (by its positional id), for «Правило» after a mistake. */
function rulesOf(lesson: Lesson, item: Item) {
  const step = Number(item.id.split(".")[2]);
  return ruleCard(lesson, step)?.rules ?? [];
}

const STEP_LABEL: Record<Step["kind"], string> = {
  words: "Новые слова",
  dialogue: "Диалог",
  reading: "Текст",
  grammar: "Грамматика",
  practice: "Практика",
  write: "Письмо",
  essay: "Сочинение (проверка ИИ)",
  speak: "Разговор с ИИ",
};

function partLabel(part: Part, steps: Step[]): string {
  if (part.kind === "warm-words") return "Разминка: слова";
  if (part.kind === "warm-items") return "Разминка: упражнения";
  if (part.kind === "round") return "Без правила";
  if (part.kind === "finish") return "Итог урока";
  const step = steps[part.index];
  const title = "title" in step && step.title ? step.title : "";
  return title && step.kind !== "words" ? `${STEP_LABEL[step.kind]}: ${title}` : STEP_LABEL[step.kind];
}

/**
 * One lesson as a single flow: warm-up (due cards and exercises from earlier lessons), then the
 * lesson's own steps, then the finish screen. Leaving mid-lesson remembers the step. The «Шаги» menu
 * opens any step in any order (grammar before the words, writing first…); the lesson is complete
 * when the finish screen is reached.
 */
export function LessonPlayer({ id }: { id: string }) {
  const lesson = LESSON.get(id);
  const { course, warmupWords, warmupItems, complete, setResume, saveWriting } = useCourse();
  const { items: states } = useProgress();
  const card = useRuleCard();
  // Snapshot when the lesson opens: answering changes what is due.
  const [warm] = useState(() => ({ words: warmupWords, items: warmupItems }));
  const [resumeAt] = useState(() => (course.resume?.id === id ? Math.min(course.resume.step, (lesson?.steps.length ?? 1) - 1) : 0));
  // Read from the progress, so leaving mid-lesson and coming back the same day still finds them.
  // `rest`: answered with the rule today and not in the round; they wait for the warm-ups.
  const pickRound = () => {
    if (!lesson) return { items: [], rest: 0 };
    const on = today();
    const candidates = cardExercises(lesson).map((item) => ({ item, state: states.get(questionKey(item)) }));
    const items = endRoundPick(candidates, on);
    const today_ = candidates.filter((c) => c.state?.sup && c.state.last === on && supportCounts(c.item)).length;
    return { items, rest: today_ - items.length };
  };
  const [parts] = useState<Part[]>(() => {
    if (!lesson) return [];
    const steps: Part[] = lesson.steps.map((_, index) => ({ kind: "step" as const, index }));
    // The round without the card comes near the end: before the closing role-play, or last.
    if (lessonHasCard(lesson)) steps.splice(lesson.steps.at(-1)?.kind === "speak" ? steps.length - 1 : steps.length, 0, { kind: "round" });
    const warmup: Part[] = resumeAt > 0 ? [] : [...(warm.words.length ? [{ kind: "warm-words" as const }] : []), ...(warm.items.length ? [{ kind: "warm-items" as const }] : [])];
    return [...warmup, ...steps, { kind: "finish" }];
  });
  // Resuming: at the remembered step, or at the round when the lesson was left just before it (and
  // it still has something to ask). Everything before that point counts as done, the round included
  // when the lesson was left after it.
  const [start] = useState(() => {
    // A lesson opened from its beginning starts with the warm-up (part 0), not with its first step.
    const at = resumeAt > 0 ? parts.findIndex((p) => p.kind === "step" && p.index === resumeAt) : 0;
    const round = parts.findIndex((p) => p.kind === "round");
    return course.resume?.id === id && course.resume.round && round >= 0 && round < at && pickRound().items.length ? round : at;
  });
  const [pos, setPos] = useState(start);
  const [done, setDone] = useState(() => new Set(parts.flatMap((p, i) => (resumeAt > 0 && i < start && (p.kind === "step" || p.kind === "round") ? [i] : []))));
  const [words] = useState(() => (lesson ? lessonWords(lesson) : []));

  useEffect(() => {
    if (!lesson) go("course");
  }, [lesson]);
  if (!lesson) return null;

  const part = parts[pos];
  const exit = href();
  const frame = { exit, index: pos, total: parts.length, title: `Урок ${lessonNumber(id)} · ${lesson.title}` };
  const open = (to: number) => {
    const target = parts[to];
    if (target?.kind === "step") setResume(id, target.index);
    setPos(to);
    window.scrollTo(0, 0);
  };
  // «Дальше» marks this part done and opens the next part after it that is not done yet; skipped
  // earlier parts stay open in the menu. The finish screen is always last. The round without the
  // card is passed by (and ticked) when it has nothing to ask: it never holds the lesson up.
  const next = () => {
    const nowDone = new Set(done).add(pos);
    let following = -1;
    for (let i = pos + 1; i < parts.length && following < 0; i++) {
      if (nowDone.has(i)) continue;
      if (parts[i].kind === "round" && pickRound().items.length === 0) nowDone.add(i);
      else following = i;
    }
    setDone(nowDone);
    open(following >= 0 ? following : parts.length - 1);
  };
  const pause = () => {
    // Left just before the round: come back to the round, not to the step after it.
    if (part.kind === "step") setResume(id, part.index + 1, parts[pos + 1]?.kind === "round" && !done.has(pos + 1));
    if (part.kind === "round") {
      const after = parts.slice(pos).find((p) => p.kind === "step");
      if (after?.kind === "step") setResume(id, after.index);
    }
    go();
  };

  const menu = {
    steps: parts.filter((p) => p.kind !== "finish").map((p) => ({ label: partLabel(p, lesson.steps), done: done.has(parts.indexOf(p)) })),
    current: Math.min(pos, parts.length - 2),
    jump: open,
  };
  return <StepMenuContext.Provider value={part.kind === "finish" ? null : menu}>{screen()}</StepMenuContext.Provider>;

  function screen() {
  if (!lesson) return null;
  if (part.kind === "warm-words")
    return <Flashcards words={warm.words} record exit={exit} title={`${frame.title} · разминка: слова`} onDone={next} />;
  if (part.kind === "warm-items")
    // No `lesson`: the warm-up comes before the words step, so this lesson's words are not met yet.
    return <Session items={warm.items} exitHref={exit} title={`${frame.title} · разминка`} next={{ label: "Дальше: новый материал", onClick: next, pause }} />;
  if (part.kind === "finish") {
    // Still marked: answered with the rule and not yet without it (the round took the others).
    const waiting = cardExercises(lesson).filter((q) => states.get(questionKey(q))?.sup).length;
    return <Finish lessonId={id} newWords={words.length} wordKeys={words.map(wordKey)} supported={waiting} onComplete={complete} />;
  }
  if (part.kind === "round") return <RoundStep key={pos} frame={frame} lesson={lesson} pick={pickRound} next={next} pause={pause} />;

  const step = lesson.steps[part.index];
  switch (step.kind) {
    case "words":
      return <WordsStep frame={frame} words={words} onDone={next} />;
    case "dialogue":
    case "reading":
      return <TextStep key={part.index} frame={frame} step={step} focus={textFocus(lesson, part.index)} onDone={next} />;
    case "grammar":
      return <GrammarStep key={part.index} frame={frame} step={step} onDone={next} />;
    case "practice": {
      const rule = ruleCard(lesson, part.index);
      return (
        <Session
          key={part.index}
          items={practiceItems(lesson, part.index)}
          lesson={id}
          exitHref={exit}
          title={`${frame.title} · ${step.title}`}
          next={{ label: "Дальше", onClick: next, pause }}
          top={rule ? <RuleCard card={rule} open={card.open} onToggle={card.setOpen} onPeek={card.peek} onVisible={card.setVisible} bodyRef={card.body} /> : undefined}
          support={rule ? card.tracker : undefined}
          summaryNote={rule ? { supported: "Без ошибок, но с правилом перед глазами: эти задания повторим без него — в конце урока или в ближайших разминках" } : undefined}
        />
      );
    }
    case "write":
      return (
        <WriteStep
          key={part.index}
          frame={frame}
          step={step}
          level={lessonEpoch(id)?.level ?? "A1"}
          lessonTitle={`Урок ${lessonNumber(id)} · ${lesson.title}`}
          reviewKey={`${id}#w${part.index}`}
          saved={course.writing[id] ?? ""}
          onSave={(t) => saveWriting(id, t)}
          onDone={next}
        />
      );
    case "essay": {
      const key = `${id}#${part.index}`;
      return (
        <EssayStep
          key={part.index}
          frame={frame}
          step={step}
          level={lessonEpoch(id)?.level ?? "A1"}
          lessonTitle={`Урок ${lessonNumber(id)} · ${lesson.title}`}
          reviewKey={key}
          saved={course.writing[key] ?? ""}
          onSave={(t) => saveWriting(key, t)}
          onDone={next}
        />
      );
    }
    case "speak":
      return <SpeakStep key={part.index} frame={frame} step={step} level={lessonEpoch(id)?.level ?? "A1"} reviewKey={`${id}#${part.index}`} onDone={next} />;
  }
  }
}

/**
 * «Без правила»: up to six exercises answered today with the rule in view (support.ts chooses them),
 * with no card and no «Показать варианты» (recall only); after a mistake the rule can be opened.
 * Chosen once, when the round opens. Not a gate: «Дальше» and the step menu go on whatever the answers.
 */
function RoundStep({
  frame,
  lesson,
  pick,
  next,
  pause,
}: {
  frame: { exit: string; index: number; total: number; title: string };
  lesson: Lesson;
  pick: () => { items: Item[]; rest: number };
  next: () => void;
  pause: () => void;
}) {
  const [{ items, rest }] = useState(pick);
  if (!items.length)
    return (
      <StepFrame
        {...frame}
        label="Без правила"
        actions={
          <button className="btn btn-primary" onClick={next}>
            Дальше
          </button>
        }
      >
        <h2 className="step-title">Сегодня без правила повторять нечего</h2>
        <p className="muted">Сюда приходят задания, решённые сегодня с открытым правилом. Если такие есть, они придут в ближайших разминках</p>
      </StepFrame>
    );
  return (
    <Session
      items={items}
      lesson={lesson.id}
      exitHref={frame.exit}
      title={`${frame.title} · без правила`}
      next={{ label: "Дальше", onClick: next, pause }}
      top={
        <p className="round-note">
          <strong>Теперь без правила.</strong> Те же задания, но правило уже не перед глазами
        </p>
      }
      noOptions
      afterWrong={(item) => <RulePeek rules={rulesOf(lesson, item)} />}
      summaryNote={
        rest > 0
          ? { clean: `Без ошибок и без правила. ${restLine(rest)}`, mistakes: `Ошибки и ещё ${restNoun(rest)}, придут в ближайших разминках` }
          : { clean: "Без ошибок и без правила. Эти задания вернутся позже, когда начнут забываться", mistakes: "Ошибки придут в ближайших разминках" }
      }
    />
  );
}

/** «4 задания, решённых с правилом». */
const restNoun = (n: number) => `${n} ${plural(n, "задание, решённое", "задания, решённых", "заданий, решённых")} с правилом`;
/** «Ещё 4 задания, решённых с правилом, придут в ближайших разминках». */
const restLine = (n: number) => `Ещё ${restNoun(n)}, ${plural(n, "придёт", "придут", "придут")} в ближайших разминках`;

function Finish({ lessonId, newWords, wordKeys, supported, onComplete }: { lessonId: string; newWords: number; wordKeys: string[]; supported: number; onComplete: (id: string) => void }) {
  const lesson = LESSON.get(lessonId)!;
  const { introduce } = useProgress();
  // Recorded as soon as the finish screen shows, even if the page is closed right after. Words
  // skipped through the step menu still go into the box (words already there are left alone).
  useEffect(() => {
    introduce(wordKeys);
    onComplete(lessonId);
  }, [lessonId]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <StepFrame
      exit={href()}
      index={1}
      total={1}
      title={`Урок ${lessonNumber(lessonId)} · ${lesson.title}`}
      label="Урок пройден"
      actions={
        <a className="btn btn-primary" href={href()}>
          Готово
        </a>
      }
    >
      <div className="finish-art">
        <Scene variant={lesson.scene} height={200} />
        <span className="finish-alpaca">
          <Alpaca size={72} mood="happy" />
        </span>
      </div>
      <h2 className="lesson-title el">{lesson.title}</h2>
      <p className="lead-ru">{lesson.goal}</p>
      <p className="muted">
        {newWords > 0 && `${newWords} ${plural(newWords, "новое слово", "новых слова", "новых слов")} в коробке: первое повторение завтра, в разминке. `}
        Ошибки из практики тоже вернутся в разминке.
        {supported > 0 && ` Ещё ${supported} ${plural(supported, "задание ждёт", "задания ждут", "заданий ждут")} попытки без правила — в ближайших разминках.`}
      </p>
    </StepFrame>
  );
}
