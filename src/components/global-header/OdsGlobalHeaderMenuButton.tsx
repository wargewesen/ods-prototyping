import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import { OdsBadgeNumber } from '../badge';
import './OdsGlobalHeader.css';

/** @sub [Sub] ODS Global Header Menu Button – Figma 68546:13430. Icon + label tool button (search, cart, profile, menu). */
export interface OdsGlobalHeaderMenuButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Figma "Show Badge" */
  showBadge?: boolean;
  /** Figma "Badge" – custom badge element (default: OdsBadgeNumber) */
  badge?: ReactNode;
  /** Figma "Show Label" */
  showLabel?: boolean;
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Size": Large = icon and label side by side, Small = stacked */
  size?: 'large' | 'small';
  /** Figma "Selected" – shows the selection line */
  selected?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
}

export function OdsGlobalHeaderMenuButton({ icon = 'search', showBadge = true, badge, showLabel = true, label = 'Label', size = 'large', selected = false, disabled = false, className, 'aria-label': ariaLabel, ...rest }: OdsGlobalHeaderMenuButtonProps) {
  return (
    <button type="button" disabled={disabled} aria-label={ariaLabel ?? (!showLabel && typeof label === 'string' ? label : undefined)}
      className={['ods-gh-menu-button', `ods-gh-menu-button--${size}`, selected && 'ods-gh-menu-button--selected', className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-gh-menu-button__content">
        <span className="ods-gh-menu-button__icon">
          <OdsIcon name={icon} />
          {showBadge && <span className="ods-gh-menu-button__badge">{badge ?? <OdsBadgeNumber size="standard" />}</span>}
        </span>
        {showLabel && <span className="ods-gh-menu-button__label">{label}</span>}
      </span>
      <span className="ods-gh-menu-button__line" aria-hidden="true" />
    </button>
  );
}
