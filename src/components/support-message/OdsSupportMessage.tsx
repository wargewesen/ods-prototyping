import type { HTMLAttributes, ReactNode } from 'react';
import { OdsIcon } from '../../icons';
import './OdsSupportMessage.css';

/**
 * ODS Support Message – Figma: "✅ Support Message" › ODS Support Message (6220:150582)
 * Small helper / validation message with a functional icon (used below form fields).
 * Error messages are announced (`role="alert"`); link it to its field with `aria-describedby`.
 */
export interface OdsSupportMessageProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Helper Text" */
  helperText?: ReactNode;
  /** Figma "Mode" */
  mode?: 'informative' | 'error' | 'success';
  /** Figma "Disabled" */
  disabled?: boolean;
}

const ICON = { informative: 'information', error: 'error', success: 'success' } as const;

export function OdsSupportMessage({ helperText = 'Message', mode = 'informative', disabled = false, className, children, ...rest }: OdsSupportMessageProps) {
  return (
    <div
      role={mode === 'error' && !disabled ? 'alert' : undefined}
      aria-disabled={disabled || undefined}
      data-ods-restricted={mode === 'informative' ? undefined : 'to-neutral'}
      className={['ods-support-message', `ods-support-message--${mode}`, disabled && 'ods-support-message--disabled', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <OdsIcon name={ICON[mode]} type="bold" size="small" className="ods-support-message__icon" />
      <span className="ods-support-message__label">{children ?? helperText}</span>
    </div>
  );
}
