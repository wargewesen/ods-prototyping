import { forwardRef, useId, type ReactNode } from 'react';
import { OdsCheckboxIcon, type OdsCheckboxIconProps, type OdsCheckboxSelected } from './OdsCheckboxIcon';
import { SupportMessage } from './SupportMessage';
import './OdsCheckbox.css';

/**
 * ODS Checkbox – Figma: "✅ Checkbox" › ODS Checkbox (65727:9896)
 * A checkbox with label and optional support message. `ref` and native input attributes go to the `<input>`.
 */
export interface OdsCheckboxProps extends Omit<OdsCheckboxIconProps, 'error' | 'presentational'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Mode" – informative/error show the support message */
  mode?: 'standard' | 'informative' | 'error';
  /** Support message text (Figma: nested ODS Support Message label) */
  message?: ReactNode;
  /** Class for the root element */
  rootClassName?: string;
}

export const OdsCheckbox = forwardRef<HTMLInputElement, OdsCheckboxProps>(function OdsCheckbox(
  { label = 'Checkbox label', size = 'large', mode = 'standard', message = 'Message', disabled = false, readOnly = false, rootClassName, className, style, id, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const msgId = `${inputId}-msg`;
  const showMsg = mode !== 'standard' && message != null && message !== false;
  return (
    <div
      className={['ods-checkbox', 'ods-control-hover', `ods-checkbox--${size}`, disabled && 'ods-checkbox--disabled', readOnly && 'ods-checkbox--read-only', rootClassName].filter(Boolean).join(' ')}
      style={style}
    >
      <OdsCheckboxIcon
        ref={ref}
        id={inputId}
        className={className}
        size={size}
        error={mode === 'error'}
        disabled={disabled}
        readOnly={readOnly}
        aria-describedby={showMsg ? msgId : undefined}
        {...rest}
      />
      <div className="ods-checkbox__content">
        <label className="ods-checkbox__label" htmlFor={inputId}>{label}</label>
        {showMsg && <SupportMessage id={msgId} mode={mode} disabled={disabled}>{message}</SupportMessage>}
      </div>
    </div>
  );
});

export type { OdsCheckboxSelected };
