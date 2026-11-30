import { type HTMLAttributes, type KeyboardEvent } from 'react';
import { OdsIcon } from '../../icons';
import { useControllable } from '../_internal/useControllable';
import './OdsInputStepper.css';

/**
 * ODS Input Stepper – Figma: "✅ Input Stepper" › ODS Input Stepper (65666:2033)
 * Quantity selector: − / value / + . The value is an ARIA spinbutton (↑/↓, PageUp/PageDown, Home/End).
 * The Figma-only "ODS Input Stepper Button" is rendered inline as native buttons.
 */
export interface OdsInputStepperProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Figma "Value" – controlled value */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Figma "Type" */
  type?: 'outline' | 'ghost';
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Show Remove Icon" – the decrement button shows a delete icon and calls `onRemove` at `min` */
  showRemoveIcon?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Read Only" */
  readOnly?: boolean;
  min?: number;
  max?: number;
  step?: number;
  onRemove?: () => void;
  /** Accessible name of the spinbutton */
  label?: string;
  decrementLabel?: string;
  incrementLabel?: string;
  removeLabel?: string;
}

export function OdsInputStepper({
  value,
  defaultValue = 1,
  onValueChange,
  type = 'outline',
  size = 'small',
  showRemoveIcon = false,
  disabled = false,
  readOnly = false,
  min = 0,
  max = Infinity,
  step = 1,
  onRemove,
  label = 'Quantity',
  decrementLabel = 'Decrease',
  incrementLabel = 'Increase',
  removeLabel = 'Remove',
  className,
  ...rest
}: OdsInputStepperProps) {
  const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
  const locked = disabled || readOnly;
  const set = (v: number) => { if (!locked) setCurrent(Math.min(max, Math.max(min, v))); };
  const atMin = current <= min;
  const removing = showRemoveIcon && current - step < min;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const map: Record<string, number | undefined> = {
      ArrowUp: current + step, ArrowRight: current + step, ArrowDown: current - step, ArrowLeft: current - step,
      PageUp: current + step * 10, PageDown: current - step * 10, Home: min, End: Number.isFinite(max) ? max : undefined,
    };
    const next = map[e.key];
    if (next === undefined) return;
    e.preventDefault();
    set(next);
  };

  return (
    <div
      className={['ods-input-stepper', `ods-input-stepper--${type}`, `ods-input-stepper--${size}`, disabled && 'ods-input-stepper--disabled', readOnly && 'ods-input-stepper--read-only', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <button
        type="button"
        className="ods-input-stepper__button"
        aria-label={removing ? removeLabel : decrementLabel}
        disabled={locked || (atMin && !removing)}
        tabIndex={-1}
        onClick={() => (removing && atMin ? onRemove?.() : set(current - step))}
      >
        <span className="ods-input-stepper__button-bg" />
        <OdsIcon name={removing ? 'delete' : 'minus'} size="small" />
      </button>
      <div
        className="ods-input-stepper__value"
        role="spinbutton"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-valuenow={current}
        aria-valuemin={min}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        aria-disabled={disabled || undefined}
        aria-readonly={readOnly || undefined}
        onKeyDown={onKeyDown}
      >
        {current}
      </div>
      <button type="button" className="ods-input-stepper__button" aria-label={incrementLabel} disabled={locked || current >= max} tabIndex={-1} onClick={() => set(current + step)}>
        <span className="ods-input-stepper__button-bg" />
        <OdsIcon name="add" size="small" />
      </button>
    </div>
  );
}
