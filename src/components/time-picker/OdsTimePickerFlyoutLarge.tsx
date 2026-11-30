import { useEffect, useRef, type HTMLAttributes, type KeyboardEvent } from 'react';
import { OdsIcon } from '../../icons';
import { useControllable } from '../_internal/useControllable';
import './OdsTimePickerFlyout.css';

/**
 * @sub [Sub] ODS Time Picker Flyout Large – Figma: "✅ Time Picker" › 60484:5368
 * Two scrollable listboxes (hours, minutes). The Figma-only "Time Picker Flyout List Item" rows are rendered inline.
 * ↑/↓/Home/End move within a column, ←/→ switch column, Enter/Space pick.
 */
export interface OdsTimePickerFlyoutLargeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Figma "Show Hour Scrollbar" */
  showHourScrollbar?: boolean;
  /** Figma "Show Minute Scrollbar" */
  showMinuteScrollbar?: boolean;
  /** "HH:MM" */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  /** Called when a minute is picked (selection complete) */
  onComplete?: (value: string) => void;
  minuteStep?: number;
}

export function OdsTimePickerFlyoutLarge(props: OdsTimePickerFlyoutLargeProps) {
  return <TimePickerFlyout {...props} size="large" />;
}

const pad = (n: number) => String(n).padStart(2, '0');

export function TimePickerFlyout({
  showHourScrollbar = false, showMinuteScrollbar = false, value, defaultValue = null, onValueChange, onComplete, minuteStep = 1,
  size, className, ...rest
}: OdsTimePickerFlyoutLargeProps & { size: 'large' | 'small' }) {
  const [current, setCurrent] = useControllable<string | null>(value, defaultValue, onValueChange as (v: string | null) => void);
  const [h, m] = (current ?? '').split(':').map((x) => (x === undefined || x === '' ? NaN : Number(x)));
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = Array.from({ length: Math.ceil(60 / minuteStep) }, (_, i) => i * minuteStep);
  const hourRef = useRef<HTMLDivElement>(null);
  const minRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    for (const list of [hourRef.current, minRef.current]) {
      const sel = list?.querySelector<HTMLElement>('[aria-selected="true"]');
      if (list && sel) list.scrollTop = sel.offsetTop - list.offsetTop - list.clientHeight / 2 + sel.offsetHeight / 2;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (hh: number, mm: number, done: boolean) => {
    const v = `${pad(hh)}:${pad(mm)}`;
    setCurrent(v);
    if (done) onComplete?.(v);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>, col: 'h' | 'm') => {
    const items = [...e.currentTarget.querySelectorAll<HTMLElement>('[role="option"]')];
    const i = items.indexOf(document.activeElement as HTMLElement);
    const go = (j: number) => { e.preventDefault(); items[Math.max(0, Math.min(items.length - 1, j))]?.focus(); };
    if (e.key === 'ArrowDown') go(i + 1);
    else if (e.key === 'ArrowUp') go(i - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(items.length - 1);
    else if (e.key === 'ArrowRight' && col === 'h') { e.preventDefault(); (minRef.current?.querySelector<HTMLElement>('[tabindex="0"]'))?.focus(); }
    else if (e.key === 'ArrowLeft' && col === 'm') { e.preventDefault(); (hourRef.current?.querySelector<HTMLElement>('[tabindex="0"]'))?.focus(); }
  };
  const item = (n: number, selected: boolean, first: boolean, onPick: () => void) => (
    <div
      key={n}
      role="option"
      aria-selected={selected}
      tabIndex={selected || first ? 0 : -1}
      className={['ods-time-picker-item', selected && 'ods-time-picker-item--selected'].filter(Boolean).join(' ')}
      onClick={onPick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(); } }}
    >
      <span className="ods-time-picker-item__label">{pad(n)}</span>
      {selected ? <OdsIcon name="checkmark" type="bold" className="ods-time-picker-item__check" /> : null}
    </div>
  );

  return (
    <div className={['ods-time-picker-flyout', `ods-time-picker-flyout--${size}`, className].filter(Boolean).join(' ')} {...rest}>
      <div ref={hourRef} role="listbox" aria-label="Hour" className={['ods-time-picker-flyout__list', !showHourScrollbar && 'ods-time-picker-flyout__list--no-scrollbar'].filter(Boolean).join(' ')} onKeyDown={(e) => onKey(e, 'h')}>
        {hours.map((hh) => item(hh, hh === h, Number.isNaN(h) && hh === 0, () => set(hh, Number.isNaN(m) ? 0 : m, false)))}
      </div>
      <div ref={minRef} role="listbox" aria-label="Minute" className={['ods-time-picker-flyout__list', !showMinuteScrollbar && 'ods-time-picker-flyout__list--no-scrollbar'].filter(Boolean).join(' ')} onKeyDown={(e) => onKey(e, 'm')}>
        {minutes.map((mm) => item(mm, mm === m, Number.isNaN(m) && mm === 0, () => set(Number.isNaN(h) ? 0 : h, mm, true)))}
      </div>
    </div>
  );
}
