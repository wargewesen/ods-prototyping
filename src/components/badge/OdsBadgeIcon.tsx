import type { HTMLAttributes } from 'react';
import { OdsIcon } from '../../icons';
import './OdsBadge.css';

/**
 * ODS Badge Icon – Figma: "✅ Badge" › ODS Badge Icon (6927:162432)
 * Status badge: success (checkmark) or error. Size=Small is a dot without icon.
 */
export interface OdsBadgeIconProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma "Mode" */
  mode?: 'success' | 'error';
  /** Figma "Size" */
  size?: 'large' | 'small' | 'standard';
  /** Accessible label (e.g. "Verified"); omit when decorative */
  label?: string;
}

export function OdsBadgeIcon({ mode = 'success', size = 'large', label, className, ...rest }: OdsBadgeIconProps) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={['ods-badge', 'ods-badge-icon', `ods-badge-icon--${mode}`, `ods-badge--${size}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {size !== 'small' && (mode === 'success'
        ? <OdsIcon name="checkmark" type="bold" className="ods-badge-icon__icon" />
        : <OdsIcon name="error" className="ods-badge-icon__icon" />)}
    </span>
  );
}
