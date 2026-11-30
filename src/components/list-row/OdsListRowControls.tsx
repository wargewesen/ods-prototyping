import { useId, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import type { OdsIconName } from '../../icons';
import { ListRowLead, ListRowText } from './listRowParts';
import { OdsControls } from './OdsControls';
import './OdsListRowControls.css';

/**
 * ODS List Row Controls – Figma: "✅ List Row" › ODS List Row Controls (53416:419)
 * Row with a trailing radio / checkbox / switch. The whole row is the `<label>` of a native input,
 * so clicking anywhere toggles it. Works controlled (`selected`) or uncontrolled (`defaultSelected`).
 */
export interface OdsListRowControlsProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'checked' | 'defaultChecked' | 'readOnly'> {
  /** Figma "Variant" */
  variant?: 'standard' | 'image' | 'icon';
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Read Only" */
  readOnly?: boolean;
  /** Figma "Label Title" */
  labelTitle?: ReactNode;
  /** Figma "Show Label Text" */
  showLabelText?: boolean;
  /** Figma "Label Text" */
  labelText?: ReactNode;
  /** Figma "Icon" (Variant=Icon) */
  icon?: OdsIconName;
  /** Image source (Variant=Image) */
  image?: string;
  imageAlt?: string;
  /** Nested [Sub] ODS Controls "Type" */
  controlType?: 'radio-icon' | 'checkbox-icon' | 'switch-icon';
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

export function OdsListRowControls({
  variant = 'standard',
  disabled = false,
  readOnly = false,
  labelTitle = 'Label',
  showLabelText = true,
  labelText = 'Label Body',
  icon = 'phone',
  image,
  imageAlt,
  controlType = 'switch-icon',
  selected,
  defaultSelected = false,
  onSelectedChange,
  className,
  style,
  id,
  onChange,
  ...rest
}: OdsListRowControlsProps) {
  const [inner, setInner] = useState(defaultSelected);
  const value = selected ?? inner;
  const autoId = useId();
  const inputId = id ?? autoId;
  const interactive = !disabled && !readOnly;
  return (
    <label
      htmlFor={inputId}
      className={[
        'ods-list-row',
        interactive && 'ods-list-row--interactive',
        'ods-list-row-controls',
        `ods-list-row-controls--${variant}`,
        disabled && 'ods-list-row-controls--disabled',
        readOnly && !disabled && 'ods-list-row-controls--read-only',
        className,
      ].filter(Boolean).join(' ')}
      style={style}
    >
      <input
        id={inputId}
        className="ods-list-row-controls__input"
        type={controlType === 'radio-icon' ? 'radio' : 'checkbox'}
        role={controlType === 'switch-icon' ? 'switch' : undefined}
        checked={value}
        disabled={disabled}
        aria-readonly={readOnly || undefined}
        onClick={(e) => { if (readOnly) e.preventDefault(); }}
        onChange={(e) => {
          if (readOnly) return;
          if (selected === undefined) setInner(e.target.checked);
          onSelectedChange?.(e.target.checked);
          onChange?.(e);
        }}
        {...rest}
      />
      <ListRowLead variant={variant} icon={icon} image={image} imageAlt={imageAlt} />
      <span className="ods-list-row-controls__content">
        <ListRowText title={labelTitle} body={labelText} showBody={showLabelText} />
        <OdsControls type={controlType} selected={value} disabled={disabled} readOnly={readOnly} aria-hidden="true" />
      </span>
    </label>
  );
}
