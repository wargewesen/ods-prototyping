import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import { OdsLoadingSpinner } from '../loading-spinner';
import './OdsButton.css';

/**
 * ODS Button – Figma: "✅ Button" › ODS Button (83657:1289)
 * Hover / pressed / focus states are CSS (:hover, :active, :focus-visible).
 */
export interface OdsButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Figma "Label" (for Button Type=Icon Only it becomes the accessible name) */
  label?: ReactNode;
  /** Figma "Left Icon" – show the icon before the label */
  leftIcon?: boolean;
  /** Figma "Right Icon" – show the icon after the label */
  rightIcon?: boolean;
  /** Figma "Button Icon" */
  buttonIcon?: OdsIconName;
  /** Figma "Variant" */
  variant?: 'primary' | 'secondary' | 'outline' | 'subtle' | 'ghost';
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Text Wrap" – let the label wrap and fill the available width */
  textWrap?: boolean;
  /** Figma "Button Type" */
  buttonType?: 'standard' | 'icon-only';
  /** Figma "Loading" */
  loading?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
  children?: ReactNode;
}

export function OdsButton({
  label = 'Button label', leftIcon = false, rightIcon = false, buttonIcon = 'happy-person',
  variant = 'primary', size = 'large', textWrap = false, buttonType = 'standard', loading = false, disabled = false,
  className, children, type = 'button', 'aria-label': ariaLabel, ...rest
}: OdsButtonProps) {
  const iconOnly = buttonType === 'icon-only';
  const iconSize = size === 'large' || iconOnly ? 'standard' : 'small';
  const content = children ?? label;
  const icon = <OdsIcon name={buttonIcon} size={iconSize} className="ods-button__icon" />;
  return (
    <button
      type={type}
      disabled={disabled}
      aria-busy={loading || undefined}
      aria-label={ariaLabel ?? (iconOnly && typeof content === 'string' ? content : undefined)}
      className={[
        'ods-button', `ods-button--${variant}`, `ods-button--${size}`, iconOnly && 'ods-button--icon-only',
        textWrap && 'ods-button--text-wrap', loading && 'ods-button--loading', className,
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-button__bg" aria-hidden="true" />
      <span className="ods-button__content">
        {iconOnly ? icon : (
          <>
            {leftIcon && icon}
            <span className="ods-button__label">{content}</span>
            {rightIcon && icon}
          </>
        )}
      </span>
      {loading && <OdsLoadingSpinner size="small" variant={variant === 'primary' ? 'white' : 'standard'} className="ods-button__spinner" />}
    </button>
  );
}
