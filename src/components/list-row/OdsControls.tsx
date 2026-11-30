import type { HTMLAttributes } from 'react';
import { OdsCheckboxIcon } from '../checkbox';
import { OdsRadioIcon } from '../radio-button';
import { OdsSwitchIcon } from '../switch';
import './OdsControls.css';


/**
 * @sub
 * ODS Controls – Figma: "✅ List Row" › [Sub] ODS Controls (52958:23217)
 * 48×48 tappable slot holding a small radio, checkbox or switch icon (visual only;
 * the owning List Row Controls carries the semantics).
 */
export interface OdsControlsProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma "Type" */
  type?: 'radio-icon' | 'checkbox-icon' | 'switch-icon';
  selected?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
}

export function OdsControls({ type = 'switch-icon', selected = false, disabled = false, readOnly = false, className, ...rest }: OdsControlsProps) {
  return (
    <span className={['ods-controls', `ods-controls--${type}`, className].filter(Boolean).join(' ')} {...rest}>
      {type === 'checkbox-icon' ? (
        <OdsCheckboxIcon presentational size="small" selected={selected ? 'selected' : 'unselected'} disabled={disabled} readOnly={readOnly} />
      ) : type === 'radio-icon' ? (
        <OdsRadioIcon presentational size="small" selected={selected} disabled={disabled} readOnly={readOnly} />
      ) : (
        <OdsSwitchIcon presentational size="small" selected={selected} disabled={disabled} readOnly={readOnly} />
      )}
    </span>
  );
}
