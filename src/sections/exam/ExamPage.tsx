import { useEffect, useRef, useState, type ReactNode } from "react";
import { AiReview, countWords } from "../../components/AiReview";
import { GreekInput } from "../../components/GreekInput";
import { CheckIcon, CloseIcon } from "../../components/Icons";
import { PageHeader } from "../../components/ui";
import { today } from "../../lib/dates";
import { fixFinalSigma } from "../../lib/greek";
import { useMistakes } from "../../lib/mistakes";
import { useProgress } from "../../lib/progress";
import { href } from "../../lib/router";
import { canSpeak, speakThrough, stopSpeaking } from "../../lib/speech";
import { examSpeakingPrompt, examWritingPrompt } from "../../program/aiPrompts";
import {
  itemCorrect,
  paperScore,
  PART_LABEL,
  PART_ORDER,
  PART_POINTS,
  PASS_POINTS,
  reviewKeyOf,
  taskScore,
  type ExamAnswer,
  type ExamItem,
  type ExamPartId,
  type ExamState,
  type MockExam,
} from "../../program/exam";
import { examById } from "../../program/examA1";

/** «Готово» on the keypad of a paper only puts the keypad away: a paper is handed in as a whole. */
const hideKeypad = () => (document.activeElement as HTMLElement | null)?.blur();
const LETTERS = ["α", "β", "γ", "δ"];
const fmt = (n: number) => String(n).replace(".", ",");
const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

function useExam(id: string) {
  const { meta, setMeta } = useProgress();
  const all = (meta.exam as Record<string, ExamState> | undefined) ?? {};
  const state: ExamState = all[id] ?? {};
  const save = (patch: Partial<ExamState>) => setMeta("exam", { ...all, [id]: { ...state, ...patch } });
  return { state, save };
}

/** An AI's mark, kept inside the paper's scale whatever the reply said. */
const clamp = (score: number | undefined) => (score === undefined ? undefined : Math.min(PART_POINTS, Math.max(0, score)));

/** Points of every paper taken so far (writing and speaking: the examiner AI's mark). */
function useScores(exam: MockExam): Record<ExamPartId, number | undefined> {
  const { state } = useExam(exam.id);
  const { reviews } = useMistakes();
  return {
    reading: state.reading?.score,
    listening: state.listening?.score,
    writing: clamp(reviews[reviewKeyOf(exam.id, "writing")]?.score),
    speaking: clamp(reviews[reviewKeyOf(exam.id, "speaking")]?.score),
  };
}

/** Seconds left of a paper; the clock starts when `running` first becomes true. */
function useCountdown(minutes: number, running: boolean) {
  const start = useRef<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!running) return;
    start.current ??= Date.now();
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [running]);
  return start.current === null ? minutes * 60 : Math.max(0, minutes * 60 - Math.floor((now - start.current) / 1000));
}

export function ExamRoute({ id, part }: { id?: string; part?: string }) {
  const exam = examById(id ?? "");
  if (!exam) return <PageHeader title="Экзамен не найден" back={href("course")} backLabel="Курс" />;
  if (part === "reading" || part === "listening") return <Paper key={part} exam={exam} part={part} />;
  if (part === "writing") return <Writing exam={exam} />;
  if (part === "speaking") return <Speaking exam={exam} />;
  return <ExamHome exam={exam} />;
}

// ---------- overview ----------

