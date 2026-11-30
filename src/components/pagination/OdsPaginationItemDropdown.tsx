import type { ReactNode } from 'react';
import { PaginationPill } from './PaginationPill';
import type { OdsPaginationFlyoutOption } from './OdsPaginationItemFlyout';

/**
 * @sub [Sub] ODS Pagination Item Dropdown – Figma 27269:61776
 * "1 of 100" / "1-10 of 100" trigger that opens the page flyout.
 */
export interface OdsPaginationItemDropdownProps {
  /** Figma "Page Start" */
  pageStart?: ReactNode;
  /** Figma "Page End" (Page Range only) */
  pageEnd?: ReactNode;
  /** Figma "Page Total" */
  pageTotal?: ReactNode;
  /** Figma "Variant" */
  variant?: 'single-page' | 'page-range';
  /** Figma "Expanded" (controlled) */
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Flyout options; defaults to pages 1–10 */
  options?: OdsPaginationFlyoutOption[];
  onSelect?: (index: number) => void;
  className?: string;
}

export function OdsPaginationItemDropdown({ pageStart = '1', pageEnd = '10', pageTotal = '100', variant = 'single-page', options, onSelect, className, ...rest }: OdsPaginationItemDropdownProps) {
  const opts = options ?? Array.from({ length: 10 }, (_, i) => ({ label: String(i + 1), selected: String(i + 1) === String(pageStart) }));
  return (
    <PaginationPill className={['ods-pagination-item-dropdown', className].filter(Boolean).join(' ')} options={opts} onSelect={onSelect}
      ariaLabel={`Page ${pageStart}${variant === 'page-range' ? `–${pageEnd}` : ''} of ${pageTotal}, choose page`} {...rest}>
      <span className="ods-pagination-item-dropdown__count">
        <span>{pageStart}</span>
        {variant === 'page-range' && <><span>-</span><span>{pageEnd}</span></>}
        <span className="ods-pagination-pill__recessive">of</span>
        <span className="ods-pagination-pill__recessive">{pageTotal}</span>
      </span>
    </PaginationPill>
  );
}
