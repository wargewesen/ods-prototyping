import type { AnchorHTMLAttributes, ReactNode } from 'react';
import './OdsFooter.css';

/** @sub [Sub] ODS Footer Menu Item – Figma 45762:2451 */
export interface OdsFooterMenuItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Viewport" – Small uses Body S */
  viewport?: 'medium-xx-large' | 'small';
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Custom Width" */
  customWidth?: 'hug' | 'fill';
}

export function OdsFooterMenuItem({ label = 'Menu Item Label', viewport = 'medium-xx-large', disabled = false, customWidth = 'hug', className, href = '#', children, ...rest }: OdsFooterMenuItemProps) {
  return (
    <a href={disabled ? undefined : href} aria-disabled={disabled || undefined}
      className={['ods-footer-menu-item', `ods-footer-menu-item--${viewport}`, `ods-footer-menu-item--${customWidth}`, disabled && 'ods-footer-menu-item--disabled', className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-footer-menu-item__label">{children ?? label}</span>
    </a>
  );
}
