import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import type { OdsGlobalHeaderCategory } from './types';
import './OdsGlobalHeader.css';

/** @sub [Sub] ODS Mega Menu Header Label – Figma 68546:12973 */
export interface OdsMegaMenuHeaderLabelProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Show Category Icon" */
  showCategoryIcon?: boolean;
  /** Figma "Category Icon" */
  categoryIcon?: OdsIconName;
  /** Figma "Show Right Icon" */
  showRightIcon?: boolean;
  /** Figma "Right Icon" */
  rightIcon?: OdsIconName;
  /** Figma "Active" */
  active?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
}

export function OdsMegaMenuHeaderLabel({ label = 'Level Subcategory', showCategoryIcon = true, categoryIcon = 'home', showRightIcon = true, rightIcon = 'navigation-right', active = false, disabled = false, className, href = '#', ...rest }: OdsMegaMenuHeaderLabelProps) {
  return (
    <a href={disabled ? undefined : href} aria-current={active ? 'page' : undefined} aria-disabled={disabled || undefined}
      className={['ods-mega-header-label', active && 'ods-mega-header-label--active', disabled && 'ods-mega-header-label--disabled', className].filter(Boolean).join(' ')} {...rest}>
      {showCategoryIcon && <OdsIcon name={categoryIcon} className="ods-mega-header-label__icon" />}
      <span className="ods-mega-header-label__row">
        <span>{label}</span>
        {showRightIcon && <OdsIcon name={rightIcon} className="ods-mega-header-label__icon" />}
      </span>
    </a>
  );
}

/** @sub [Sub] ODS Mega Menu Subcategory Label – Figma 68546:13005 */
export interface OdsMegaMenuSubcategoryLabelProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Active" */
  active?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
}

export function OdsMegaMenuSubcategoryLabel({ label = 'Tertiary Subcategory', active = false, disabled = false, className, href = '#', ...rest }: OdsMegaMenuSubcategoryLabelProps) {
  return (
    <a href={disabled ? undefined : href} aria-current={active ? 'page' : undefined} aria-disabled={disabled || undefined}
      className={['ods-mega-sub-label', active && 'ods-mega-sub-label--active', disabled && 'ods-mega-sub-label--disabled', className].filter(Boolean).join(' ')} {...rest}>
      {label}
    </a>
  );
}

/** @sub [Sub] ODS Mega Menu Expanded List – Figma 68546:13019. A header label + 0–4 subcategories. */
export interface OdsMegaMenuExpandedListProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Type" – number of placeholder subcategories when `category` is not given */
  type?: 'header' | 'header-1-subcategory' | 'header-2-subcategories' | 'header-3-subcategories' | 'header-4-subcategories';
  category?: OdsGlobalHeaderCategory;
}

export function OdsMegaMenuExpandedList({ type = 'header', category, className, ...rest }: OdsMegaMenuExpandedListProps) {
  const n = type === 'header' ? 0 : Number(type.split('-')[1]);
  const c: OdsGlobalHeaderCategory = category ?? { label: 'Level Subcategory', children: Array.from({ length: n }, () => ({ label: 'Tertiary Subcategory' })) };
  return (
    <div className={['ods-mega-list', className].filter(Boolean).join(' ')} {...rest}>
      <OdsMegaMenuHeaderLabel label={c.label} href={c.href} categoryIcon={c.icon ?? 'home'} active={c.active} disabled={c.disabled} />
      {!!c.children?.length && (
        <ul className="ods-mega-list__items">
          {c.children.map((s, i) => <li key={i}><OdsMegaMenuSubcategoryLabel label={s.label} href={s.href} active={s.active} disabled={s.disabled} /></li>)}
        </ul>
      )}
    </div>
  );
}

/** @sub [Sub] ODS Mega Menu – Figma 68546:12933. Full-width panel of expanded lists in 3–5 columns. */
export interface OdsMegaMenuProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Columns" */
  columns?: '5' | '4' | '3';
  categories?: OdsGlobalHeaderCategory[];
}

export function OdsMegaMenu({ columns = '5', categories, className, ...rest }: OdsMegaMenuProps) {
  const cols = Number(columns);
  const cats = categories ?? Array.from({ length: cols * 2 }, (_, i) => ({ label: 'Level Subcategory', children: Array.from({ length: i < cols ? 2 : 3 }, () => ({ label: 'Tertiary Subcategory' })) }));
  return (
    <div className={['ods-mega-menu', `ods-mega-menu--columns-${cols}`, className].filter(Boolean).join(' ')} {...rest}>
      {cats.map((c, i) => <OdsMegaMenuExpandedList key={i} category={c} />)}
    </div>
  );
}
