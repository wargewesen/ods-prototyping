import type { HTMLAttributes, LiHTMLAttributes, ReactNode } from 'react';
import { OdsButton } from '../../button';
import { OdsIcon } from '../../../icons';
import { OdsProductCardColors } from './OdsProductCardColors';
import { OdsTopContentLarge } from './OdsTopContentLarge';
import { OdsTopContentSmall } from './OdsTopContentSmall';
import defaultImage from './assets/phone.png';
import './OdsCardProduct.css';
import { OdsTagStatic } from '../../tags';

/**
 * ODS Card Product – Figma: "⏳ Card - Product" › [Legacy] ODS Card Product (83786:17516)
 * Product tile: an image card (tag, image, colour swatches) followed by description, features, price and actions.
 * Small-H lays the two parts side by side. Like Figma the card restricts its colour context to neutral
 * (data-ods-restricted="to-neutral"). No card mode is set. Hover grows the image card's background 4px.
 */
export interface OdsCardProductProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Size" */
  size?: 'small-h' | 'small-v' | 'medium' | 'large';
  /** Figma "Image Slot" (default: product image) */
  imageSlot?: ReactNode;
  /** Figma "Show Top Content" */
  showTopContent?: boolean;
  /** Figma "Top Content Slot Small" (Small-H / Small-V) */
  topContentSlotSmall?: ReactNode;
  /** Figma "Top Content Slot Large" (Medium / Large) */
  topContentSlotLarge?: ReactNode;
  /** Figma "Show Colour Swatches" */
  showColourSwatches?: boolean;
  /** Figma "Show Content" */
  showContent?: boolean;
  /** Figma "Content Slot" (also accepts children). Default: [Pref Cont] ODS Product Card Descriptive Text */
  contentSlot?: ReactNode;
  /** Figma "Show Features" */
  showFeatures?: boolean;
  /** Figma "Features Slot". Default: [Pref Cont] ODS Product Card Feature */
  featuresSlot?: ReactNode;
  /** Figma "Show Energy Label" (Small-H / Small-V) */
  showEnergyLabel?: boolean;
  /** Figma "Energy Label Slot" */
  energyLabelSlot?: ReactNode;
  /** Figma "Show Price Slot" */
  showPriceSlot?: boolean;
  /** Figma "Price Slot". Default: [Pref Cont] ODS Product Card Price / Standard, One Time Only */
  priceSlot?: ReactNode;
  /** Figma "Show Actions Slot" */
  showActionsSlot?: boolean;
  /** Figma "Actions Slot". Default: primary small button "More details" */
  actionsSlot?: ReactNode;
}

const text = 'Lorem ipsum dolor sit amet consectetur adipiscing';

/** [Pref Cont] ODS Feature List Item – Figma: "Card - Product" (83786:17835) */
export function OdsFeatureListItem({ className, children, ...rest }: LiHTMLAttributes<HTMLLIElement>) {
  return <li className={['ods-card-product__spec', className].filter(Boolean).join(' ')} {...rest}><OdsIcon name="checkmark" type="bold" size="small" />{children}</li>;
}

/** [Pref Cont] ODS Product Card Descriptive Text – Figma: "Card - Product" (83786:17828) */
export function OdsProductCardDescriptiveText({ heading = 'Product Name', content = text, showDescription = true, showSpecs = true, specs = ['Label', 'Label', 'Label'] }: {
  heading?: ReactNode; content?: ReactNode; showDescription?: boolean; showSpecs?: boolean; specs?: ReactNode[];
}) {
  return (
    <div className="ods-card-product__desc">
      <span className="ods-card-product__heading">{heading}</span>
      {showDescription && <span className="ods-card-product__body">{content}</span>}
      {showSpecs && (
        <ul className="ods-card-product__specs">
          {specs.map((s, i) => <OdsFeatureListItem key={i}>{s}</OdsFeatureListItem>)}
        </ul>
      )}
    </div>
  );
}

/** [Pref Cont] ODS Product Card Feature – Figma: "Card - Product" (83786:17839) – a group of ODS Tag Static (Type=Subtle) */
export function OdsProductCardFeature({ labels = ['Label', 'Label', 'Label', 'Label', 'Label', 'Label'] }: { labels?: ReactNode[] }) {
  return (
    <div className="ods-card-product__features">
      {labels.map((l, i) => <OdsTagStatic key={i} type="subtle" size="small" label={l} />)}
    </div>
  );
}

/** [Pref Cont] ODS Product Card Price – Figma: "Card - Product" (83786:17847) (Variant=Standard, Financial Options=One Time Only) */
export function OdsProductCardPrice({ priceText = 'Single payment from', price = '999,95 €', showSupportText = true, supportText = 'Lorem ipsum price in 30 days before the promotion' }: {
  priceText?: ReactNode; price?: ReactNode; showSupportText?: boolean; supportText?: ReactNode;
}) {
  return (
    <div className="ods-card-product__price">
      <div className="ods-card-product__price-main">
        <span className="ods-card-product__price-label">{priceText}</span>
        <span className="ods-card-product__price-value">{price}</span>
      </div>
      {showSupportText && <span className="ods-card-product__support">{supportText}</span>}
    </div>
  );
}

export function OdsCardProduct({
  size = 'medium', imageSlot, showTopContent = true, topContentSlotSmall, topContentSlotLarge, showColourSwatches = true,
  showContent = true, contentSlot, children, showFeatures = true, featuresSlot, showEnergyLabel = true, energyLabelSlot,
  showPriceSlot = true, priceSlot, showActionsSlot = true, actionsSlot, className, ...rest
}: OdsCardProductProps) {
  const small = size === 'small-h' || size === 'small-v';
  return (
    <div data-ods-restricted="to-neutral" className={['ods-card-product', `ods-card-product--${size}`, className].filter(Boolean).join(' ')} {...rest}>
      <div className="ods-card-product__card">
        <span className="ods-card-product__bg" aria-hidden="true" />
        {showTopContent && (
          <div className="ods-card-product__top">{small ? (topContentSlotSmall ?? <OdsTopContentSmall />) : (topContentSlotLarge ?? <OdsTopContentLarge />)}</div>
        )}
        <div className="ods-card-product__image">{imageSlot ?? <img className="ods-card-product__img" src={defaultImage} alt="" />}</div>
        {showColourSwatches && <div className="ods-card-product__swatches"><OdsProductCardColors /></div>}
      </div>
      <div className="ods-card-product__description">
        {showContent && <div className="ods-card-product__slot">{contentSlot ?? children ?? <OdsProductCardDescriptiveText />}</div>}
        {showFeatures && <div className="ods-card-product__slot">{featuresSlot ?? <OdsProductCardFeature />}</div>}
        {small && showEnergyLabel && <div className="ods-card-product__energy">{energyLabelSlot ?? <OdsIcon name="image-file" label="Energy label" />}</div>}
        {showPriceSlot && <div className="ods-card-product__slot">{priceSlot ?? <OdsProductCardPrice />}</div>}
        {showActionsSlot && <div className="ods-card-product__actions">{actionsSlot ?? <OdsButton variant="primary" size="small" label="More details" />}</div>}
      </div>
    </div>
  );
}
