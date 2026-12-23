import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { latinToGreek, withTonos } from "../lib/greek";
import { isTouch, useKeypad } from "../lib/settings";

/** ":" right after ι or υ puts the two dots on it (Μαΐου, προϊόν): there is no other way to type them here. */
const DIALYTIKA: Record<string, string> = { ι: "ϊ", ί: "ΐ", υ: "ϋ", ύ: "ΰ" };

const ROWS = [
  ["ς", "ε", "ρ", "τ", "υ", "θ", "ι", "ο", "π"],
  ["α", "σ", "δ", "φ", "γ", "η", "ξ", "κ", "λ"],
  ["ζ", "χ", "ψ", "ω", "β", "ν", "μ"],
];

/** The second layer («123»): what dates, times, prices, addresses and letters need. */
const SYMBOL_ROWS = [
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
  ["-", "/", ":", "!", "(", ")", "€", "%", "+", "="],
  ["'", "«", "»", "…", "@"],
];

/**
 * Text field for Greek answers. On a physical keyboard Latin keys type Greek (standard layout,
 * ";" then a vowel for the accent, ";" twice for the Greek question mark, ":" after ι or υ for ϊ, ΐ). «αβγ» adds the app's
 * on-screen Greek keypad on any device; on touch screens it replaces the system keyboard (for phones
 * without a Greek layout). The choice is remembered on the device. The keypad has two layers: letters
 * (⇧ makes the next letter a capital) and «123» with digits, punctuation and the two dots (¨).
 * `multiline`: a text area for writing tasks (Enter starts a new line, ⌘/Ctrl+Enter submits).
 */
