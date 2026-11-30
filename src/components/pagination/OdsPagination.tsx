import type { HTMLAttributes } from 'react';
import { OdsButton } from '../button';
import { OdsPageNumber } from './OdsPageNumber';
import { useControlled } from './useControlled';
import './OdsPagination.css';

/** Page list with a "…" gap, 7 slots max (Figma "Total Pages=7+": 1 2 3 4 5 … 10). */
export function paginationSlots(page: number, count: number): (number | 'dots')[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, 'dots', count];
  if (page >= count - 3) return [1, 'dots', count - 4, count - 3, count - 2, count - 1, count];
  return [1, 'dots', page - 1, page, page + 1, 'dots', count];
}

/**
 * ODS Pagination – Figma: "✅ Pagination" › ODS Pagination (15761:3754)
 * Prev/next ghost icon buttons around page buttons; the current page has aria-current="page".
 */
export interface OdsPaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Figma "Total Pages" – used when `pageCount` is not given ("7+" → 10 pages) */
  totalPages?: '2' | '3' | '4' | '5' | '6' | '7+';
  /** Real number of pages (overrides `totalPages`) */
  pageCount?: number;
  /** Current page, 1-based (controlled) */
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /** Accessible name of the nav landmark */
  label?: string;
}

export function OdsPagination({ totalPages = '2', pageCount, page, defaultPage = 1, onPageChange, label = 'Pagination', className, ...rest }: OdsPaginationProps) {
  const count = pageCount ?? (totalPages === '7+' ? 10 : Number(totalPages));
  const [current, setCurrent] = useControlled(page, defaultPage, onPageChange);
  const go = (p: number) => setCurrent(Math.min(count, Math.max(1, p)));
  return (
    <nav aria-label={label} className={['ods-pagination', className].filter(Boolean).join(' ')} {...rest}>
      <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="left-condensed" aria-label="Previous page" disabled={current <= 1} onClick={() => go(current - 1)} />
      <ul className="ods-pagination__list">
        {paginationSlots(current, count).map((s, i) => (
          <li key={s === 'dots' ? `d${i}` : s}>
            {s === 'dots' ? <OdsPageNumber dots /> : <OdsPageNumber label={s} selected={s === current} aria-label={`Page ${s}`} onClick={() => go(s)} />}
          </li>
        ))}
      </ul>
      <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="right-condensed" aria-label="Next page" disabled={current >= count} onClick={() => go(current + 1)} />
    </nav>
  );
}
