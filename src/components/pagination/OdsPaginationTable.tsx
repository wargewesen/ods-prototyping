import type { HTMLAttributes } from 'react';
import { CompressedControls } from './OdsPaginationCompressed';
import { PaginationPill } from './PaginationPill';
import { useControlled } from './useControlled';
import './OdsPagination.css';

/**
 * ODS Pagination Table – Figma: "✅ Pagination" › ODS Pagination Table (21920:37577)
 * Figma-only "Items Per Page" dropdown on the start, compressed pagination on the end.
 */
export interface OdsPaginationTableProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Figma "Show Rows per Page" */
  showRowsPerPage?: boolean;
  pageCount?: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  rowsPerPageOptions?: number[];
  rowsPerPage?: number;
  defaultRowsPerPage?: number;
  onRowsPerPageChange?: (rows: number) => void;
  label?: string;
}

export function OdsPaginationTable({
  showRowsPerPage = true, pageCount = 10, page, defaultPage = 1, onPageChange,
  rowsPerPageOptions = [10, 20, 50, 100], rowsPerPage, defaultRowsPerPage, onRowsPerPageChange,
  label = 'Table pagination', className, ...rest
}: OdsPaginationTableProps) {
  const [current, setCurrent] = useControlled(page, defaultPage, onPageChange);
  const [rows, setRows] = useControlled(rowsPerPage, defaultRowsPerPage ?? rowsPerPageOptions[0], onRowsPerPageChange);
  const go = (p: number) => setCurrent(Math.min(pageCount, Math.max(1, p)));
  return (
    <nav aria-label={label} className={['ods-pagination-table', !showRowsPerPage && 'ods-pagination-table--end', className].filter(Boolean).join(' ')} {...rest}>
      {showRowsPerPage && (
        <PaginationPill chevron className="ods-pagination__items-per-page" ariaLabel={`${rows} rows per page`}
          options={rowsPerPageOptions.map((r) => ({ label: String(r), selected: r === rows }))} onSelect={(i) => setRows(rowsPerPageOptions[i])}>
          <span className="ods-pagination-pill__recessive ods-pagination__per-page"><span>{rows}</span><span>per page</span></span>
        </PaginationPill>
      )}
      <CompressedControls count={pageCount} current={current} go={go} />
    </nav>
  );
}
