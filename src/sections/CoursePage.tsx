import { useState } from "react";
import { BackIcon, CheckIcon } from "../components/Icons";
import { PageHeader, ProgressBar } from "../components/ui";
import { useMistakes } from "../lib/mistakes";
import { href } from "../lib/router";
import { CURRICULUM, lessonEpoch } from "../program";
import { EXAMS } from "../program/examA1";
import { useAllEpochs } from "../program/useContent";
import type { LessonType } from "../program/types";
import { useCourse } from "./lesson/useLesson";

export const TYPE_LABEL: Record<LessonType, string> = { core: "урок", practice: "практикум", task: "задание · ИИ", test: "тест" };

/** The whole road to A2: written epochs with their lessons, planned epochs as an outline. */
export function CoursePage() {
  const { course, current } = useCourse();
  const { mistakes } = useMistakes();
  // The course map shows every written epoch, so it loads them all; the outline shows until they arrive.
  const { epochs: EPOCHS } = useAllEpochs();
  // Only the section being studied is open; the rest are one line each until tapped.
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const currentEpoch = current ? lessonEpoch(current.id)?.id : undefined;
  const writingFor = (id: string) => Object.entries(course.writing).filter(([k]) => k === id || k.startsWith(`${id}#`)).map(([, t]) => t).filter(Boolean);
  return (
    <>
      <PageHeader
        title="Курс"
        subtitle="Восемь разделов по 20 уроков до экзамена Ελληνομάθεια A2. Один урок в день: слова, диалог, грамматика, практика; задания и тесты проверяет ИИ"
        actions={
          <>
            <a className="btn" href={href("mistakes")}>
              Мои ошибки{mistakes.length > 0 && <span className="count">{mistakes.length}</span>}
            </a>
            <a className="btn" href={href("write")}>
              Свой текст на проверку
            </a>
          </>
        }
      />
      <div className="epoch-list">
      {CURRICULUM.map((plan) => {
        const epoch = EPOCHS.find((e) => e.id === plan.id);
        const done = epoch ? epoch.lessons.filter((l) => course.done[l.id]).length : 0;
        // A partly written epoch: written lessons, then the rest of the plan.
        const planned = epoch ? plan.lessons.slice(epoch.lessons.length) : plan.lessons;
        const exams = epoch ? EXAMS.filter((x) => x.after === plan.id) : [];
        const open = toggled[plan.id] ?? plan.id === currentEpoch;
        return (
          <section key={plan.id} className={`epoch ${epoch ? "" : "planned"} ${open ? "open" : ""}`}>
            <button className="epoch-head" aria-expanded={open} onClick={() => setToggled({ ...toggled, [plan.id]: !open })}>
              <span className="epoch-level">{plan.level}</span>
              <span className="epoch-titles">
                <strong className="el">{plan.title}</strong>
                <span className="muted small">{plan.titleRu}</span>
              </span>
              <span className="muted small tabular">
                {epoch ? `${done}/${plan.lessons.length}${planned.length ? ` · готово ${epoch.lessons.length}` : ""}` : "готовится"}
              </span>
              <span className="epoch-chevron"><BackIcon size={16} /></span>
            </button>
            {epoch && <ProgressBar value={done} max={plan.lessons.length} tone="good" />}
            {open && <p className="epoch-summary muted small">{plan.summary}</p>}
            {open && (
            <ol className="epoch-lessons">
              {epoch &&
                epoch.lessons.map((l, li) => {
                    const isDone = !!course.done[l.id];
                    const isCurrent = current?.id === l.id;
                    const texts = writingFor(l.id);
                    return (
                      <li key={l.id}>
                        <a className={`epoch-lesson ${isDone ? "done" : ""} ${isCurrent ? "current" : ""}`} href={href("lesson", l.id)}>
                          <span className="task-mark">{isDone ? <CheckIcon size={14} /> : li + 1}</span>
                          <span className="task-text">
                            <strong className="el">{l.title}</strong>
                            <span className="muted small">{l.titleRu}</span>
                          </span>
                          {(l.type ?? "core") !== "core" && <span className={`type-badge ${l.type}`}>{TYPE_LABEL[l.type!]}</span>}
                        </a>
                        {texts.map((t, i) => (
                          <p key={i} className="writing-saved el">
                            {t}
                          </p>
                        ))}
                      </li>
                    );
                  })}
              {planned.map((l, i) => (
                    <li key={`plan-${i}`}>
                      <div className="epoch-lesson planned">
                        <span className="task-mark">{(epoch?.lessons.length ?? 0) + i + 1}</span>
                        <span className="task-text">
                          <strong className="el">{l.title}</strong>
                          <span className="muted small">
                            {l.theme} · {l.grammar}
                          </span>
                        </span>
                        {l.type !== "core" && <span className={`type-badge ${l.type}`}>{TYPE_LABEL[l.type]}</span>}
                      </div>
                    </li>
                  ))}
              {exams.map((x) => (
                <li key={x.id}>
                  <a className="epoch-lesson" href={href("exam", x.id)}>
                    <span className="task-mark">★</span>
                    <span className="task-text">
                      <strong className="el">{x.title}</strong>
                      <span className="muted small">{x.titleRu}: полный вариант на время, четыре части по 25 баллов</span>
                    </span>
                    <span className="type-badge test">экзамен</span>
                  </a>
                </li>
              ))}
            </ol>
            )}
          </section>
        );
      })}
      </div>
    </>
  );
}
