import { forwardRef, useId, type ReactNode } from 'react';
import { SupportMessage } from '../checkbox/SupportMessage';
import { OdsRadioIcon, type OdsRadioIconProps } from './OdsRadioIcon';
import '../checkbox/OdsCheckbox.css';

/**
 * ODS Radio Button – Figma: "✅ Radio Button" › ODS Radio Button (65727:6100)
 * A radio with label and optional support message. `ref` and native attributes (`name`, `value`…) go to the `<input>`.
 * Layout is identical to ODS Checkbox, so it shares its row styles.
 */
export interface OdsRadioButtonProps extends Omit<OdsRadioIconProps, 'error' | 'presentational'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Mode" */
  mode?: 'error' | 'informative' | 'standard';
  /** Support message text (Mode=Informative|Error) */
  message?: ReactNode;
  /** Class for the root element */
  rootClassName?: string;
}

export const OdsRadioButton = forwardRef<HTMLInputElement, OdsRadioButtonProps>(function OdsRadioButton(
  { label = 'Radio label', size = 'large', mode = 'standard', message = 'Message', disabled = false, readOnly = false, rootClassName, className, style, id, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const msgId = `${inputId}-msg`;
  const showMsg = mode !== 'standard' && message != null && message !== false;
  return (
    <div
      className={['ods-checkbox', 'ods-radio-button', 'ods-control-hover', `ods-checkbox--${size}`, disabled && 'ods-checkbox--disabled', readOnly && 'ods-checkbox--read-only', rootClassName].filter(Boolean).join(' ')}
      style={style}
    >
      <OdsRadioIcon ref={ref} id={inputId} className={className} size={size} error={mode === 'error'} disabled={disabled} readOnly={readOnly} aria-describedby={showMsg ? msgId : undefined} {...rest} />
      <div className="ods-checkbox__content">
        <label className="ods-checkbox__label" htmlFor={inputId}>{label}</label>
        {showMsg && <SupportMessage id={msgId} mode={mode} disabled={disabled}>{message}</SupportMessage>}
      </div>
    </div>
  );
});
