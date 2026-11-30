import { useState, type ChangeEvent, type InputHTMLAttributes, type LabelHTMLAttributes, type ReactNode } from 'react';
import { OdsIcon } from '../../../icons';
import { OdsControlContainer } from './OdsControlContainer';
import defaultDevice from './assets/device.png';
import './OdsChoiceCard.css';

/**
 * ODS Choice Card – Figma: "Card - Choice New" › ODS Choice Card (119028:6199)
 * A selectable card (radio / checkbox / switch semantics). Renders a `<label>` with a visually hidden native input.
 * Card modes: Type=Filled → data-ods-card="neutral-card", Type=Outline → data-ods-card="not-a-card".
 */
export interface OdsChoiceCardProps extends Omit<LabelHTMLAttributes<HTMLLabelElement>, 'onChange' | 'slot'> {
  /** Figma "Type" */
  type?: 'filled' | 'outline';
  /** Figma "Select Type" – a control (radio/checkbox/switch) or a checkmark that appears when selected */
  selectType?: 'control' | 'checkmark';
  /** Figma "Control Position" */
  controlPosition?: 'right' | 'left';
  /** Figma "Custom Height" – card fills the height given by its parent */
  customHeight?: boolean;
  /** Figma "Selected" (controlled) */
  selected?: boolean;
  /** Uncontrolled initial value */
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Slot" – main content (also accepts children); defaults to a "Heading" */
  slot?: ReactNode;
  children?: ReactNode;
  /** Figma "Bottom Content Slot" */
  bottomContentSlot?: ReactNode;
  /** Figma "Show Bottom Content Slot" */
  showBottomContentSlot?: boolean;
  /** Figma "Anchored Image Slot" */
  anchoredImageSlot?: ReactNode;
  /** Figma "Show Anchored Image Slot" */
  showAnchoredImageSlot?: boolean;
  /** Control type of the [Sub] ODS Control Container (also defines the input semantics). Default radio. */
  controlType?: 'radio' | 'checkbox' | 'switch';
  /** Native input name / value (radio groups, forms) */
  name?: string;
  value?: string;
  inputProps?: Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'disabled' | 'name' | 'value'>;
}

export function OdsChoiceCard({
  type = 'filled', selectType = 'control', controlPosition = 'right', customHeight = false,
  selected, defaultSelected = false, onSelectedChange, disabled = false,
  slot, children, bottomContentSlot, showBottomContentSlot = false, anchoredImageSlot, showAnchoredImageSlot = false,
  controlType = 'radio', name, value, inputProps, className, ...rest
}: OdsChoiceCardProps) {
  const [inner, setInner] = useState(defaultSelected);
  const isSelected = selected ?? inner;
  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (selected === undefined) setInner(e.target.checked);
    onSelectedChange?.(e.target.checked);
    inputProps?.onChange?.(e);
  };

  const cls = [
    'ods-choice-card', `ods-choice-card--${type}`, `ods-choice-card--${selectType}`, `ods-choice-card--control-${controlPosition}`,
    customHeight && 'ods-choice-card--custom-height', isSelected && 'ods-choice-card--selected', disabled && 'ods-choice-card--disabled', className,
  ].filter(Boolean).join(' ');

  const indicator = (
    <span className={`ods-choice-card__indicators ods-choice-card__indicators--${controlPosition}`}>
      {selectType === 'control' ? (
        <OdsControlContainer type={controlType} selected={isSelected} disabled={disabled} />
      ) : (
        <span className="ods-choice-card__checkmark">{isSelected && <OdsIcon name="checkmark" />}</span>
      )}
    </span>
  );

  return (
    <label data-ods-card={type === 'filled' ? 'neutral-card' : 'not-a-card'} className={cls} {...rest}>
      <input
        {...inputProps}
        className="ods-choice-card__input"
        type={controlType === 'radio' ? 'radio' : 'checkbox'}
        role={controlType === 'switch' ? 'switch' : undefined}
        checked={isSelected}
        disabled={disabled}
        name={name}
        value={value}
        onChange={onChange}
      />
      <span className="ods-choice-card__container">
        <span className="ods-choice-card__content">
          <span className="ods-choice-card__top">
            {controlPosition === 'left' && indicator}
            <span className="ods-choice-card__slot">{slot ?? children ?? <span className="ods-choice-card__heading">Heading</span>}</span>
            {showAnchoredImageSlot && (
              <span className="ods-choice-card__anchored">{anchoredImageSlot ?? <img className="ods-choice-card__anchored-img" src={defaultDevice} alt="" />}</span>
            )}
            {controlPosition === 'right' && indicator}
          </span>
          {showBottomContentSlot && <span className="ods-choice-card__bottom">{bottomContentSlot}</span>}
        </span>
      </span>
      <span className="ods-choice-card__selection-border" aria-hidden="true" />
    </label>
  );
}
