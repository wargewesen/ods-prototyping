import type { HTMLAttributes } from 'react';
import { OdsButton } from '../button';
import { OdsPaginationItemDropdown } from './OdsPaginationItemDropdown';
import { PaginationPill } from './PaginationPill';
import { useControlled } from './useControlled';
import './OdsPagination.css';

/**
 * ODS Pagination Compressed – Figma: "✅ Pagination" › ODS Pagination Compressed (21920:38818)
 * First/prev · "1 of N" dropdown · next/last, plus the optional Figma-only "Go to page" dropdown.
 */
export interface OdsPaginationCompressedProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Figma "Show Go to Page" */
  showGoToPage?: boolean;
  pageCount?: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  label?: string;
}

export function CompressedControls({ count, current, go }: { count: number; current: number; go: (p: number) => void }) {
  const pages = Array.from({ length: count }, (_, i) => ({ label: String(i + 1), selected: i + 1 === current }));
  return (
    <div className="ods-pagination__compressed">
      <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="left-extended" aria-label="First page" disabled={current <= 1} onClick={() => go(1)} />
      <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="left-condensed" aria-label="Previous page" disabled={current <= 1} onClick={() => go(current - 1)} />
      <OdsPaginationItemDropdown pageStart={String(current)} pageTotal={String(count)} options={pages} onSelect={(i) => go(i + 1)} />
      <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="right-condensed" aria-label="Next page" disabled={current >= count} onClick={() => go(current + 1)} />
      <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="right-extended" aria-label="Last page" disabled={current >= count} onClick={() => go(count)} />
    </div>
  );
}

export function OdsPaginationCompressed({ showGoToPage = false, pageCount = 100, page, defaultPage = 1, onPageChange, label = 'Pagination', className, ...rest }: OdsPaginationCompressedProps) {
  const [current, setCurrent] = useControlled(page, defaultPage, onPageChange);
  const go = (p: number) => setCurrent(Math.min(pageCount, Math.max(1, p)));
  return (
    <nav aria-label={label} className={['ods-pagination-compressed', showGoToPage && 'ods-pagination-compressed--go-to-page', className].filter(Boolean).join(' ')} {...rest}>
      <CompressedControls count={pageCount} current={current} go={go} />
      {showGoToPage && (
        <PaginationPill chevron className="ods-pagination__go-to-page" options={Array.from({ length: pageCount }, (_, i) => ({ label: String(i + 1), selected: i + 1 === current }))} onSelect={(i) => go(i + 1)}>
          <span className="ods-pagination-pill__recessive">Go to page</span>
        </PaginationPill>
      )}
    </nav>
  );
}