function ExamHome({ exam }: { exam: MockExam }) {
  const scores = useScores(exam);
  const { state } = useExam(exam.id);
  const taken = PART_ORDER.filter((p) => scores[p] !== undefined);
  const all = taken.length === PART_ORDER.length;
  const passed = all && PART_ORDER.every((p) => scores[p]! >= PASS_POINTS);
  const total = PART_ORDER.reduce((s, p) => s + (scores[p] ?? 0), 0);
  const pending = (p: ExamPartId) => p === "writing" && !!state.writing && scores.writing === undefined;
  const meta: Record<ExamPartId, string> = {
    reading: `${exam.reading.minutes} минут · 4 задания`,
    listening: `${exam.listening.minutes} минут · 4 задания, каждый текст звучит два раза`,
    writing: `${exam.writing.minutes} минут · 2 текста, проверяет ИИ-экзаменатор`,
    speaking: `${exam.speaking.minutes - 2}–${exam.speaking.minutes} минут · разговор с ИИ-экзаменатором`,
  };
  return (
    <>
      <PageHeader
        title={exam.titleRu}
        subtitle="Полный вариант в формате Ελληνομάθεια: те же четыре части, то же время, те же типы заданий, те же баллы за задания и тот же проходной балл, что на настоящем экзамене"
        back={href("course")}
        backLabel="Курс"
      />
      <section className="panel exam-rules">
        <h2 className="panel-title">Как это устроено</h2>
        <ul className="exam-list">
          <li>
            Четыре части по {PART_POINTS} баллов. Часть сдана, если набрано 60 % — <strong>{PASS_POINTS} баллов</strong>. Экзамен сдан, только когда сданы все четыре: баллы
            между частями не складываются
          </li>
          <li>Задания и инструкции только на греческом, как на экзамене. Перевод, ответы и тексты аудирования откроются после сдачи части</li>
          <li>Время идёт с момента «Начать» и не останавливается. Когда оно выйдет, работа сдаётся сама. Словарём и подсказками не пользуйся</li>
          <li>Части можно проходить в разные дни. На экзамене чтение, аудирование и письмо пишут подряд, без перерыва; говорение сдают в паре с другим кандидатом</li>
          <li>В настоящем варианте два задания — с картинками; здесь вместо них текстовые задания того же объёма и веса</li>
        </ul>
        <p className="muted small">
          В текстах встречаются формы прошедшего и будущего времени: их нужно только понимать, как в уроке 17 раздела 4. Спокойно такой вариант решается после разделов 5–6; сейчас он покажет, чего
          ждать и что уже получается. Вариант один: второй раз ответы будут знакомы, так что проходи его всерьёз. Ещё два настоящих варианта с ответами есть на{" "}
          <a href="https://www.greek-language.gr/certification/node/12.html" target="_blank" rel="noreferrer">
            сайте Центра греческого языка
          </a>
        </p>
      </section>

      <ol className="exam-parts">
        {PART_ORDER.map((p, i) => {
          const score = scores[p];
          return (
            <li key={p}>
              <a className="exam-part" href={href("exam", exam.id, p)}>
                <span className={`task-mark ${score !== undefined ? (score >= PASS_POINTS ? "ok" : "bad") : ""}`}>{score !== undefined && score >= PASS_POINTS ? <CheckIcon size={14} /> : i + 1}</span>
                <span className="task-text">
                  <strong>{PART_LABEL[p].ru}</strong>
                  <span className="el muted small">{PART_LABEL[p].el}</span>
                  <span className="muted small">{meta[p]}</span>
                </span>
                {score !== undefined ? (
                  <span className={`exam-score tabular ${score >= PASS_POINTS ? "good-text" : "bad-text"}`}>
                    {fmt(score)} / {PART_POINTS}
                  </span>
                ) : (
                  <span className="muted small">{pending(p) ? "ждёт проверки" : "не пройдено"}</span>
                )}
              </a>
            </li>
          );
        })}
      </ol>

      {taken.length > 0 && (
        <section className={`panel exam-verdict ${all ? (passed ? "ok" : "bad") : ""}`}>
          {all ? (
            <>
              <h2 className="panel-title">{passed ? "Экзамен сдан" : "Экзамен не сдан"}</h2>
              <p>
                Всего {fmt(total)} из 100.{" "}
                {passed
                  ? "В каждой части не меньше 15 баллов: по правилам экзамена это «сдано». Письмо и говорение оценивал ИИ, настоящий экзаменатор может быть строже"
                  : `Меньше 15 баллов: ${PART_ORDER.filter((p) => scores[p]! < PASS_POINTS)
                      .map((p) => PART_LABEL[p].ru.toLowerCase())
                      .join(", ")}. На настоящем экзамене одна несданная часть означает, что не сдан весь экзамен`}
              </p>
            </>
          ) : (
            <p>
              Пройдено частей: {taken.length} из 4, пока {fmt(total)} баллов. Итог появится, когда будут пройдены все четыре
            </p>
          )}
        </section>
      )}
    </>
  );
}

