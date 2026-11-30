import type { HTMLAttributes, ReactNode } from 'react';
import { OdsIcon } from '../../../icons';
import { OdsProductCardTag } from './OdsProductCardTag';
import './OdsCardProduct.css';

/**
 * @sub ODS Top Content Large – Figma: "⏳ Card - Product" › [Sub] ODS Top Content Large (83786:18009)
 * Tag on the left, energy label on the right (Medium / Large product cards).
 */
export interface OdsTopContentLargeProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Show Product Card Tag" */
  showProductCardTag?: boolean;
  /** Tag content (default: <OdsProductCardTag />) */
  productCardTag?: ReactNode;
  /** Figma "Show Energy Label" */
  showEnergyLabel?: boolean;
  /** Figma "Energy Label Slot" */
  energyLabelSlot?: ReactNode;
}

export function OdsTopContentLarge({ showProductCardTag = true, productCardTag, showEnergyLabel = true, energyLabelSlot, className, ...rest }: OdsTopContentLargeProps) {
  return (
    <div className={['ods-top-content', 'ods-top-content--large', className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-top-content__tag">{showProductCardTag && (productCardTag ?? <OdsProductCardTag />)}</span>
      {showEnergyLabel && <span className="ods-top-content__energy">{energyLabelSlot ?? <OdsIcon name="image-file" label="Energy label" />}</span>}
    </div>
  );
}
