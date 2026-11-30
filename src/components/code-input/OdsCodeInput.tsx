import { useId, useRef, type ClipboardEvent, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { SupportMessage } from '../text-field/SupportMessage';
import { useControllable } from '../_internal/useControllable';
import './OdsCodeInput.css';

/**
 * ODS Code Input – Figma: "✅ Code Input" › ODS Code Input (47892:1834)
 * One-time-code input of 4–6 single-character boxes (the Figma-only "ODS Input Item" is rendered inline).
 * Typing advances focus, Backspace goes back, ←/→ move, pasting fills all boxes.
 */
export interface OdsCodeInputProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Figma "Mode" */
  mode?: 'standard' | 'error';
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Read Only" */
  readOnly?: boolean;
  /** Figma "Filled" – derived from the value; when set without a value the boxes are prefilled with "1" */
  filled?: boolean;
  /** Figma "Masked" – show a dot instead of the character */
  masked?: boolean;
  /** Figma "Number of Inputs" */
  numberOfInputs?: 4 | 5 | 6 | '4' | '5' | '6';
  /** Placeholder per box (Figma "Placeholder" of ODS Input Item) */
  placeholder?: string;
  /** Text of the nested ODS Support Message (Error mode) */
  supportText?: ReactNode;
  /** Accessible group label */
  label?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called when every box is filled */
  onComplete?: (value: string) => void;
  /** Allowed characters (default: digits) */
  pattern?: RegExp;
}

export function OdsCodeInput({
  mode = 'standard',
  disabled = false,
  readOnly = false,
  filled,
  masked = false,
  numberOfInputs = 4,
  placeholder = '0',
  supportText = 'Message',
  label = 'Verification code',
  value,
  defaultValue,
  onValueChange,
  onComplete,
  pattern = /[0-9]/,
  className,
  ...rest
}: OdsCodeInputProps) {
  const n = Number(numberOfInputs);
  const id = useId();
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const [current, setCurrent] = useControllable(value, defaultValue ?? (filled ? '1'.repeat(n) : ''), onValueChange);
  const chars = Array.from({ length: n }, (_, i) => current[i] ?? '');

  const commit = (next: string[]) => {
    const v = next.join('').slice(0, n);
    setCurrent(v);
    if (v.length === n && next.every(Boolean)) onComplete?.(v);
  };
  const focus = (i: number) => refs.current[Math.max(0, Math.min(n - 1, i))]?.focus();

  const onInput = (i: number, raw: string) => {
    const c = [...raw].reverse().find((ch) => pattern.test(ch));
    if (!c) return;
    const at = Math.min(i, current.length); // no gaps: the value is a plain string
    const next = [...chars];
    next[at] = c;
    commit(next);
    focus(at + 1);
  };
  const onKeyDown = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      if (readOnly) return;
      const at = chars[i] ? i : i - 1;
      if (at < 0) return;
      const next = chars.filter((_, k) => k !== at);
      commit(next);
      if (at < i) focus(at);
    } else if (e.key === 'ArrowLeft') { e.preventDefault(); focus(i - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); focus(i + 1); }
    else if (e.key === 'Home') { e.preventDefault(); focus(0); }
    else if (e.key === 'End') { e.preventDefault(); focus(n - 1); }
  };
  const onPaste = (i: number, e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (readOnly) return;
    const pasted = [...e.clipboardData.getData('text')].filter((ch) => pattern.test(ch));
    if (!pasted.length) return;
    const at = Math.min(i, current.length);
    const next = [...chars];
    pasted.slice(0, n - at).forEach((ch, k) => { next[at + k] = ch; });
    commit(next);
    focus(at + pasted.length);
  };

  return (
    <div
      className={['ods-code-input', `ods-code-input--${mode}`, disabled && 'ods-code-input--disabled', readOnly && 'ods-code-input--read-only', masked && 'ods-code-input--masked', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className="ods-code-input__items" role="group" aria-label={label} aria-describedby={mode === 'error' ? `${id}-support` : undefined}>
        {chars.map((c, i) => (
          <span key={i} className={['ods-code-input__item', c && 'ods-code-input__item--filled'].filter(Boolean).join(' ')}>
            <input
              ref={(el) => { refs.current[i] = el; }}
              className="ods-code-input__input"
              type={masked ? 'password' : 'text'}
              inputMode="numeric"
              autoComplete={i === 0 ? 'one-time-code' : 'off'}
              aria-label={`${label} ${i + 1} of ${n}`}
              aria-invalid={mode === 'error' || undefined}
              placeholder={placeholder}
              disabled={disabled}
              readOnly={readOnly}
              value={c}
              onChange={(e) => onInput(i, e.target.value)}
              onKeyDown={(e) => onKeyDown(i, e)}
              onPaste={(e) => onPaste(i, e)}
              onFocus={(e) => e.target.select()}
            />
            {masked && c ? <span className="ods-code-input__dot" aria-hidden="true" /> : null}
          </span>
        ))}
      </div>
      {mode === 'error' ? <div id={`${id}-support`}><SupportMessage mode="error" disabled={disabled}>{supportText}</SupportMessage></div> : null}
    </div>
  );
}
