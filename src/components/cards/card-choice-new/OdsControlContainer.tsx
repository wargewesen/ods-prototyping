import type { HTMLAttributes } from 'react';
import { OdsCheckboxIcon } from '../../checkbox';
import { OdsRadioIcon } from '../../radio-button';
import { OdsSwitchIcon } from '../../switch';
import './OdsControlContainer.css';

/**
 * [Sub] ODS Control Container – Figma: "Card - Choice New" › [Sub] ODS Control Container (119028:5958)
 * @sub Purely visual selection control used inside ODS Choice Card (the card owns the semantics),
 * wrapping the presentational ODS Radio / Checkbox / Switch Icon.
 */
export interface OdsControlContainerProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Figma "Type" */
  type?: 'radio' | 'checkbox' | 'switch';
  /** Figma "Selected" */
  selected?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Size" */
  size?: 'large' | 'small';
}

export function OdsControlContainer({ type = 'radio', selected = false, disabled = false, size = 'large', className, ...rest }: OdsControlContainerProps) {
  const cls = ['ods-control-container', `ods-control-container--${type}`, className].filter(Boolean).join(' ');
  return (
    <span className={cls} aria-hidden="true" {...rest}>
      {type === 'radio' && <OdsRadioIcon presentational size={size} selected={selected} disabled={disabled} />}
      {type === 'checkbox' && <OdsCheckboxIcon presentational size={size} selected={selected ? 'selected' : 'unselected'} disabled={disabled} />}
      {type === 'switch' && <OdsSwitchIcon presentational size={size} selected={selected} disabled={disabled} />}
    </span>
  );
}
