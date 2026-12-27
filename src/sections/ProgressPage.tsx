import { useRef, useState } from "react";
import { PageHeader, ProgressBar, Stat, pct, plural } from "../components/ui";
import { GROUP_TITLE, TOPICS } from "../grammar/questions";
import { addDays, today } from "../lib/dates";
import { BOX_INTERVAL_DAYS } from "../lib/leitner";
import { useProgress } from "../lib/progress";
import { useKeypad, usePracticeSettings, type RepeatMistakes } from "../lib/settings";
import { href, useRoute } from "../lib/router";
import { store } from "../storage";
import { topicStats } from "./grammar/topicStats";
import { wordCounts } from "./words/wordStats";

type Direction = "el" | "ru" | "mix";
const DIRECTIONS: [Direction, string][] = [
  ["el", "Греческий → русский"],
  ["mix", "Вперемешку"],
  ["ru", "Русский → греческий"],
];

const REPEAT: [RepeatMistakes, string][] = [
  ["none", "Нет"],
  ["once", "Один раз"],
  ["until", "Пока не отвечу верно"],
];

const DAYS = 28;

export function ProgressPage() {
  const { items, activity, meta, setMeta, reload } = useProgress();
  const practice = usePracticeSettings();
  const [keypad, setKeypad] = useKeypad();
  // #/stats shows the numbers, #/stats/settings the switches: they used to share one long page.
  const settings = useRoute()[1] === "settings";
  const counts = wordCounts(items);
  const fileRef = useRef<HTMLInputElement>(null);
  const fileMode = useRef<"merge" | "replace">("merge");
  const [msg, setMsg] = useState("");
  const on = today();

  const days = Array.from({ length: DAYS }, (_, i) => addDays(on, i - DAYS + 1)).map(
    (d) => activity.find((a) => a.date === d) ?? { date: d, answers: 0, correct: 0 },
  );
  const peak = Math.max(20, ...days.map((d) => d.answers));
  const total = activity.reduce((n, a) => n + a.answers, 0);
  const right = activity.reduce((n, a) => n + a.correct, 0);
  const activeDays = days.filter((d) => d.answers > 0).length;
  const direction = (meta.wordDirection as Direction) ?? "mix";

  const exportFile = async () => {
    const json = await store.exportAll();
    // On a phone the share sheet (AirDrop, Files, a messenger) is the short way to the other device.
    const file = new File([json], `alpaca-greek-${on}.json`, { type: "application/json" });
    if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
        return;
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    const blob = new Blob([json], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `alpaca-greek-${on}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const importFile = async (file: File) => {
    try {
      if (fileMode.current === "replace") {
        await store.importAll(await file.text());
        await reload();
        setMsg("Прогресс на этом устройстве заменён данными из файла");
        return;
      }
      const s = await store.mergeAll(await file.text());
      await reload();
      setMsg(
        s.added + s.updated + s.lessons === 0
          ? "В файле нет ничего нового: здесь прогресс уже не меньше"
          : `Объединено: новых карточек ${s.added}, обновлено ${s.updated}, уроков добавлено ${s.lessons}. Чтобы на втором устройстве было то же самое, сохрани файл здесь и объедини там`,
      );
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Не получилось прочитать файл");
    }
  };
  const pickFile = (mode: "merge" | "replace") => {
    if (mode === "replace" && !confirm("Заменить весь прогресс на этом устройстве данными из файла? То, чего нет в файле, пропадёт. Чтобы ничего не потерять, выбери «Объединить с файлом»")) return;
    fileMode.current = mode;
    fileRef.current?.click();
  };
  const reset = async () => {
    if (!confirm("Стереть весь прогресс на этом устройстве? Сначала лучше сохранить резервную копию")) return;
    await store.clear();
    await reload();
    setMsg("Прогресс стёрт");
  };

  return (
    <>
      <PageHeader
        title="Прогресс"
        subtitle={settings ? "Как устроена практика, карточки слов и резервная копия" : "Что уже закрепилось и где больше всего ошибок"}
        actions={
          <div className="segmented" role="tablist">
            <a role="tab" aria-selected={!settings} className={settings ? "" : "active"} href={href("stats")}>
              Статистика
            </a>
            <a role="tab" aria-selected={settings} className={settings ? "active" : ""} href={href("stats", "settings")}>
              Настройки
            </a>
          </div>
        }
      />

      {!settings && (
        <>
      <div className="stats-grid">
        <Stat label="Ответов всего" value={total} />
        <Stat label="Точность" value={pct(total ? right / total : null)} />
        <Stat label={`Дней с занятиями из ${DAYS}`} value={activeDays} />
        <Stat label="Слов выучено" value={counts.learned} note={`в работе ${counts.learning}`} />
      </div>

      <section className="panel">
        <div className="section-head">
          <h2 className="panel-title">Ответы за {DAYS} дней</h2>
          <span className="legend">
            <i className="dot good" /> верно <i className="dot bad" /> ошибки
          </span>
        </div>
        <div className="chart" style={{ gridTemplateColumns: `repeat(${DAYS}, 1fr)` }}>
          {days.map((d) => (
            <div key={d.date} className="chart-col" title={`${d.date}: ${d.correct} из ${d.answers}`}>
              <div className="chart-stack" style={{ height: `${(d.answers / peak) * 100}%` }}>
                <div className="chart-bad" style={{ flex: d.answers - d.correct }} />
                <div className="chart-good" style={{ flex: d.correct }} />
              </div>
            </div>
          ))}
        </div>
        <div className="chart-axis muted tiny">
          <span>{days[0].date.slice(5).split("-").reverse().join(".")}</span>
          <span>сегодня</span>
        </div>
      </section>

      <section className="panel">
        <h2 className="panel-title">Грамматика по темам</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Тема</th>
                <th className="num">Пройдено</th>
                <th className="num wide-only">Уверенно</th>
                <th className="num">Точность</th>
                <th className="num wide-only">К повтору</th>
              </tr>
            </thead>
            <tbody>
              {TOPICS.map((t) => {
                const s = topicStats(t, items, on);
                return (
                  <tr key={t.id}>
                    <td>
                      <a className="text-link" href={href("grammar", t.id)}>{t.title}</a>
                      <div className="muted tiny">{GROUP_TITLE[t.group]}</div>
                    </td>
                    <td className="num">
                      {s.seen}/{s.total}
                      <ProgressBar value={s.seen} max={s.total} />
                    </td>
                    <td className="num wide-only">{s.solid}</td>
                    <td className={`num ${s.accuracy !== null && s.accuracy < 0.7 ? "bad-text" : ""}`}>{pct(s.accuracy)}</td>
                    <td className="num wide-only">{s.due}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel">
        <h2 className="panel-title">Слова в коробке Лейтнера</h2>
        <div className="boxes">
          {counts.boxes.map((n, i) => (
            <div key={i} className={`box ${i === 5 ? "learned" : ""}`}>
              <span className="box-num tabular">{n}</span>
              <span className="muted tiny">{i === 5 ? "выучено" : `отд. ${i + 1} · раз в ${BOX_INTERVAL_DAYS[i + 1]} дн.`}</span>
            </div>
          ))}
        </div>
      </section>
        </>
      )}

      {settings && (
        <>
      <section className="panel">
        <h2 className="panel-title">Практика</h2>
        <div className="settings">
          <label className="setting">
            <span>
              <strong>Вторая попытка</strong>
              <span className="muted small">После ошибки в написанном ответе подсветить неверные буквы и дать исправить. Ответ со второй попытки засчитывается, но слово вернётся раньше</span>
            </span>
            <input type="checkbox" className="switch" checked={practice.secondChance} onChange={(e) => practice.update({ secondChance: e.target.checked })} />
          </label>
          <div className="setting">
            <span>
              <strong>Повторять ошибки в конце раунда</strong>
              <span className="muted small">Слова и задания с ошибкой — в любом случае вернутся в следующих занятиях</span>
            </span>
            <div className="segmented">
              {REPEAT.map(([k, label]) => (
                <button key={k} className={practice.repeatMistakes === k ? "active" : ""} onClick={() => practice.update({ repeatMistakes: k })}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <label className="setting">
            <span>
              <strong>Греческая клавиатура приложения</strong>
              <span className="muted small">Экранные греческие клавиши с ударением под полем ответа. На телефоне заменяют системную клавиатуру — удобно, если в нём нет греческой раскладки. Настройка этого устройства</span>
            </span>
            <input type="checkbox" className="switch" checked={keypad} onChange={(e) => setKeypad(e.target.checked)} />
          </label>
        </div>
      </section>

      <div className="two-col even">
        <section className="panel">
          <h2 className="panel-title">Карточки слов</h2>
          <p className="muted small">В каком направлении спрашивать при повторении</p>
          <div className="segmented">
            {DIRECTIONS.map(([k, label]) => (
              <button key={k} className={direction === k ? "active" : ""} onClick={() => setMeta("wordDirection", k)}>
                {label}
              </button>
            ))}
          </div>
        </section>

        <section className="panel">
          <h2 className="panel-title">Резервная копия</h2>
          <p className="muted small">
            Прогресс хранится только на этом устройстве ({total} {plural(total, "ответ", "ответа", "ответов")}). Чтобы свести телефон и компьютер:
            сохрани файл на одном устройстве и нажми «Объединить с файлом» на другом. Ничего не теряется: у каждой карточки берётся более свежее
            состояние, а пройденные уроки, тексты и разборы складываются
          </p>
          <div className="row wrap">
            <button className="btn btn-small" onClick={exportFile}>Сохранить файл</button>
            <button className="btn btn-small btn-primary" onClick={() => pickFile("merge")}>Объединить с файлом</button>
          </div>
          <div className="row wrap">
            <button className="btn btn-small" onClick={() => pickFile("replace")}>Заменить из файла</button>
            <button className="btn btn-small btn-danger" onClick={reset}>Стереть всё</button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = ""; // the same file can be chosen again
              if (f) void importFile(f);
            }}
          />
          {msg && <p className="small">{msg}</p>}
        </section>
      </div>

      <section className="panel soft">
        <h2 className="panel-title">Установить как приложение</h2>
        <p className="muted small">
          iPhone: Safari → «Поделиться» → «На экран Домой». Mac: Safari → «Файл» → «Добавить в Dock». Установленное приложение работает без интернета, а iOS не стирает его данные
        </p>
      </section>
        </>
      )}
    </>
  );
}
