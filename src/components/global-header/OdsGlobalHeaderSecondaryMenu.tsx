import type { HTMLAttributes, ReactNode } from 'react';
import type { OdsIconName } from '../../icons';
import { OdsBadgeIcon } from '../badge';
import { OdsGlobalHeaderMenuButton } from './OdsGlobalHeaderMenuButton';
import './OdsGlobalHeader.css';

export interface OdsGlobalHeaderTool {
  key: string;
  icon: OdsIconName;
  label: ReactNode;
  showBadge?: boolean;
  badge?: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  'aria-expanded'?: boolean;
}

/**
 * @sub [Sub] ODS Global Header Secondary Menu – Figma 68546:13597
 * Tool buttons: Search · Cart · Profile/Login · Menu (Items=4 → all; fewer drop from the start).
 */
export interface OdsGlobalHeaderSecondaryMenuProps extends HTMLAttributes<HTMLUListElement> {
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Items" */
  items?: '4' | '3' | '2' | '1';
  /** Figma "Logged In" – profile shows a success badge and "Label"; logged out shows "Login" */
  loggedIn?: boolean;
  /** Override the buttons */
  tools?: OdsGlobalHeaderTool[];
}

export function defaultTools(loggedIn: boolean): OdsGlobalHeaderTool[] {
  return [
    { key: 'search', icon: 'search', label: 'Search' },
    { key: 'cart', icon: 'shopping-cart', label: 'Cart' },
    { key: 'profile', icon: 'user', label: loggedIn ? 'Profile' : 'Login', showBadge: loggedIn, badge: <OdsBadgeIcon size="standard" label="Logged in" /> },
    { key: 'menu', icon: 'menu', label: 'Menu' },
  ];
}

export function OdsGlobalHeaderSecondaryMenu({ size = 'large', items = '4', loggedIn = true, tools, className, ...rest }: OdsGlobalHeaderSecondaryMenuProps) {
  const list = tools ?? defaultTools(loggedIn).slice(4 - Number(items));
  return (
    <ul className={['ods-gh-secondary-menu', `ods-gh-secondary-menu--${size}`, className].filter(Boolean).join(' ')} {...rest}>
      {list.map((t) => (
        <li key={t.key}>
          <OdsGlobalHeaderMenuButton size={size} icon={t.icon} label={t.label} showBadge={!!t.showBadge} badge={t.badge} selected={t.selected} onClick={t.onClick} aria-expanded={t['aria-expanded']} />
        </li>
      ))}
    </ul>
  );
}
