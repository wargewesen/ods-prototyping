import type { HTMLAttributes, ReactNode } from 'react';
import { OdsProductCardTag } from './OdsProductCardTag';
import './OdsCardProduct.css';

/**
 * @sub ODS Top Content Small – Figma: "⏳ Card - Product" › [Sub] ODS Top Content Small (83786:18013)
 */
export interface OdsTopContentSmallProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Show Product Card Tag" */
  showProductCardTag?: boolean;
  /** Tag content (default: <OdsProductCardTag />) */
  productCardTag?: ReactNode;
}

export function OdsTopContentSmall({ showProductCardTag = true, productCardTag, className, ...rest }: OdsTopContentSmallProps) {
  return (
    <div className={['ods-top-content', 'ods-top-content--small', className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-top-content__tag">{showProductCardTag && (productCardTag ?? <OdsProductCardTag />)}</span>
    </div>
  );
}
