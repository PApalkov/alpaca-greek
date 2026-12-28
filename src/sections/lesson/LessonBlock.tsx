import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AiReview, countWords } from "../../components/AiReview";
import { GreekInput } from "../../components/GreekInput";
import { BookIcon, CloseIcon, SpeakerIcon } from "../../components/Icons";
import { SpeakButton } from "../../components/ui";
import { wordKey, type Word } from "../../data/words";
import { fixFinalSigma } from "../../lib/greek";
import { useProgress } from "../../lib/progress";
import { speak, speakAll, stopSpeaking } from "../../lib/speech";
import { essayPrompt, speakPrompt, writePrompt } from "../../program/aiPrompts";
import { markSegments, type TextFocus } from "../../program/focus";
import type { Step, WriteHint } from "../../program/types";
import { Rules } from "../grammar/TopicView";
import { FocusTop } from "../practice/Session";
import { WordDetails } from "../words/WordCard";

/** The frame every lesson step shares: lesson progress on top, content, actions at the bottom. */
export function StepFrame({
  exit,
  index,
  total,
  title,
  label,
  children,
  actions,
}: {
  exit: string;
  index: number;
  total: number;
  title: string;
  label: string;
  children: ReactNode;
  actions: ReactNode;
}) {
  return (
    <div className="focus lesson">
      <FocusTop exitHref={exit} value={index} max={total} label="" title={title} />
      <div className="focus-body">
        <span className="step-label">{label}</span>
        {children}
      </div>
      <div className="focus-actions">{actions}</div>
    </div>
  );
}

type Frame = { exit: string; index: number; total: number; title: string };

/** New words, one card at a time; at the end they go into box 1 of the Leitner box. */
export function WordsStep({ frame, words, onDone }: { frame: Frame; words: Word[]; onDone: () => void }) {
  const { introduce } = useProgress();
  const [i, setI] = useState(0);
  const w = words[i];
  const last = i === words.length - 1;
  const finish = () => {
    introduce(words.map(wordKey));
    onDone();
  };

  useEffect(() => {
    const t = setTimeout(() => w && speak(w.el), 250);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "Enter") (last ? finish() : setI(i + 1));
      if (e.key === "ArrowLeft" && i > 0) setI(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  });

  if (!w) return null;
  return (
    <StepFrame
      {...frame}
      label={`Новые слова · ${i + 1} из ${words.length}`}
      actions={
        <>
          <button className="btn btn-quiet" disabled={i === 0} onClick={() => setI(i - 1)}>
            Назад
          </button>
          <button className="btn btn-primary" onClick={last ? finish : () => setI(i + 1)}>
            {last ? "Дальше: в контексте" : "Следующее слово"} <kbd>→</kbd>
          </button>
        </>
      }
    >
      <div className="word-hero" key={i}>
        <div className="row">
          <p className="word-big el">{w.el}</p>
          <SpeakButton text={w.el} size={26} />
        </div>
        <p className="muted big-tr">[{w.tr}]</p>
        <WordDetails word={w} />
      </div>
    </StepFrame>
  );
}

/**
 * The rule of the lesson's grammar step(s), opened over a text step. A native modal <dialog>: focus
 * stays inside, Esc and a tap outside close it, focus returns to the button. Opening it marks nothing
 * done and does not move the lesson.
 */
export function RuleSheet({ rules, onClose }: { rules: TextFocus["rules"]; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      className="rule-sheet"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <header className="rule-sheet-top">
        <span className="step-label">{rules.length > 1 ? "Правила урока" : "Правило урока"}</span>
        <button type="button" className="icon-btn" aria-label="Закрыть" onClick={() => ref.current?.close()}>
          <CloseIcon />
        </button>
      </header>
      <div className="rule-sheet-body">
        {rules.map((r, i) => (
          <section key={r.index}>
            <h2 className="step-title" id={i === 0 ? titleId : undefined}>
              {r.step.title}
            </h2>
            <div className="rules lesson-rules">
              <Rules blocks={r.step.blocks} />
            </div>
          </section>
        ))}
      </div>
    </dialog>
  );
}

