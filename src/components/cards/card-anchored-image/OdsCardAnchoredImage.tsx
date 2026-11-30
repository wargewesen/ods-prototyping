import type { HTMLAttributes, ReactNode } from 'react';
import { OdsButton } from '../../button';
import { OdsSparkline } from '../../sparkline';
import defaultDevice from './assets/device.png';
import './OdsCardAnchoredImage.css';

/**
 * ODS Card Anchored Image – Figma: "⏳ Card - Anchored Image" › [Legacy] ODS Card Anchored Image (52946:8287)
 * Legacy card with a heading, a content slot and an image anchored to the bottom-right corner.
 * Size=Small shows only heading + label (Figma hides the content and action slots there).
 * Hover grows the background 4px and raises the elevation (level 4 → 6), pressed lowers it (level 2).
 * No card/section mode is set by the component; the Figma set is documented at breakpoint XL Desktop.
 */
export interface OdsCardAnchoredImageProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Size" */
  size?: 'large' | 'medium' | 'small';
  /** Figma "Custom Height" – the card fills the height given by its parent */
  customHeight?: boolean;
  /** Figma "Heading" */
  heading?: ReactNode;
  /** Figma "Show Label" */
  showLabel?: boolean;
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Show Content" (Large/Medium) */
  showContent?: boolean;
  /** Figma "Content Slot" (also accepts children). Default: [Pref Cont] … Preferred Content / Content=Overview */
  contentSlot?: ReactNode;
  /** Figma "Show Action Slot" (Large/Medium) */
  showActionSlot?: boolean;
  /** Figma "Action Slot". Default: [Pref Cont] ODS Cards Preferred Actions / Type=More Actions */
  actionSlot?: ReactNode;
  /** Figma "Show Image Slot" */
  showImageSlot?: boolean;
  /** Figma "Image Slot Large" (used when size="large") */
  imageSlotLarge?: ReactNode;
  /** Figma "Image Slot Medium" (used when size="medium") */
  imageSlotMedium?: ReactNode;
  /** Figma "Image Slot Small" (used when size="small") */
  imageSlotSmall?: ReactNode;
}

/** ODS Sparkline as used by the default preferred content (Figma: Progress bar 25 % / Bars 25 %). */
function Sparkline({ type }: { type: 'progress' | 'bars' }) {
  return <OdsSparkline type={type === 'progress' ? 'progress-bar' : 'bars'} size="large" percentage={25} aria-hidden="true" />;
}

/** Default "Content=Overview" preferred content */
export function OdsCardAnchoredImageOverview() {
  return (
    <div className="ods-card-anchored-image__overview">
      <div className="ods-card-anchored-image__data">
        <span className="ods-card-anchored-image__data-viz"><Sparkline type="progress" /></span>
        <span className="ods-card-anchored-image__data-label">4 GB left for 5 days</span>
      </div>
      <div className="ods-card-anchored-image__data">
        <span className="ods-card-anchored-image__data-viz"><Sparkline type="bars" /></span>
        <span className="ods-card-anchored-image__data-label">1.2GB/day on average</span>
      </div>
    </div>
  );
}

export function OdsCardAnchoredImage({
  size = 'large', customHeight = false, heading = 'Heading', showLabel = true, label = 'Label', showContent = true,
  contentSlot, children, showActionSlot = true, actionSlot, showImageSlot = true,
  imageSlotLarge, imageSlotMedium, imageSlotSmall, className, ...rest
}: OdsCardAnchoredImageProps) {
  const imageSlot = { large: imageSlotLarge, medium: imageSlotMedium, small: imageSlotSmall }[size]
    ?? <img className="ods-card-anchored-image__device" src={defaultDevice} alt="" />;
  const small = size === 'small';
  return (
    <div
      className={['ods-card-anchored-image', `ods-card-anchored-image--${size}`, customHeight && 'ods-card-anchored-image--custom-height', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-card-anchored-image__bg" aria-hidden="true">
        {showImageSlot && <span className="ods-card-anchored-image__image-slot">{imageSlot}</span>}
      </span>
      <div className="ods-card-anchored-image__content">
        <div className="ods-card-anchored-image__head">
          <span className="ods-card-anchored-image__heading">{heading}</span>
          {showLabel && <span className="ods-card-anchored-image__label">{label}</span>}
        </div>
        {!small && showContent && <div className="ods-card-anchored-image__slot">{contentSlot ?? children ?? <OdsCardAnchoredImageOverview />}</div>}
      </div>
      {!small && showActionSlot && (
        <div className="ods-card-anchored-image__actions">
          {actionSlot ?? (
            <div className="ods-card-anchored-image__action-list">
              <OdsButton variant="secondary" size="small" buttonType="icon-only" buttonIcon="more" label="More actions" />
              <OdsButton variant="secondary" size="small" label="Action 1" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
