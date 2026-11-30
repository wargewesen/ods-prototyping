import { useEffect, useId, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import './OdsBreadcrumb.css';

export interface OdsBreadcrumbLink {
  label: ReactNode;
  href?: string;
  onClick?: () => void;
}

/**
 * ODS Breadcrumb – Figma: "✅ Breadcrumb" › ODS Breadcrumb (74807:18896)
 * nav > ol trail. The Figma-only parts (Item, Separator, Overflow Item, Menu List, Menu Item)
 * are rendered internally.
 */
export interface OdsBreadcrumbProps extends HTMLAttributes<HTMLElement> {
  /** Figma "Items": Current Page Only collapses every ancestor into the overflow menu */
  items?: 'current-page-only' | 'up-to-4';
  /** Figma "Show Overflow" */
  showOverflow?: boolean;
  /** Figma "Show Page 2" */
  showPage2?: boolean;
  /** Figma "Show Page 3" */
  showPage3?: boolean;
  /** Visible ancestor pages (up to 3 in Figma) */
  links?: OdsBreadcrumbLink[];
  /** Ancestor pages that live in the overflow ("…") menu */
  overflowLinks?: OdsBreadcrumbLink[];
  /** The current page (last item, aria-current="page") */
  currentPage?: ReactNode;
  /** Accessible name of the nav landmark */
  label?: string;
}

const defaultLinks: OdsBreadcrumbLink[] = [{ label: 'Page', href: '#' }, { label: 'Page', href: '#' }, { label: 'Page', href: '#' }];
const defaultOverflow: OdsBreadcrumbLink[] = [{ label: 'Page', href: '#' }, { label: 'Page', href: '#' }];

function Separator() {
  return <span className="ods-breadcrumb__separator" aria-hidden="true">·</span>;
}

function Overflow({ links }: { links: OdsBreadcrumbLink[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);
  return (
    <li className="ods-breadcrumb__list-item ods-breadcrumb__overflow" ref={ref}>
      <button type="button" className="ods-breadcrumb__overflow-button" aria-label="Show more pages" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span aria-hidden="true">·</span><span aria-hidden="true">·</span><span aria-hidden="true">·</span>
      </button>
      {open && (
        <ul id={id} className="ods-breadcrumb__menu">
          {links.map((l, i) => (
            <li key={i}>
              <a className="ods-breadcrumb__menu-item" href={l.href} onClick={l.onClick}>{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function OdsBreadcrumb({
  items = 'current-page-only',
  showOverflow = true,
  showPage2 = true,
  showPage3 = true,
  links = defaultLinks,
  overflowLinks = defaultOverflow,
  currentPage = 'Current',
  label = 'Breadcrumb',
  className,
  ...rest
}: OdsBreadcrumbProps) {
  const visible = items === 'up-to-4' ? links.slice(0, 3).filter((_, i) => i === 0 || (i === 1 ? showPage2 : showPage3)) : [];
  const overflow = items === 'up-to-4' ? overflowLinks : [...overflowLinks, ...links];
  const hasOverflow = (items === 'current-page-only' || showOverflow) && overflow.length > 0;
  return (
    <nav aria-label={label} className={['ods-breadcrumb', `ods-breadcrumb--${items}`, className].filter(Boolean).join(' ')} {...rest}>
      <ol className="ods-breadcrumb__list">
        {hasOverflow && <Overflow links={overflow} />}
        {visible.map((l, i) => (
          <li key={i} className="ods-breadcrumb__list-item">
            <a className="ods-breadcrumb__item" href={l.href} onClick={l.onClick}>{l.label}</a>
            <Separator />
          </li>
        ))}
        <li className="ods-breadcrumb__list-item ods-breadcrumb__list-item--current">
          <span className="ods-breadcrumb__item ods-breadcrumb__item--selected" aria-current="page">{currentPage}</span>
        </li>
      </ol>
    </nav>
  );
}
