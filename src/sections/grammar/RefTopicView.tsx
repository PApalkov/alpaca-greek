import { Fragment } from "react";
import { PageHeader } from "../../components/ui";
import { TOPIC } from "../../grammar/questions";
import { REF_TOPICS, topicRules } from "../../grammar/reference";
import { SUMMARIES } from "../../grammar/summaries";
import type { CourseState } from "../../lib/lesson";
import { useProgress } from "../../lib/progress";
import { href } from "../../lib/router";
import { useAllEpochs } from "../../program/useContent";
import { Rules } from "./TopicView";

/** One topic of the grammar reference: every rule the lessons give on it, in course order. */
export function RefTopicView({ id }: { id: string }) {
  const { epochs } = useAllEpochs();
  const { meta } = useProgress();
  const done = (meta.course as Partial<CourseState> | undefined)?.done ?? {};
  const topic = REF_TOPICS.find((t) => t.id === id);
  if (!topic || "hidden" in topic) return <PageHeader title="Нет такой темы" back={href("grammar")} />;
  const rules = topicRules(epochs, topic.id);
  const drill = "drill" in topic ? TOPIC.get(topic.drill) : undefined;
  const summary = SUMMARIES[topic.id] ?? drill?.rules ?? [];
  const anchor = (i: number) => `rule-${i}`;

  return (
    <>
      <PageHeader
        title={topic.title}
        subtitle={<span className="el">{topic.hint}</span>}
        back={href("grammar")}
        backLabel="Грамматика"
        actions={
          drill && (
            <>
              <a className="btn" href={href("grammar", drill.id)}>
                Статистика
              </a>
              <a className="btn btn-primary" href={href("grammar", drill.id, "drill")}>
                Тренировать · 10
              </a>
            </>
          )
        }
      />
      <div className="rules-col stack">
        {summary.length > 0 && <h2 className="section-title">Коротко</h2>}
        {summary.map((r) => (
          <section key={r.title} className="panel rules">
            <h2 className="panel-title">{r.title}</h2>
            <Rules blocks={r.blocks} />
          </section>
        ))}
        {rules.length >= 5 && (
          <nav className="panel rule-toc" aria-label="Правила на странице">
            <h2 className="panel-title">На этой странице</h2>
            <ol>
              {rules.map((r, i) => (
                <li key={`${r.lesson.id}/${r.title}`}>
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => document.getElementById(anchor(i))?.scrollIntoView({ block: "start" })}
                  >
                    {r.title}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {summary.length > 0 && rules.length > 0 && <h2 className="section-title">Из уроков</h2>}
        {rules.map((r, i) => (
          <Fragment key={`${r.lesson.id}/${r.title}`}>
            {r.fromTopic && !rules[i - 1]?.fromTopic && <h2 className="section-title">Ещё по теме</h2>}
            <section className="panel rules" id={anchor(i)}>
              <h2 className="panel-title">{r.title}</h2>
              <p className="muted small rule-source">
                <a href={href("lesson", r.lesson.id)}>
                  Раздел {r.epochNumber} · урок {r.lessonNumber} · {r.lesson.titleRu}
                </a>
                {r.fromTopic && ` · основная тема: «${r.fromTopic}»`}
                {!done[r.lesson.id] && " · урок ещё не пройден"}
              </p>
              <Rules blocks={r.blocks} />
            </section>
          </Fragment>
        ))}
      </div>
    </>
  );
}
