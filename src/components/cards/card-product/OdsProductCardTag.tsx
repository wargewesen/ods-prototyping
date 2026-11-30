import type { HTMLAttributes, ReactNode } from 'react';
import './OdsCardProduct.css';

/**
 * @sub ODS Product Card Tag – Figma: "⏳ Card - Product" › [Sub] ODS Product Card Tag (83786:17969)
 */
export interface OdsProductCardTagProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma "Label Text" */
  labelText?: ReactNode;
  /** Figma "Variant" */
  variant?: 'default' | 'discount' | 'pre-order';
}

export function OdsProductCardTag({ labelText = 'Popular', variant = 'default', className, ...rest }: OdsProductCardTagProps) {
  return (
    <span className={['ods-product-card-tag', `ods-product-card-tag--${variant}`, className].filter(Boolean).join(' ')} {...rest}>
      {labelText}
    </span>
  );
}
