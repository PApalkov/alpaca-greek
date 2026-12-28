import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { Alpaca } from "../../components/Alpaca";
import { GreekInput } from "../../components/GreekInput";
import { Marks, useTypedAnswer } from "../../components/TypedAnswer";
import { CloseIcon, SpeakerIcon } from "../../components/Icons";
import { ProgressBar, SpeakButton } from "../../components/ui";
import { LookupScope, LookupTip, Tappable } from "../../components/WordLookup";
import { StepMenu } from "../../components/StepMenu";
import { questionKey, type BuildItem, type ChooseItem, type Item, type ListenItem, type Question, type SpotItem, type TranslateItem } from "../../grammar/questions";
import { normalizeAnswer, type Verdict } from "../../lib/greek";
import { keepsKnown } from "../../lib/leitner";
import { tokenize } from "../../lib/lookupTokens";
import { useProgress } from "../../lib/progress";
import { shouldRequeue, usePracticeSettings } from "../../lib/settings";
import { supportCounts } from "../../lib/support";
import { speak, speakAll } from "../../lib/speech";
import { LESSON } from "../../program";

interface Result {
  verdict: Verdict;
  /** Correct answer to show (Greek). */
  answer: string;
  explain?: string;
  say?: string;
  /** Answered after looking at the options: shown as right, recorded as not known yet. */
  hinted?: boolean;
  /** Right only on the second attempt: also recorded as not known yet. */
  retried?: boolean;
  /** What the learner typed (for the feedback line). */
  typed?: string;
  /** Answered with the lesson's rule («Правило») in view: recorded as supported (see src/lib/support.ts). */
  supported?: boolean;
}

/** The lesson's rule card in a practice step: whether it was in view while the current exercise was on screen. */
export interface SupportTracker {
  /** A new exercise is on screen. */
  begin(): void;
  /** The card was open, or the rule sheet was opened, since `begin`. */
  used(): boolean;
}

interface Entry {
  item: Item;
  retry: boolean;
}

const isKnown = (r: Result) => r.verdict === "correct" && !r.hinted && !r.retried;

/** The lesson an exercise comes from (`lesson.<id>.<step>.<n>`); none for drills and personal mistakes. */
const lessonOf = (item: Item) => (item.id.startsWith("lesson.") ? item.id.split(".")[1] : undefined);

/** What the word popover must not show while the exercise is open (src/lib/lookup.ts `shown`). */
function answersOf(item: Item): string[] {
  switch (item.kind) {
    case "choice":
      return [item.answer, ...(item.accept ?? [])];
    case "translate":
      return item.answers;
    case "listen":
      return [item.el];
    case "build":
    case "choose":
      return [item.answer];
    case "spot":
      return [item.fix];
  }
}