/**
 * Above a text that comes before the rule: what to notice in it, and a peek at the rule. Not a built
 * sentence: a caption («Новое в диалоге»), the rule's name as it is, then where the rule comes.
 */
function TextFocusLine({ focus, marked }: { focus: TextFocus; marked: boolean }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  // Safari does not focus a clicked button, so the dialog cannot hand focus back by itself.
  const close = () => {
    setOpen(false);
    button.current?.focus();
  };
  return (
    <div className="text-focus">
      <div className="text-focus-body">
        <p className="text-focus-lead">{focus.lead}</p>
        {focus.names.map((n, i) => (
          <p key={i} className="text-focus-name">
            {n}
          </p>
        ))}
        <p className="text-focus-where">
          {focus.where}
          {marked && (
            <>
              . Эти формы <mark className="new-form">выделены</mark>
            </>
          )}
        </p>
      </div>
      <button ref={button} type="button" className="btn btn-small" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <BookIcon size={16} /> {focus.rules.length > 1 ? "Правила" : "Правило"}
      </button>
      {open && <RuleSheet rules={focus.rules} onClose={close} />}
    </div>
  );
}

/** A dialogue or a reading text: Greek first, translation on tap; can be played aloud as a whole. */
export function TextStep({
  frame,
  step,
  focus,
  onDone,
}: {
  frame: Frame;
  step: Extract<Step, { kind: "dialogue" | "reading" }>;
  focus?: TextFocus | null;
  onDone: () => void;
}) {
  const lines = step.kind === "dialogue" ? step.lines : step.text.map((t) => ({ who: "", ...t }));
  const marked = !!focus && lines.some((l) => l.mark?.length);
  const [shown, setShown] = useState<Set<number>>(new Set());
  const [all, setAll] = useState(false);
  const [playing, setPlaying] = useState(-1);
  // Listening comprehension: the text appears only after listening (or on request).
  const [hidden, setHidden] = useState(!!step.listenFirst);
  useEffect(() => stopSpeaking, []);
  const playAll = () =>
    speakAll(
      lines.map((l) => l.el),
      (i) => {
        setPlaying(i);
        if (i === -1) setHidden(false);
      },
    );

  const toggle = (i: number) => setShown((s) => new Set(s.has(i) ? [...s].filter((x) => x !== i) : [...s, i]));
  return (
    <StepFrame
      {...frame}
      label={step.listenFirst ? "Аудирование" : step.kind === "dialogue" ? "Диалог" : "Текст"}
      actions={
        <button className="btn btn-primary" onClick={onDone}>
          Дальше
        </button>
      }
    >
      <h2 className="step-title">{step.title}</h2>
      {focus && <TextFocusLine focus={focus} marked={marked} />}
      <div className="row wrap">
        <button className={`btn ${hidden ? "btn-primary" : ""}`} onClick={playAll}>
          <SpeakerIcon size={18} /> {hidden ? "Слушать" : "Прослушать всё"}
        </button>
        {hidden ? (
          <button className="btn btn-quiet" onClick={() => setHidden(false)}>
            Показать текст
          </button>
        ) : (
          <button className="btn btn-quiet" onClick={() => setAll((a) => !a)}>
            {all ? "Скрыть перевод" : "Показать перевод"}
          </button>
        )}
      </div>
      <p className="muted small">
        {hidden ? "Сначала послушай без текста, можно несколько раз. Текст появится после прослушивания" : "Сначала прочитай сам, перевод — по нажатию на строку"}
      </p>
      {!hidden && <div className={`text-lines ${step.kind}`}>
        {lines.map((l, i) => (
          <div key={i} className={`text-line ${playing === i ? "playing" : ""}`} onClick={() => toggle(i)}>
            {l.who && <span className="who">{l.who}</span>}
            <div className="line-body">
              <div className="row">
                <span className="el line-el">
                  {marked
                    ? markSegments(l.el, l.mark).map((seg, k) => (seg.marked ? <mark key={k} className="new-form">{seg.text}</mark> : seg.text))
                    : l.el}
                </span>
                <SpeakButton text={l.el} size={18} />
              </div>
              {(all || shown.has(i)) && <span className="muted line-ru">{l.ru}</span>}
            </div>
          </div>
        ))}
      </div>}
    </StepFrame>
  );
}

