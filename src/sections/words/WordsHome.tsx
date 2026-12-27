import { useState } from "react";
import { PageHeader, ProgressBar, plural } from "../../components/ui";
import { days, wordKey } from "../../data/words";
import { today } from "../../lib/dates";
import { LEARNED_BOX } from "../../lib/leitner";
import { useProgress } from "../../lib/progress";
import { href } from "../../lib/router";
import type { CourseState } from "../../lib/lesson";
import { useContent } from "../../program/useContent";
import { ActiveDay } from "./ActiveDay";
import { metLessons } from "./LessonWordsView";
import { activeDay, dayStatus, dueWords, wordCounts, type DayStatus } from "./wordStats";

const FILTERS: [DayStatus | "all", string][] = [
  ["all", "Все"],
  ["learning", "Учу"],
  ["new", "Новые"],
  ["learned", "Выучены"],
];

export function WordsHome() {
  const { items, meta } = useProgress();
  const due = dueWords(items, today()).length;
  const next = activeDay(items, meta);
  const counts = wordCounts(items);
  const [filter, setFilter] = useState<DayStatus | "all">("all");
  const { epochs } = useContent();
  const met = metLessons(epochs, items, (meta.course as Partial<CourseState> | undefined)?.done ?? {}).flatMap((e) => e.lessons);
  const lessonCount = met.length;
  const lessonWordCount = met.reduce((n, l) => n + l.words.length, 0);

  const shown = days
    .map((d) => ({ ...d, status: dayStatus(d.words, items) }))
    .filter((d) => filter === "all" || d.status === filter);

  // One row per topic, its plan days as numbered chips: 200 days fit on two screens.
  const groups: { topic: string; days: typeof shown }[] = [];
  for (const d of shown) {
    const g = groups.find((x) => x.topic === d.topic);
    if (g) g.days.push(d);
    else groups.push({ topic: d.topic, days: [d] });
  }

  return (
    <>
      <PageHeader
        title="Слова"
        subtitle={`Выучено ${counts.learned} из ${counts.total}, в работе ${counts.learning}`}
        actions={
          <>
            {next && (
              <a className="btn" href={href("words", "learn", next.day)}>
                Новый день {next.day}
              </a>
            )}
            <a className="btn btn-primary" href={href("words", "review")}>
              Повторить{due > 0 && <span className="count">{due}</span>}
            </a>
          </>
        }
      />

      <ActiveDay />

      <a className="topic-row link-row" href={href("words", "lessons")}>
        <span className="topic-main">
          <strong>Слова из уроков</strong>
          <span className="muted small">
            {lessonCount
              ? `${lessonWordCount} ${plural(lessonWordCount, "слово", "слова", "слов")} из ${lessonCount} ${plural(lessonCount, "урока", "уроков", "уроков")}, по урокам; пополняется само`
              : "появятся здесь после первого урока"}
          </span>
        </span>
      </a>

      <section>
        <div className="section-head">
          <h2 className="section-title">План по дням</h2>
          <div className="segmented" role="tablist">
            {FILTERS.map(([k, label]) => (
              <button key={k} role="tab" aria-selected={filter === k} className={filter === k ? "active" : ""} onClick={() => setFilter(k)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="topic-list">
          {groups.map((g) => {
            const all = g.days.flatMap((d) => d.words);
            const started = all.filter((w) => items.has(wordKey(w))).length;
            const learned = all.filter((w) => (items.get(wordKey(w))?.box ?? 0) >= LEARNED_BOX).length;
            return (
              <div key={g.topic} className="day-group">
                <div className="day-group-head">
                  <strong className="day-group-title">{g.topic}</strong>
                  <span className="muted small tabular">
                    выучено {learned} из {all.length}
                  </span>
                </div>
                <ProgressBar value={learned + (started - learned) / 3} max={all.length} tone="good" />
                <div className="day-chips">
                  {g.days.map((d) => (
                    <a
                      key={d.day}
                      className={`day-chip tabular ${d.status} ${next?.day === d.day ? "active" : ""}`}
                      href={href("words", "day", d.day)}
                      aria-label={`День ${d.day}, ${d.words.length} ${plural(d.words.length, "слово", "слова", "слов")}`}
                    >
                      {d.day}
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        {shown.length === 0 && <p className="muted">Здесь пока пусто</p>}
      </section>
    </>
  );
}
