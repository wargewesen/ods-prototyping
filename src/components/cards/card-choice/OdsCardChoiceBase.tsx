import type { ChangeEvent, LabelHTMLAttributes, ReactNode } from 'react';
import { OdsIcon } from '../../../icons';
import { OdsCheckboxIcon } from '../../checkbox';
import { OdsRadioIcon } from '../../radio-button';
import { OdsSwitchIcon } from '../../switch';
import defaultImage from '../card-basic-image/assets/monster.jpg';
import './OdsCardChoice.css';

/**
 * Shared implementation of the 8 legacy choice-card sets on "⏳ Card - Choice".
 * The card is a <label> around a real input (radio / checkbox / switch, or a visually hidden checkbox for
 * the Checkmark cards), so clicking anywhere on the card toggles it. Selected styling uses `:has(input:checked)`,
 * which keeps uncontrolled radios sharing a `name` in sync. No card/section mode is set by the component.
 */
export interface OdsCardChoiceCommonProps extends Omit<LabelHTMLAttributes<HTMLLabelElement>, 'onChange'> {
  /** Figma "Size" */
  size?: 'small' | 'medium';
  /** Figma "Filled" – False draws an outline instead of the card background */
  filled?: boolean;
  /** Figma "Subtle" */
  subtle?: boolean;
  /** Figma "Custom Height" – the card fills the height given by its parent */
  customHeight?: boolean;
  /** Figma "Selected" (controlled) */
  selected?: boolean;
  /** Uncontrolled initial value */
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Read Only" */
  readOnly?: boolean;
  /** Figma "Content Slot" (also accepts children). Default: [Pref Cont] ODS Choice Card Content */
  contentSlot?: ReactNode;
  /** Form name / value of the input */
  name?: string;
  value?: string;
}

export interface OdsCardChoiceSelectorProps {
  /** Figma "Selector Position" */
  selectorPosition?: 'left' | 'right';
  /** Figma "Selector Alignment" */
  selectorAlignment?: 'top' | 'middle';
}

export interface OdsCardChoiceImageProps {
  imageSrc?: string;
  imageAlt?: string;
}

type Control = 'radio' | 'checkbox' | 'switch' | 'checkmark';

/** Default content: [Pref Cont] ODS Choice Card Content (79769:19187) */
export function OdsChoiceCardContent({
  title = 'Heading',
  content = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi condimentum, erat eget imperdiet tempus, risus massa mollis nunc, eu convallis dolor enim vitae nisl.',
}: { title?: ReactNode; content?: ReactNode }) {
  return (
    <span className="ods-card-choice__pref">
      <span className="ods-card-choice__title">{title}</span>
      <span className="ods-card-choice__body">{content}</span>
    </span>
  );
}

export function OdsCardChoiceBase({
  control, image = false, size = 'medium', filled = true, subtle = false, customHeight = false,
  selectorPosition = 'right', selectorAlignment = 'top', selected, defaultSelected, onSelectedChange,
  disabled = false, readOnly = false, contentSlot, children, name, value, imageSrc = defaultImage, imageAlt = '',
  className, ...rest
}: OdsCardChoiceCommonProps & OdsCardChoiceSelectorProps & OdsCardChoiceImageProps & { control: Control; image?: boolean }) {
  const common = { disabled, readOnly, name, value, size: 'large' as const };
  let selector: ReactNode;
  if (control === 'radio') {
    selector = <OdsRadioIcon {...common} selected={selected} defaultSelected={defaultSelected} onSelectedChange={onSelectedChange} />;
  } else if (control === 'checkbox') {
    selector = (
      <OdsCheckboxIcon
        {...common}
        selected={selected === undefined ? undefined : selected ? 'selected' : 'unselected'}
        defaultSelected={defaultSelected ? 'selected' : 'unselected'}
        onSelectedChange={(s) => onSelectedChange?.(s === 'selected')}
      />
    );
  } else if (control === 'switch') {
    selector = <OdsSwitchIcon {...common} size="small" selected={selected} defaultSelected={defaultSelected} onSelectedChange={onSelectedChange} />;
  } else {
    selector = (
      <>
        <input
          type="checkbox" className="ods-card-choice__native" name={name} value={value} disabled={disabled}
          aria-readonly={readOnly || undefined}
          {...(selected === undefined ? { defaultChecked: defaultSelected } : { checked: selected })}
          onClick={(e) => { if (readOnly) e.preventDefault(); }}
          onChange={(e: ChangeEvent<HTMLInputElement>) => { if (!readOnly) onSelectedChange?.(e.target.checked); }}
        />
        <OdsIcon className="ods-card-choice__checkmark" name="checkmark" />
      </>
    );
  }
  const position = control === 'checkmark' || image ? 'right' : selectorPosition;
  const cls = [
    'ods-card-choice', 'ods-control-hover', `ods-card-choice--${size}`, `ods-card-choice--${control}`,
    filled ? 'ods-card-choice--filled' : 'ods-card-choice--outline', subtle && 'ods-card-choice--subtle',
    image && 'ods-card-choice--image', customHeight && 'ods-card-choice--custom-height',
    `ods-card-choice--align-${selectorAlignment}`, disabled && 'ods-card-choice--disabled', readOnly && 'ods-card-choice--read-only', className,
  ].filter(Boolean).join(' ');
  const sel = <span className="ods-card-choice__selector">{selector}</span>;
  return (
    <label className={cls} {...rest}>
      {image && (
        <span className="ods-card-choice__media">
          <span className="ods-card-choice__img-wrap"><img className="ods-card-choice__img" src={imageSrc} alt={imageAlt} /></span>
        </span>
      )}
      <span className="ods-card-choice__container">
        <span className="ods-card-choice__bg" aria-hidden="true" />
        <span className="ods-card-choice__content">
          {position === 'left' && sel}
          <span className="ods-card-choice__slot">{contentSlot ?? children ?? <OdsChoiceCardContent />}</span>
          {position === 'right' && sel}
        </span>
      </span>
      <span className="ods-card-choice__stroke" aria-hidden="true" />
    </label>
  );
}
