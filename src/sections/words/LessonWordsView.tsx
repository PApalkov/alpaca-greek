import { PageHeader, ProgressBar, SpeakButton, plural } from "../../components/ui";
import { wordKey } from "../../data/words";
import { LEARNED_BOX } from "../../lib/leitner";
import type { CourseState } from "../../lib/lesson";
import { useProgress } from "../../lib/progress";
import { href } from "../../lib/router";
import { lessonWords } from "../../program";
import type { Epoch } from "../../program/types";
import { useContent } from "../../program/useContent";
import type { ItemState } from "../../lib/leitner";

/**
 * Lessons whose words the learner has met: the lesson is done, or one of its words has progress.
 * Built from the course files and the progress store, so it follows the lessons by itself.
 */
export function metLessons(epochs: Epoch[], items: Map<string, ItemState>, done: Record<string, string>) {
  return epochs
    .map((epoch) => ({
      epoch,
      lessons: epoch.lessons
        .map((lesson, i) => ({ lesson, number: i + 1, words: lessonWords(lesson) }))
        .filter((l) => l.words.length > 0 && (done[l.lesson.id] || l.words.some((w) => items.has(wordKey(w))))),
    }))
    .filter((e) => e.lessons.length > 0);
}

export function LessonWordsView() {
  const { epochs } = useContent();
  const { items, meta } = useProgress();
  const done = (meta.course as Partial<CourseState> | undefined)?.done ?? {};
  const met = metLessons(epochs, items, done);
  const all = met.flatMap((e) => e.lessons.flatMap((l) => l.words));
  const learnedOf = (ws: typeof all) => ws.filter((w) => (items.get(wordKey(w))?.box ?? 0) >= LEARNED_BOX).length;

  return (
    <>
      <PageHeader
        title="Слова из уроков"
        subtitle={
          all.length
            ? `${all.length} ${plural(all.length, "слово", "слова", "слов")}, выучено ${learnedOf(all)}. Список пополняется сам после каждого урока`
            : "Здесь появятся слова из пройденных уроков"
        }
        back={href("words")}
        backLabel="Слова"
      />
      {met.map(({ epoch, lessons }) => (
        <section key={epoch.id}>
          <h2 className="section-title">
            Раздел {epoch.id.slice(1)} · {epoch.titleRu}
          </h2>
          <div className="topic-list">
            {lessons.map(({ lesson, number, words }) => (
              <div key={lesson.id} className="day-group">
                <div className="day-group-head">
                  <a className="day-group-title" href={href("lesson", lesson.id)}>
                    <strong>
                      Урок {number} · {lesson.titleRu}
                    </strong>
                  </a>
                  <span className="muted small tabular">
                    выучено {learnedOf(words)} из {words.length}
                  </span>
                </div>
                <ProgressBar value={learnedOf(words)} max={words.length} tone="good" />
                <ul className="lesson-words">
                  {words.map((w) => {
                    const s = items.get(wordKey(w));
                    return (
                      <li key={wordKey(w)}>
                        <span className="lw-el">
                          <span className="el">{w.el}</span> <span className="muted small">[{w.tr}]</span>
                        </span>
                        <span className="lw-ru">{w.ru}</span>
                        <span className={`badge ${s && s.box >= LEARNED_BOX ? "good" : ""}`}>
                          {!s ? "новое" : s.box >= LEARNED_BOX ? "выучено" : `отд. ${s.box}`}
                        </span>
                        <SpeakButton text={w.el} size={18} />
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
