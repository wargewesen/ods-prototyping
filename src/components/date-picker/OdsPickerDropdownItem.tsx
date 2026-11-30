import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { OdsIcon } from '../../icons';
import './OdsPickerDropdownItem.css';

/**
 * @sub [Sub] ODS Picker Dropdown Item – Figma: "✅ Date Picker" › 52939:12978
 * Row of the month/year (and time) lists: label + checkmark when selected. Rendered as `role="option"` button.
 */
export interface OdsPickerDropdownItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Selected" */
  selected?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
}

export function OdsPickerDropdownItem({ label = 'Option', selected = false, disabled = false, className, type = 'button', ...rest }: OdsPickerDropdownItemProps) {
  return (
    <button
      type={type}
      role="option"
      aria-selected={selected}
      disabled={disabled}
      className={['ods-picker-dropdown-item', selected && 'ods-picker-dropdown-item--selected', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-picker-dropdown-item__label">{label}</span>
      <span className="ods-picker-dropdown-item__icon">{selected ? <OdsIcon name="checkmark" type="bold" /> : null}</span>
    </button>
  );
}
