import { createContext, Fragment, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode, type SyntheticEvent } from "react";
import { createPortal } from "react-dom";
import type { CourseState } from "../lib/lesson";
import type { Sense } from "../lib/lookup";
import { tokenize } from "../lib/lookupTokens";
import { useProgress } from "../lib/progress";
import { dismissLookupTip, markLookupTipShown, useLookupTip } from "../lib/settings";
import { canSpeak, speak } from "../lib/speech";
import { useContent } from "../program/useContent";
import { CloseIcon, SpeakerIcon } from "./Icons";

/**
 * Tap a Greek word in an exercise to see its dictionary form, translation and pronunciation: vocabulary
 * help, not rule support. Only words the learner has met (src/lib/lookup.ts decides); a met word that
 * is looked up goes back into the word review («Слова»). The resolver is loaded on the first tap.
 * Nothing here touches the exercise's answer or its `sup` mark.
 */

const loadResolver = (() => {
  let p: Promise<typeof import("../lib/lookup")> | null = null;
  // A failed load is not remembered: the next tap tries again.
  return () =>
    (p ??= import("../lib/lookup").catch((e: unknown) => {
      p = null;
      throw e;
    }));
})();

/** Said for a word no met card explains (not met yet, or a form the resolver does not know). */
const NOT_MET = "Этого слова ещё не было";

interface Popup {
  anchor: HTMLElement;
  form: string;
  senses: Sense[];
  masked: boolean;
  /** A word card went into the review. */
  reviewed: boolean;
  /** Opened from the keyboard: focus moves into the popover and back to the word on Esc. */
  keyboard: boolean;
}

interface LookupApi {
  open(anchor: HTMLElement, text: string, w: number, keyboard: boolean): void;
  /** The tip was first shown under this scope (one exercise list): it may stay for the rest of it. */
  tipHere: { current: boolean };
}

const LookupContext = createContext<LookupApi | null>(null);

/**
 * The words of one exercise. `lessonIds`: lessons whose words count as met besides the started ones
 * (the lesson on screen, the lesson the exercise comes from). `answers`: while the exercise is open,
 * the popover holds back Greek that would give one of them away (src/lib/lookup.ts `shown`);
 * `determiners`: also the gender of nouns when an answer has an article (off for a comprehension
 * question). `reset`: a new value closes the popover (next exercise, the answer given).
 */
export function LookupScope({
  lessonIds,
  answers,
  determiners = true,
  reset,
  children,
}: {
  lessonIds: string[];
  answers?: string[];
  determiners?: boolean;
  reset: string;
  children: ReactNode;
}) {
  const { items, meta, lookUp } = useProgress();
  const { lessons } = useContent();
  const [popup, setPopup] = useState<Popup | null>(null);
  // For a screen reader after a pointer tap (the popover does not take the focus then).
  const [said, setSaid] = useState("");
  // Read when a word is tapped, so the latest progress and answers are used.
  const latest = useRef({ items, meta, lessons, lessonIds, answers, determiners });
  latest.current = { items, meta, lessons, lessonIds, answers, determiners };
  const seq = useRef(0);
  const tipHere = useRef(false);

  useEffect(() => {
    seq.current++;
    setPopup(null);
    setSaid("");
  }, [reset]);

  const open = useCallback(
    (anchor: HTMLElement, text: string, w: number, keyboard: boolean) => {
      const n = ++seq.current;
      loadResolver()
        .then((L) => {
          if (n !== seq.current) return; // another word was tapped, or the exercise moved on
          const { items, meta, lessons, lessonIds, answers, determiners } = latest.current;
          const course = meta.course as Partial<CourseState> | undefined;
          const index = L.indexFor(L.metEntries(lessons, items, course?.done ?? {}, L.metLessonIds(lessonIds, course)));
          const res = L.resolve(index, L.tokenize(text), w);
          const { senses, masked } = L.shown(res, answers, { index, determiners });
          const key = L.reviewKey(res);
          if (key) lookUp(key);
          dismissLookupTip();
          setPopup({ anchor, form: res.form, senses, masked, reviewed: !!key, keyboard });
          const meaning = senses.length ? senses.map((s) => (s.kind === "function" ? s.ru : `${s.el ?? res.form} — ${s.ru}`)).join("; ") : NOT_MET;
          setSaid(keyboard ? "" : `${res.form}: ${meaning}${key ? ". Повторим в «Словах»" : ""}`);
        })
        .catch(() => {
          // The resolver did not load (a broken update): the tap does nothing; the next one retries.
        });
    },
    [lookUp],
  );
  const current = useRef<Popup | null>(null);
  current.current = popup;
  const close = useCallback((refocus = false) => {
    seq.current++;
    // Back to the word only if the popover was opened from the keyboard; after a tap the field keeps the focus.
    if (refocus && current.current?.keyboard) current.current.anchor.focus({ preventScroll: true });
    setPopup(null);
    setSaid("");
  }, []);
  // The tapped word stays marked while its popover is open.
  useEffect(() => {
    popup?.anchor.classList.add("on");
    return () => popup?.anchor.classList.remove("on");
  }, [popup]);

  const api = useMemo(() => ({ open, tipHere }), [open]);
  return (
    <LookupContext.Provider value={api}>
      {children}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {said}
      </div>
      {popup && createPortal(<Popover popup={popup} onClose={close} />, document.body)}
    </LookupContext.Provider>
  );
}

