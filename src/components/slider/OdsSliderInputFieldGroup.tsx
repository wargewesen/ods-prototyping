import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { OdsSliderInputField, type OdsSliderInputFieldProps } from './OdsSliderInputField';
import './OdsSlider.css';

/**
 * @sub [Sub] ODS Slider Input Field Group – Figma: "✅ Slider" (47890:8758)
 * Labelled input field(s) above the slider. Single = one inline field, Side by Side / Stacked = min + max.
 */
export interface OdsSliderInputFieldGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Label Min" (also the label of the single field) */
  labelMin?: ReactNode;
  /** Figma "Label Max" */
  labelMax?: ReactNode;
  /** Figma "Variant" */
  variant?: 'single' | 'side-by-side' | 'stacked';
  /** Props for the min (or single) field */
  minField?: OdsSliderInputFieldProps;
  /** Props for the max field */
  maxField?: OdsSliderInputFieldProps;
}

export function OdsSliderInputFieldGroup({ labelMin = 'Label', labelMax = 'Label', variant = 'single', minField, maxField, className, ...rest }: OdsSliderInputFieldGroupProps) {
  const id = useId();
  return (
    <div className={['ods-slider-field-group', `ods-slider-field-group--${variant}`, className].filter(Boolean).join(' ')} {...rest}>
      <label className="ods-slider-field-group__item" htmlFor={`${id}-min`}>
        <span className="ods-slider-field-group__label">{labelMin}</span>
        <OdsSliderInputField id={`${id}-min`} {...minField} />
      </label>
      {variant !== 'single' && (
        <label className="ods-slider-field-group__item" htmlFor={`${id}-max`}>
          <span className="ods-slider-field-group__label">{labelMax}</span>
          <OdsSliderInputField id={`${id}-max`} {...maxField} />
        </label>
      )}
    </div>
  );
}