// ---------- the frame of a paper ----------

function PaperFrame({ exam, part, right, children, actions }: { exam: MockExam; part: ExamPartId; right?: ReactNode; children: ReactNode; actions?: ReactNode }) {
  return (
    <div className="focus exam">
      <header className="focus-top">
        <a className="icon-btn" href={href("exam", exam.id)} aria-label="Закрыть">
          <CloseIcon />
        </a>
        <div className="focus-progress">
          <span className="focus-title">
            {exam.titleRu} · {PART_LABEL[part].ru}
          </span>
        </div>
        {right}
      </header>
      <div className="focus-body">{children}</div>
      {actions && <div className="focus-actions">{actions}</div>}
    </div>
  );
}

function Timer({ left }: { left: number }) {
  return (
    <span className={`exam-timer tabular ${left <= 120 ? "low" : ""}`} aria-label="Осталось времени">
      {clock(left)}
    </span>
  );
}

// ---------- reading and listening ----------

const answerText = (item: ExamItem, a: ExamAnswer): string => {
  if (a === null || a === undefined || a === "") return item.kind === "tick" ? "—" : "нет ответа";
  switch (item.kind) {
    case "tf":
      return a ? "ΣΩΣΤΟ" : "ΛΑΘΟΣ";
    case "tick":
      return a ? "✓" : "—";
    case "choice":
      return `${LETTERS[a as number]}. ${item.options[a as number]}`;
    default:
      return String(a);
  }
};

const rightText = (item: ExamItem): string => answerText(item, item.answer);

