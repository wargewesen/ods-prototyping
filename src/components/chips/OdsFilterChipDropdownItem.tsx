import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import './chips-shared.css';
import './OdsFilterChipDropdownItem.css';

/**
 * @sub [Sub] ODS Filter Chip Dropdown Item – Figma: "✅ Chips" (18639:41516)
 * One option in the OdsFilterChip dropdown (role="option").
 */
export interface OdsFilterChipDropdownItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Figma "Show Left Icon" */
  showLeftIcon?: boolean;
  /** Figma "Icon Before" */
  iconBefore?: OdsIconName;
  /** Figma "Label Text" */
  labelText?: ReactNode;
  /** Figma "Selected" */
  selected?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
  children?: ReactNode;
}

export function OdsFilterChipDropdownItem({
  showLeftIcon = false, iconBefore = 'history', labelText = 'Option', selected = false, disabled = false, className, children, ...rest
}: OdsFilterChipDropdownItemProps) {
  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      disabled={disabled}
      className={['ods-filter-chip-dropdown-item', selected && 'ods-filter-chip-dropdown-item--selected', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-filter-chip-dropdown-item__content">
        {showLeftIcon && <OdsIcon name={iconBefore} className="ods-filter-chip-dropdown-item__icon" />}
        <span className="ods-chip-label">{children ?? labelText}</span>
      </span>
      <span className="ods-filter-chip-dropdown-item__check">
        {selected && <OdsIcon name="checkmark" type="bold" className="ods-filter-chip-dropdown-item__icon" />}
      </span>
    </button>
  );
}
