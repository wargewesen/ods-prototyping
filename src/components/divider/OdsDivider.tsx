import type { HTMLAttributes } from 'react';
import './OdsDivider.css';

/**
 * ODS Divider – Figma: "✅ Divider" › ODS Divider (3513:9081)
 * A thin line that divides elements into groups.
 */
export interface OdsDividerProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Variant" */
  variant?: 'horizontal' | 'vertical';
  /** Figma "Inset" – indents the line on both ends */
  inset?: boolean;
  /** Figma "Spacing" – adds space before and after the line */
  spacing?: boolean;
}

export function OdsDivider({ variant = 'horizontal', inset = false, spacing = false, className, ...rest }: OdsDividerProps) {
  return (
    <div
      role="separator"
      aria-orientation={variant}
      className={['ods-divider', `ods-divider--${variant}`, inset && 'ods-divider--inset', spacing && 'ods-divider--spacing', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-divider__line" />
    </div>
  );
}
