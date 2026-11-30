import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import './OdsLink.css';

/**
 * ODS Link – Figma: "✅ Link" › ODS Link (31288:7624)
 * Standalone link with a 48px tappable area. Hover/pressed/visited/focus are CSS states.
 */
export interface OdsLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'type' | 'children'> {
  /** Figma "Show Left Icon" */
  showLeftIcon?: boolean;
  /** Figma "Show Right Icon" */
  showRightIcon?: boolean;
  /** Figma "Right Icon" */
  rightIcon?: OdsIconName;
  /** Figma "Left Icon" */
  leftIcon?: OdsIconName;
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Type" */
  type?: 'primary' | 'secondary';
  /** Figma "Alignment" */
  alignment?: 'left' | 'right' | 'centered';
  /** Figma "Disabled" – renders without href and with aria-disabled */
  disabled?: boolean;
  children?: ReactNode;
}

export function OdsLink({
  showLeftIcon = false, showRightIcon = false, rightIcon = 'navigation-right', leftIcon = 'navigation-left',
  label = 'Link', type = 'primary', alignment = 'left', disabled = false, href, className, children, ...rest
}: OdsLinkProps) {
  return (
    <a
      href={disabled ? undefined : href}
      aria-disabled={disabled || undefined}
      className={['ods-link', `ods-link--${type}`, `ods-link--${alignment}`, disabled && 'ods-link--disabled', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-link__container">
        {showLeftIcon && <OdsIcon name={leftIcon} size="small" />}
        <span className="ods-link__content">
          <span className="ods-link__label">{children ?? label}</span>
          <span className="ods-link__line-container" aria-hidden="true"><span className="ods-link__line" /></span>
        </span>
        {showRightIcon && <OdsIcon name={rightIcon} size="small" />}
      </span>
    </a>
  );
}
