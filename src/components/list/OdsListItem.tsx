import type { LiHTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import './OdsListItem.css';

/**
 * @sub
 * ODS List Item – Figma: "✅ List" › [Sub] ODS List Item (18034:64263)
 * One `<li>` with a marker (bullet, outline bullet, number or icon) and a label.
 */
export interface OdsListItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'value'> {
  /** Figma "Variant" */
  variant?: 'bulletpoint' | 'outline-bullet' | 'number' | 'icon';
  /** Figma "Link" – renders the label as a link (`<a>` when `href` is set) */
  link?: boolean;
  /** Figma "Text" */
  text?: ReactNode;
  /** Figma "Number" (Variant=Number) */
  number?: ReactNode;
  /** Figma "Icon" (Variant=Icon) */
  icon?: OdsIconName;
  /** Link target (Link=True) */
  href?: string;
}

export function OdsListItem({ variant = 'bulletpoint', link = false, text = 'List item label', number = '1.', icon = 'checkmark', href, className, children, ...rest }: OdsListItemProps) {
  const label = link ? (
    <a className="ods-list-item__label ods-list-item__label--link" href={href ?? '#'}>{text}</a>
  ) : (
    <span className="ods-list-item__label">{text}</span>
  );
  return (
    <li className={['ods-list-item', `ods-list-item--${variant}`, className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-list-item__row">
        <span className="ods-list-item__marker" aria-hidden="true">
          {variant === 'number' ? <span className="ods-list-item__number">{number}</span> : variant === 'icon' ? <OdsIcon name={icon} size="small" /> : <span className="ods-list-item__dot" />}
        </span>
        {label}
      </span>
      {children}
    </li>
  );
}