/** Keep the caret (and the phone's keyboard) in the answer field; anywhere else a press may start a text selection. */
function keepCaret(e: SyntheticEvent) {
  const a = document.activeElement;
  if (a instanceof HTMLInputElement || a instanceof HTMLTextAreaElement) e.preventDefault();
}

/**
 * A mouse press on a word, outside a field: the press is let through (a drag still selects text), and
 * the focus goes back where it was afterwards (after the answer, «Дальше», so Enter goes on). A word
 * takes the focus only from the keyboard (Tab).
 */
function keepFocus(e: SyntheticEvent) {
  keepCaret(e);
  if (!e.defaultPrevented && document.activeElement !== e.currentTarget) restoreFocus(document.activeElement);
}

/** After the press that is going on: the focus back on `prev` (a focus change is the press's default). */
function restoreFocus(prev: Element | null) {
  if (!(prev instanceof HTMLElement) || prev === document.body) return;
  setTimeout(() => {
    if (prev.isConnected && document.activeElement !== prev) prev.focus({ preventScroll: true });
  }, 0);
}

/**
 * A line of Greek whose words can be tapped. Outside a LookupScope, or with `off`, plain text. The
 * words do not look like links and keep the line's layout; a tap does not move the focus out of the
 * answer field. `line` and `from`: `text` is the piece of `line` that starts at `from` (a line drawn
 * in pieces: the parts around a gap, the words of «найди ошибку»); the words are those of the whole
 * line, so a tap resolves in the whole line and a phrase across the pieces is found.
 */
export function Tappable({ text, off, line, from = 0 }: { text: string; off?: boolean; line?: string; from?: number }) {
  const api = useContext(LookupContext);
  const full = line ?? text;
  const start = line === undefined ? 0 : from;
  const end = start + text.length;
  const pieces = useMemo(() => {
    const out: { text: string; w: number }[] = [];
    let pos = 0;
    for (const t of tokenize(full)) {
      const a = Math.max(pos, start);
      const b = Math.min(pos + t.text.length, end);
      if (a < b) out.push({ text: full.slice(a, b), w: t.word ? t.w : -1 });
      pos += t.text.length;
    }
    return out;
  }, [full, start, end]);
  if (!api || off) return <>{text}</>;
  return (
    <>
      {pieces.map((t, i) =>
        t.w >= 0 ? (
          <span
            key={i}
            role="button"
            tabIndex={0}
            className="lk-word"
            aria-haspopup="dialog"
            onPointerDown={keepCaret}
            onMouseDown={keepFocus}
            onClick={(e) => {
              e.stopPropagation();
              api.open(e.currentTarget, full, t.w, e.detail === 0);
            }}
            onKeyDown={(e: KeyboardEvent<HTMLSpanElement>) => {
              if (e.key !== "Enter" && e.key !== " ") return;
              e.preventDefault();
              e.stopPropagation();
              api.open(e.currentTarget, full, t.w, true);
            }}
          >
            {t.text}
          </span>
        ) : (
          <Fragment key={i}>{t.text}</Fragment>
        ),
      )}
    </>
  );
}

/**
 * Once per device, under the first exercise with Greek to tap: a quiet line saying that a word can be
 * tapped. Marked as shown the first time it appears, so it stays only for the rest of that exercise
 * list; gone for good after its close button or the first lookup (`alpaca.lookupTip`, settings.ts).
 */
export function LookupTip() {
  const api = useContext(LookupContext);
  const [state, dismiss] = useLookupTip();
  const visible = !!api && (state === "new" || (state === "shown" && api.tipHere.current));
  useEffect(() => {
    if (api && state === "new") {
      api.tipHere.current = true;
      markLookupTipShown();
    }
  }, [api, state]);
  // After the first lookup the line goes blank but keeps its place until the next exercise: taken out,
  // it would shift the page, and a page scrolled to its end (phone keyboard open) would scroll and
  // close the popover just opened. The close button takes it out at once.
  const shownHere = useRef(false);
  const [closed, setClosed] = useState(false);
  if (visible) shownHere.current = true;
  if (closed || !(visible || shownHere.current)) return null;
  return (
    <p className="lk-tip" aria-hidden={visible ? undefined : true} style={visible ? undefined : { visibility: "hidden" }}>
      <span>Забыл слово? Нажми на него</span>
      <button
        type="button"
        className="icon-btn lk-tip-close"
        aria-label="Закрыть"
        onPointerDown={keepCaret}
        onMouseDown={keepCaret}
        onClick={() => {
          setClosed(true);
          dismiss();
        }}
      >
        <CloseIcon size={16} />
      </button>
    </p>
  );
}

