import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { OdsIcon } from '../../icons';
import './OdsProgressStepperItem.css';

export type OdsProgressStepperType = 'current' | 'next' | 'pending' | 'success' | 'error';

/**
 * @sub [Sub] ODS Progress Stepper Item – Figma 83657:4478
 * Step indicator circle. Renders a <button> when `onClick` is given (Hovered/Pressed/Focused states), else a static element.
 */
export interface OdsProgressStepperItemProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  /** Figma "Number" (shown in Size=Standard for current/next/pending) */
  number?: ReactNode;
  /** Figma "Type" */
  type?: OdsProgressStepperType;
  /** Figma "Size" */
  size?: 'standard' | 'small';
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

const typeLabel: Record<OdsProgressStepperType, string> = { current: 'current step', next: 'next step', pending: 'pending', success: 'completed', error: 'error' };

export function OdsProgressStepperItem({ number = '1', type = 'current', size = 'standard', onClick, className, 'aria-label': ariaLabel, ...rest }: OdsProgressStepperItemProps) {
  const cls = ['ods-progress-stepper-item', `ods-progress-stepper-item--${type}`, `ods-progress-stepper-item--${size}`, onClick && 'ods-progress-stepper-item--interactive', className].filter(Boolean).join(' ');
  const small = size === 'small';
  const inner = (
    <span className="ods-progress-stepper-item__background">
      <span className="ods-progress-stepper-item__content">
        {type === 'success' ? <OdsIcon name="checkmark" type="bold" size={small ? 'small' : 'standard'} className="ods-progress-stepper-item__icon" />
          : type === 'error' ? <OdsIcon name="error" size={small ? 'small' : 'standard'} className="ods-progress-stepper-item__icon" />
          : !small && <span className="ods-progress-stepper-item__digits">{number}</span>}
      </span>
    </span>
  );
  const label = ariaLabel ?? `Step ${typeof number === 'string' || typeof number === 'number' ? number : ''}, ${typeLabel[type]}`;
  return onClick ? (
    <button type="button" className={cls} onClick={onClick} aria-label={label} aria-current={type === 'current' ? 'step' : undefined} {...rest}>{inner}</button>
  ) : (
    <span className={cls} role="img" aria-label={label} {...rest}>{inner}</span>
  );
}
