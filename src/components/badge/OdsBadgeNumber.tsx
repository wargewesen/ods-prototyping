import type { HTMLAttributes, ReactNode } from 'react';
import './OdsBadge.css';

/**
 * ODS Badge Number – Figma: "✅ Badge" › ODS Badge Number (6653:2322)
 * Counter badge. Size=Small is a dot without number.
 */
export interface OdsBadgeNumberProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma "Notification Number" */
  notificationNumber?: ReactNode;
  /** Figma "Variant" */
  variant?: 'notification' | 'neutral';
  /** Figma "Size" */
  size?: 'large' | 'small' | 'standard';
}

export function OdsBadgeNumber({ notificationNumber = '1', variant = 'notification', size = 'large', className, ...rest }: OdsBadgeNumberProps) {
  return (
    <span className={['ods-badge', 'ods-badge-number', `ods-badge-number--${variant}`, `ods-badge--${size}`, className].filter(Boolean).join(' ')} {...rest}>
      {size !== 'small' && <span className="ods-badge-number__digits">{notificationNumber}</span>}
    </span>
  );
}