/**
 * Under the word, or above it when below would run off the visible screen (the phone's keyboard
 * shrinks it) or onto the answer field; kept inside the screen sideways. Closes on a tap elsewhere,
 * Esc, scrolling, a change of the visible screen, and the next exercise.
 */
function Popover({ popup, onClose }: { popup: Popup; onClose: (refocus?: boolean) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = popup.anchor.getBoundingClientRect();
    const vv = window.visualViewport;
    const viewTop = vv?.offsetTop ?? 0;
    const viewBottom = viewTop + (vv?.height ?? window.innerHeight);
    const bar = document.querySelector(".focus-top")?.getBoundingClientRect().bottom ?? 0;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const width = document.documentElement.clientWidth;
    const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), width - w - 8);
    const below = r.bottom + 6;
    const above = r.top - 6 - h;
    const zone = document.querySelector(".answer-zone")?.getBoundingClientRect();
    const hitsZone = !!zone && zone.height > 0 && below < zone.bottom && below + h > zone.top;
    const fitsBelow = below + h <= viewBottom - 8 && !hitsZone;
    const fitsAbove = above >= Math.max(viewTop, bar) + 4;
    // Over the lesson header rather than over the answer field.
    const top = fitsBelow ? below : fitsAbove || (hitsZone && above >= viewTop + 4) ? above : below;
    setPos({ top: top + window.scrollY, left: left + window.scrollX });
  }, [popup]);

  // After it is placed: a hidden element cannot take the focus.
  useEffect(() => {
    if (pos && popup.keyboard) ref.current?.focus({ preventScroll: true });
  }, [pos, popup]);

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (ref.current?.contains(t) || popup.anchor.contains(t)) return;
      // Another word: its own click opens the next popover.
      if ((t as HTMLElement).closest?.(".lk-word")) return;
      // A press on empty space only closes the popover: the focus goes back where it was (the answer
      // field, or «Дальше», so Enter still goes on). A press on a control works as usual.
      // (With the mouse only: on a phone a focus given back from a timer would not bring its keyboard back.)
      if (e.pointerType === "mouse" && !(t as HTMLElement).closest?.("button, a, input, textarea, select, label, [tabindex], [contenteditable]")) restoreFocus(document.activeElement);
      onClose();
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose(true);
      }
    };
    const onMove = () => onClose();
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("keydown", onKey, true);
    window.addEventListener("scroll", onMove, { passive: true });
    window.addEventListener("resize", onMove);
    window.visualViewport?.addEventListener("resize", onMove);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("keydown", onKey, true);
      window.removeEventListener("scroll", onMove);
      window.removeEventListener("resize", onMove);
      window.visualViewport?.removeEventListener("resize", onMove);
    };
  }, [popup, onClose]);

  const { senses, form, masked, reviewed } = popup;
  // What the speaker reads: the dictionary form, or the tapped word itself. Not while the Greek is held back (it would say the answer).
  const say = masked ? null : senses[0]?.el ?? form;
  return (
    <div
      ref={ref}
      className="lk-pop"
      // From the keyboard the popover takes the focus and is a dialog; after a tap it is announced by the scope's live region.
      role={popup.keyboard ? "dialog" : undefined}
      aria-label={popup.keyboard ? `Слово ${form}` : undefined}
      tabIndex={-1}
      // A press on the popover's own text must not take the focus from the answer field or «Дальше».
      onPointerDown={keepCaret}
      onMouseDown={keepFocus}
      style={pos ? { top: pos.top, left: pos.left } : { top: 0, left: 0, visibility: "hidden" }}
    >
      {senses.length === 0 ? (
        <div className="lk-sense">
          <div className="lk-head">
            <span className="el lk-el">{form}</span>
            {say && <Speak text={say} />}
          </div>
          <p className="lk-none">{NOT_MET}</p>
        </div>
      ) : (
        senses.map((s, i) => (
          <div key={i} className="lk-sense">
            <div className="lk-head">
              <span className="el lk-el">{s.el ?? form}</span>
              {i === 0 && say && <Speak text={say} />}
            </div>
            {s.tr && <div className="lk-tr">[{s.tr}]</div>}
            <div className="lk-ru">{s.ru}</div>
          </div>
        ))
      )}
      {reviewed && <p className="lk-note">Повторим в «Словах»</p>}
    </div>
  );
}

function Speak({ text }: { text: string }) {
  if (!canSpeak) return null;
  return (
    <button type="button" className="icon-btn speak lk-speak" aria-label="Произнести" onPointerDown={keepCaret} onMouseDown={keepCaret} onClick={() => speak(text)}>
      <SpeakerIcon size={18} />
    </button>
  );
}
