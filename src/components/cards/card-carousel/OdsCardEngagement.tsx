import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import defaultImage from './assets/engagement.png';
import './OdsCardEngagement.css';

type Common = {
  /** Figma "Label" */
  label?: ReactNode;
  /** Image on the trailing side (Figma image fill) */
  imageSrc?: string;
  imageAlt?: string;
};

/**
 * [Sub] ODS Card Engagement – Figma: "Card - Carousel" › [Sub] ODS Card Engagement (26121:4622)
 * @sub Clickable engagement card used by ODS Card Carousel. Renders `<a>` with `href`, otherwise `<button>`.
 * Uses the `_restricted` mode "unrestricted" like Figma.
 */
export type OdsCardEngagementProps = Common &
  (
    | ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'>)
    | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>)
  );

export function OdsCardEngagement(props: OdsCardEngagementProps) {
  const { label = 'Label', imageSrc = defaultImage, imageAlt = '', className, ...rest } = props;
  const cls = ['ods-card-engagement', className].filter(Boolean).join(' ');
  const inner = (
    <>
      <span className="ods-card-engagement__background" aria-hidden="true" />
      <span className="ods-card-engagement__image"><img src={imageSrc} alt={imageAlt} /></span>
      <span className="ods-card-engagement__label-container"><span className="ods-card-engagement__label">{label}</span></span>
    </>
  );
  if (rest.href !== undefined) {
    return <a data-ods-restricted="unrestricted" className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>{inner}</a>;
  }
  return <button data-ods-restricted="unrestricted" type="button" className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>{inner}</button>;
}