function Paper({ exam, part }: { exam: MockExam; part: "reading" | "listening" }) {
  const paper = exam[part];
  const { state, save } = useExam(exam.id);
  const saved = state[part];
  const [phase, setPhase] = useState<"intro" | "run" | "done">(saved ? "done" : "intro");
  const [answers, setAnswers] = useState<ExamAnswer[][]>(() => paper.tasks.map((t) => t.items.map(() => null)));
  const [plays, setPlays] = useState<number[]>(() => paper.tasks.map(() => 0));
  const [playing, setPlaying] = useState<number | null>(null);
  const left = useCountdown(paper.minutes, phase === "run");
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const submit = () => {
    stopSpeaking();
    setPlaying(null);
    const a = answersRef.current.map((row) => row.map((x) => (typeof x === "string" ? fixFinalSigma(x.trim()) : x)));
    const result = { score: paperScore(paper.tasks, a), date: today(), answers: a };
    save(part === "reading" ? { reading: result } : { listening: result });
    setPhase("done");
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    if (phase === "run" && left === 0) submit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, phase]);
  useEffect(() => stopSpeaking, []);

  const setAnswer = (ti: number, ii: number, value: ExamAnswer) => setAnswers((prev) => prev.map((row, r) => (r === ti ? row.map((x, c) => (c === ii ? value : x)) : row)));

  const play = (ti: number) => {
    if (playing !== null || plays[ti] >= 2) return;
    setPlaying(ti);
    setPlays((p) => p.map((n, i) => (i === ti ? n + 1 : n)));
    speakThrough(
      paper.tasks[ti].audio!.map((l) => l.el),
      (ok) => {
        setPlaying(null);
        // The browser failed to read it: the attempt does not count.
        if (!ok) setPlays((p) => p.map((n, i) => (i === ti ? Math.max(0, n - 1) : n)));
      },
    );
  };

  if (phase === "intro")
    return (
      <PaperFrame
        exam={exam}
        part={part}
        actions={
          <button className="btn btn-primary" onClick={() => setPhase("run")}>
            Начать · {paper.minutes} минут
          </button>
        }
      >
        <span className="step-label el">{PART_LABEL[part].el}</span>
        <h2 className="step-title">
          {PART_LABEL[part].ru}: {paper.minutes} минут, {paper.tasks.length} задания, {PART_POINTS} баллов
        </h2>
        <ul className="exam-list">
          <li>Чтобы сдать часть, нужно {PASS_POINTS} баллов из {PART_POINTS}</li>
          <li>Все задания на одной странице: начинай с любого и возвращайся к пропущенным. В каждом задании есть пример (0) — он показывает, как отвечать</li>
          {part === "reading" ? (
            <li>Сначала прочитай инструкцию и вопросы, потом ищи ответ в тексте. Незнакомое слово — не повод останавливаться: ответ обычно понятен и без него</li>
          ) : (
            <>
              <li>Каждый текст можно включить два раза, остановить и перемотать нельзя. До первого прослушивания прочитай инструкцию и вопросы</li>
              <li>В задании с галочками отметь ровно столько ответов, сколько сказано в инструкции: лишние отметить нельзя</li>
              <li>Текст читает голос устройства. Включи звук и сядь в тихом месте{!canSpeak && <strong className="bad-text"> · в этом браузере нет синтеза речи: открой экзамен в Safari или Chrome</strong>}</li>
            </>
          )}
          <li>Время не останавливается. Если закрыть страницу, ответы пропадут</li>
        </ul>
      </PaperFrame>
    );

  if (phase === "done" && saved)
    return (
      <PaperFrame
        exam={exam}
        part={part}
        actions={
          <a className="btn btn-primary" href={href("exam", exam.id)}>
            К частям экзамена
          </a>
        }
      >
        <span className="step-label el">{PART_LABEL[part].el}</span>
        <h2 className="step-title">
          {fmt(saved.score)} из {PART_POINTS} · {saved.score >= PASS_POINTS ? "часть сдана" : "часть не сдана"}
        </h2>
        <p className="muted">
          Проходной балл — {PASS_POINTS}. Сдано {saved.date}. Ниже разбор: перевод инструкций, тексты и правильные ответы
        </p>
        {paper.tasks.map((task, ti) => (
          <section key={ti} className="panel exam-task">
            <h3 className="panel-title">
              Ερώτημα {ti + 1} · {fmt(Math.round(taskScore(task, saved.answers[ti] ?? []) * 10) / 10)} из {task.points}
            </h3>
            <p className="muted small">{task.instructionRu}</p>
            {(task.text?.lines ?? task.audio ?? []).length > 0 && (
              <details className="exam-source">
                <summary>{task.audio ? "Текст, который звучал, с переводом" : "Текст с переводом"}</summary>
                {(task.text?.lines ?? task.audio ?? []).map((l, i) => (
                  <p key={i}>
                    <span className="el">{l.el}</span>
                    <span className="muted small">{l.ru}</span>
                  </p>
                ))}
              </details>
            )}
            <ul className="exam-review">
              {task.items.map((item, ii) => {
                const given = saved.answers[ti]?.[ii] ?? null;
                const ok = itemCorrect(item, given);
                return (
                  <li key={ii} className={ok ? "ok" : "bad"}>
                    <span className="el">
                      {ii + 1}. {item.text}
                    </span>
                    <span className="small">
                      {ok ? (
                        <span className="good-text el">{rightText(item)}</span>
                      ) : (
                        <>
                          <span className="bad-text el">{answerText(item, given)}</span> → <span className="good-text el">{rightText(item)}</span>
                        </>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        <button
          className="link-btn"
          onClick={() => {
            setAnswers(paper.tasks.map((t) => t.items.map(() => null)));
            setPlays(paper.tasks.map(() => 0));
            save(part === "reading" ? { reading: undefined } : { listening: undefined });
            setPhase("intro");
          }}
        >
          Стереть результат и пройти заново
        </button>
      </PaperFrame>
    );

  const open = answers.flat().filter((a, i) => (a === null || a === "") && paper.tasks.flatMap((t) => t.items)[i].kind !== "tick").length;
  return (
    <PaperFrame
      exam={exam}
      part={part}
      right={<Timer left={left} />}
      actions={
        <button className="btn btn-primary" onClick={submit}>
          Сдать работу{open > 0 ? ` · без ответа ${open}` : ""}
        </button>
      }
    >
      {paper.tasks.map((task, ti) => (
        <section key={ti} className="exam-task">
          <h2 className="exam-task-title">
            <span className="el">Ερώτημα {ti + 1}</span>
            <span className="muted small el">({task.points} μονάδες)</span>
          </h2>
          <p className="el exam-instruction">{task.instruction}</p>
          {task.audio && (
            <div className="row wrap">
              <button className="btn" onClick={() => play(ti)} disabled={playing !== null || plays[ti] >= 2 || !canSpeak}>
                {playing === ti ? "Звучит…" : plays[ti] >= 2 ? "Прослушано два раза" : `Слушать · ${plays[ti] === 0 ? "первый раз" : "второй раз"}`}
              </button>
            </div>
          )}
          {task.text && (
            <div className="context-text exam-text">
              {task.text.title && <p className="el exam-text-title">{task.text.title}</p>}
              {task.text.lines.map((l, i) => (
                <p key={i} className="el">
                  {l.el}
                </p>
              ))}
            </div>
          )}
          {task.pool && (
            <ul className="exam-pool el">
              {task.pool.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          )}
          <div className={`exam-items kind-${task.items[0].kind}`}>
            <div className="exam-item example">
              <span className="el">
                <span className="exam-num">0</span>
                {task.example.text}
              </span>
              <span className="el exam-example-answer">{task.example.answer}</span>
            </div>
            {task.items.map((item, ii) => (
              <ItemField key={ii} n={ii + 1} item={item} pool={task.pool} value={answers[ti][ii]} onChange={(v) => {
                  // A tick list takes as many ticks as the paper asks for, no more.
                  if (item.kind === "tick" && v === true && answers[ti].filter((a) => a === true).length >= task.items.filter((it) => it.answer === true).length) return;
                  setAnswer(ti, ii, v);
                }}
              />
            ))}
          </div>
        </section>
      ))}
    </PaperFrame>
  );
}

function ItemField({ n, item, pool, value, onChange }: { n: number; item: ExamItem; pool?: string[]; value: ExamAnswer; onChange: (v: ExamAnswer) => void }) {
  const label = (
    <span className="el">
      <span className="exam-num">{n}</span>
      {item.kind === "note" ? item.text.replace("___", "……") : item.text}
    </span>
  );
  switch (item.kind) {
    case "tf":
      return (
        <div className="exam-item">
          {label}
          <span className="exam-choice">
            {[true, false].map((v) => (
              <button key={String(v)} type="button" className={`chip el ${value === v ? "on" : ""}`} aria-pressed={value === v} onClick={() => onChange(value === v ? null : v)}>
                {v ? "ΣΩΣΤΟ" : "ΛΑΘΟΣ"}
              </button>
            ))}
          </span>
        </div>
      );
    case "tick":
      return (
        <button type="button" className={`exam-item ticked ${value === true ? "on" : ""}`} aria-pressed={value === true} onClick={() => onChange(value === true ? null : true)}>
          {label}
          <span className="exam-box" aria-hidden="true">
            {value === true ? "✓" : ""}
          </span>
        </button>
      );
    case "choice":
      return (
        <div className="exam-item stacked">
          {label}
          <span className="exam-options">
            {item.options.map((o, i) => (
              <button key={i} type="button" className={`chip wide el ${value === i ? "on" : ""}`} aria-pressed={value === i} onClick={() => onChange(value === i ? null : i)}>
                <span className="exam-letter">{LETTERS[i]}.</span> {o}
              </button>
            ))}
          </span>
        </div>
      );
    case "match":
      return (
        <div className="exam-item stacked">
          {label}
          <select className="exam-select el" value={typeof value === "string" ? value : ""} onChange={(e) => onChange(e.target.value || null)} aria-label={`Ответ ${n}`}>
            <option value="">—</option>
            {pool!.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
      );
    case "note":
      return (
        <div className="exam-item stacked">
          {label}
          <GreekInput compact value={typeof value === "string" ? value : ""} onChange={onChange} onSubmit={hideKeypad} placeholder="Одно-два слова" />
        </div>
      );
  }
}

// ---------- writing ----------

function Writing({ exam }: { exam: MockExam }) {
  const paper = exam.writing;
  const { state, save } = useExam(exam.id);
  const saved = state.writing;
  const [phase, setPhase] = useState<"intro" | "run" | "done">(saved ? "done" : "intro");
  const [texts, setTexts] = useState<string[]>(() => saved?.texts ?? paper.tasks.map(() => ""));
  const left = useCountdown(paper.minutes, phase === "run");
  const textsRef = useRef(texts);
  textsRef.current = texts;
  const reviewKey = reviewKeyOf(exam.id, "writing");

  const submit = () => {
    const t = textsRef.current.map((x) => fixFinalSigma(x.trim()));
    setTexts(t);
    save({ writing: { texts: t, date: today() } });
    setPhase("done");
    window.scrollTo(0, 0);
  };
  useEffect(() => {
    if (phase === "run" && left === 0) submit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, phase]);

  if (phase === "intro")
    return (
      <PaperFrame
        exam={exam}
        part="writing"
        actions={
          <button className="btn btn-primary" onClick={() => setPhase("run")}>
            Начать · {paper.minutes} минут
          </button>
        }
      >
        <span className="step-label el">{PART_LABEL.writing.el}</span>
        <h2 className="step-title">
          {PART_LABEL.writing.ru}: {paper.minutes} минут, 2 текста, {PART_POINTS} баллов
        </h2>
        <ul className="exam-list">
          <li>
            Первый текст — около 50 слов ({paper.tasks[0].points} баллов), второй — 60–70 слов ({paper.tasks[1].points} баллов). Начало каждого уже напечатано: продолжай его
          </li>
          <li>Пиши простыми предложениями в настоящем времени: этого достаточно для полного балла. Оставь пять минут, чтобы проверить артикли, окончания и ударения</li>
          <li>В письме подпишись чужим именем, не своим: так требует само задание («Μη γράψεις το όνομά σου. Γράψε άλλο όνομα!»)</li>
          <li>На экзамене пишут от руки, обычным письмом: писать одними заглавными буквами нельзя. Здесь печатай; словарь и переводчик закрой</li>
          <li>Когда время выйдет, тексты сдаются как есть. Потом их оценит ИИ по критериям экзамена — запрос готов</li>
        </ul>
      </PaperFrame>
    );

  if (phase === "done") {
    const prompt = examWritingPrompt({
      level: exam.level,
      tasks: paper.tasks.map((t, i) => ({ task: t.task, points: t.points, words: t.words, opening: t.opening, text: texts[i] ?? "" })),
    });
    return (
      <PaperFrame
        exam={exam}
        part="writing"
        actions={
          <a className="btn btn-primary" href={href("exam", exam.id)}>
            К частям экзамена
          </a>
        }
      >
        <span className="step-label el">{PART_LABEL.writing.el}</span>
        <h2 className="step-title">Работа сдана. Теперь её оценит экзаменатор</h2>
        <p className="muted">Отправь запрос ИИ и вставь его ответ: оценка из {PART_POINTS} появится в итогах экзамена, а ошибки — в «Моих ошибках». Проходной балл — {PASS_POINTS}</p>
        <AiReview prompt={prompt} reviewKey={reviewKey} review={{ kind: "essay", title: `${exam.titleRu}: письмо`, text: texts.join("\n\n") }} scoreMax={PART_POINTS} disabled={texts.every((t) => !t.trim())} />
        {paper.tasks.map((t, i) => (
          <section key={i} className="panel exam-task">
            <h3 className="panel-title el">
              {t.title} ({t.points} μονάδες)
            </h3>
            <p className="el">{t.task}</p>
            <p className="muted small">{t.taskRu}</p>
            <p className="el exam-own">{texts[i]?.trim() ? texts[i] : "—"}</p>
            <details className="exam-source">
              <summary>Образец ответа</summary>
              {t.model.map((m, k) => (
                <p key={k}>
                  <span className="el">{m}</span>
                </p>
              ))}
            </details>
          </section>
        ))}
        <button
          className="link-btn"
          onClick={() => {
            setTexts(paper.tasks.map(() => ""));
            save({ writing: undefined });
            setPhase("intro");
          }}
        >
          Стереть тексты и написать заново
        </button>
      </PaperFrame>
    );
  }

  return (
    <PaperFrame
      exam={exam}
      part="writing"
      right={<Timer left={left} />}
      actions={
        <button className="btn btn-primary" onClick={submit}>
          Сдать работу
        </button>
      }
    >
      {paper.tasks.map((t, i) => {
        const n = countWords(texts[i] ?? "");
        return (
          <section key={i} className="exam-task">
            <h2 className="exam-task-title">
              <span className="el">{t.title}</span>
              <span className="muted small el">({t.points} μονάδες)</span>
            </h2>
            <p className="el exam-instruction">{t.task}</p>
            <p className="el exam-opening">{t.opening}</p>
            <GreekInput compact multiline value={texts[i] ?? ""} onChange={(v) => setTexts((prev) => prev.map((x, k) => (k === i ? v : x)))} onSubmit={hideKeypad} placeholder="Продолжай по-гречески" />
            <p className={`small word-count ${n < t.words[0] ? "muted" : n > t.words[1] ? "bad-text" : "good-text"}`}>
              {n} слов · нужно {t.words[0]}–{t.words[1]}
            </p>
            {t.closing && <p className="el exam-opening">{t.closing}</p>}
          </section>
        );
      })}
    </PaperFrame>
  );
}

// ---------- speaking ----------

function Speaking({ exam }: { exam: MockExam }) {
  const s = exam.speaking.content;
  const prompt = examSpeakingPrompt({
    level: exam.level,
    minutes: exam.speaking.minutes,
    part1: s.part1,
    part2: s.part2,
    photoQuestions: s.photo.questions,
    roleTitle: s.part3.title,
    learnerCard: s.part3.learner,
    partnerCard: s.part3.partner,
  });
  return (
    <PaperFrame
      exam={exam}
      part="speaking"
      actions={
        <a className="btn btn-primary" href={href("exam", exam.id)}>
          К частям экзамена
        </a>
      }
    >
      <span className="step-label el">{PART_LABEL.speaking.el}</span>
      <h2 className="step-title">
        {PART_LABEL.speaking.ru}: {exam.speaking.minutes - 2}–{exam.speaking.minutes} минут, {PART_POINTS} баллов
      </h2>
      <p className="lead-ru">
        На экзамене говорят парами: два кандидата и два экзаменатора, всё записывается. Здесь экзаменатор — ИИ, он же сыграет второго кандидата. Говори голосом (голосовой режим в ChatGPT или Claude), а не
        пиши: так честнее
      </p>
      <ol className="exam-list numbered">
        <li>
          <strong>Знакомство.</strong> Экзаменатор спрашивает о тебе: имя, страна, город, работа, семья, зачем учишь греческий. Отвечай полными предложениями, а не одним словом
        </li>
        <li>
          <strong>Вопросы и фотография.</strong> Два вопроса о твоей жизни, затем описание фотографии. {s.photo.ru}
        </li>
        <li>
          <strong>Ролевая игра.</strong> Твоя карточка:
          <span className="el exam-card">
            <strong>{s.part3.title}</strong> {s.part3.learner}
          </span>
          <details className="exam-source">
            <summary>Перевод карточки</summary>
            <p>
              <span className="muted small">{s.part3.learnerRu}</span>
            </p>
          </details>
        </li>
      </ol>
      <details className="exam-source">
        <summary>Вопросы экзаменатора (на экзамене их заранее не видно)</summary>
        {[...s.part1, ...s.part2, ...s.photo.questions].map((q) => (
          <p key={q}>
            <span className="el">{q}</span>
          </p>
        ))}
      </details>
      <p className="muted small">
        В конце ИИ скажет «Τέλος της εξέτασης» и даст разбор с оценкой из {PART_POINTS}. Вставь его ответ ниже: оценка попадёт в итоги экзамена. Проходной балл — {PASS_POINTS}
      </p>
      <AiReview chat prompt={prompt} reviewKey={reviewKeyOf(exam.id, "speaking")} review={{ kind: "speak", title: `${exam.titleRu}: говорение`, text: "" }} scoreMax={PART_POINTS} />
    </PaperFrame>
  );
}
