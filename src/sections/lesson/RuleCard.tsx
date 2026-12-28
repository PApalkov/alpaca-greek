import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type RefObject } from "react";
import { BookIcon, ChevronIcon } from "../../components/Icons";
import { plural } from "../../components/ui";
import { useRuleCardOpen } from "../../lib/settings";
import type { RuleCard as Card } from "../../program/focus";
import { Rules } from "../grammar/TopicView";
import type { SupportTracker } from "../practice/Session";
import { RuleSheet } from "./LessonBlock";

/**
 * The card's state, and the tracker the practice step asks whether an answer was given with the rule
 * in view: the card was open and at least partly on screen at any moment while the exercise was
 * shown, or the full rule was opened. Open or folded is this device's choice (`useRuleCardOpen`,
 * localStorage): it carries over to the next exercise, step and lesson. Until the learner first opens
 * it, the card is folded on every screen.
 */
export function useRuleCard() {
  const [stored, store, chosen] = useRuleCardOpen();
  const open = chosen && stored;
  const openNow = useRef(open);
  const visible = useRef(true);
  const used = useRef(false);
  useEffect(() => {
    openNow.current = open;
  }, [open]);
  const setOpen = useCallback(
    (v: boolean) => {
      openNow.current = v;
      if (v) used.current = true;
      store(v);
    },
    [store],
  );
  const peek = useCallback(() => {
    used.current = true;
  }, []);
  // The card scrolled into view while open (or out of it): only a card that can be seen counts.
  const setVisible = useCallback((v: boolean) => {
    visible.current = v;
    if (v && openNow.current) used.current = true;
  }, []);
  // The card's body is measured once the new exercise is on screen, not when it begins: the input's
  // autofocus (GreekInput, a passive effect) scrolls the page after `begin` and before the first paint,
  // so the card may never be seen although it was in view a moment earlier. The observer only reports
  // changes, so it cannot tell either. Measured after the first frame; later sightings come from it.
  // Measured once more when the answer is given, so an answer within those frames is counted too.
  const body = useRef<HTMLDivElement | null>(null);
  const frame = useRef(0);
  const tracker = useMemo<SupportTracker>(() => {
    const measure = () => {
      const el = body.current;
      if (el && !el.hidden) {
        const r = el.getBoundingClientRect();
        const bar = document.querySelector(".focus-top")?.getBoundingClientRect().bottom ?? 0;
        visible.current = r.height > 0 && r.bottom > bar && r.top < window.innerHeight;
      }
      if (openNow.current && visible.current) used.current = true;
    };
    return {
      begin: () => {
        used.current = false;
        cancelAnimationFrame(frame.current);
        frame.current = requestAnimationFrame(() => (frame.current = requestAnimationFrame(measure)));
      },
      used: () => (measure(), used.current),
    };
  }, []);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return { open, setOpen, peek, setVisible, tracker, body };
}

/**
 * The visible height is short: a phone on its side, or the keyboard open (iOS keeps the layout
 * height and shrinks only the visual viewport). The card then drops its note and shows less.
 */
function useShortView() {
  const [short, setShort] = useState(false);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const update = () => setShort(vv.height < 640);
    update();
    vv.addEventListener("resize", update);
    return () => vv.removeEventListener("resize", update);
  }, []);
  return short;
}

/** Whether the card's body is at least partly on screen below the lesson's sticky top bar. */
function useOnScreen(target: RefObject<HTMLElement | null>, active: boolean, onChange: (v: boolean) => void) {
  useEffect(() => {
    const el = target.current;
    if (!active || !el || typeof IntersectionObserver === "undefined") return;
    const bar = document.querySelector(".focus-top")?.getBoundingClientRect().height ?? 0;
    const io = new IntersectionObserver((entries) => onChange(entries.at(-1)!.isIntersecting), { rootMargin: `-${Math.round(bar)}px 0px 0px 0px` });
    io.observe(el);
    return () => io.disconnect();
  }, [target, active, onChange]);
}

