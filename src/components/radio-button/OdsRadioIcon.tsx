import { forwardRef, type ChangeEvent, type InputHTMLAttributes, type MouseEvent } from 'react';
import './OdsRadioIcon.css';

/**
 * ODS Radio Icon – Figma: "✅ Radio Button" › ODS Radio Icon (65727:6421)
 * The bare radio control (no label). Renders a real `<input type="radio">`; give it an accessible
 * name via `aria-label` when used standalone. Visual state follows the native `:checked` state, so
 * uncontrolled radios sharing a `name` stay in sync. Set `presentational` for a visual-only, aria-hidden copy.
 */
export interface OdsRadioIconProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'checked' | 'defaultChecked' | 'readOnly'> {
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Selected" (controlled) */
  selected?: boolean;
  /** Uncontrolled initial value */
  defaultSelected?: boolean;
  /** Fires when the radio becomes selected */
  onSelectedChange?: (selected: boolean) => void;
  /** Figma "Error" */
  error?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Read Only" */
  readOnly?: boolean;
  /** Render only the visual (aria-hidden, no input); uses `selected` */
  presentational?: boolean;
}

export const OdsRadioIcon = forwardRef<HTMLInputElement, OdsRadioIconProps>(function OdsRadioIcon(
  { size = 'large', selected, defaultSelected, onSelectedChange, error = false, disabled = false, readOnly = false, presentational = false, className, style, onChange, onClick, ...rest },
  ref,
) {
  const cls = [
    'ods-radio-icon',
    `ods-radio-icon--${size}`,
    !disabled && !readOnly && 'ods-radio-icon--interactive',
    error && !disabled && !readOnly && 'ods-radio-icon--error',
    disabled && 'ods-radio-icon--disabled',
    readOnly && !disabled && 'ods-radio-icon--read-only',
    presentational && selected && 'ods-radio-icon--selected',
    className,
  ].filter(Boolean).join(' ');
  const box = (
    <span className="ods-radio-icon__circle" aria-hidden="true">
      <span className="ods-radio-icon__dot" />
    </span>
  );
  if (presentational) return <span className={cls} style={style} aria-hidden="true">{box}</span>;
  return (
    <span className={cls} style={style}>
      <input
        ref={ref}
        type="radio"
        className="ods-radio-icon__input"
        checked={selected}
        defaultChecked={selected === undefined ? defaultSelected : undefined}
        disabled={disabled}
        aria-readonly={readOnly || undefined}
        aria-invalid={error || undefined}
        onClick={(e: MouseEvent<HTMLInputElement>) => {
          if (readOnly) e.preventDefault();
          onClick?.(e);
        }}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          if (readOnly) return;
          onSelectedChange?.(e.target.checked);
          onChange?.(e);
        }}
        {...rest}
      />
      {box}
      <span className="ods-radio-icon__focus" aria-hidden="true" />
    </span>
  );
});
