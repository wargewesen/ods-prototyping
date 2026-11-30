import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import './OdsInlineTrigger.css';

/**
 * ODS Inline Trigger – Figma: "✅ Inline Trigger" › ODS Inline Trigger (118710:31669)
 * Compact inline button with optional leading/trailing icons.
 */
export interface OdsInlineTriggerProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'children'> {
  /** Figma "Left Icon" */
  leftIcon?: OdsIconName;
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Show Left Icon" */
  showLeftIcon?: boolean;
  /** Figma "Show Right Icon" */
  showRightIcon?: boolean;
  /** Figma "Right Icon" */
  rightIcon?: OdsIconName;
  /** Figma "Type" */
  type?: 'basic' | 'subtle' | 'medium' | 'strong' | 'promotion' | 'savings';
  /** Figma "Text Wrap" – fill the available width and wrap the label */
  textWrap?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** HTML button type */
  htmlType?: 'button' | 'submit' | 'reset';
  children?: ReactNode;
}

export function OdsInlineTrigger({
  leftIcon = 'checkmark', label = 'Label', showLeftIcon = true, showRightIcon = true, rightIcon = 'information',
  type = 'basic', textWrap = false, disabled = false, htmlType = 'button', className, children, ...rest
}: OdsInlineTriggerProps) {
  return (
    <button
      type={htmlType}
      disabled={disabled}
      className={['ods-inline-trigger', `ods-inline-trigger--${type}`, textWrap && 'ods-inline-trigger--text-wrap', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-inline-trigger__inner">
        {showLeftIcon && <span className="ods-inline-trigger__icon"><OdsIcon name={leftIcon} size="small" /></span>}
        <span className="ods-inline-trigger__label">{children ?? label}</span>
        {showRightIcon && <span className="ods-inline-trigger__icon"><OdsIcon name={rightIcon} size="small" /></span>}
      </span>
    </button>
  );
}
