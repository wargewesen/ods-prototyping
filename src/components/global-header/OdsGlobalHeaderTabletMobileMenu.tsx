import { useState, type HTMLAttributes, type ReactNode } from 'react';
import { OdsIcon } from '../../icons';
import { OdsButton } from '../button';
import { OdsDivider } from '../divider';
import { OdsGlobalHeaderLanguageSelect } from './OdsGlobalHeaderLanguageSelect';
import { OdsGlobalHeaderNavigationLink } from './OdsGlobalHeaderNavigationLink';
import type { OdsGlobalHeaderCategory, OdsGlobalHeaderLanguage, OdsGlobalHeaderLink } from './types';
import './OdsGlobalHeader.css';

/**
 * @sub [Sub] ODS Global Header Tablet + Mobile Menu – Figma 68546:13055
 * Drill-down menu: Level 1 topics → Level 2 subcategories → Level 3 tertiary items, with a Back row.
 */
export interface OdsGlobalHeaderTabletMobileMenuProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Level" – initial drill-down level */
  level?: '1' | '2' | '3';
  /** Figma "Show Application Name" */
  showApplicationName?: boolean;
  /** Figma "Show Categories" */
  showCategories?: boolean;
  /** Figma "Application Name" */
  applicationName?: ReactNode;
  categories?: OdsGlobalHeaderCategory[];
  links?: OdsGlobalHeaderLink[];
  languages?: OdsGlobalHeaderLanguage[];
  onLanguageChange?: (index: number) => void;
  onClose?: () => void;
}

const names = ['One', 'Two', 'Three', 'Four', 'Five', 'Six'];
const defaultCats: OdsGlobalHeaderCategory[] = names.map((n) => ({
  label: `Topic ${n}`,
  children: Array.from({ length: 6 }, () => ({ label: '2. Level Subcategory', icon: 'home', children: Array.from({ length: 6 }, () => ({ label: '3. Tertiary Subcategory' })) })),
}));
export const defaultHeaderLinks: OdsGlobalHeaderLink[] = [{ label: 'Label' }, { label: 'Label' }, { label: 'Label', active: true, showIcon: false }, { label: 'Label', active: true, showIcon: false }];
export const defaultLanguages: OdsGlobalHeaderLanguage[] = [{ label: 'EN', selected: true }, { label: 'SO' }, { label: 'DE' }];

export function OdsGlobalHeaderTabletMobileMenu({
  level = '1', showApplicationName = true, showCategories = true, applicationName = 'Application name',
  categories = defaultCats, links = defaultHeaderLinks, languages = defaultLanguages, onLanguageChange, onClose, className, ...rest
}: OdsGlobalHeaderTabletMobileMenuProps) {
  const [path, setPath] = useState<number[]>(() => (level === '1' ? [] : level === '2' ? [0] : [0, 0]));
  let list = categories; for (const i of path) list = list[i]?.children ?? [];
  const depth = path.length;
  return (
    <div className={['ods-gh-mobile-menu', className].filter(Boolean).join(' ')} {...rest}>
      <div className="ods-gh-mobile-menu__top">
        <span className="ods-gh__app-name">{showApplicationName ? applicationName : null}</span>
        <OdsButton variant="ghost" size="large" buttonType="icon-only" buttonIcon="close" aria-label="Close menu" onClick={onClose} />
      </div>
      <OdsDivider />
      <div className="ods-gh-mobile-menu__languages">
        {languages.map((l, i) => <OdsGlobalHeaderLanguageSelect key={i} label={l.label} selected={l.selected} lang={l.lang} onClick={() => onLanguageChange?.(i)} />)}
      </div>
      <OdsDivider />
      {showCategories && (
        <ul className="ods-gh-mobile-menu__list">
          {depth > 0 && (
            <li>
              <button type="button" className="ods-gh-flyout-item ods-gh-mobile-menu__item" onClick={() => setPath(path.slice(0, -1))}>
                <OdsIcon name="navigation-left" /><span className="ods-gh-flyout-item__label">Back</span>
              </button>
              <OdsDivider />
            </li>
          )}
          {list.map((c, i) => (
            <li key={i}>
              {c.children?.length ? (
                <button type="button" className="ods-gh-flyout-item ods-gh-mobile-menu__item" onClick={() => setPath([...path, i])}>
                  {c.icon && <OdsIcon name={c.icon} />}<span className="ods-gh-flyout-item__label">{c.label}</span><OdsIcon name="navigation-right" />
                </button>
              ) : (
                <a href={c.href ?? '#'} className={['ods-gh-flyout-item', 'ods-gh-mobile-menu__item', depth === 2 && 'ods-gh-mobile-menu__item--indented'].filter(Boolean).join(' ')}>
                  <span className="ods-gh-flyout-item__label">{c.label}</span>
                </a>
              )}
              <OdsDivider />
            </li>
          ))}
        </ul>
      )}
      <ul className="ods-gh-mobile-menu__links">
        {links.map((l, i) => (
          <li key={i}>
            <div className="ods-gh-mobile-menu__link"><OdsGlobalHeaderNavigationLink linkText={l.label} href={l.href} active={l.active} icon={l.icon} showIcon={l.showIcon ?? !l.active} /></div>
            {i < links.length - 1 && <OdsDivider />}
          </li>
        ))}
      </ul>
    </div>
  );
}
