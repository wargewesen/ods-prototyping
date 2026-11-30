import type { HTMLAttributes, ReactNode } from 'react';
import { OdsButton } from '../../button';
import { OdsCardContentBasic } from '../../preferred-content';
import defaultImage from './assets/monster.jpg';
import './OdsCardImage.css';

/**
 * ODS Card Image – Figma: "⏳ Card - Basic - Image" › [Legacy] ODS Card Image (39881:3163)
 * Legacy content card with a 4:3 image (Top/Bottom) or a half-width image (Left/Right).
 * Figma's Size × Image Position matrix: Small/Medium use Top|Bottom, Large/Hero use Left|Right
 * (all combinations are rendered). No card/section mode is set by the component.
 * The Figma set is documented at breakpoint XL Desktop (3 / 6 / 12 column widths).
 */
export interface OdsCardImageProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Size" */
  size?: 'small' | 'medium' | 'large' | 'hero';
  /** Figma "Image Position" */
  imagePosition?: 'top' | 'bottom' | 'right' | 'left';
  /** Figma "Custom Height" – the card fills the height given by its parent */
  customHeight?: boolean;
  /** Figma "Content Slot" (also accepts children). Default: [Pref Cont] ODS Card Content Basic */
  contentSlot?: ReactNode;
  /** Figma "Show Action Slot" */
  showActionSlot?: boolean;
  /** Figma "Action Slot". Default: one small primary button */
  actionSlot?: ReactNode;
  /** Figma "Show Logo" – round logo on the image */
  showLogo?: boolean;
  /** Image source (Figma image fill) */
  imageSrc?: string;
  imageAlt?: string;
  /** Logo image source (Figma "Logo Image" fill) */
  logoSrc?: string;
  logoAlt?: string;
}

export function OdsCardImage({
  size = 'medium', imagePosition = 'top', customHeight = false, contentSlot, children, showActionSlot = true, actionSlot,
  showLogo = false, imageSrc = defaultImage, imageAlt = '', logoSrc, logoAlt = '', className, ...rest
}: OdsCardImageProps) {
  const media = (
    <div className="ods-card-image__media">
      <div className="ods-card-image__img-wrap">
        <img className="ods-card-image__img" src={imageSrc} alt={imageAlt} />
      </div>
      {showLogo && (
        <span className="ods-card-image__logo">{logoSrc && <img className="ods-card-image__logo-img" src={logoSrc} alt={logoAlt} />}</span>
      )}
    </div>
  );
  const content = (
    <div className="ods-card-image__content">
      <span className="ods-card-image__bg" aria-hidden="true" />
      <div className="ods-card-image__copy">{contentSlot ?? children ?? <OdsCardContentBasic />}</div>
      {showActionSlot && (
        <div className="ods-card-image__actions">{actionSlot ?? <OdsButton label="Button label" variant="primary" size="small" />}</div>
      )}
    </div>
  );
  const imageFirst = imagePosition === 'top' || imagePosition === 'left';
  return (
    <div
      className={[
        'ods-card-image', `ods-card-image--${size}`, `ods-card-image--${imagePosition}`,
        customHeight && 'ods-card-image--custom-height', className,
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      {imageFirst ? media : content}
      {imageFirst ? content : media}
    </div>
  );
}
