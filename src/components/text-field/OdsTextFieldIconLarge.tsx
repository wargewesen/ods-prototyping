import type { ButtonHTMLAttributes, MouseEventHandler } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import { OdsButton } from '../button';
import './OdsTextFieldIcon.css';

/**
 * @sub [Sub] ODS Text Field Icon Large – Figma: "✅ Text Field" › 83664:7010
 * Right-hand 48×48 slot of the text field: a decorative icon ("Icon Container") or an icon-only ghost button ("Button Container").
 */
export interface OdsTextFieldIconLargeProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Figma "Type" */
  type?: 'button-container' | 'icon-container';
  /** Accessible label for the button container */
  label?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export function OdsTextFieldIconLarge(props: OdsTextFieldIconLargeProps) {
  return <TextFieldIcon {...props} size="large" />;
}

/** Shared implementation of the Large/Small icon sub components. */
export function TextFieldIcon({ icon, type = 'icon-container', label, size, className, ...rest }: OdsTextFieldIconLargeProps & { size: 'large' | 'small' }) {
  const cls = ['ods-text-field-icon', `ods-text-field-icon--${size}`, `ods-text-field-icon--${type}`, className].filter(Boolean).join(' ');
  if (type === 'button-container') {
    // Figma nests "ODS Button / Variant=Ghost, Size=Small, Button Type=Icon Only" here.
    return (
      <span className={cls}>
        <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon={icon ?? 'visibility-on'} label={label ?? 'Action'} {...rest} />
      </span>
    );
  }
  return (
    <span className={cls} aria-hidden={label ? undefined : true} aria-label={label} role={label ? 'img' : undefined}>
      <OdsIcon name={icon ?? 'checkmark'} size={size === 'small' ? 'small' : 'standard'} />
    </span>
  );
}
