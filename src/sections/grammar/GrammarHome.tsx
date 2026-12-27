import { PageHeader, ProgressBar, pct, plural } from "../../components/ui";
import { TOPIC, TOPICS } from "../../grammar/questions";
import { REF_TOPICS, topicRules } from "../../grammar/reference";
import { today } from "../../lib/dates";
import { useProgress } from "../../lib/progress";
import { href } from "../../lib/router";
import { useAllEpochs } from "../../program/useContent";
import { grammarDue, topicStats } from "./topicStats";

const KIND_NOTE: Record<string, string> = {
  gender: "выбор",
  plural: "выбор → ввод",
  acc: "выбор → ввод",
  gen: "выбор → ввод",
  sent: "выбор → ввод",
  build: "сборка фразы",
  spot: "поиск ошибки",
  present: "выбор → ввод",
};

export function GrammarHome() {
  const { items } = useProgress();
  // The reference is collected from the lessons of every written epoch.
  const { epochs } = useAllEpochs();
  const on = today();
  const due = grammarDue(items, on);
  const refs = REF_TOPICS.filter((t) => !("hidden" in t))
    .map((t) => ({ t, rules: topicRules(epochs, t.id), drill: "drill" in t ? TOPIC.get(t.drill) : undefined }))
    .filter((r) => r.rules.length > 0 || r.drill);
  const attached = new Set(refs.map((r) => r.drill?.id));
  const drills = TOPICS.filter((t) => !attached.has(t.id));

  return (
    <>
      <PageHeader
        title="Грамматика"
        subtitle="Правила из уроков, собранные по темам. Тренажёры: сначала выбираешь из вариантов, потом пишешь сам"
        actions={
          <a className="btn btn-primary" href={href("practice")}>
            Смешанная практика{due > 0 && <span className="count">{due}</span>}
          </a>
        }
      />

      <section>
        <h2 className="section-title">Темы</h2>
        <div className="topic-list">
          {refs.map(({ t, rules, drill }) => {
            const s = drill && topicStats(drill, items, on);
            return (
              <div key={t.id} className="topic-row">
                <a className="topic-main" href={href("grammar", "topic", t.id)}>
                  <span className="topic-title">
                    <strong>{t.title}</strong>
                    {s && s.due > 0 && <span className="count">{s.due}</span>}
                  </span>
                  <span className="muted small">
                    <span className="el">{t.hint}</span>
                    {rules.length > 0 && ` · ${rules.length} ${plural(rules.length, "правило", "правила", "правил")}`}
                  </span>
                </a>
                {drill && s && (
                  <>
                    <div className="topic-meter">
                      <ProgressBar value={s.solid} max={s.total} tone="good" />
                      <span className="muted tiny tabular">
                        {s.solid}/{s.total}{s.accuracy !== null && ` · ${pct(s.accuracy)}`}
                      </span>
                    </div>
                    <a className="btn btn-small" href={href("grammar", drill.id, "drill")}>
                      Тренировать
                    </a>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="section-title">Тренажёры предложений</h2>
        <div className="topic-list">
          {drills.map((t) => {
            const s = topicStats(t, items, on);
            return (
              <div key={t.id} className="topic-row">
                <a className="topic-main" href={href("grammar", t.id)}>
                  <span className="topic-title">
                    <strong>{t.title}</strong>
                    {s.due > 0 && <span className="count">{s.due}</span>}
                  </span>
                  <span className="muted small">
                    <span className="el">{t.subtitle}</span> · {KIND_NOTE[t.id]}
                  </span>
                </a>
                <div className="topic-meter">
                  <ProgressBar value={s.solid} max={s.total} tone="good" />
                  <span className="muted tiny tabular">
                    {s.solid}/{s.total}{s.accuracy !== null && ` · ${pct(s.accuracy)}`}
                  </span>
                </div>
                <a className="btn btn-small" href={href("grammar", t.id, "drill")}>
                  Тренировать
                </a>
              </div>
            );
          })}
        </div>
      </section>

      <a className="topic-row link-row" href={href("mistakes")}>
        <span className="topic-main">
          <strong>Мои ошибки</strong>
          <span className="muted small">ошибки из проверок ИИ: эссе, разговоров и своих текстов — как упражнения «исправь»</span>
        </span>
      </a>

      <a className="topic-row link-row" href={href("grammar", "tables")}>
        <span className="topic-main">
          <strong>Таблицы склонения</strong>
          <span className="muted small">все существительные из домашних заданий, по родам</span>
        </span>
      </a>
    </>
  );
}
