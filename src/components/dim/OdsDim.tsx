import type { HTMLAttributes } from 'react';
import './OdsDim.css';

/**
 * ODS Dim – Figma: "✅ Dim" › ODS Dim (2834:6585)
 * The modal backdrop. It covers its nearest positioned ancestor (`position: absolute; inset: 0`);
 * set `fixed` to cover the viewport. Dialog and Sheet render it behind their panel.
 */
export interface OdsDimProps extends HTMLAttributes<HTMLDivElement> {
  /** Cover the viewport (`position: fixed`) instead of the nearest positioned ancestor */
  fixed?: boolean;
}

export function OdsDim({ fixed = false, className, children, ...rest }: OdsDimProps) {
  return (
    <div className={['ods-dim', fixed && 'ods-dim--fixed', className].filter(Boolean).join(' ')} aria-hidden={children ? undefined : true} {...rest}>
      {children}
    </div>
  );
}