export function Session({
  items,
  exitHref,
  title,
  onRestart,
  next: nextStep,
  top,
  support,
  afterWrong,
  summaryNote,
  noOptions,
  lesson,
}: {
  items: Item[];
  exitHref: string;
  /** Shown above the progress, e.g. the lesson block. */
  title?: string;
  onRestart?: () => void;
  /** In the daily lesson: continue to the next block or take a break. */
  next?: { label: string; onClick: () => void; pause: () => void };
  /** Above every exercise and kept between them: the lesson's rule card, or a note on the round. */
  top?: ReactNode;
  /** With a rule card: answers given with it in view are recorded as supported. */
  support?: SupportTracker;
  /** Under the right answer after a mistake, e.g. a way to open the rule. */
  afterWrong?: (item: Item) => ReactNode;
  /**
   * The line under the score at the end, without and with mistakes. `supported`: without mistakes,
   * but some answers were given with the rule in view.
   */
  summaryNote?: { clean?: string; mistakes?: string; supported?: string };
  /** No «Показать варианты»: the round without the rule asks for recall only. */
  noOptions?: boolean;
  /** The lesson on screen: its words count as met for the word popover (src/components/WordLookup.tsx). */
  lesson?: string;
}) {
  const { answer, items: progress } = useProgress();
  const { repeatMistakes } = usePracticeSettings();
  const [queue, setQueue] = useState<Entry[]>(() => items.map((item) => ({ item, retry: false })));
  const [pos, setPos] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [mistakes, setMistakes] = useState<{ item: Item; result: Result }[]>([]);
  const [supportedCount, setSupportedCount] = useState(0);

  const entry = queue[pos];
  // Before the browser paints the exercise: what the card shows from now on counts for this one.
  useLayoutEffect(() => support?.begin(), [pos]); // eslint-disable-line react-hooks/exhaustive-deps

  const report = (given: Result) => {
    const key = questionKey(entry.item);
    const used = !!support && !entry.retry && supportCounts(entry.item) && support.used();
    const ok = isKnown(given);
    // A known exercise answered right with the rule in view: left as it was (leitner.ts), so a plain «Верно».
    const supported = used && !keepsKnown(progress.get(key), ok);
    const r = { ...given, supported };
    setResult(r);
    if (!entry.retry) {
      answer(key, ok, used);
      if (supported) setSupportedCount((n) => n + 1);
      if (!ok) setMistakes((m) => [...m, { item: entry.item, result: r }]);
    }
    // A mistake comes back at the end of the round (not recorded again), as the settings say.
    if (!ok && shouldRequeue(repeatMistakes, entry.retry)) setQueue((q) => [...q, { item: entry.item, retry: true }]);
    if (r.say) speak(r.say);
  };

  const next = () => {
    setResult(null);
    setPos((p) => p + 1);
  };

  if (pos >= queue.length) {
    const first = items.length;
    const right = first - mistakes.length;
    return (
      <div className="focus">
        <FocusTop exitHref={exitHref} value={1} max={1} label="Итог" title={title} />
        <div className="focus-body summary">
          <Alpaca size={88} mood={mistakes.length === 0 ? "happy" : "calm"} />
          <div>
            <div className="summary-score">
              {right}
              <span>/{first}</span>
            </div>
            <p className="muted">
              {mistakes.length > 0
                ? summaryNote?.mistakes ?? "Ошибки вернутся в следующих тренировках раньше остальных"
                : supportedCount > 0 && summaryNote?.supported
                  ? summaryNote.supported
                  : summaryNote?.clean ?? "Без ошибок. Эти задания вернутся позже, когда начнут забываться"}
            </p>
          </div>
          {mistakes.length > 0 && (
            <section className="panel">
              <h3 className="panel-title">Разбор ошибок</h3>
              {mistakes.map(({ item, result: r }) => (
                <div key={item.id} className="review-row">
                  <div className="el">{r.answer}</div>
                  {r.explain && <div className="muted small">{r.explain}</div>}
                </div>
              ))}
            </section>
          )}
          <div className="actions">
            {nextStep ? (
              <button className="btn" onClick={nextStep.pause}>Сделать перерыв</button>
            ) : (
              <a className="btn" href={exitHref}>Готово</a>
            )}
            {nextStep ? (
              <button className="btn btn-primary" onClick={nextStep.onClick} autoFocus>
                {nextStep.label}
              </button>
            ) : (
              onRestart && <button className="btn btn-primary" onClick={onRestart}>Ещё раунд</button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Tapping a Greek word shows its meaning (vocabulary help): the same in the warm-up and the round
  // «Без правила», and it never counts as the rule in view.
  const from = lessonOf(entry.item);
  return (
    <LookupScope
      lessonIds={[from, lesson].filter((x): x is string => !!x)}
      answers={result ? undefined : answersOf(entry.item)}
      determiners={entry.item.kind !== "choose"}
      reset={`${pos}:${result ? 1 : 0}`}
    >
    <div className="focus">
      <FocusTop exitHref={exitHref} value={pos} max={queue.length} label={`${pos + 1} / ${queue.length}`} title={title} />
      {top}
      <div className={`focus-body${top ? " under-top" : ""}`} key={pos}>
        {entry.retry && <span className="badge">ещё раз</span>}
        {entry.item.kind === "choice" && <ChoiceView q={entry.item} result={result} onResult={report} noOptions={noOptions} />}
        {entry.item.kind === "build" && <BuildView q={entry.item} result={result} onResult={report} />}
        {entry.item.kind === "spot" && <SpotView q={entry.item} result={result} onResult={report} />}
        {entry.item.kind === "translate" && <TranslateView q={entry.item} result={result} onResult={report} />}
        {entry.item.kind === "listen" && <ListenView q={entry.item} result={result} onResult={report} />}
        {entry.item.kind === "choose" && <ChooseView q={entry.item} result={result} onResult={report} test={!!from && LESSON.get(from)?.type === "test"} />}
      </div>
      {result && <Feedback result={result} onNext={next} extra={!isKnown(result) && !result.supported ? afterWrong?.(entry.item) : undefined} />}
    </div>
    </LookupScope>
  );
}

export function FocusTop({ exitHref, value, max, label, title }: { exitHref: string; value: number; max: number; label: string; title?: string }) {
  return (
    <header className="focus-top">
      <a className="icon-btn" href={exitHref} aria-label="Закончить">
        <CloseIcon />
      </a>
      <div className="focus-progress">
        {title && <span className="focus-title">{title}</span>}
        <ProgressBar value={value} max={max} />
      </div>
      {label && <span className="muted small tabular">{label}</span>}
      <StepMenu />
    </header>
  );
}

function Feedback({ result, onNext, extra }: { result: Result; onNext: () => void; extra?: ReactNode }) {
  const ok = result.verdict === "correct";
  const label = ok
    ? result.hinted
      ? "Верно, но с подсказкой — повторим ещё"
      : result.retried
        ? "Верно со второй попытки — повторим ещё"
        : result.supported
          ? "Верно, с правилом перед глазами — повторим без него"
          : "Верно"
    : result.verdict === "accent"
      ? "Почти: ударение"
      : "Правильный ответ";
  return (
    <div className={`feedback ${isKnown(result) ? "ok" : ok ? "warn" : "bad"}`} role="status">
      <div className="feedback-inner">
        <div className="feedback-text">
          <strong>{label}</strong>
          {!ok && (
            <div className="row el answer-line">
              <span>
                <Tappable text={result.answer} />
              </span>
              {result.say && <SpeakButton text={result.say} size={18} />}
            </div>
          )}
          {!ok && result.typed && (
            <div className="small explain">
              Ты написал: <span className="el">{result.typed}</span>
            </div>
          )}
          {result.explain && (
            <div className="small explain">
              <Tappable text={result.explain} />
            </div>
          )}
          {extra}
        </div>
        <button className="btn btn-primary" onClick={onNext} autoFocus>
          Дальше <kbd>Enter</kbd>
        </button>
      </div>
    </div>
  );
}

/**
 * The words around the gap can be tapped; the gap itself only once the answer is shown. Then the line
 * is read whole, the answer in the gap, so a phrase across the gap resolves («Με λένε Άννα»).
 */
function Prompt({ text, filled, state }: { text: string; filled?: string; state?: "ok" | "bad" }) {
  const parts = text.split("___");
  const done = !!state && !!filled;
  const line = done ? parts.join(filled) : text;
  const starts = parts.map((_, i) => parts.slice(0, i).reduce((n, p) => n + p.length + (done ? filled!.length : 3), 0));
  return (
    <div className="prompt el">
      {parts.map((part, i) => (
        <span key={i}>
          <Tappable text={part} line={line} from={starts[i]} />
          {i < parts.length - 1 && (
            <span className={`gap ${state ?? ""}`}>{done ? <Tappable text={filled!} line={line} from={starts[i] + part.length} /> : filled ?? " "}</span>
          )}
        </span>
      ))}
    </div>
  );
}

/** A Greek line with a word to tap (the one-time tip is shown only then). */
const hasWords = (text: string) => tokenize(text).some((t) => t.word);

/**
 * Gap-fill answered by typing: recall works better than recognition. "Показать варианты" turns the
 * question into multiple choice as a hint; a hinted answer is not counted as known. `noOptions`
 * (the round «Без правила»): no such button, «Не знаю» shows the answer.
 */
function ChoiceView({ q, result, onResult, noOptions }: { q: Question; result: Result | null; onResult: (r: Result) => void; noOptions?: boolean }) {
  const [typing, setTyping] = useState(true);
  const [chosen, setChosen] = useState<string | null>(null);

  const finish = (verdict: Verdict, extra: Partial<Result> = {}) =>
    onResult({ verdict, answer: q.say ?? q.answer, explain: q.explain, say: q.say, ...extra });
  const typed = useTypedAnswer([q.answer, ...(q.accept ?? [])], (verdict, retried) => finish(verdict, { retried, typed: typed.text }), { digits: q.digits });

  const choose = (o: string) => {
    if (result) return;
    setChosen(o);
    finish(o === q.answer ? "correct" : "wrong", { hinted: true });
  };

  useEffect(() => {
    if (typing || result) return;
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= q.options.length) choose(q.options[n - 1]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const state = result ? (result.verdict === "correct" ? "ok" : "bad") : undefined;
  return (
    <>
      <div className="task">
        <span className="task-label">{typing ? "Напиши" : "Выбери"}</span>
        <p className="task-hint">{q.hint}</p>
      </div>
      <Prompt text={q.prompt} filled={result ? q.answer : typing ? typed.text || undefined : chosen ?? undefined} state={state} />
      {hasWords(q.prompt) && <LookupTip />}
      {typing ? (
        <div className="answer-zone">
          {typed.marks && !result && <Marks marks={typed.marks} />}
          <GreekInput key={typed.retrying ? "retry" : "first"} value={typed.text} onChange={typed.setText} onSubmit={typed.submit} disabled={!!result} autoFocus />
          {!result && (
            <div className="actions">
              <button className="btn btn-quiet" onClick={typed.giveUp}>{typed.retrying ? "Показать ответ" : "Не знаю"}</button>
              {q.options.length > 1 && !typed.retrying && !noOptions && (
                <button className="btn btn-quiet" onClick={() => setTyping(false)}>Показать варианты</button>
              )}
              <button className="btn btn-primary" onClick={typed.submit} disabled={!typed.text.trim()}>
                {typed.retrying ? "Проверить ещё раз" : "Проверить"}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className={`options ${q.options.length <= 3 ? "three" : ""}`}>
          {q.options.map((o, i) => {
            const s = !result ? "" : o === q.answer ? "ok" : o === chosen ? "bad" : "dim";
            return (
              <button key={o} className={`option el ${s}`} onClick={() => choose(o)} disabled={!!result}>
                <kbd>{i + 1}</kbd>
                <span>{o}</span>
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}

function BuildView({ q, result, onResult }: { q: BuildItem; result: Result | null; onResult: (r: Result) => void }) {
  const [picked, setPicked] = useState<number[]>([]);
  const sentence = picked.map((i) => q.tiles[i]);

  const check = () => {
    if (result || picked.length === 0) return;
    const ok = normalizeAnswer(sentence.join(" ")) === normalizeAnswer(q.words.join(" "));
    onResult({ verdict: ok ? "correct" : "wrong", answer: q.answer, explain: q.explain, say: q.answer });
  };

  const state = result ? (result.verdict === "correct" ? "ok" : "bad") : "";
  return (
    <>
      <div className="task">
        <span className="task-label">Переведи на греческий</span>
        <p className="prompt ru">{q.ru}</p>
      </div>
      <div className={`build-line ${state}`} aria-label="Твоё предложение">
        {picked.length === 0 && <span className="muted">Нажимай на слова по порядку</span>}
        {picked.map((ti, i) => (
          <button key={`${ti}-${i}`} className="tile el" disabled={!!result} onClick={() => setPicked((p) => p.filter((x) => x !== ti))}>
            {q.tiles[ti]}
          </button>
        ))}
      </div>
      <div className="tile-bank">
        {q.tiles.map((t, i) => (
          <button
            key={i}
            className={`tile el ${picked.includes(i) ? "used" : ""}`}
            disabled={!!result || picked.includes(i)}
            onClick={() => setPicked((p) => [...p, i])}
          >
            {t}
          </button>
        ))}
      </div>
      {!result && (
        <div className="actions">
          <button className="btn btn-quiet" onClick={() => setPicked([])} disabled={!picked.length}>
            Сбросить
          </button>
          <button className="btn btn-primary" onClick={check} disabled={!picked.length}>
            Проверить
          </button>
        </div>
      )}
    </>
  );
}

function SpotView({ q, result, onResult }: { q: SpotItem; result: Result | null; onResult: (r: Result) => void }) {
  const [tapped, setTapped] = useState<number | "none" | null>(null);
  const correctSentence = q.wrong.length === 0;
  // Once answered, the words are looked up in the whole sentence (phrases across words resolve).
  const line = q.words.join(" ");
  const starts = q.words.map((_, i) => q.words.slice(0, i).reduce((n, w) => n + w.length + 1, 0));

  const finish = (choice: number | "none") => {
    if (result) return;
    setTapped(choice);
    const ok = choice === "none" ? correctSentence : q.wrong.includes(choice);
    onResult({ verdict: ok ? "correct" : "wrong", answer: q.fix, explain: q.explain, say: q.fix });
  };

  return (
    <>
      <div className="task">
        <span className="task-label">Найди ошибку</span>
        <p className="task-hint">{q.ru} Нажми на неверное слово или выбери «Всё верно»</p>
      </div>
      {/* A tap on a word is the answer here, so the words can be looked up only once it is given. */}
      <div className="spot-line el">
        {q.words.map((w, i) => {
          const s = !result ? "" : q.wrong.includes(i) ? "bad" : tapped === i ? "miss" : "";
          return result ? (
            <span key={i} className={`spot-word done ${s}`}>
              <Tappable text={w} line={line} from={starts[i]} />
            </span>
          ) : (
            <button key={i} className={`spot-word ${s}`} onClick={() => finish(i)}>
              {w}
            </button>
          );
        })}
      </div>
      {result && !correctSentence && (
        <p className="fix-line">
          <span className="muted small">Правильно:</span>{" "}
          <span className="el">
            <Tappable text={q.fix} />
          </span>
        </p>
      )}
      {!result && (
        <div className="actions">
          <button className="btn btn-primary" onClick={() => finish("none")}>
            Всё верно
          </button>
        </div>
      )}
    </>
  );
}

/** Write the whole sentence in Greek. Strict about stress; punctuation and capitals are ignored. */
function TranslateView({ q, result, onResult }: { q: TranslateItem; result: Result | null; onResult: (r: Result) => void }) {
  const typed = useTypedAnswer(q.answers, (verdict, retried) =>
    onResult({ verdict, retried, typed: typed.text, answer: q.answers[0], explain: q.explain, say: q.answers[0] }),
  );
  return (
    <>
      <div className="task">
        <span className="task-label">{q.label ?? "Переведи на греческий"}</span>
      </div>
      {/* «Исправь свою ошибку»: the wrong Greek phrase can be looked up only once answered. */}
      <p className={`prompt ${q.label ? "el" : "ru"}`}>{q.label ? <Tappable text={q.ru} off={!result} /> : q.ru}</p>
      <TypedZone typed={typed} result={result} placeholder="Напиши фразу по-гречески" giveUpLabel="Не знаю" />
    </>
  );
}

/** Dictation: the phrase is read aloud (again on demand, or slower), the learner types it. */
function ListenView({ q, result, onResult }: { q: ListenItem; result: Result | null; onResult: (r: Result) => void }) {
  useEffect(() => {
    const t = setTimeout(() => speak(q.el), 300);
    return () => clearTimeout(t);
  }, [q.el]);
  // The words stay the key: after a right answer typed with digits, the line below shows how they are spelled.
  const typed = useTypedAnswer([q.el], (verdict, retried) => onResult({ verdict, retried, typed: typed.text, answer: q.el, explain: q.ru }), { digits: q.digits });
  return (
    <>
      <div className="task">
        <span className="task-label">Диктант</span>
        <p className="task-hint">Послушай и напиши, что услышал</p>
      </div>
      <div className="listen-row">
        <button className="listen-btn" onClick={() => speak(q.el)} aria-label="Прослушать">
          <SpeakerIcon size={32} />
        </button>
        <button className="btn btn-quiet" onClick={() => speak(q.el, 0.6)}>
          Медленнее
        </button>
      </div>
      {result && (
        <p className="prompt el">
          <Tappable text={q.el} />
        </p>
      )}
      <TypedZone typed={typed} result={result} giveUpLabel="Не разобрал" />
    </>
  );
}

/** Input + actions for a typed answer, with the highlighted first attempt when retrying. */
function TypedZone({
  typed,
  result,
  placeholder,
  giveUpLabel,
}: {
  typed: ReturnType<typeof useTypedAnswer>;
  result: Result | null;
  placeholder?: string;
  giveUpLabel: string;
}) {
  return (
    <div className="answer-zone">
      {typed.marks && !result && <Marks marks={typed.marks} />}
      <GreekInput key={typed.retrying ? "retry" : "first"} value={typed.text} onChange={typed.setText} onSubmit={typed.submit} disabled={!!result} autoFocus placeholder={placeholder} />
      {!result && (
        <div className="actions">
          <button className="btn btn-quiet" onClick={typed.giveUp}>
            {typed.retrying ? "Показать ответ" : giveUpLabel}
          </button>
          <button className="btn btn-primary" onClick={typed.submit} disabled={!typed.text.trim()}>
            {typed.retrying ? "Проверить ещё раз" : "Проверить"}
          </button>
        </div>
      )}
    </div>
  );
}

/** Comprehension of a text: the text can be read again, or (listening) only played again. */
/**
 * The text and a question written in Greek can be looked up; a Greek phrase quoted in a Russian
 * question («Θα φάμε μαζί» — о каком времени?) only after answering, since it is what is asked; in a
 * test lesson nothing before answering. The options are buttons: never.
 */
function ChooseView({ q, result, onResult, test }: { q: ChooseItem; result: Result | null; onResult: (r: Result) => void; test?: boolean }) {
  const [chosen, setChosen] = useState<string | null>(null);
  const [showText, setShowText] = useState(false);
  const choose = (o: string) => {
    if (result) return;
    setChosen(o);
    onResult({ verdict: o === q.answer ? "correct" : "wrong", answer: q.answer, explain: q.explain });
  };
  useEffect(() => {
    if (result) return;
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= q.options.length) choose(q.options[n - 1]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  return (
    <>
      <div className="task">
        <span className="task-label">{q.context?.listenOnly ? "Аудирование" : "Понимание текста"}</span>
        {q.context && <p className="task-hint">{q.context.title}</p>}
      </div>
      {q.context && (
        <div className="row wrap">
          <button className="btn" onClick={() => speakAll(q.context!.lines.map((l) => l.replace(/^[^:]{1,20}: /, "")))}>
            <SpeakerIcon size={18} /> Прослушать текст
          </button>
          {(!q.context.listenOnly || result) && (
            <button className="btn btn-quiet" onClick={() => setShowText((v) => !v)}>
              {showText ? "Скрыть текст" : "Показать текст"}
            </button>
          )}
        </div>
      )}
      {showText && q.context && (
        <div className="context-text el">
          {q.context.lines.map((l, i) => {
            const who = l.match(/^[^:]{1,20}: /)?.[0] ?? "";
            return (
              <p key={i}>
                {who}
                <Tappable text={l.slice(who.length)} off={test && !result} />
              </p>
            );
          })}
        </div>
      )}
      <p className="prompt question">
        <Tappable text={q.question} off={!result && (test || /[а-яё]/i.test(q.question))} />
      </p>
      {!test && !/[а-яё]/i.test(q.question) && hasWords(q.question) && <LookupTip />}
      <div className="options">
        {q.options.map((o, i) => {
          const s = !result ? "" : o === q.answer ? "ok" : o === chosen ? "bad" : "dim";
          return (
            <button key={o} className={`option ${s}`} onClick={() => choose(o)} disabled={!!result}>
              <kbd>{i + 1}</kbd>
              <span>{o}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