export function GrammarStep({ frame, step, onDone }: { frame: Frame; step: Extract<Step, { kind: "grammar" }>; onDone: () => void }) {
  return (
    <StepFrame
      {...frame}
      label="Грамматика"
      actions={
        <button className="btn btn-primary" onClick={onDone}>
          Понятно, к практике
        </button>
      }
    >
      <h2 className="step-title">{step.title}</h2>
      <div className="rules lesson-rules">
        <Rules blocks={step.blocks} />
      </div>
    </StepFrame>
  );
}

const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("el").replace(/ς/g, "σ");
/** A check that starts with a space matches only at the start of a word (" αν " is not ticked by όταν). */
const hintMet = (h: WriteHint, text: string) => !!h.check?.some((c) => (" " + plain(text).replace(/\s+/g, " ") + " ").includes(plain(c)));

/** Free writing about yourself: a checklist that ticks itself, an AI check of the text, and a model text to compare with. */
export function WriteStep({
  frame,
  step,
  level,
  lessonTitle,
  reviewKey,
  saved,
  onSave,
  onDone,
}: {
  frame: Frame;
  step: Extract<Step, { kind: "write" }>;
  level: string;
  lessonTitle: string;
  reviewKey: string;
  saved: string;
  onSave: (text: string) => void;
  onDone: () => void;
}) {
  const [text, setText] = useState(saved);
  const [compared, setCompared] = useState(false);
  const prompt = writePrompt({ level, task: step.task, hints: step.hints.map((h) => h.text), model: step.model, text, title: lessonTitle });
  const compare = () => {
    const t = fixFinalSigma(text);
    setText(t);
    onSave(t);
    setCompared(true);
  };
  return (
    <StepFrame
      {...frame}
      label="Письмо"
      actions={
        compared ? (
          <button className="btn btn-primary" onClick={onDone}>
            Закончить урок
          </button>
        ) : (
          <>
            <button className="btn btn-quiet" onClick={onDone}>
              Пропустить
            </button>
            <button className="btn btn-primary" onClick={compare} disabled={!text.trim()}>
              Сравнить с образцом
            </button>
          </>
        )
      }
    >
      <h2 className="step-title">{step.task}</h2>
      <ul className="checklist">
        {step.hints.map((h) => (
          <li key={h.text} className={hintMet(h, text) ? "met" : ""}>
            <span className="tick" aria-hidden="true" />
            {h.text}
          </li>
        ))}
      </ul>
      <GreekInput value={text} onChange={setText} onSubmit={compare} multiline autoFocus placeholder="Пиши по-гречески, по предложению на строку" disabled={compared} />
      {compared && (
        <section className="panel model">
          <h3 className="panel-title">Образец</h3>
          {step.model.map((m, i) => (
            <div key={i} className="row">
              <span className="el model-line">{m}</span>
              <SpeakButton text={m} size={16} />
            </div>
          ))}
          <p className="muted small">Сравни со своим текстом: артикли, окончания, ударения. Текст сохранён в разделе «Курс»</p>
        </section>
      )}
      <h3 className="section-title">Проверка ИИ: ошибки и полнота</h3>
      <AiReview prompt={prompt} reviewKey={reviewKey} review={{ kind: "essay", title: lessonTitle, text }} disabled={!text.trim()} onSend={() => onSave(fixFinalSigma(text))} />
    </StepFrame>
  );
}

