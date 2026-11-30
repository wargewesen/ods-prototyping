import { useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { OdsIcon } from '../../icons';
import './chips-shared.css';
import './OdsFilterChip.css';

/**
 * ODS Filter Chip – Figma: "✅ Chips" › ODS Filter Chip (4726:61846)
 * Dropdown trigger chip. `expanded` is controlled or uncontrolled (`defaultExpanded`).
 * Pass the dropdown content (e.g. OdsFilterChipDropdownItem list) as `children`; it shows while expanded.
 */
export interface OdsFilterChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Expanded" */
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Figma "Selected" – a filter value is applied */
  selected?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Dropdown content shown while expanded */
  children?: ReactNode;
}

export function OdsFilterChip({
  label = 'Filter', expanded, defaultExpanded = false, onExpandedChange, selected = false, disabled = false,
  className, children, onClick, ...rest
}: OdsFilterChipProps) {
  const [inner, setInner] = useState(defaultExpanded);
  const isExpanded = expanded ?? inner;
  return (
    <span className={['ods-filter-chip', className].filter(Boolean).join(' ')}>
      <button
        type="button"
        disabled={disabled}
        aria-expanded={isExpanded}
        aria-haspopup="listbox"
        className={['ods-filter-chip__trigger', selected && 'ods-filter-chip__trigger--selected'].filter(Boolean).join(' ')}
        onClick={(e) => { onClick?.(e); if (e.defaultPrevented) return; const next = !isExpanded; if (expanded === undefined) setInner(next); onExpandedChange?.(next); }}
        {...rest}
      >
        <span className="ods-filter-chip__chip">
          <span className="ods-chip-label">{label}</span>
          <OdsIcon name={isExpanded ? 'collapse-up' : 'collapse-down'} />
        </span>
      </button>
      {isExpanded && children != null && <span className="ods-filter-chip__list" role="listbox">{children}</span>}
    </span>
  );
}
