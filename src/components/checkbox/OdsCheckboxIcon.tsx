import { forwardRef, useEffect, useImperativeHandle, useRef, type ChangeEvent, type InputHTMLAttributes, type MouseEvent } from 'react';
import { OdsIcon } from '../../icons';
import { useControllable } from '../_internal/useControllable';
import './OdsCheckboxIcon.css';

export type OdsCheckboxSelected = 'unselected' | 'selected' | 'indeterminate';

/**
 * ODS Checkbox Icon – Figma: "✅ Checkbox" › ODS Checkbox Icon (65727:10377)
 * The bare checkbox control (no label). Renders a real `<input type="checkbox">`; give it an
 * accessible name via `aria-label`/`aria-labelledby` when used standalone.
 * Set `presentational` when a parent (e.g. List Row) owns the semantics and only the visual is needed.
 */
export interface OdsCheckboxIconProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'checked' | 'defaultChecked' | 'readOnly'> {
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Selected" (controlled) */
  selected?: OdsCheckboxSelected;
  /** Uncontrolled initial value */
  defaultSelected?: OdsCheckboxSelected;
  /** Called with the next value; clicking an indeterminate box selects it */
  onSelectedChange?: (selected: OdsCheckboxSelected) => void;
  /** Figma "Error" */
  error?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Read Only" */
  readOnly?: boolean;
  /** Render only the visual (aria-hidden, no input) */
  presentational?: boolean;
}

export const OdsCheckboxIcon = forwardRef<HTMLInputElement, OdsCheckboxIconProps>(function OdsCheckboxIcon(
  { size = 'large', selected, defaultSelected = 'unselected', onSelectedChange, error = false, disabled = false, readOnly = false, presentational = false, className, onChange, onClick, style, ...rest },
  ref,
) {
  const [value, setValue] = useControllable(selected, defaultSelected, onSelectedChange);
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = value === 'indeterminate';
  }, [value]);

  const cls = [
    'ods-checkbox-icon',
    `ods-checkbox-icon--${size}`,
    `ods-checkbox-icon--${value}`,
    error && !disabled && !readOnly && 'ods-checkbox-icon--error',
    !disabled && !readOnly && 'ods-checkbox-icon--interactive',
    disabled && 'ods-checkbox-icon--disabled',
    readOnly && !disabled && 'ods-checkbox-icon--read-only',
    className,
  ].filter(Boolean).join(' ');

  const glyph = value === 'selected' ? 'checkmark' : value === 'indeterminate' ? 'minus' : null;
  const box = (
    <span className="ods-checkbox-icon__box" aria-hidden="true">
      {glyph && <OdsIcon className="ods-checkbox-icon__glyph" name={glyph} type="bold" size="small" />}
    </span>
  );

  if (presentational) return <span className={cls} style={style} aria-hidden="true">{box}</span>;

  return (
    <span className={cls} style={style}>
      <input
        ref={inputRef}
        type="checkbox"
        className="ods-checkbox-icon__input"
        checked={value === 'selected'}
        disabled={disabled}
        aria-readonly={readOnly || undefined}
        aria-invalid={error || undefined}
        aria-checked={value === 'indeterminate' ? 'mixed' : undefined}
        onClick={(e: MouseEvent<HTMLInputElement>) => {
          if (readOnly) e.preventDefault();
          onClick?.(e);
        }}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          if (readOnly) return;
          setValue(e.target.checked ? 'selected' : 'unselected');
          onChange?.(e);
        }}
        {...rest}
      />
      {box}
      <span className="ods-checkbox-icon__focus" aria-hidden="true" />
    </span>
  );
});
