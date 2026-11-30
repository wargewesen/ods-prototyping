import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import './OdsGlobalHeader.css';

/** @sub [Sub] ODS Global Header Navigation Link – Figma 68546:13713 */
export interface OdsGlobalHeaderNavigationLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma "Link Text" */
  linkText?: ReactNode;
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Figma "Show Icon" */
  showIcon?: boolean;
  /** Figma "Active" – aria-current="page" */
  active?: boolean;
}

export function OdsGlobalHeaderNavigationLink({ linkText = 'Label', icon = 'external-link', showIcon = true, active = false, className, href = '#', ...rest }: OdsGlobalHeaderNavigationLinkProps) {
  return (
    <a href={href} aria-current={active ? 'page' : undefined} className={['ods-gh-nav-link', active && 'ods-gh-nav-link--active', className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-gh-nav-link__label">{linkText}</span>
      {showIcon && <OdsIcon name={icon} size="small" />}
    </a>
  );
}
