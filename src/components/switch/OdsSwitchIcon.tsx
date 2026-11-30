import { forwardRef, type ChangeEvent, type InputHTMLAttributes, type MouseEvent } from 'react';
import { OdsIcon } from '../../icons';
import { OdsLoadingSpinner } from '../loading-spinner';
import { useControllable } from '../_internal/useControllable';
import './OdsSwitchIcon.css';

/**
 * ODS Switch Icon – Figma: "✅ Switch" › ODS Switch Icon (83682:2045)
 * The bare switch control (track + handle). Renders `<input type="checkbox" role="switch">`; give it an
 * accessible name via `aria-label` when used standalone. Set `presentational` for a visual-only copy.
 */
export interface OdsSwitchIconProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'checked' | 'defaultChecked' | 'readOnly'> {
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Selected" (controlled) */
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  /** Figma "Loading" – handle shows a spinner, toggling is blocked (aria-busy) */
  loading?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Read Only" */
  readOnly?: boolean;
  presentational?: boolean;
}

export const OdsSwitchIcon = forwardRef<HTMLInputElement, OdsSwitchIconProps>(function OdsSwitchIcon(
  { size = 'large', selected, defaultSelected = false, onSelectedChange, loading = false, disabled = false, readOnly = false, presentational = false, className, style, onChange, onClick, ...rest },
  ref,
) {
  const [on, setOn] = useControllable(selected, defaultSelected, onSelectedChange);
  const locked = readOnly || loading;
  const cls = [
    'ods-switch-icon',
    `ods-switch-icon--${size}`,
    on && 'ods-switch-icon--selected',
    loading && 'ods-switch-icon--loading',
    !disabled && !locked && 'ods-switch-icon--interactive',
    disabled && 'ods-switch-icon--disabled',
    readOnly && !disabled && 'ods-switch-icon--read-only',
    className,
  ].filter(Boolean).join(' ');
  const visual = (
    <span className="ods-switch-icon__track" aria-hidden="true">
      <span className="ods-switch-icon__handle">
        {loading ? (
          <OdsLoadingSpinner className="ods-switch-icon__spinner" size="x-small" variant={on ? 'white' : 'standard'} aria-hidden="true" role={undefined} aria-live={undefined} />
        ) : (
          on && <OdsIcon className="ods-switch-icon__check" name="checkmark" type="bold" size="small" />
        )}
      </span>
    </span>
  );
  if (presentational) return <span className={cls} style={style} aria-hidden="true">{visual}</span>;
  return (
    <span className={cls} style={style}>
      <input
        ref={ref}
        type="checkbox"
        role="switch"
        className="ods-switch-icon__input"
        checked={on}
        disabled={disabled}
        aria-checked={on}
        aria-readonly={readOnly || undefined}
        aria-busy={loading || undefined}
        onClick={(e: MouseEvent<HTMLInputElement>) => {
          if (locked) e.preventDefault();
          onClick?.(e);
        }}
        onChange={(e: ChangeEvent<HTMLInputElement>) => {
          if (locked) return;
          setOn(e.target.checked);
          onChange?.(e);
        }}
        {...rest}
      />
      {visual}
      <span className="ods-switch-icon__focus" aria-hidden="true" />
    </span>
  );
});
