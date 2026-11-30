import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import { ListRowLead, ListRowText } from './listRowParts';
import './OdsListRowNavigation.css';

/**
 * ODS List Row Navigation – Figma: "✅ List Row" › ODS List Row Navigation (26710:5801)
 * Row that navigates somewhere (trailing chevron). Renders an `<a>` when `href` is set, else a `<button>`.
 * State (Hovered/Pressed/Focused) is handled with :hover/:active/:focus-visible.
 */
export interface OdsListRowNavigationProps extends Omit<AnchorHTMLAttributes<HTMLElement>, 'title'> {
  /** Figma "Variant" */
  variant?: 'standard' | 'icon' | 'image';
  /** Figma "Label Title" */
  labelTitle?: ReactNode;
  /** Figma "Show Label Text" */
  showLabelText?: boolean;
  /** Figma "Label Text" */
  labelText?: ReactNode;
  /** Figma "Show Description Title" – shows the right-hand description column */
  showDescriptionTitle?: boolean;
  /** Figma "Description Title" */
  descriptionTitle?: ReactNode;
  /** Figma "Show Description Text" */
  showDescriptionText?: boolean;
  /** Figma "Description Text" */
  descriptionText?: ReactNode;
  /** Figma "List" – the leading icon (Variant=Icon) */
  list?: OdsIconName;
  /** Image source (Variant=Image) */
  image?: string;
  /** Alt text for `image` */
  imageAlt?: string;
}

export function OdsListRowNavigation({
  variant = 'standard',
  labelTitle = 'Label',
  showLabelText = true,
  labelText = 'Body',
  showDescriptionTitle = true,
  descriptionTitle = 'Description',
  showDescriptionText = true,
  descriptionText = 'Body',
  list = 'phone',
  image,
  imageAlt,
  className,
  href,
  ...rest
}: OdsListRowNavigationProps) {
  const cls = ['ods-list-row', 'ods-list-row--interactive', 'ods-list-row-navigation', `ods-list-row-navigation--${variant}`, className].filter(Boolean).join(' ');
  const content = (
    <span className="ods-list-row-navigation__content">
      <ListRowLead variant={variant} icon={list} image={image} imageAlt={imageAlt} />
      <span className="ods-list-row__texts">
        <ListRowText title={labelTitle} body={labelText} showBody={showLabelText} />
        {showDescriptionTitle ? <ListRowText title={descriptionTitle} body={descriptionText} showBody={showDescriptionText} end /> : null}
      </span>
      <OdsIcon className="ods-list-row-navigation__chevron" name="right-condensed" />
    </span>
  );
  if (href) return <a className={cls} href={href} {...rest}>{content}</a>;
  return <button type="button" className={cls} {...(rest as Record<string, unknown>)}>{content}</button>;
}
