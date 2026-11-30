import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import './OdsSlider.css';

/**
 * @sub [Sub] ODS Slider Input Field – Figma: "✅ Slider" (47890:8786)
 * Numeric text field paired with a slider thumb. State (hover/focus) is CSS-driven.
 */
export interface OdsSliderInputFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  /** Figma "Input Value" */
  inputValue?: string | number;
  /** Figma "Prefix" */
  prefix?: ReactNode;
  /** Figma "Show Prefix" */
  showPrefix?: boolean;
}

export const OdsSliderInputField = forwardRef<HTMLInputElement, OdsSliderInputFieldProps>(function OdsSliderInputField(
  { inputValue, prefix = '€', showPrefix = true, className, value, defaultValue, ...rest },
  ref,
) {
  return (
    <span className={['ods-slider-input-field', className].filter(Boolean).join(' ')}>
      {showPrefix && <span className="ods-slider-input-field__prefix" aria-hidden="true">{prefix}</span>}
      <input ref={ref} className="ods-slider-input-field__input" inputMode="decimal" {...(value !== undefined ? { value } : { defaultValue: defaultValue ?? inputValue ?? 0 })} {...rest} />
    </span>
  );
});
