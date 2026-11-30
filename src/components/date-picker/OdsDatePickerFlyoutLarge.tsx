import { useEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent } from 'react';
import { OdsButton } from '../button';
import { OdsDivider } from '../divider';
import { OdsLoadingSpinner } from '../loading-spinner';
import { useControllable } from '../_internal/useControllable';
import { addDays, addMonths, clampDate, monthGrid, outOfRange, sameDay, startOfDay } from './dateUtils';
import { DatePickerDay } from './OdsDatePickerDayLarge';
import { OdsPickerDropdownItem } from './OdsPickerDropdownItem';
import './OdsDatePickerFlyout.css';

/**
 * @sub [Sub] ODS Date Picker Flyout Large – Figma: "✅ Date Picker" › 52939:12616
 * Calendar dialog: month/year dropdown buttons, prev/next navigation, day grid, Cancel/Ok.
 * Grid keyboard: ←/→ day, ↑/↓ week, Home/End week start/end, PageUp/PageDown month (+Shift: year), Enter/Space pick.
 */
export interface OdsDatePickerFlyoutLargeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Figma "Type" (controlled) – which view is shown */
  type?: 'date' | 'month' | 'year';
  defaultType?: 'date' | 'month' | 'year';
  onTypeChange?: (type: 'date' | 'month' | 'year') => void;
  /** Figma "Loading" */
  loading?: boolean;
  /** Selected (pending) date */
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date) => void;
  min?: Date;
  max?: Date;
  /** Date marked as today */
  today?: Date;
  locale?: string;
  onCancel?: () => void;
  onConfirm?: (date: Date | null) => void;
  cancelLabel?: string;
  confirmLabel?: string;
  /** Focus the selected/today cell on mount */
  autoFocus?: boolean;
}

export function OdsDatePickerFlyoutLarge(props: OdsDatePickerFlyoutLargeProps) {
  return <DatePickerFlyout {...props} size="large" />;
}

