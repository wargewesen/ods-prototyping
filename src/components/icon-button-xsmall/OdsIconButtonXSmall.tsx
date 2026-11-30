import type { ButtonHTMLAttributes } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import { OdsLoadingSpinner } from '../loading-spinner';
import './OdsIconButtonXSmall.css';

/**
 * ODS Icon Button XSmall – Figma: "✅ Icon Button XSmall" › ODS Icon Button XSmall (118775:17571)
 * 24px round icon button. Pass `aria-label` for the accessible name.
 */
export interface OdsIconButtonXSmallProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Figma "Button Icon" */
  buttonIcon?: OdsIconName;
  /** Figma "Variant" */
  variant?: 'primary' | 'secondary' | 'outline' | 'subtle' | 'ghost';
  /** Figma "Loading" */
  loading?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
}

export function OdsIconButtonXSmall({
  buttonIcon = 'happy-person', variant = 'primary', loading = false, disabled = false, className, type = 'button', ...rest
}: OdsIconButtonXSmallProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      aria-busy={loading || undefined}
      className={['ods-icon-button-xsmall', `ods-icon-button-xsmall--${variant}`, loading && 'ods-icon-button-xsmall--loading', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-icon-button-xsmall__bg" aria-hidden="true" />
      <span className="ods-icon-button-xsmall__content"><OdsIcon name={buttonIcon} size="small" /></span>
      {loading && <OdsLoadingSpinner size="x-small" variant={variant === 'primary' ? 'white' : 'standard'} className="ods-icon-button-xsmall__spinner" />}
    </button>
  );
}
