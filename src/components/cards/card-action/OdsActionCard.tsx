import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { OdsIcon } from '../../../icons';
import defaultImage from './assets/image.png';
import defaultDevice from './assets/device.png';
import './OdsActionCard.css';

type Common = {
  /** Figma "Type" */
  type?: 'filled' | 'outline';
  /** Figma "Image" – position of the image */
  image?: 'none' | 'top' | 'left' | 'bottom' | 'right' | 'full';
  /** Figma "Custom Height" – card fills the height given by its parent instead of hugging */
  customHeight?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Content Slot" (also accepts children) */
  contentSlot?: ReactNode;
  children?: ReactNode;
  /** Figma "Image Overlay Slot" – content on top of the image (Image=Full) */
  imageOverlaySlot?: ReactNode;
  /** Figma "Show Image Overlay Slot" */
  showImageOverlaySlot?: boolean;
  /** Figma "Indicator Slot" – defaults to an arrow */
  indicatorSlot?: ReactNode;
  /** Figma "Show Indicator Slot" */
  showIndicatorSlot?: boolean;
  /** Figma "Anchored Image Slot" – image anchored to the trailing edge (Image=None) */
  anchoredImageSlot?: ReactNode;
  /** Figma "Show Anchored Image Slot" */
  showAnchoredImageSlot?: boolean;
  /** Image source (Figma image fill) */
  imageSrc?: string;
  imageAlt?: string;
};

export type OdsActionCardProps = Common &
  (
    | ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'type' | 'children'>)
    | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'children'>)
  );

/** Default "Example Content" of the Figma Content Slot */
export function OdsActionCardExampleContent({ heading = 'Heading', body = 'Body text' }: { heading?: ReactNode; body?: ReactNode }) {
  return (
    <span className="ods-action-card__example">
      <span className="ods-action-card__heading">{heading}</span>
      <span className="ods-action-card__body">{body}</span>
    </span>
  );
}

/**
 * ODS Action Card – Figma: "Card - Action" › ODS Action Card (118996:21430)
 * A clickable card. Uses the `.card` mode "neutral-card" so the foundation colours resolve to card colours.
 */
export function OdsActionCard(props: OdsActionCardProps) {
  const {
    type = 'filled', image = 'none', customHeight = false, disabled = false,
    contentSlot, children, imageOverlaySlot, showImageOverlaySlot = false,
    indicatorSlot, showIndicatorSlot = true, anchoredImageSlot, showAnchoredImageSlot = true,
    imageSrc = defaultImage, imageAlt = '', className, ...rest
  } = props;
  const hasImage = image !== 'none';
  const showIndicator = showIndicatorSlot && image !== 'right' && image !== 'full';
  const showAnchored = showAnchoredImageSlot && image === 'none';
  const showOverlay = image === 'full' || (showImageOverlaySlot && hasImage);
  const cls = ['ods-action-card', `ods-action-card--${type}`, `ods-action-card--image-${image}`, customHeight && 'ods-action-card--custom-height', disabled && 'ods-action-card--disabled', className].filter(Boolean).join(' ');

  const imageEl = hasImage && (
    <span className="ods-action-card__image">
      <img className="ods-action-card__img" src={imageSrc} alt={imageAlt} />
      <span className="ods-action-card__image-overlay" aria-hidden />
      {showOverlay && <span className="ods-action-card__image-overlay-slot">{imageOverlaySlot}</span>}
    </span>
  );
  const contentEl = image !== 'full' && (
    <span className="ods-action-card__content">
      <span className="ods-action-card__content-slot">{contentSlot ?? children ?? <OdsActionCardExampleContent />}</span>
      {showAnchored && (
        <span className="ods-action-card__anchored">
          {anchoredImageSlot ?? <img className="ods-action-card__anchored-img" src={defaultDevice} alt="" />}
        </span>
      )}
      {showIndicator && (
        <span className="ods-action-card__indicator">{indicatorSlot ?? <OdsIcon name="arrow-right" type="bold" className="ods-action-card__arrow" />}</span>
      )}
    </span>
  );
  const imageFirst = image === 'top' || image === 'left' || image === 'full';
  const inner = (
    <span className="ods-action-card__container">
      {imageFirst && imageEl}
      {contentEl}
      {!imageFirst && imageEl}
    </span>
  );

  if (rest.href !== undefined) {
    const { href, ...a } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a data-ods-card="neutral-card" className={cls} href={disabled ? undefined : href} aria-disabled={disabled || undefined} {...a}>
        {inner}
      </a>
    );
  }
  return (
    <button data-ods-card="neutral-card" type="button" className={cls} disabled={disabled} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {inner}
    </button>
  );
}
