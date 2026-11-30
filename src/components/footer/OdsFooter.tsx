import { useRef, type HTMLAttributes, type ReactNode } from 'react';
import type { OdsIconName } from '../../icons';
import { OdsButton } from '../button';
import { OdsLogo } from '../logo';
import { OdsExtendedNav } from './OdsExtendedNav';
import { OdsFooterMinimal } from './OdsFooterMinimal';
import { useBreakpoint, viewportOf, bpOfViewport, type FooterViewport } from './useBreakpoint';
import type { OdsFooterCategory, OdsFooterLink } from './types';
import './OdsFooter.css';

export interface OdsFooterSocial { icon: OdsIconName; label: string; href?: string; onClick?: () => void }

/**
 * ODS Footer – Figma: "✅ Footer" › ODS Footer (45762:2242)
 * Standard = logo + minimal bar; Extended = category navigation + logo + minimal bar; Minimal = bar only.
 * Logo and minimal bar use the black scheme (data-ods-scheme), the extended nav the white scheme.
 */
export interface OdsFooterProps extends HTMLAttributes<HTMLElement> {
  /** Figma "Variant" */
  variant?: 'standard' | 'extended' | 'minimal';
  /** Figma "Viewport" – omit to follow the footer's own width (sets data-ods-breakpoint) */
  viewport?: FooterViewport;
  /** Extended nav categories */
  categories?: OdsFooterCategory[];
  /** Minimal bar links */
  menuItems?: OdsFooterLink[];
  copyrightText?: ReactNode;
  /** Figma-only "ODS Footer Logo" › Variant */
  logoVariant?: 'simple' | 'with-social-icons' | 'with-slot';
  /** Figma-only "ODS Footer Logo" › Show Socials Label */
  showSocialsLabel?: boolean;
  /** Figma-only "ODS Footer Logo" › Social Label */
  socialLabel?: ReactNode;
  socials?: OdsFooterSocial[];
  /** Figma-only "ODS Footer Logo" › Content Slot (logoVariant="with-slot") */
  contentSlot?: ReactNode;
  logoHref?: string;
}

const defaultSocials: OdsFooterSocial[] = Array.from({ length: 4 }, (_, i) => ({ icon: 'happy-person', label: `Social ${i + 1}`, href: '#' }));

export function OdsFooter({
  variant = 'standard', viewport, categories, menuItems, copyrightText, logoVariant = 'simple', showSocialsLabel = true,
  socialLabel = 'Social Icons Label', socials = defaultSocials, contentSlot, logoHref = '/', className, ...rest
}: OdsFooterProps) {
  const ref = useRef<HTMLElement>(null);
  const auto = useBreakpoint(ref, !viewport);
  const bp = viewport ? bpOfViewport(viewport) : auto;
  const vp = viewport ?? viewportOf(bp);
  return (
    <footer ref={ref} data-ods-breakpoint={bp} className={['ods-footer', `ods-footer--${variant}`, `ods-footer--${vp}`, className].filter(Boolean).join(' ')} {...rest}>
      {variant === 'extended' && <OdsExtendedNav viewport={vp} categoryItems={categories} />}
      {variant !== 'minimal' && (
        <div data-ods-scheme="black" className={['ods-footer-logo', `ods-footer-logo--${logoVariant}`].join(' ')}>
          <div className="ods-footer-logo__container">
            <div className="ods-footer-logo__logo"><OdsLogo type="secondary" href={logoHref} /></div>
            {logoVariant === 'with-social-icons' && (
              <div className="ods-footer-logo__social">
                {showSocialsLabel && <span className="ods-footer-logo__social-label">{socialLabel}</span>}
                <ul className="ods-footer-logo__social-icons">
                  {socials.map((s, i) => <li key={i}><OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon={s.icon} aria-label={s.label} onClick={s.onClick} /></li>)}
                </ul>
              </div>
            )}
            {logoVariant === 'with-slot' && <div className="ods-footer-logo__slot">{contentSlot}</div>}
          </div>
        </div>
      )}
      <OdsFooterMinimal viewport={vp} items={menuItems} copyrightText={copyrightText} />
    </footer>
  );
}
