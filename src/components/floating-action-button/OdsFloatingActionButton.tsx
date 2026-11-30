import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import './OdsFloatingActionButton.css';

/**
 * ODS Floating Action Button – Figma: "✅ Floating Action Button" › ODS Floating Action Button (18018:69005)
 * Type=Standard is icon-only (label becomes the accessible name); Type=Extended shows the label.
 */
export interface OdsFloatingActionButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'type'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Left Icon" (Type=Extended) */
  leftIcon?: boolean;
  /** Figma "Right Icon" (Type=Extended) */
  rightIcon?: boolean;
  /** Figma "Button Icon" */
  buttonIcon?: OdsIconName;
  /** Figma "Type" */
  type?: 'standard' | 'extended';
  /** Figma "Variant" */
  variant?: 'primary' | 'secondary' | 'outline';
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Disabled" */
  disabled?: boolean;
  /** HTML button type */
  htmlType?: 'button' | 'submit' | 'reset';
  children?: ReactNode;
}

export function OdsFloatingActionButton({
  label = 'Button label', leftIcon = false, rightIcon = false, buttonIcon = 'happy-person',
  type = 'extended', variant = 'primary', size = 'large', disabled = false, htmlType = 'button',
  className, children, 'aria-label': ariaLabel, ...rest
}: OdsFloatingActionButtonProps) {
  const content = children ?? label;
  const iconSize = size === 'large' ? 'standard' : 'small';
  const icon = <OdsIcon name={buttonIcon} size={iconSize} className="ods-floating-action-button__icon" />;
  return (
    <button
      type={htmlType}
      disabled={disabled}
      aria-label={ariaLabel ?? (type === 'standard' && typeof content === 'string' ? content : undefined)}
      className={['ods-floating-action-button', `ods-floating-action-button--${type}`, `ods-floating-action-button--${variant}`, `ods-floating-action-button--${size}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-floating-action-button__bg" aria-hidden="true" />
      <span className="ods-floating-action-button__content">
        {type === 'standard' ? icon : (
          <>
            {leftIcon && icon}
            <span className="ods-floating-action-button__label">{content}</span>
            {rightIcon && icon}
          </>
        )}
      </span>
    </button>
  );
}
