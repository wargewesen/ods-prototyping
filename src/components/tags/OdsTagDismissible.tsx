import type { HTMLAttributes, MouseEvent, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import './OdsTagDismissible.css';

/**
 * ODS Tag Dismissible – Figma: "✅ Tags" › ODS Tag Dismissible (52942:2151)
 * Only the close button is interactive (hover/pressed/focus live on it). 48px tappable area.
 */
export interface OdsTagDismissibleProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Show Icon" */
  showIcon?: boolean;
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Figma "Type" */
  type?: 'basic' | 'subtle' | 'strong';
  /** Figma "Disabled" */
  disabled?: boolean;
  onDismiss?: (e: MouseEvent<HTMLButtonElement>) => void;
  /** Accessible name of the close button */
  dismissLabel?: string;
}

export function OdsTagDismissible({
  label = 'Label', showIcon = true, icon = 'checkmark', type = 'basic', disabled = false, onDismiss, dismissLabel = 'Remove',
  className, children, ...rest
}: OdsTagDismissibleProps) {
  return (
    <span className={['ods-tag-dismissible', `ods-tag-dismissible--${type}`, disabled && 'ods-tag-dismissible--disabled', className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-tag-dismissible__tag">
        {showIcon && <OdsIcon name={icon} size="small" />}
        <span className="ods-tag-dismissible__label">{children ?? label}</span>
        <button type="button" className="ods-tag-dismissible__close" disabled={disabled} aria-label={dismissLabel} onClick={onDismiss}>
          <OdsIcon name="close" size="small" />
        </button>
      </span>
    </span>
  );
}
