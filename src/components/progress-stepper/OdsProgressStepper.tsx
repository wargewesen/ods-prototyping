import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { OdsDivider } from '../divider';
import { OdsProgressStepperItem, type OdsProgressStepperType } from './OdsProgressStepperItem';
import './OdsProgressStepper.css';

/**
 * ODS Progress Stepper – Figma: "✅ Progress Stepper" › ODS Progress Stepper (83657:4449)
 * One step: indicator + connecting divider + label/text. Place several in a row (horizontal) or column (vertical).
 */
export interface OdsProgressStepperProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  /** Figma "Variant" */
  variant?: 'horizontal' | 'vertical';
  /** Figma "Size" */
  size?: 'standard' | 'small';
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Text" */
  text?: ReactNode;
  /** Figma "Show Label" */
  showLabel?: boolean;
  /** Figma "Show Text" */
  showText?: boolean;
  /** Figma "Show Content" */
  showContent?: boolean;
  /** Figma "Show Divider" – hide on the last step */
  showDivider?: boolean;
  /** Step type, forwarded to the [Sub] ODS Progress Stepper Item */
  type?: OdsProgressStepperType;
  /** Step number shown in the indicator */
  number?: ReactNode;
  /** Makes the indicator a button */
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export function OdsProgressStepper({
  variant = 'horizontal', size = 'standard', label = 'Label', text = 'Text', showLabel = true, showText = true, showContent = true, showDivider = true,
  type = 'current', number = '1', onClick, className, ...rest
}: OdsProgressStepperProps) {
  return (
    <div className={['ods-progress-stepper', `ods-progress-stepper--${variant}`, `ods-progress-stepper--${size}`, className].filter(Boolean).join(' ')} aria-current={type === 'current' ? 'step' : undefined} {...rest}>
      <div className="ods-progress-stepper__step">
        <OdsProgressStepperItem type={type} size={size} number={number} onClick={onClick} />
        {showDivider && <OdsDivider variant={variant} className="ods-progress-stepper__divider" aria-hidden="true" />}
      </div>
      {showContent && (showLabel || showText) && (
        <div className="ods-progress-stepper__content">
          {showLabel && <span className="ods-progress-stepper__label">{label}</span>}
          {showText && <span className="ods-progress-stepper__text">{text}</span>}
        </div>
      )}
    </div>
  );
}
