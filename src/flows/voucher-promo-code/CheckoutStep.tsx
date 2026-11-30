import type { ReactNode } from 'react';
import { OdsBadgeIcon, OdsBadgeNumber } from '@ods/components';
import securityIcon from './assets/security.svg';
import { steps } from './data';

interface CheckoutStepProps {
  number: number;
  title: string;
  status: 'done' | 'active' | 'disabled';
  /** Figma "Secure badge" */
  secure?: boolean;
  /** Badge size follows the breakpoint (Figma "Size": Small on S, Large on L) */
  wide: boolean;
  children?: ReactNode;
}

/** COM Process Stepper Checkout header + indented step content */
export function CheckoutStep({ number, title, status, secure = false, wide, children }: CheckoutStepProps) {
  const size = wide ? 'large' : 'standard';
  return (
    <section className={`vpc-step vpc-step--${status}`}>
      <div className="vpc-step__header">
        {status === 'done'
          ? <OdsBadgeIcon mode="success" size={size} />
          : <OdsBadgeNumber variant="neutral" size={size} notificationNumber={number} />}
        <h2 className="vpc-step__title vpc-text vpc-text--title-s">{title}</h2>
        {secure && (
          <span className="vpc-secure vpc-text vpc-text--body-s-bold">
            <img src={securityIcon} alt="" width={16} height={16} />
            {steps.secure}
          </span>
        )}
      </div>
      {children && <div className="vpc-step__content">{children}</div>}
    </section>
  );
}
