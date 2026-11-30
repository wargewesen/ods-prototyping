import { forwardRef, type ReactNode } from 'react';
import { OdsSwitchIcon, type OdsSwitchIconProps } from './OdsSwitchIcon';
import './OdsSwitch.css';

/**
 * ODS Switch – Figma: "✅ Switch" › ODS Switch (83682:1905)
 * Switch with label. `ref` and native attributes go to the `<input role="switch">`.
 */
export interface OdsSwitchProps extends Omit<OdsSwitchIconProps, 'presentational'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Class for the root `<label>` */
  rootClassName?: string;
}

export const OdsSwitch = forwardRef<HTMLInputElement, OdsSwitchProps>(function OdsSwitch(
  { label = 'Switch Label', size = 'large', disabled = false, readOnly = false, loading = false, rootClassName, className, style, ...rest },
  ref,
) {
  return (
    <label
      className={['ods-switch', 'ods-control-hover', `ods-switch--${size}`, disabled && 'ods-switch--disabled', (readOnly || loading) && 'ods-switch--locked', rootClassName].filter(Boolean).join(' ')}
      style={style}
    >
      <span className="ods-switch__control">
        <OdsSwitchIcon ref={ref} className={className} size={size} disabled={disabled} readOnly={readOnly} loading={loading} {...rest} />
      </span>
      <span className="ods-switch__label">{label}</span>
    </label>
  );
});
