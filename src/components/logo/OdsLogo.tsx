import type { AnchorHTMLAttributes } from 'react';
import logoSvg from './assets/logo.svg?raw';
import './OdsLogo.css';

const logoInner = logoSvg.replace(/<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');

/**
 * ODS Logo – Figma: "✅ Logo" › ODS Logo (4329:62896)
 * Brand logo link inside a 48px tappable area. Hover/pressed/focus are CSS states.
 */
export interface OdsLogoProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'type'> {
  /** Figma "Type" */
  type?: 'primary' | 'secondary';
  /** Accessible name of the logo link */
  label?: string;
}

export function OdsLogo({ type = 'primary', label = 'Home', href = '/', className, ...rest }: OdsLogoProps) {
  return (
    <a href={href} aria-label={label} className={['ods-logo', `ods-logo--${type}`, className].filter(Boolean).join(' ')} {...rest}>
      <svg className="ods-logo__mark" viewBox="0 0 32 38" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: logoInner }} />
    </a>
  );
}
