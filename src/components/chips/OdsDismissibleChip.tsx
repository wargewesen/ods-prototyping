import type { HTMLAttributes, MouseEvent, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import chipPicture from './assets/chip-picture.png';
import './chips-shared.css';
import './OdsDismissibleChip.css';

/**
 * ODS Dismissible Chip – Figma: "✅ Chips" › ODS Dismissible Chip (13913:8438)
 * Only the close action is interactive (hover/pressed/focus states live on it).
 */
export interface OdsDismissibleChipProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Icon" (Variant=With Icon) */
  icon?: OdsIconName;
  /** Figma "Variant" */
  variant?: 'standard' | 'with-icon' | 'with-picture';
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Picture source for Variant=With Picture */
  pictureSrc?: string;
  pictureAlt?: string;
  /** Called when the close action is activated */
  onDismiss?: (e: MouseEvent<HTMLButtonElement>) => void;
  /** Accessible name of the close action */
  dismissLabel?: string;
}

export function OdsDismissibleChip({
  label = 'Chip', icon = 'happy-person', variant = 'with-icon', disabled = false, pictureSrc = chipPicture, pictureAlt = '',
  onDismiss, dismissLabel = 'Remove', className, children, ...rest
}: OdsDismissibleChipProps) {
  return (
    <span className={['ods-dismissible-chip', `ods-dismissible-chip--${variant}`, disabled && 'ods-dismissible-chip--disabled', className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-dismissible-chip__chip">
        {variant === 'with-icon' && <OdsIcon name={icon} size="small" />}
        {variant === 'with-picture' && <img className="ods-chip-picture" src={pictureSrc} alt={pictureAlt} />}
        <span className="ods-chip-label">{children ?? label}</span>
        <button type="button" className="ods-dismissible-chip__action" disabled={disabled} aria-label={dismissLabel} onClick={onDismiss}>
          <OdsIcon name="close" type="bold" size="small" />
        </button>
      </span>
    </span>
  );
}
