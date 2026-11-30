import { useRef, type HTMLAttributes, type ReactNode } from 'react';
import { OdsFooterMenuItem } from './OdsFooterMenuItem';
import { useBreakpoint, viewportOf, bpOfViewport, type FooterViewport } from './useBreakpoint';
import type { OdsFooterLink } from './types';
import './OdsFooter.css';

/** @sub [Sub] ODS Footer Minimal – Figma 45762:2208. Copyright notice + legal links (black scheme). */
export interface OdsFooterMinimalProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Copyright Text" */
  copyrightText?: ReactNode;
  /** Figma "Show Item 1" … "Show Item 6" */
  showItem1?: boolean; showItem2?: boolean; showItem3?: boolean; showItem4?: boolean; showItem5?: boolean; showItem6?: boolean;
  /** Figma "Viewport" – omit to follow the element's width */
  viewport?: FooterViewport;
  items?: OdsFooterLink[];
}

const defaultItems: OdsFooterLink[] = Array.from({ length: 6 }, () => ({ label: 'Menu Item Label' }));

export function OdsFooterMinimal({
  copyrightText = '© Deutsche Telekom AG', showItem1 = true, showItem2 = true, showItem3 = true, showItem4 = true, showItem5 = true, showItem6 = true,
  viewport, items = defaultItems, className, ...rest
}: OdsFooterMinimalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const auto = useBreakpoint(ref, !viewport);
  const bp = viewport ? bpOfViewport(viewport) : auto;
  const vp = viewport ?? viewportOf(bp);
  const show = [showItem1, showItem2, showItem3, showItem4, showItem5, showItem6];
  return (
    <div ref={ref} data-ods-scheme="black" data-ods-breakpoint={bp} className={['ods-footer-minimal', `ods-footer-minimal--${vp}`, className].filter(Boolean).join(' ')} {...rest}>
      <div className="ods-footer-minimal__container">
        <p className="ods-footer-minimal__copyright">{copyrightText}</p>
        <ul className="ods-footer-minimal__list">
          {items.map((it, i) => (i >= 6 || show[i]) && (
            <li key={i}><OdsFooterMenuItem label={it.label} href={it.href} disabled={it.disabled} viewport={vp === 'small' ? 'small' : 'medium-xx-large'} customWidth={vp === 'small' ? 'fill' : 'hug'} /></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
