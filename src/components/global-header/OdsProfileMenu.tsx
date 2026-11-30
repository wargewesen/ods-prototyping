import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import { OdsButton } from '../button';
import { OdsLink } from '../link';
import './OdsGlobalHeader.css';

/** @sub [Sub] ODS Profile Menu List Item – Figma 68546:13349 */
export interface OdsProfileMenuListItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma "Show left icon" */
  showLeftIcon?: boolean;
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Figma "Disabled" */
  disabled?: boolean;
}

export function OdsProfileMenuListItem({ showLeftIcon = true, label = 'Option', icon = 'credit-card', disabled = false, className, href = '#', ...rest }: OdsProfileMenuListItemProps) {
  return (
    <a href={disabled ? undefined : href} aria-disabled={disabled || undefined} className={['ods-profile-item', disabled && 'ods-profile-item--disabled', className].filter(Boolean).join(' ')} {...rest}>
      {showLeftIcon && <OdsIcon name={icon} />}
      <span className="ods-profile-item__label">{label}</span>
    </a>
  );
}

export interface OdsProfileOption { label: ReactNode; icon?: OdsIconName; href?: string; disabled?: boolean }

/** @sub [Sub] ODS Profile Menu Sub Component – Figma 68546:13366. Logged-in user card or logged-out login prompt. */
export interface OdsProfileMenuSubComponentProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Title" */
  title?: string;
  /** Figma "Subtitle" */
  subtitle?: ReactNode;
  /** Figma "Register Label" */
  registerLabel?: ReactNode;
  /** Figma "Logged In" */
  loggedIn?: boolean;
  options?: OdsProfileOption[];
  /** Logged in: logout button; logged out: login button */
  actionLabel?: ReactNode;
  onAction?: () => void;
  helpLabel?: ReactNode;
  helpHref?: string;
  registerLinkLabel?: ReactNode;
  registerHref?: string;
}

const defaultOptions: OdsProfileOption[] = Array.from({ length: 7 }, () => ({ label: 'Option', icon: 'credit-card' }));

export function OdsProfileMenuSubComponent({
  title, subtitle, registerLabel = 'Need an account?', loggedIn = true, options = defaultOptions, actionLabel, onAction,
  helpLabel = 'Help with login', helpHref = '#', registerLinkLabel = 'Register now', registerHref = '#', className, ...rest
}: OdsProfileMenuSubComponentProps) {
  return (
    <div className={['ods-profile-sub', className].filter(Boolean).join(' ')} {...rest}>
      <div className="ods-profile-sub__top">
        <span className="ods-profile-sub__title">{title ?? (loggedIn ? 'Username' : 'Customer Center')}</span>
        <span className="ods-profile-sub__subtitle">{subtitle ?? (loggedIn ? 'Username@t-online.de' : 'Manage your contracts, bills, usage overviews, settings and more.')}</span>
      </div>
      {loggedIn ? (
        <>
          <ul className="ods-profile-sub__options">
            {options.map((o, i) => <li key={i}><OdsProfileMenuListItem label={o.label} icon={o.icon} href={o.href} disabled={o.disabled} /></li>)}
          </ul>
          <div className="ods-profile-sub__action"><OdsButton variant="secondary" size="small" label={actionLabel ?? 'Log out'} onClick={onAction} /></div>
        </>
      ) : (
        <div className="ods-profile-sub__login">
          <OdsButton variant="primary" size="small" label={actionLabel ?? 'Login'} onClick={onAction} className="ods-profile-sub__login-button" />
          <OdsLink href={helpHref} label={helpLabel} />
          <span className="ods-profile-sub__register">{registerLabel}</span>
          <OdsLink href={registerHref} label={registerLinkLabel} />
        </div>
      )}
    </div>
  );
}

/** @sub [Sub] ODS Profile Menu – Figma 68546:13396. Panel shown from the profile tool button. */
export interface OdsProfileMenuProps extends OdsProfileMenuSubComponentProps {
  /** Figma "Viewport" – Desktop is a bordered card, Tablet/Mobile are full-width sheets with a close button */
  viewport?: 'desktop' | 'tablet' | 'mobile';
  /** Figma "Show Application Name" (mobile) */
  showApplicationName?: boolean;
  /** Figma "Application Name" */
  applicationName?: ReactNode;
  onClose?: () => void;
}

export function OdsProfileMenu({ viewport = 'desktop', showApplicationName = true, applicationName = 'Application name', onClose, className, ...rest }: OdsProfileMenuProps) {
  return (
    <div role="dialog" aria-label="Profile menu" className={['ods-profile-menu', `ods-profile-menu--${viewport}`, className].filter(Boolean).join(' ')}>
      {viewport !== 'desktop' && (
        <div className="ods-profile-menu__top">
          {viewport === 'mobile' && showApplicationName ? <span className="ods-gh__app-name">{applicationName}</span> : <span />}
          <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="close" aria-label="Close" onClick={onClose} />
        </div>
      )}
      <OdsProfileMenuSubComponent {...rest} />
    </div>
  );
}
