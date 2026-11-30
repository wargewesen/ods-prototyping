import type { HTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import './OdsTagStatic.css';

/**
 * ODS Tag Static – Figma: "✅ Tags" › ODS Tag Static (60620:11610)
 * Non-interactive label tag.
 */
export interface OdsTagStaticProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma "Show Icon" */
  showIcon?: boolean;
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Type" */
  type?: 'basic' | 'subtle' | 'promotion' | 'savings' | 'strong' | 'medium' | 'secondary-subtle' | 'success' | 'warning' | 'error';
  /** Figma "Size" */
  size?: 'standard' | 'medium' | 'small';
  /** Figma "Disabled" */
  disabled?: boolean;
}

export function OdsTagStatic({
  showIcon = true, icon = 'checkmark', label = 'Label', type = 'basic', size = 'standard', disabled = false, className, children, ...rest
}: OdsTagStaticProps) {
  return (
    <span
      aria-disabled={disabled || undefined}
      className={['ods-tag-static', `ods-tag-static--${type}`, `ods-tag-static--size-${size}`, disabled && 'ods-tag-static--disabled', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {showIcon && <OdsIcon name={icon} size="small" className="ods-tag-static__icon" />}
      <span className="ods-tag-static__label">{children ?? label}</span>
    </span>
  );
}
