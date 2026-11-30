import { useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import { OdsLoadingSpinner } from '../loading-spinner';
import chipPicture from './assets/chip-picture.png';
import './chips-shared.css';
import './OdsToggleChip.css';

/**
 * ODS Toggle Chip – Figma: "✅ Chips" › ODS Toggle Chip (92233:17962)
 * A toggle button (aria-pressed). `selected` is controlled or uncontrolled (`defaultSelected`).
 */
export interface OdsToggleChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Figma "Show Icon" */
  showIcon?: boolean;
  /** Figma "Selected" */
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  /** Figma "Loading" */
  loading?: boolean;
  /** Figma "Show Image" – replaces the icon with a round picture */
  showImage?: boolean;
  /** Picture source for Show Image=True */
  imageSrc?: string;
  /** Figma "Disabled" */
  disabled?: boolean;
  children?: ReactNode;
}

export function OdsToggleChip({
  label = 'Chip', icon = 'add', showIcon = true, selected, defaultSelected = false, onSelectedChange, loading = false,
  showImage = false, imageSrc = chipPicture, disabled = false, className, children, onClick, ...rest
}: OdsToggleChipProps) {
  const [inner, setInner] = useState(defaultSelected);
  const isSelected = selected ?? inner;
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={isSelected}
      aria-busy={loading || undefined}
      className={['ods-toggle-chip', isSelected && 'ods-toggle-chip--selected', showImage && 'ods-toggle-chip--image', loading && 'ods-toggle-chip--loading', className].filter(Boolean).join(' ')}
      onClick={(e) => { onClick?.(e); if (e.defaultPrevented || loading) return; if (selected === undefined) setInner(!isSelected); onSelectedChange?.(!isSelected); }}
      {...rest}
    >
      <span className="ods-toggle-chip__chip">
        {showImage ? <img className="ods-chip-picture" src={imageSrc} alt="" /> : showIcon && <OdsIcon name={icon} size="small" className="ods-toggle-chip__fade" />}
        <span className="ods-chip-label ods-toggle-chip__fade">{children ?? label}</span>
        {isSelected && <OdsIcon name="checkmark" type="bold" size="small" className="ods-toggle-chip__fade" />}
        {loading && <OdsLoadingSpinner size="x-small" variant="standard" className="ods-toggle-chip__spinner" />}
      </span>
    </button>
  );
}