export function GreekInput({
  value,
  onChange,
  onSubmit,
  disabled,
  autoFocus,
  multiline = false,
  placeholder = "Напиши по-гречески",
  compact = false,
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
  autoFocus?: boolean;
  multiline?: boolean;
  placeholder?: string;
  /** One of several fields on a page: no typing hints, and the keypad only while this field has the caret. */
  compact?: boolean;
}) {
  const ref = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  // Ref + state: the ref is read by key handlers (fast typing can beat a re-render), the state drives the UI.
  const accentRef = useRef(false);
  const [deadAccent, setDeadAccentState] = useState(false);
  const setDeadAccent = (v: boolean | ((prev: boolean) => boolean)) => {
    accentRef.current = typeof v === "function" ? v(accentRef.current) : v;
    setDeadAccentState(accentRef.current);
  };
  const [touch] = useState(isTouch);
  const [keypad, setKeypad, keypadChosen] = useKeypad();
  const [focused, setFocused] = useState(false);
  const pad = keypad && (!compact || focused);
  const [symbols, setSymbols] = useState(false);
  const [shift, setShift] = useState(false);

  useEffect(() => {
    if (autoFocus && !touch) ref.current?.focus();
  }, [autoFocus, touch]);

  // Latest text, so consecutive keystrokes before a re-render build on each other.
  const valueRef = useRef(value);
  valueRef.current = value;

  const insert = (text: string) => {
    const el = ref.current;
    const current = valueRef.current;
    let start = el?.selectionStart ?? current.length;
    const end = el?.selectionEnd ?? current.length;
    let before = current.slice(0, start);
    // A word ends: σ becomes final ς, as on a Greek keyboard.
    // Not before an apostrophe: σ' αυτό keeps its σ.
    if (/^[\s.,;:!?·)»…\-]/.test(text) && before.endsWith("σ")) before = before.slice(0, -1) + "ς";
    start = before.length;
    const next = before + text + current.slice(end);
    valueRef.current = next;
    onChange(next);
    if (el) {
      // Keep the DOM and caret in step immediately; React re-renders with the same value.
      el.value = next;
      el.setSelectionRange(start + text.length, start + text.length);
    }
  };

  /** Turns the ι or υ just before the caret into ϊ / ΐ / ϋ / ΰ. False if there is none there. */
  const dialytika = () => {
    const el = ref.current;
    const current = valueRef.current;
    const start = el?.selectionStart ?? current.length;
    const end = el?.selectionEnd ?? current.length;
    const to = start === end && start > 0 ? DIALYTIKA[current[start - 1]] : undefined;
    if (!to) return false;
    const next = current.slice(0, start - 1) + to + current.slice(start);
    valueRef.current = next;
    onChange(next);
    if (el) {
      el.value = next;
      el.setSelectionRange(start, start);
    }
    return true;
  };

  const typeLetter = (g: string) => {
    insert(accentRef.current ? withTonos(g) : g);
    setDeadAccent(false);
  };

  /** A key of the app keypad: ⇧ applies to this one letter only (a word never starts with ς). */
  const padLetter = (k: string) => {
    typeLetter(shift ? (k === "ς" ? "Σ" : k.toUpperCase()) : k);
    setShift(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (!multiline || e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      onSubmit();
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey || e.nativeEvent.isComposing) return;
    if (e.key === ";" || e.key === "'") {
      e.preventDefault();
      // Pressed twice: the Greek question mark ";" itself.
      if (accentRef.current) {
        setDeadAccent(false);
        insert(";");
      } else setDeadAccent(true);
      return;
    }
    if (e.key === ":") {
      // After ι or υ: the two dots. Anywhere else it stays a colon.
      if (dialytika()) e.preventDefault();
      return;
    }
    if (e.key === " " || e.key === "." || e.key === "," || e.key === "!") {
      e.preventDefault();
      insert(e.key);
      return;
    }
    if (e.key.length === 1) {
      const g = latinToGreek(e.key);
      if (g) {
        e.preventDefault();
        typeLetter(g);
      }
    }
  };

  const backspace = () => {
    const el = ref.current;
    const current = valueRef.current;
    const start = el?.selectionStart ?? current.length;
    const end = el?.selectionEnd ?? current.length;
    if (start === 0 && end === 0) return;
    const from = start !== end ? start : start - 1;
    const next = current.slice(0, from) + current.slice(end);
    valueRef.current = next;
    onChange(next);
    if (el) {
      el.value = next;
      el.setSelectionRange(from, from);
    }
  };

  return (
    <div className="greek-input">
      <div className={`field ${deadAccent ? "accent-armed" : ""}`}>
        {multiline ? (
          <textarea
            ref={ref}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={onKeyDown}
            disabled={disabled}
            inputMode={pad && touch ? "none" : "text"}
            lang="el"
            rows={6}
            autoCapitalize="sentences"
            autoCorrect="off"
            spellCheck={false}
            placeholder={placeholder}
            aria-label="Текст по-гречески"
          />
        ) : (
          <input
            ref={ref}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={onKeyDown}
            disabled={disabled}
            inputMode={keypad && touch ? "none" : "text"}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            lang="el"
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            placeholder={placeholder}
            aria-label="Ответ по-гречески"
          />
        )}
        <button
          type="button"
          className="field-toggle"
          onClick={() => setKeypad(!keypad)}
          aria-pressed={pad}
          title={pad ? "Скрыть греческую клавиатуру" : "Показать греческую клавиатуру"}
        >
          αβγ
        </button>
      </div>
      {touch && !keypadChosen && !disabled && !compact && <p className="hint-line">Нет греческой раскладки в телефоне? Нажми αβγ — откроется клавиатура приложения</p>}
      {!touch && !compact && (
        <p className="hint-line">
          Латинские клавиши печатают греческие буквы · <kbd>;</kbd> и гласная — ударение · <kbd>;</kbd><kbd>;</kbd> — знак вопроса · <kbd>:</kbd> после ί — ΐ · {multiline ? <><kbd>⌘</kbd><kbd>Enter</kbd> — готово</> : <><kbd>Enter</kbd> — проверить</>}
        </p>
      )}
      {pad && !disabled && (
        // mousedown would move focus to the key: keep it in the field, so the caret stays and Enter still checks.
        <div className="keypad" role="group" aria-label="Греческая клавиатура" onMouseDown={(e) => e.preventDefault()}>
          {symbols
            ? SYMBOL_ROWS.map((row, i) => (
                <div key={`s${i}`} className="keypad-row">
                  {row.map((k) => (
                    <button key={k} type="button" className="key" onClick={() => insert(k)}>
                      {k}
                    </button>
                  ))}
                  {i === 2 && (
                    <>
                      <button type="button" className="key" onClick={dialytika} aria-label="Две точки над ι или υ: нажми после буквы" title="Две точки над ι или υ: нажми после буквы">
                        ¨
                      </button>
                      <button type="button" className="key wide" onClick={backspace} aria-label="Стереть">
                        ⌫
                      </button>
                    </>
                  )}
                </div>
              ))
            : ROWS.map((row, i) => (
                <div key={i} className="keypad-row">
                  {i === 2 && (
                    <button type="button" className={`key wide ${shift ? "on" : ""}`} onClick={() => setShift((v) => !v)} aria-label="Заглавная буква" aria-pressed={shift}>
                      ⇧
                    </button>
                  )}
                  {row.map((k) => (
                    <button key={k} type="button" className="key" onClick={() => padLetter(k)}>
                      {shift ? (k === "ς" ? "Σ" : k.toUpperCase()) : k}
                    </button>
                  ))}
                  {i === 1 && (
                    <button type="button" className={`key ${deadAccent ? "on" : ""}`} onClick={() => setDeadAccent((d) => !d)} aria-label="Ударение" aria-pressed={deadAccent}>
                      ΄
                    </button>
                  )}
                  {i === 2 && (
                    <button type="button" className="key wide" onClick={backspace} aria-label="Стереть">
                      ⌫
                    </button>
                  )}
                </div>
              ))}
          <div className="keypad-row">
            <button type="button" className="key wide layer" onClick={() => setSymbols((v) => !v)} aria-label={symbols ? "Буквы" : "Цифры и знаки"}>
              {symbols ? "αβγ" : "123"}
            </button>
            {[",", ".", ";"].map((k) => (
              <button key={k} type="button" className="key" onClick={() => insert(k)}>
                {k}
              </button>
            ))}
            <button type="button" className="key space" onClick={() => insert(" ")}>
              пробел
            </button>
            {multiline && (
              <button type="button" className="key wide" onClick={() => insert("\n")} aria-label="Новая строка">
                ↵
              </button>
            )}
            <button type="button" className="key wide primary" onClick={onSubmit}>
              Готово
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
