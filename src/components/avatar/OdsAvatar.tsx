import type { HTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import { OdsBadgeIcon } from '../badge/OdsBadgeIcon';
import { OdsBadgeNumber } from '../badge/OdsBadgeNumber';
import avatarPicture from './assets/avatar-picture.png';
import './OdsAvatar.css';

/**
 * ODS Avatar – Figma: "✅ Avatar" › ODS Avatar (13796:418211)
 * Picture, icon or initials, with an optional number/icon badge.
 */
export interface OdsAvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma "Show Background" (Variant=Icon / Initials) */
  showBackground?: boolean;
  /** Figma "Show Badge" */
  showBadge?: boolean;
  /** Figma "Icon" (Variant=Icon) */
  icon?: OdsIconName;
  /** Figma "Variant" */
  variant?: 'avatar' | 'icon' | 'initials';
  /** Figma "Size" */
  size?: 'large' | 'medium' | 'small';
  /** Figma "Badge Type" */
  badgeType?: 'number' | 'icon';
  /** Picture source (Variant=Avatar) */
  src?: string;
  /** Picture alt text / accessible name */
  alt?: string;
  /** Initials text (Variant=Initials) */
  initials?: ReactNode;
  /** Number shown in the badge (Badge Type=Number) */
  badgeNumber?: ReactNode;
  /** Mode of the icon badge (Badge Type=Icon) */
  badgeMode?: 'success' | 'error';
}

const badgeSize = { large: 'large', medium: 'standard', small: 'small' } as const;

export function OdsAvatar({
  showBackground = true, showBadge = true, icon = 'user', variant = 'avatar', size = 'large', badgeType = 'number',
  src = avatarPicture, alt = '', initials, badgeNumber = '1', badgeMode = 'success', className, ...rest
}: OdsAvatarProps) {
  const text = initials ?? (size === 'small' ? 'W' : 'WW');
  return (
    <span
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      className={['ods-avatar', `ods-avatar--${variant}`, `ods-avatar--${size}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {variant === 'avatar' && <img className="ods-avatar__image" src={src} alt="" />}
      {variant !== 'avatar' && showBackground && <span className="ods-avatar__background" aria-hidden="true" />}
      {variant === 'icon' && <OdsIcon name={icon} size={size === 'small' ? 'small' : 'standard'} className="ods-avatar__icon" />}
      {variant === 'initials' && <span className="ods-avatar__initials" aria-hidden={alt ? true : undefined}>{text}</span>}
      {showBadge && (badgeType === 'number'
        ? <OdsBadgeNumber className="ods-avatar__badge" size={badgeSize[size]} notificationNumber={badgeNumber} />
        : <OdsBadgeIcon className="ods-avatar__badge" size={badgeSize[size]} mode={badgeMode} />)}
    </span>
  );
}
