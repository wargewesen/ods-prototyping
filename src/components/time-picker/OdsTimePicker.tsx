import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { useControllable } from '../_internal/useControllable';
import { OdsTimePickerFlyoutLarge } from './OdsTimePickerFlyoutLarge';
import { OdsTimePickerFlyoutSmall } from './OdsTimePickerFlyoutSmall';
import { OdsTimePickerInputFieldLarge } from './OdsTimePickerInputFieldLarge';
import { OdsTimePickerInputFieldSmall } from './OdsTimePickerInputFieldSmall';
import './OdsTimePicker.css';

/**
 * ODS Time Picker – Figma: "✅ Time Picker" › ODS Time Picker (60484:5486)
 * HH:MM input + hour/minute flyout. Value is a "HH:MM" string (controlled `value` or `defaultValue`);
 * the flyout is controlled with `expanded` / `defaultExpanded` / `onExpandedChange`.
 * Picking a minute commits and closes; Escape closes and returns focus to the clock button.
 */
export interface OdsTimePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Figma "Expanded" */
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Status" – derived; set to force the input look */
  status?: 'unfilled' | 'editing' | 'filled';
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  label?: ReactNode;
  placeholderText?: string;
  showAsterisk?: boolean;
  mode?: 'standard' | 'error' | 'informative';
  disabled?: boolean;
  readOnly?: boolean;
  supportText?: ReactNode;
  minuteStep?: number;
  name?: string;
}

const parseTime = (s: string) => {
  const m = /^\s*(\d{1,2})[:.](\d{2})\s*$/.exec(s);
  if (!m || +m[1] > 23 || +m[2] > 59) return null;
  return `${m[1].padStart(2, '0')}:${m[2]}`;
};

export function OdsTimePicker({
  expanded: expandedProp, defaultExpanded = false, onExpandedChange, size = 'large', status,
  value, defaultValue = null, onValueChange, label = 'Time', placeholderText = '00:00', showAsterisk = false,
  mode = 'standard', disabled = false, readOnly = false, supportText, minuteStep = 1, name, className, ...rest
}: OdsTimePickerProps) {
  const root = useRef<HTMLDivElement>(null);
  const [time, setTime] = useControllable<string | null>(value, defaultValue, onValueChange);
  const [open, setOpen] = useControllable(expandedProp, defaultExpanded, onExpandedChange);
  const [text, setText] = useState(time ?? '');
  const [invalid, setInvalid] = useState(false);
  const Input = size === 'large' ? OdsTimePickerInputFieldLarge : OdsTimePickerInputFieldSmall;
  const Flyout = size === 'large' ? OdsTimePickerFlyoutLarge : OdsTimePickerFlyoutSmall;
  const expanded = open && !disabled && !readOnly;

  useEffect(() => { setText(time ?? ''); }, [time]);
  useEffect(() => {
    if (!expanded) return;
    const onDown = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', onDown);
    // focus the selected (or first) hour
    root.current?.querySelector<HTMLElement>('.ods-time-picker-flyout [role="option"][tabindex="0"]')?.focus({ preventScroll: true });
    return () => document.removeEventListener('mousedown', onDown);
  }, [expanded, setOpen]);

  const button = () => root.current?.querySelector<HTMLButtonElement>('.ods-date-picker-input__button');
  const close = () => { setOpen(false); button()?.focus(); };
  const commitText = () => {
    if (!text.trim()) { setInvalid(false); if (time) setTime(null); return; }
    const t = parseTime(text);
    if (t) { setInvalid(false); if (t !== time) setTime(t); setText(t); } else setInvalid(true);
  };

  return (
    <div className={['ods-time-picker', `ods-time-picker--${size}`, className].filter(Boolean).join(' ')} ref={root} {...rest}>
      <Input
        label={label}
        placeholderText={placeholderText}
        showAsterisk={showAsterisk}
        status={status}
        mode={invalid ? 'error' : mode}
        supportText={invalid ? 'Please enter a valid time (HH:MM)' : supportText}
        disabled={disabled}
        readOnly={readOnly}
        value={text}
        onValueChange={setText}
        expanded={expanded}
        onClockClick={() => setOpen(!expanded)}
        inputProps={{
          name,
          onBlur: commitText,
          onKeyDown: (e) => {
            if (e.key === 'Enter') commitText();
            if (e.key === 'ArrowDown' && e.altKey) { e.preventDefault(); setOpen(true); }
          },
        }}
      />
      {expanded ? (
        <div className="ods-time-picker__flyout" onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); close(); } }}>
          <Flyout value={time} onValueChange={setTime} minuteStep={minuteStep} onComplete={close} />
        </div>
      ) : null}
    </div>
  );
}
