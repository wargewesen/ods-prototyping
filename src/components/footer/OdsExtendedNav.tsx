import { useId, useRef, useState, type HTMLAttributes } from 'react';
import { OdsIcon } from '../../icons';
import { OdsDivider } from '../divider';
import { OdsFooterMenuItem } from './OdsFooterMenuItem';
import { useBreakpoint, viewportOf, bpOfViewport, type FooterViewport } from './useBreakpoint';
import type { OdsFooterCategory } from './types';
import './OdsFooter.css';

/**
 * @sub [Sub] ODS Extended Nav – Figma 45762:2478
 * Category columns (Large), 2-column grid (Medium) or expandable categories (Small; Figma-only "Footer Category Small").
 */
export interface OdsExtendedNavProps extends HTMLAttributes<HTMLElement> {
  /** Figma "Viewport" – omit to follow the element's width */
  viewport?: FooterViewport;
  /** Figma "Categories" – number of placeholder categories when `categoryItems` is not given */
  categories?: '2' | '3' | '4';
  /** The real category columns (overrides the Figma placeholder count) */
  categoryItems?: OdsFooterCategory[];
  label?: string;
}

const placeholder = (n: number): OdsFooterCategory[] =>
  Array.from({ length: n }, (_, i) => ({ label: 'Category Label', items: Array.from({ length: Math.max(1, 5 - i * 2 + (i > 1 ? 2 : 0)) }, () => ({ label: 'Menu Item Label' })) }));

function SmallCategory({ category }: { category: OdsFooterCategory }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="ods-footer-category-small">
      <button type="button" className="ods-footer-category-small__label" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span>{category.label}</span>
        <span className="ods-footer-category-small__icon"><OdsIcon name={open ? 'collapse-up' : 'collapse-down'} /></span>
      </button>
      <ul id={id} hidden={!open} className="ods-footer-category__list">
        {category.items.map((it, i) => <li key={i}><OdsFooterMenuItem label={it.label} href={it.href} disabled={it.disabled} viewport="small" /></li>)}
      </ul>
      <OdsDivider />
    </div>
  );
}

export function OdsExtendedNav({ viewport, categories = '4', categoryItems, label = 'Footer', className, ...rest }: OdsExtendedNavProps) {
  const ref = useRef<HTMLElement>(null);
  const auto = useBreakpoint(ref, !viewport);
  const bp = viewport ? bpOfViewport(viewport) : auto;
  const vp = viewport ?? viewportOf(bp);
  const cats = categoryItems ?? placeholder(Number(categories));
  return (
    <nav ref={ref} aria-label={label} data-ods-scheme="white" data-ods-breakpoint={bp} className={['ods-extended-nav', `ods-extended-nav--${vp}`, className].filter(Boolean).join(' ')} {...rest}>
      <div className="ods-extended-nav__container">
        {vp === 'small'
          ? cats.map((c, i) => <SmallCategory key={i} category={c} />)
          : cats.map((c, i) => (
            <div key={i} className="ods-footer-category">
              <h2 className="ods-footer-category__label">{c.label}</h2>
              <ul className="ods-footer-category__list">
                {c.items.map((it, j) => <li key={j}><OdsFooterMenuItem label={it.label} href={it.href} disabled={it.disabled} /></li>)}
              </ul>
            </div>
          ))}
      </div>
    </nav>
  );
}