export function DatePickerFlyout({
  type, defaultType = 'date', onTypeChange, loading = false, value, defaultValue = null, onValueChange, min, max,
  today = new Date(), locale = 'en-GB', onCancel, onConfirm, cancelLabel = 'Cancel', confirmLabel = 'Ok', autoFocus = false,
  size, className, ...rest
}: OdsDatePickerFlyoutLargeProps & { size: 'large' | 'small' }) {
  const [view, setView] = useControllable(type, defaultType, onTypeChange);
  const [selected, setSelected] = useControllable<Date | null>(value, defaultValue, onValueChange as (d: Date | null) => void);
  const [focus, setFocus] = useState<Date>(() => startOfDay(clampDate(selected ?? today, min, max)));
  const gridRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const moved = useRef(autoFocus);

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    if (view === 'date') gridRef.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus();
  });
  const prevView = useRef(view);
  useEffect(() => {
    const list = listRef.current;
    const sel = list?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
    if (list && sel) list.scrollTop = sel.offsetTop - list.offsetTop - list.clientHeight / 2 + sel.offsetHeight / 2;
    if (prevView.current === view) return;
    prevView.current = view;
    sel?.focus({ preventScroll: true });
  }, [view]);

  const monthName = (m: number, style: 'short' | 'long') => new Intl.DateTimeFormat(locale, { month: style }).format(new Date(2000, m, 1));
  const weekdays = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(new Date(2024, 0, 1 + i)).slice(0, 2));
  const Day = DatePickerDay;
  const go = (d: Date) => { moved.current = true; setFocus(startOfDay(clampDate(d, min, max))); };
  const pick = (d: Date) => { if (!outOfRange(d, min, max)) { setSelected(d); setFocus(d); } };

  const onGridKey = (e: KeyboardEvent) => {
    const map: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focus, -1), ArrowRight: () => addDays(focus, 1), ArrowUp: () => addDays(focus, -7), ArrowDown: () => addDays(focus, 7),
      Home: () => addDays(focus, -((focus.getDay() + 6) % 7)), End: () => addDays(focus, 6 - ((focus.getDay() + 6) % 7)),
      PageUp: () => addMonths(focus, e.shiftKey ? -12 : -1), PageDown: () => addMonths(focus, e.shiftKey ? 12 : 1),
    };
    if (map[e.key]) { e.preventDefault(); go(map[e.key]()); }
  };
  const onListKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const items = [...(listRef.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? [])];
    const i = items.indexOf(document.activeElement as HTMLButtonElement);
    items[Math.max(0, Math.min(items.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))]?.focus();
  };

  const y = focus.getFullYear();
  const minY = min?.getFullYear() ?? today.getFullYear() - 100;
  const maxY = max?.getFullYear() ?? today.getFullYear() + 20;
  const prevDisabled = !!min && addMonths(new Date(y, focus.getMonth(), 1), -1) < new Date(min.getFullYear(), min.getMonth(), 1);
  const nextDisabled = !!max && addMonths(new Date(y, focus.getMonth(), 1), 1) > new Date(max.getFullYear(), max.getMonth(), 1);

  return (
    <div
      role="dialog"
      aria-label="Choose date"
      className={['ods-date-picker-flyout', `ods-date-picker-flyout--${size}`, `ods-date-picker-flyout--${view}`, className].filter(Boolean).join(' ')}
      onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); if (view !== 'date') setView('date'); else onCancel?.(); } }}
      {...rest}
    >
      <div className="ods-date-picker-flyout__header">
        <div className="ods-date-picker-flyout__wrap">
          <div className="ods-date-picker-flyout__dropdowns">
            {view !== 'year' ? (
              <OdsButton variant="ghost" size="small" rightIcon buttonIcon={view === 'month' ? 'sort-indicator-up' : 'sort-indicator-down'} label={monthName(focus.getMonth(), 'short')} aria-expanded={view === 'month'} onClick={() => setView(view === 'month' ? 'date' : 'month')} />
            ) : null}
            {view !== 'month' ? (
              <OdsButton variant="ghost" size="small" rightIcon buttonIcon={view === 'year' ? 'sort-indicator-up' : 'sort-indicator-down'} label={String(y)} aria-expanded={view === 'year'} onClick={() => setView(view === 'year' ? 'date' : 'year')} />
            ) : null}
          </div>
          {view === 'date' ? (
            <div className="ods-date-picker-flyout__nav">
              <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="navigation-left" label="Previous month" disabled={prevDisabled} onClick={() => setFocus(clampDate(addMonths(focus, -1), min, max))} />
              <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="navigation-right" label="Next month" disabled={nextDisabled} onClick={() => setFocus(clampDate(addMonths(focus, 1), min, max))} />
            </div>
          ) : null}
        </div>
        <OdsDivider />
      </div>

      {loading ? (
        <div className="ods-date-picker-flyout__loading"><OdsLoadingSpinner size={size === 'large' ? 'large' : 'small'} labelAlignment="none" /></div>
      ) : view === 'date' ? (
        <>
          <div className="ods-date-picker-flyout__weekdays" aria-hidden="true">
            {weekdays.map((w) => <span key={w} className="ods-date-picker-flyout__weekday">{w}</span>)}
          </div>
          <div className="ods-date-picker-flyout__grid" role="grid" aria-label={`${monthName(focus.getMonth(), 'long')} ${y}`} ref={gridRef} onKeyDown={onGridKey}>
            {monthGrid(focus).map((week) => (
              <div role="row" key={week[0].toISOString()} className="ods-date-picker-flyout__row">
                {week.map((d) => {
                  const off = outOfRange(d, min, max);
                  return (
                    <span role="gridcell" key={d.toISOString()} aria-selected={sameDay(d, selected)}>
                      <Day
                        size={size}
                        label={d.getDate()}
                        aria-label={new Intl.DateTimeFormat(locale, { dateStyle: 'full' }).format(d)}
                        selected={sameDay(d, selected)}
                        inActiveMonth={d.getMonth() === focus.getMonth()}
                        showToday={sameDay(d, today)}
                        disabled={off}
                        tabIndex={sameDay(d, focus) ? 0 : -1}
                        onClick={() => pick(d)}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(d); } }}
                      />
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="ods-date-picker-flyout__actions">
            <OdsButton variant="ghost" size="small" label={cancelLabel} onClick={onCancel} />
            <OdsButton variant="ghost" size="small" label={confirmLabel} onClick={() => onConfirm?.(selected)} />
          </div>
        </>
      ) : (
        <div className="ods-date-picker-flyout__list" role="listbox" aria-label={view === 'month' ? 'Month' : 'Year'} ref={listRef} onKeyDown={onListKey}>
          {view === 'month'
            ? Array.from({ length: 12 }, (_, m) => (
              <OdsPickerDropdownItem key={m} label={monthName(m, 'long')} selected={m === focus.getMonth()} tabIndex={m === focus.getMonth() ? 0 : -1}
                disabled={(!!min && new Date(y, m + 1, 0) < startOfDay(min)) || (!!max && new Date(y, m, 1) > startOfDay(max))}
                onClick={() => { setFocus(clampDate(new Date(y, m, Math.min(focus.getDate(), new Date(y, m + 1, 0).getDate())), min, max)); setView('date'); moved.current = true; }} />
            ))
            : Array.from({ length: maxY - minY + 1 }, (_, i) => minY + i).map((yy) => (
              <OdsPickerDropdownItem key={yy} label={yy} selected={yy === y} tabIndex={yy === y ? 0 : -1}
                onClick={() => { setFocus(clampDate(addMonths(focus, (yy - y) * 12), min, max)); setView('date'); moved.current = true; }} />
            ))}
        </div>
      )}
    </div>
  );
}
