import { useEffect, useId, useRef, type MouseEventHandler, type ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import { OdsDivider } from '../divider';
import { OdsBadgeNumber } from '../badge';
import { useSideNav } from './context';
import { useControlled } from '../pagination/useControlled';
import './OdsSideNavigationItem.css';

/**
 * @sub [Sub] ODS Side Navigation Item – Figma 108163:8529
 * Top-level entry. A link (`href`) or, with `parent`, a disclosure button that reveals OdsSideNavigationSubitem children
 * inline (NavExpanded) or in a flyout (collapsed nav).
 */
export interface OdsSideNavigationItemProps {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Figma "Show Icon" */
  showIcon?: boolean;
  /** Figma "Show Badge" – OdsBadgeNumber dot */
  showBadge?: boolean;
  /** Figma "Right Icon" – disclosure icon of parent items when collapsed (default collapse-down/up) */
  rightIcon?: OdsIconName;
  /** Figma "NavExpanded" – defaults to the surrounding OdsSideNavigation state */
  navExpanded?: boolean;
  /** Figma "Parent" – has subitems (pass them as children) */
  parent?: boolean;
  /** Figma "Expanded" (controlled, parent only) */
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Figma "Active" – current page (or, for parents, contains the current page) */
  active?: boolean;
  /** Figma "Locked" */
  locked?: boolean;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  /** OdsSideNavigationSubitem elements */
  children?: ReactNode;
  className?: string;
}

export function OdsSideNavigationItem({
  label = 'Label', icon = 'home', showIcon = true, showBadge = false, rightIcon, navExpanded, parent = false,
  expanded, defaultExpanded = false, onExpandedChange, active = false, locked = false, href, onClick, children, className,
}: OdsSideNavigationItemProps) {
  const ctx = useSideNav();
  const nav = navExpanded ?? ctx.navExpanded;
  const [open, setOpen] = useControlled(expanded, defaultExpanded, onExpandedChange);
  const id = useId();
  const ref = useRef<HTMLLIElement>(null);
  const isParent = parent || !!children;
  const flyoutOpen = isParent && !nav && open;
  useEffect(() => {
    if (!flyoutOpen) return;
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flyoutOpen]);

  const cls = ['ods-side-navigation-item', nav ? 'ods-side-navigation-item--nav-expanded' : 'ods-side-navigation-item--nav-collapsed',
    isParent && 'ods-side-navigation-item--parent', open && isParent && 'ods-side-navigation-item--expanded', active && 'ods-side-navigation-item--active',
    locked && 'ods-side-navigation-item--locked', className].filter(Boolean).join(' ');

  const body = (
    <>
      {/* Active leaf: 4×24 line; active parent that is closed: 4×4 selection dot */}
      {active && !isParent && <span className="ods-side-navigation-item__line" aria-hidden="true" />}
      {active && isParent && !open && <span className="ods-side-navigation-item__selection" aria-hidden="true" />}
      {showIcon && (
        <span className="ods-side-navigation-item__icon">
          <OdsIcon name={icon} />
          {!nav && locked && <OdsIcon name="lock" size="small" className="ods-side-navigation-item__icon-lock" />}
        </span>
      )}
      <span className={nav ? 'ods-side-navigation-item__label' : 'ods-side-navigation-item__label ods-side-navigation-item__label--hidden'}>{label}</span>
      {!nav && showBadge && <OdsBadgeNumber size="small" className="ods-side-navigation-item__badge--corner" aria-hidden="true" />}
      {nav && (showBadge || locked || isParent) && (
        <span className="ods-side-navigation-item__icons">
          {locked ? <OdsIcon name="lock" size="small" label="Locked" />
            : isParent ? <OdsIcon name={rightIcon ?? (open ? 'collapse-up' : 'collapse-down')} />
            : <OdsBadgeNumber size="small" role="img" aria-label="New" />}
        </span>
      )}
      {!nav && isParent && <span className="ods-side-navigation-item__parent-shape" aria-hidden="true" />}
    </>
  );

  return (
    <li ref={ref} className={cls}>
      {isParent ? (
        <button type="button" className="ods-side-navigation-item__row" aria-expanded={open} aria-controls={id} aria-disabled={locked || undefined}
          title={nav ? undefined : typeof label === 'string' ? label : undefined}
          onClick={(e) => { if (locked) return; setOpen(!open); onClick?.(e); }}>{body}</button>
      ) : (
        <a className="ods-side-navigation-item__row" href={locked ? undefined : href ?? '#'} aria-current={active ? 'page' : undefined} aria-disabled={locked || undefined}
          aria-label={nav ? undefined : typeof label === 'string' ? label : undefined} title={nav ? undefined : typeof label === 'string' ? label : undefined}
          onClick={(e) => { if (locked) { e.preventDefault(); return; } onClick?.(e); }}>{body}</a>
      )}
      {isParent && nav && open && <ul id={id} className="ods-side-navigation-item__list">{children}</ul>}
      {flyoutOpen && (
        <div id={id} className="ods-side-navigation-item__flyout">
          <div className="ods-side-navigation-item__flyout-title">
            <span className="ods-side-navigation-item__flyout-label">{label}</span>
            <OdsDivider />
          </div>
          <ul className="ods-side-navigation-item__list">{children}</ul>
        </div>
      )}
    </li>
  );
}
