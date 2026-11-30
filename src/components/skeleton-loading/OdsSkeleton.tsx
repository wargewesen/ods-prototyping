import type { HTMLAttributes } from 'react';
import './OdsSkeleton.css';

/**
 * ODS Skeleton – Figma: "✅ Skeleton Loading" › ODS Skeleton (47890:8417)
 * Placeholder block shown while content loads. Fills its container's width;
 * set a height via `style`/`className` when the default does not fit.
 */
export interface OdsSkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Variant" – Full = 48px circle, Small/Medium/Large = blocks with increasing radius */
  variant?: 'full' | 'small' | 'medium' | 'large';
}

export function OdsSkeleton({ variant = 'full', className, ...rest }: OdsSkeletonProps) {
  return <div aria-hidden="true" className={['ods-skeleton', `ods-skeleton--${variant}`, className].filter(Boolean).join(' ')} {...rest} />;
}
