import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { useControllable } from '../_internal/useControllable';
import { formatDate, parseDate, outOfRange } from './dateUtils';
import { OdsDatePickerFlyoutLarge } from './OdsDatePickerFlyoutLarge';
import { OdsDatePickerFlyoutSmall } from './OdsDatePickerFlyoutSmall';
import { OdsDatePickerInputFieldLarge } from './OdsDatePickerInputFieldLarge';
import { OdsDatePickerInputFieldSmall } from './OdsDatePickerInputFieldSmall';
import './OdsDatePicker.css';

/**
 * ODS Date Picker – Figma: "✅ Date Picker" › ODS Date Picker (52939:13021)
 * Date input (type dd.mm.yyyy) + calendar flyout. Works controlled (`value`) and uncontrolled (`defaultValue`);
 * the flyout is controlled with `expanded` / `defaultExpanded` / `onExpandedChange`.
 * Escape closes the flyout and returns focus to the calendar button; clicking outside closes it.
 */
export interface OdsDatePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Figma "Expanded" */
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Status" – derived; set to force the input look */
  status?: 'unfilled' | 'editing' | 'filled';
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date | null) => void;
  label?: ReactNode;
  placeholderText?: string;
  showAsterisk?: boolean;
  mode?: 'standard' | 'informative' | 'error';
  disabled?: boolean;
  readOnly?: boolean;
  supportText?: ReactNode;
  min?: Date;
  max?: Date;
  today?: Date;
  locale?: string;
  /** Flyout "Loading" */
  loading?: boolean;
  name?: string;
}

export function OdsDatePicker({
  expanded: expandedProp, defaultExpanded = false, onExpandedChange, size = 'large', status,
  value, defaultValue = null, onValueChange, label = 'Date', placeholderText = 'dd.mm.yyyy', showAsterisk = false,
  mode = 'standard', disabled = false, readOnly = false, supportText, min, max, today, locale, loading = false, name,
  className, ...rest
}: OdsDatePickerProps) {
  const root = useRef<HTMLDivElement>(null);
  const [date, setDate] = useControllable<Date | null>(value, defaultValue, onValueChange);
  const [open, setOpen] = useControllable(expandedProp, defaultExpanded, onExpandedChange);
  const [text, setText] = useState(formatDate(date));
  const [invalid, setInvalid] = useState(false);
  const Input = size === 'large' ? OdsDatePickerInputFieldLarge : OdsDatePickerInputFieldSmall;
  const Flyout = size === 'large' ? OdsDatePickerFlyoutLarge : OdsDatePickerFlyoutSmall;
  const expanded = open && !disabled && !readOnly;

  useEffect(() => { setText(formatDate(date)); }, [date]);
  useEffect(() => {
    if (!expanded) return;
    const onDown = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [expanded, setOpen]);

  const close = () => {
    setOpen(false);
    root.current?.querySelector<HTMLButtonElement>('.ods-date-picker-input__button')?.focus();
  };
  const commitText = () => {
    if (!text.trim()) { setInvalid(false); if (date) setDate(null); return; }
    const d = parseDate(text);
    if (d && !outOfRange(d, min, max)) { setInvalid(false); if (!date || d.getTime() !== date.getTime()) setDate(d); setText(formatDate(d)); }
    else setInvalid(true);
  };

  return (
    <div className={['ods-date-picker', `ods-date-picker--${size}`, className].filter(Boolean).join(' ')} ref={root} {...rest}>
      <Input
        label={label}
        placeholderText={placeholderText}
        showAsterisk={showAsterisk}
        status={status}
        mode={invalid ? 'error' : mode}
        supportText={invalid ? 'Please enter a valid date (dd.mm.yyyy)' : supportText}
        disabled={disabled}
        readOnly={readOnly}
        value={text}
        onValueChange={setText}
        expanded={expanded}
        onCalendarClick={() => setOpen(!expanded)}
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
        <div className="ods-date-picker__flyout">
          <Flyout
            autoFocus
            loading={loading}
            defaultValue={date}
            min={min}
            max={max}
            today={today}
            locale={locale}
            onCancel={close}
            onConfirm={(d) => { if (d) setDate(d); close(); }}
          />
        </div>
      ) : null}
    </div>
  );
}
