import type { HTMLAttributes, ReactNode } from 'react';
import { OdsButton } from '../button';
import { OdsDivider } from '../divider';
import { SideNavContext } from './context';
import { useControlled } from '../pagination/useControlled';
import './OdsSideNavigation.css';

/**
 * ODS Side Navigation – Figma: "✅ Side Navigation" › ODS Side Navigation (108163:8403)
 * Collapsible <nav>. Put OdsSideNavigationItem elements in `children`.
 * Controlled (`expanded` + `onExpandedChange`) or uncontrolled (`defaultExpanded`).
 */
export interface OdsSideNavigationProps extends HTMLAttributes<HTMLElement> {
  /** Figma "Expanded" (controlled) */
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Figma "Show Bottom Bar" */
  showBottomBar?: boolean;
  /** Figma "Scrollable" – shows the top/bottom dividers and scrolls the item list */
  scrollable?: boolean;
  /** Figma "Show Action Slot" (expanded only) */
  showActionSlot?: boolean;
  /** Figma "Show Left Slot" */
  showLeftSlot?: boolean;
  /** Figma "Show Header Slot" */
  showHeaderSlot?: boolean;
  /** Figma "Header Slot" – e.g. <OdsLogo /> */
  headerSlot?: ReactNode;
  /** Figma "Bottom Left Slot" – e.g. <OdsAvatar /> */
  bottomLeftSlot?: ReactNode;
  /** Figma "Bottom Action Slot" – e.g. <OdsButton variant="outline" size="small" /> */
  bottomActionSlot?: ReactNode;
  /** Navigation items */
  children?: ReactNode;
  /** Accessible name of the nav landmark */
  label?: string;
}

export function OdsSideNavigation({
  expanded, defaultExpanded = true, onExpandedChange,
  showBottomBar = true, scrollable = false, showActionSlot = true, showLeftSlot = true, showHeaderSlot = false,
  headerSlot, bottomLeftSlot, bottomActionSlot, children, label = 'Side navigation', className, ...rest
}: OdsSideNavigationProps) {
  const [open, setOpen] = useControlled(expanded, defaultExpanded, onExpandedChange);
  return (
    <SideNavContext.Provider value={{ navExpanded: open }}>
      <nav aria-label={label} className={['ods-side-navigation', open ? 'ods-side-navigation--expanded' : 'ods-side-navigation--collapsed', scrollable && 'ods-side-navigation--scrollable', className].filter(Boolean).join(' ')} {...rest}>
        <div className="ods-side-navigation__top-bar">
          {showHeaderSlot && open && <div className="ods-side-navigation__header-slot">{headerSlot}</div>}
          <OdsButton variant="ghost" size="large" buttonType="icon-only" buttonIcon={open ? 'navigation-left' : 'menu'}
            aria-label={open ? 'Collapse navigation' : 'Expand navigation'} aria-expanded={open} onClick={() => setOpen(!open)} />
        </div>
        {scrollable && <OdsDivider />}
        <div className="ods-side-navigation__scroll">
          <ul className="ods-side-navigation__list">{children}</ul>
        </div>
        {scrollable && <OdsDivider />}
        {showBottomBar && (
          <div className="ods-side-navigation__bottom-bar">
            {showLeftSlot && <div className="ods-side-navigation__bottom-left-slot">{bottomLeftSlot}</div>}
            {showActionSlot && open && <div className="ods-side-navigation__bottom-action-slot">{bottomActionSlot}</div>}
          </div>
        )}
      </nav>
    </SideNavContext.Provider>
  );
}
