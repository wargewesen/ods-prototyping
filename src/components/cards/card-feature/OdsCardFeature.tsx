import type { HTMLAttributes, ReactNode } from 'react';
import { OdsButton } from '../../button';
import defaultImage from './assets/phone.png';
import './OdsCardFeature.css';

/**
 * ODS Card Feature – Figma: "⏳ Card - Feature" › [Legacy] ODS Card Feature (79454:25562)
 * Horizontal product teaser: square image, content slot and an icon-only primary button.
 * No card/section mode is set (content background = colours/basic/background).
 */
export interface OdsCardFeatureProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Content Slot" (also accepts children). Default: [Pref Cont] ODS Card Feature Preferred Content */
  contentSlot?: ReactNode;
  /** Image source (Figma image fill) */
  imageSrc?: string;
  imageAlt?: string;
  /** Accessible name of the arrow button */
  buttonLabel?: string;
  onButtonClick?: () => void;
}

/** Default content: Product Name + Product Price */
/** [Pref Cont] ODS Card Feature Preferred Content – Figma: "Card - Feature" (79454:25558) */
export function OdsCardFeaturePreferredContent({ productName = 'Product Name', productPrice = '0,00 €' }: { productName?: ReactNode; productPrice?: ReactNode }) {
  return (
    <div className="ods-card-feature__pref">
      <span className="ods-card-feature__name">{productName}</span>
      <span className="ods-card-feature__price">{productPrice}</span>
    </div>
  );
}

export function OdsCardFeature({ contentSlot, children, imageSrc = defaultImage, imageAlt = '', buttonLabel = 'Show details', onButtonClick, className, ...rest }: OdsCardFeatureProps) {
  return (
    <div className={['ods-card-feature', className].filter(Boolean).join(' ')} {...rest}>
      <div className="ods-card-feature__image">
        <img className="ods-card-feature__img" src={imageSrc} alt={imageAlt} />
      </div>
      <div className="ods-card-feature__content">
        <div className="ods-card-feature__slot">{contentSlot ?? children ?? <OdsCardFeaturePreferredContent />}</div>
        <OdsButton variant="primary" size="small" buttonType="icon-only" buttonIcon="navigation-right" label={buttonLabel} onClick={onButtonClick} />
      </div>
    </div>
  );
}