/** A longer text for AI review: the task, its requirements, a word counter, then the review loop. */
export function EssayStep({
  frame,
  step,
  level,
  lessonTitle,
  reviewKey,
  saved,
  onSave,
  onDone,
}: {
  frame: Frame;
  step: Extract<Step, { kind: "essay" }>;
  level: string;
  lessonTitle: string;
  reviewKey: string;
  saved: string;
  onSave: (text: string) => void;
  onDone: () => void;
}) {
  const [text, setText] = useState(saved);
  const n = countWords(text);
  const [min, max] = step.words;
  const prompt = essayPrompt({ level, task: step.task, requirements: step.requirements, words: step.words, text, title: lessonTitle });
  return (
    <StepFrame
      {...frame}
      label="Эссе · проверка ИИ"
      actions={
        <button
          className="btn btn-primary"
          onClick={() => {
            onSave(fixFinalSigma(text));
            onDone();
          }}
        >
          Дальше
        </button>
      }
    >
      <h2 className="step-title">{step.task}</h2>
      <ul className="checklist plain">
        {step.requirements.map((r) => (
          <li key={r}>
            <span className="tick" aria-hidden="true" />
            {r}
          </li>
        ))}
      </ul>
      <GreekInput value={text} onChange={setText} onSubmit={() => onSave(fixFinalSigma(text))} multiline autoFocus placeholder="Пиши по-гречески. Можно сохранить и вернуться позже" />
      <p className={`small word-count ${n < min ? "muted" : n > max ? "bad-text" : "good-text"}`}>
        {n} слов · нужно {min}–{max}
      </p>
      <AiReview prompt={prompt} reviewKey={reviewKey} review={{ kind: "essay", title: lessonTitle, text }} disabled={n < Math.min(min, 10)} onSend={() => onSave(fixFinalSigma(text))} />
    </StepFrame>
  );
}

/** Role-play with an AI by voice or text; the AI's final review is pasted back like an essay review. */
export function SpeakStep({
  frame,
  step,
  level,
  reviewKey,
  onDone,
}: {
  frame: Frame;
  step: Extract<Step, { kind: "speak" }>;
  level: string;
  reviewKey: string;
  onDone: () => void;
}) {
  const prompt = speakPrompt({ level, title: step.title, scenario: step.scenario, aiRole: step.aiRole, goals: step.goals });
  // The partner's lines are in the role for the AI; the learner should hear them, not read them first.
  const cut = step.aiRole.indexOf("По порядку:");
  const roleIntro = cut < 0 ? step.aiRole : step.aiRole.slice(0, cut).trim().replace(/[.;,]$/, "");
  const roleLines = cut < 0 ? "" : step.aiRole.slice(cut);
  return (
    <StepFrame
      {...frame}
      label="Разговор · ролевая игра с ИИ"
      actions={
        <button className="btn btn-primary" onClick={onDone}>
          Дальше
        </button>
      }
    >
      <h2 className="step-title">{step.title}</h2>
      <p className="lead-ru">{step.scenario}</p>
      <p className="muted">ИИ играет роль: {roleIntro}</p>
      {roleLines && (
        <details className="prompt-preview">
          <summary>Показать реплики собеседника</summary>
          <p className="muted small">{roleLines}</p>
        </details>
      )}
      <ul className="checklist plain">
        {step.goals.map((g) => (
          <li key={g}>
            <span className="tick" aria-hidden="true" />
            {g}
          </li>
        ))}
      </ul>
      <ol className="howto muted small">
        <li>Открой запрос в ChatGPT или Claude и отправь его</li>
        <li>Нажми значок голоса и говори сам, не глядя в текст</li>
        <li>Цели заучивать не нужно: ИИ подведёт к ним, подскажет по-русски и в конце назовёт главные ошибки</li>
        <li>Для разбора с оценкой выйди из голосового режима и напиши в чате «разбор»</li>
      </ol>
      <p className="muted small">Закончить раньше: скажи «τέλος». Для другого ИИ скопируй запрос и вставь его в чат</p>
      <AiReview chat prompt={prompt} reviewKey={reviewKey} review={{ kind: "speak", title: step.title, text: "" }} />
    </StepFrame>
  );
}
