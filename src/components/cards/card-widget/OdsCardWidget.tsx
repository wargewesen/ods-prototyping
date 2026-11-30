import type { HTMLAttributes, ReactNode } from 'react';
import defaultImage from '../card-basic-image/assets/monster.jpg';
import defaultLogo from './assets/logo.png';
import './OdsCardWidget.css';

/**
 * ODS Card Widget – Figma: "⏳ Card - Widget" › [Legacy] ODS Card Widget (83793:777)
 * Small square widget tile (1:1) with an optional top or bottom image.
 * Subtle=True uses colours/basic/background-card-subtle and, like Figma, restricts the
 * colour context to neutral+secondary (data-ods-restricted="to-neutral-and-secondary"). No card mode is set.
 */
export interface OdsCardWidgetProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Type" */
  type?: 'bottom-image' | 'top-image' | 'no-image';
  /** Figma "Subtle" */
  subtle?: boolean;
  /** Figma "Show Logo" */
  showLogo?: boolean;
  /** Figma "Content Slot" (also accepts children). Default: Title + Subtitle */
  contentSlot?: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  logoSrc?: string;
  logoAlt?: string;
}

/** Default content ([Figma only] ODS Card Widget Preferred Content) */
export function OdsCardWidgetContent({ title = 'Title', subtitle = 'Subtitle', showSubtitle = true }: { title?: ReactNode; subtitle?: ReactNode; showSubtitle?: boolean }) {
  return (
    <span className="ods-card-widget__pref">
      <span className="ods-card-widget__title">{title}</span>
      {showSubtitle && <span className="ods-card-widget__subtitle">{subtitle}</span>}
    </span>
  );
}

export function OdsCardWidget({
  type = 'bottom-image', subtle = false, showLogo = true, contentSlot, children,
  imageSrc = defaultImage, imageAlt = '', logoSrc = defaultLogo, logoAlt = '', className, ...rest
}: OdsCardWidgetProps) {
  const media = type !== 'no-image' && (
    <div className="ods-card-widget__media">
      <span className="ods-card-widget__img-wrap"><img className="ods-card-widget__img" src={imageSrc} alt={imageAlt} /></span>
      {showLogo && <img className="ods-card-widget__logo" src={logoSrc} alt={logoAlt} />}
    </div>
  );
  return (
    <div
      data-ods-restricted={subtle ? 'to-neutral-and-secondary' : undefined}
      className={['ods-card-widget', `ods-card-widget--${type}`, subtle && 'ods-card-widget--subtle', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {type === 'top-image' && media}
      <div className="ods-card-widget__content">
        <span className="ods-card-widget__bg" aria-hidden="true" />
        {contentSlot ?? children ?? <OdsCardWidgetContent />}
      </div>
      {type === 'bottom-image' && media}
    </div>
  );
}
