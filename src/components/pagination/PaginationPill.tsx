import { useEffect, useId, useRef, type ReactNode } from 'react';
import { OdsIcon } from '../../icons';
import { OdsPaginationItemFlyout, type OdsPaginationFlyoutOption } from './OdsPaginationItemFlyout';
import { useControlled } from './useControlled';
import './PaginationPill.css';

/**
 * Internal pill trigger + flyout shared by [Sub] ODS Pagination Item Dropdown and the
 * Figma-only "Items Per Page" / "Go To Page" parts.
 */
export interface PaginationPillProps {
  children: ReactNode;
  options: OdsPaginationFlyoutOption[];
  onSelect?: (index: number) => void;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  disabled?: boolean;
  /** Show the collapse chevron (Items Per Page / Go To Page) */
  chevron?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function PaginationPill({ children, options, onSelect, expanded, defaultExpanded = false, onExpandedChange, disabled = false, chevron = false, className, ariaLabel }: PaginationPillProps) {
  const [open, setOpen] = useControlled(expanded, defaultExpanded, onExpandedChange);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    (ref.current?.querySelector('[aria-selected="true"]') as HTMLElement | null)?.focus();
    return () => document.removeEventListener('mousedown', onDoc);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  const isOpen = open && !disabled;
  return (
    <div ref={ref} className={['ods-pagination-pill', isOpen && 'ods-pagination-pill--expanded', className].filter(Boolean).join(' ')}
      onKeyDown={(e) => { if (e.key === 'Escape' && isOpen) { setOpen(false); (ref.current?.querySelector('button') as HTMLButtonElement | null)?.focus(); } }}>
      <button type="button" className="ods-pagination-pill__trigger" disabled={disabled} aria-haspopup="listbox" aria-expanded={isOpen} aria-controls={id} aria-label={ariaLabel} onClick={() => setOpen(!open)}>
        <span className="ods-pagination-pill__content">
          {children}
          {chevron && <OdsIcon name={isOpen ? 'collapse-up' : 'collapse-down'} size="small" className="ods-pagination-pill__chevron" />}
        </span>
      </button>
      {isOpen && (
        <OdsPaginationItemFlyout id={id} className="ods-pagination-pill__flyout" options={options}
          onSelect={(i) => { onSelect?.(i); setOpen(false); (ref.current?.querySelector('button') as HTMLButtonElement | null)?.focus(); }} />
      )}
    </div>
  );
}
