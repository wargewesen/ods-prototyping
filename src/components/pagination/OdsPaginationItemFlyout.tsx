import type { HTMLAttributes, ReactNode } from 'react';
import { OdsIcon } from '../../icons';
import './OdsPaginationItemFlyout.css';

export interface OdsPaginationFlyoutOption { label: ReactNode; selected?: boolean }

/**
 * @sub [Sub] ODS Pagination Item Flyout – Figma 21621:12049
 * Scrollable option list (renders the Figma-only "ODS Item List Number" rows).
 */
export interface OdsPaginationItemFlyoutProps extends Omit<HTMLAttributes<HTMLUListElement>, 'onSelect'> {
  /** Figma "Show Scrollbar" – scrolls when more than 5 rows */
  showScrollbar?: boolean;
  options?: OdsPaginationFlyoutOption[];
  onSelect?: (index: number) => void;
}

export function OdsPaginationItemFlyout({ showScrollbar = true, options = Array.from({ length: 10 }, (_, i) => ({ label: String(i + 1), selected: i === 0 })), onSelect, className, ...rest }: OdsPaginationItemFlyoutProps) {
  return (
    <ul role="listbox" className={['ods-pagination-item-flyout', showScrollbar && 'ods-pagination-item-flyout--scroll', className].filter(Boolean).join(' ')} {...rest}>
      {options.map((o, i) => (
        <li key={i} role="option" aria-selected={!!o.selected} tabIndex={-1} className={['ods-item-list-number', o.selected && 'ods-item-list-number--selected'].filter(Boolean).join(' ')}
          onClick={() => onSelect?.(i)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect?.(i); } else if (e.key === 'ArrowDown') { e.preventDefault(); (e.currentTarget.nextElementSibling as HTMLElement | null)?.focus(); } else if (e.key === 'ArrowUp') { e.preventDefault(); (e.currentTarget.previousElementSibling as HTMLElement | null)?.focus(); } }}
        >
          <span className="ods-item-list-number__label">{o.label}</span>
          <span className="ods-item-list-number__icon">{o.selected && <OdsIcon name="checkmark" />}</span>
        </li>
      ))}
    </ul>
  );
}
