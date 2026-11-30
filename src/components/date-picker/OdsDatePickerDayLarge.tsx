import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './OdsDatePickerDay.css';

/**
 * @sub [Sub] ODS Date Picker Day Large – Figma: "✅ Date Picker" › 70138:5769
 * One day cell (48×48 button). Hover/pressed/focus are CSS states.
 */
export interface OdsDatePickerDayLargeProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Selected" */
  selected?: boolean;
  /** Figma "In Active Month" */
  inActiveMonth?: boolean;
  /** Figma "Show Today" */
  showToday?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
}

export function OdsDatePickerDayLarge(props: OdsDatePickerDayLargeProps) {
  return <DatePickerDay {...props} size="large" />;
}

export function DatePickerDay({ label = '25', selected = false, inActiveMonth = true, showToday = false, disabled = false, size, className, type = 'button', ...rest }: OdsDatePickerDayLargeProps & { size: 'large' | 'small' }) {
  return (
    <button
      type={type}
      disabled={disabled}
      aria-pressed={selected}
      aria-current={showToday ? 'date' : undefined}
      className={[
        'ods-date-picker-day', `ods-date-picker-day--${size}`, selected && 'ods-date-picker-day--selected',
        !inActiveMonth && 'ods-date-picker-day--outside', showToday && 'ods-date-picker-day--today', className,
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-date-picker-day__bg" aria-hidden="true" />
      <span className="ods-date-picker-day__label">{label}</span>
      {showToday ? <span className="ods-date-picker-day__today" aria-hidden="true" /> : null}
    </button>
  );
}