/** A table wider than the card scrolls sideways; then a line above it says so (never cut silently). */
function CardTable({ table }: { table: NonNullable<Card["parts"][number]["table"]> }) {
  const box = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false);
  useLayoutEffect(() => {
    // The table scrolls inside its own wrapper (.table-wrap, overflow-x: auto).
    const el = box.current?.querySelector<HTMLElement>(".table-wrap");
    if (!el) return;
    const check = () => setWide(el.scrollWidth > el.clientWidth + 1);
    check();
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(check);
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [table]);
  return (
    <>
      {wide && <p className="rule-card-more-side">Таблица шире экрана: листай её вбок →</p>}
      <div ref={box} className={`rule-card-table${wide ? " wide" : ""}${table.head.length >= 4 ? " many" : ""}`}>
        <Rules blocks={[table]} />
      </div>
    </>
  );
}

/** The short rule above the exercises of a practice step: folds to one line, opens the full rule in a sheet. */
export function RuleCard({
  card,
  open,
  onToggle,
  onPeek,
  onVisible,
  bodyRef,
}: {
  card: Card;
  open: boolean;
  onToggle: (open: boolean) => void;
  onPeek: () => void;
  onVisible: (visible: boolean) => void;
  /** The card's body, for the tracker to measure (`useRuleCard().body`). */
  bodyRef?: RefObject<HTMLDivElement | null>;
}) {
  const bodyId = useId();
  const [sheet, setSheet] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const ownBody = useRef<HTMLDivElement>(null);
  const body = bodyRef ?? ownBody;
  const short = useShortView();
  useOnScreen(body, open, onVisible);
  const openSheet = () => {
    onPeek();
    setSheet(true);
  };
  // Safari does not focus a clicked button, so the dialog cannot hand focus back by itself.
  const close = () => {
    setSheet(false);
    button.current?.focus();
  };
  return (
    <section className={`rule-card${open ? " open" : ""}${short ? " short" : ""}`} aria-label="Правило урока">
      <div className="rule-card-top">
        <button type="button" className="rule-card-toggle" aria-expanded={open} aria-controls={bodyId} onClick={() => onToggle(!open)}>
          <ChevronIcon size={18} />
          <span className="rule-card-kicker">Правило</span>
          <span className="rule-card-title">{card.parts.map((p) => p.title).join(" · ")}</span>
        </button>
        <button ref={button} type="button" className="btn btn-small btn-quiet" aria-haspopup="dialog" aria-label="Правило целиком" onClick={openSheet}>
          <BookIcon size={16} /> Целиком
        </button>
      </div>
      <div className="rule-card-body" id={bodyId} hidden={!open} ref={body}>
        <p className="rule-card-note">Решишь с открытым правилом — задание повторим без него</p>
        <div className="rule-card-scroll" tabIndex={0} role="region" aria-label="Правило коротко">
          {card.parts.map((p) => (
            <div key={p.index} className="rule-card-part">
              {card.parts.length > 1 && <p className="rule-card-sub">{p.title}</p>}
              {p.table && <CardTable table={p.table} />}
              {p.more > 0 && (
                <button type="button" className="rule-card-more" aria-haspopup="dialog" onClick={openSheet}>
                  Ещё {p.more} {plural(p.more, "строка", "строки", "строк")} — открыть правило целиком
                </button>
              )}
              {p.lines.map((l, i) => (
                <p key={i}>{l}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
      {sheet && <RuleSheet rules={card.rules} onClose={close} />}
    </section>
  );
}

/** After a wrong answer in the round without the rule: the rule's name, and the rule itself on demand. */
export function RulePeek({ rules }: { rules: Card["rules"] }) {
  const [sheet, setSheet] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <div className="rule-peek">
      <span className="small explain">Правило: {rules.map((r) => r.step.title).join(" · ")}</span>
      <button ref={button} type="button" className="btn btn-small" aria-haspopup="dialog" onClick={() => setSheet(true)}>
        <BookIcon size={16} /> Открыть
      </button>
      {sheet && (
        <RuleSheet
          rules={rules}
          onClose={() => {
            setSheet(false);
            button.current?.focus();
          }}
        />
      )}
    </div>
  );
}
