import type { HTMLAttributes, ReactNode } from 'react';
import { OdsContentPanelDesktop } from './OdsContentPanelDesktop';
import { OdsContentPanelMobile } from './OdsContentPanelMobile';
import defaultBackground from './assets/promo-bg.jpg';
import './OdsCardPromo.css';

/**
 * ODS Card Promo – Figma: "⏳ Card - Promo" › [Legacy] ODS Card Promo (70154:2978)
 * Full-bleed promo media (video/image) with a content panel (left on desktop, bottom on mobile).
 * Like Figma the card restricts its colour context to neutral (data-ods-restricted="to-neutral").
 */
export interface OdsCardPromoProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Viewport" */
  viewport?: 'xl-desktop' | 's-mobile';
  /** Content panel (default: OdsContentPanelDesktop / OdsContentPanelMobile with 3 segments) */
  contentPanel?: ReactNode;
  /** Background media – image source (Figma uses a video fill) */
  imageSrc?: string;
  /** Background media – video source; overrides imageSrc */
  videoSrc?: string;
}

export function OdsCardPromo({ viewport = 'xl-desktop', contentPanel, children, imageSrc = defaultBackground, videoSrc, className, ...rest }: OdsCardPromoProps) {
  return (
    <div data-ods-restricted="to-neutral" className={['ods-card-promo', `ods-card-promo--${viewport}`, className].filter(Boolean).join(' ')} {...rest}>
      {videoSrc
        ? <video className="ods-card-promo__media" src={videoSrc} poster={imageSrc} autoPlay muted loop playsInline />
        : <img className="ods-card-promo__media" src={imageSrc} alt="" />}
      {viewport === 's-mobile' && <span className="ods-card-promo__fade" aria-hidden="true" />}
      {viewport === 's-mobile' && <span className="ods-card-promo__spacer" />}
      {contentPanel ?? children ?? (viewport === 'xl-desktop' ? <OdsContentPanelDesktop /> : <OdsContentPanelMobile />)}
    </div>
  );
}
