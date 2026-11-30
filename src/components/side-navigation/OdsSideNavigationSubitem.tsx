import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { OdsIcon } from '../../icons';
import { OdsBadgeNumber } from '../badge';
import './OdsSideNavigationSubitem.css';

/**
 * @sub [Sub] ODS Side Navigation Subitem – Figma 108163:9604
 * Child link of a parent OdsSideNavigationItem. Renders <li><a>.
 */
export interface OdsSideNavigationSubitemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Show Badge" – OdsBadgeNumber dot */
  showBadge?: boolean;
  /** Figma "Active" – sets aria-current="page" */
  active?: boolean;
  /** Figma "Locked" – not navigable, shows a lock icon */
  locked?: boolean;
}

export function OdsSideNavigationSubitem({ label = 'Label', showBadge = false, active = false, locked = false, className, href, onClick, ...rest }: OdsSideNavigationSubitemProps) {
  return (
    <li className="ods-side-navigation-subitem__li">
      <a
        className={['ods-side-navigation-subitem', active && 'ods-side-navigation-subitem--active', locked && 'ods-side-navigation-subitem--locked', className].filter(Boolean).join(' ')}
        href={locked ? undefined : href ?? '#'}
        aria-current={active ? 'page' : undefined}
        aria-disabled={locked || undefined}
        onClick={locked ? (e) => e.preventDefault() : onClick}
        {...rest}
      >
        {active && <span className="ods-side-navigation-subitem__line" aria-hidden="true" />}
        <span className="ods-side-navigation-subitem__label">{label}</span>
        {(locked || showBadge) && (
          <span className="ods-side-navigation-subitem__icons">
            {locked ? <OdsIcon name="lock" size="small" label="Locked" /> : <OdsBadgeNumber size="small" aria-label="New" role="img" />}
          </span>
        )}
      </a>
    </li>
  );
}
