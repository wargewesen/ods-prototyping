import type { HTMLAttributes, KeyboardEvent } from 'react';
import { OdsLoadingSpinner } from '../loading-spinner';
import './OdsFlyoutListContainer.css';

/** Figma props shared by [Sub] ODS Flyout List Container Large / Small */
export interface OdsFlyoutListContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Items" – number of visible items; `scroll` caps the height at 5 items and scrolls */
  items?: '2' | '3' | '4' | '5' | 'scroll';
  /** Figma "Loading" – shows a loading spinner instead of the items */
  loading?: boolean;
  /** Accessible label of the loading spinner */
  loadingLabel?: string;
}

/** Arrow-key navigation between the enabled menu items of a list */
export function onOdsMenuKeyDown(e: KeyboardEvent<HTMLElement>) {
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
  const items = [...e.currentTarget.querySelectorAll<HTMLElement>('[role^="menuitem"]:not([aria-disabled="true"])')];
  if (!items.length) return;
  e.preventDefault();
  const i = items.indexOf(document.activeElement as HTMLElement);
  const next = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
  items[next].focus();
}

/** @internal */
export function OdsFlyoutListContainerBase({ size, items, loading = false, loadingLabel = 'Loading', className, children, onKeyDown, ...rest }: OdsFlyoutListContainerProps & { size: 'large' | 'small' }) {
  return (
    <div
      role="menu"
      aria-busy={loading || undefined}
      className={['ods-flyout-list-container', `ods-flyout-list-container--${size}`, items === 'scroll' && 'ods-flyout-list-container--scroll', className].filter(Boolean).join(' ')}
      onKeyDown={(e) => { onKeyDown?.(e); onOdsMenuKeyDown(e); }}
      {...rest}
    >
      <div className="ods-flyout-list-container__list">
        {loading ? <OdsLoadingSpinner size="large" labelAlignment="none" aria-label={loadingLabel} /> : children}
      </div>
    </div>
  );
}

/** @sub ODS Flyout List Container Large – Figma: "✅ Flyout Menu" › [Sub] ODS Flyout List Container Large (47943:9880) */
export function OdsFlyoutListContainerLarge(props: OdsFlyoutListContainerProps) {
  return <OdsFlyoutListContainerBase size="large" {...props} />;
}

/** @sub ODS Flyout List Container Small – Figma: "✅ Flyout Menu" › [Sub] ODS Flyout List Container Small (47943:9923) */
export function OdsFlyoutListContainerSmall(props: OdsFlyoutListContainerProps) {
  return <OdsFlyoutListContainerBase size="small" {...props} />;
}
