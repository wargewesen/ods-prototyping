import type { HTMLAttributes, ReactNode } from 'react';
import defaultImage from './assets/image.png';
import defaultDevice from './assets/device.png';
import './OdsContainerCard.css';
import { OdsCardsPreferredActions } from '../../preferred-content';

/**
 * ODS Container Card – Figma: "Card - Container" › ODS Container Card (118996:19021)
 * A non-interactive card that groups content and actions.
 * Card modes: Type=Filled → data-ods-card="neutral-card" (Image=Full → "not-a-card"); Ghost/Outline inherit.
 */
export interface OdsContainerCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Type" */
  type?: 'filled' | 'ghost' | 'outline';
  /** Figma "Image" */
  image?: 'none' | 'top' | 'left' | 'bottom' | 'right' | 'full';
  /** Figma "Custom Height" – card fills the height given by its parent */
  customHeight?: boolean;
  /** Figma "Content Slot" (also accepts children) */
  contentSlot?: ReactNode;
  /** Figma "Image Overlay Slot" */
  imageOverlaySlot?: ReactNode;
  /** Figma "Show Image Overlay Slot" */
  showImageOverlaySlot?: boolean;
  /** Figma "Action Slot" – defaults to a primary small button ([Pref Cont] ODS Cards Preferred Actions / Single Action) */
  actionSlot?: ReactNode;
  /** Figma "Show Action Slot" */
  showActionSlot?: boolean;
  /** Figma "Anchored Image Slot" (Image=None) */
  anchoredImageSlot?: ReactNode;
  /** Figma "Show Anchored Image Slot" */
  showAnchoredImageSlot?: boolean;
  imageSrc?: string;
  imageAlt?: string;
}

/** Default "Example Content" of the Figma Content Slot */
export function OdsContainerCardExampleContent({ heading = 'Heading', body = 'Body text' }: { heading?: ReactNode; body?: ReactNode }) {
  return (
    <div className="ods-container-card__example">
      <div className="ods-container-card__heading">{heading}</div>
      <div className="ods-container-card__body">{body}</div>
    </div>
  );
}

export function OdsContainerCard({
  type = 'filled', image = 'none', customHeight = false, contentSlot, children,
  imageOverlaySlot, showImageOverlaySlot = true, actionSlot, showActionSlot = true,
  anchoredImageSlot, showAnchoredImageSlot = false, imageSrc = defaultImage, imageAlt = '', className, ...rest
}: OdsContainerCardProps) {
  const cls = ['ods-container-card', `ods-container-card--${type}`, `ods-container-card--image-${image}`, customHeight && 'ods-container-card--custom-height', className].filter(Boolean).join(' ');
  const mode = type === 'filled' ? (image === 'full' ? 'not-a-card' : 'neutral-card') : undefined;
  const imageEl = image !== 'none' && (
    <div className="ods-container-card__image">
      <img className="ods-container-card__img" src={imageSrc} alt={imageAlt} />
      {showImageOverlaySlot && imageOverlaySlot && <div className="ods-container-card__image-overlay-slot">{imageOverlaySlot}</div>}
    </div>
  );
  const contentEl = image !== 'full' && (
    <div className="ods-container-card__content">
      <div className="ods-container-card__slots">
        <div className="ods-container-card__content-slot">{contentSlot ?? children ?? <OdsContainerCardExampleContent />}</div>
        {showActionSlot && <div className="ods-container-card__action-slot">{actionSlot ?? <OdsCardsPreferredActions />}</div>}
      </div>
      {showAnchoredImageSlot && image === 'none' && (
        <div className="ods-container-card__anchored">{anchoredImageSlot ?? <img className="ods-container-card__anchored-img" src={defaultDevice} alt="" />}</div>
      )}
    </div>
  );
  const imageFirst = image === 'top' || image === 'left' || image === 'full';
  return (
    <div data-ods-card={mode} className={cls} {...rest}>
      {imageFirst && imageEl}
      {contentEl}
      {!imageFirst && imageEl}
    </div>
  );
}
