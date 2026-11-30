import { useId, useRef, type ChangeEvent, type HTMLAttributes, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import { OdsTextFieldIconLarge } from './OdsTextFieldIconLarge';
import { OdsTextFieldIconSmall } from './OdsTextFieldIconSmall';
import { SupportMessage } from './SupportMessage';
import { useControllable } from '../_internal/useControllable';
import './OdsTextField.css';

/**
 * ODS Text Field – Figma: "✅ Text Field" › ODS Text Field (83664:4967)
 * Single-line text input with a floating label, optional prefix/suffix, icons, counter and support message.
 * Hover/Focused are CSS states; "Filled" is derived from the value (or forced with `filled`).
 */
export interface OdsTextFieldProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Mode" */
  mode?: 'standard' | 'error' | 'informative';
  /** Figma "Show Placeholder" – keep the label floated and show `placeholderText` while empty */
  showPlaceholder?: boolean;
  /** Figma "Filled" – derived from the value; set to force the filled look */
  filled?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Read Only" */
  readOnly?: boolean;
  /** Figma "Show Right Icon" */
  showRightIcon?: boolean;
  /** Figma "Show Left Icon" */
  showLeftIcon?: boolean;
  /** Figma "Show Counter" */
  showCounter?: boolean;
  /** Figma "Show Asterisk" – marks the field as required */
  showAsterisk?: boolean;
  /** Figma "Show Suffix Text" */
  showSuffixText?: boolean;
  /** Figma "Show Prefix Text" */
  showPrefixText?: boolean;
  /** Figma "Label Text" */
  labelText?: ReactNode;
  /** Figma "Input Text" – initial value of the uncontrolled input (used when `defaultValue` is not given) */
  inputText?: string;
  /** Figma "Suffix Text" */
  suffixText?: ReactNode;
  /** Figma "Prefix Text" */
  prefixText?: ReactNode;
  /** Figma "Counter Text" – defaults to `<length>/<maxLength>` when `maxLength` is set */
  counterText?: ReactNode;
  /** Figma "Placeholder Text" */
  placeholderText?: string;
  /** Figma "Left Icon Value" */
  leftIconValue?: OdsIconName;
  /** Icon of the right [Sub] ODS Text Field Icon (Figma default "Checkmark") */
  rightIcon?: OdsIconName;
  /** Type of the right [Sub] ODS Text Field Icon */
  rightIconType?: 'icon-container' | 'button-container';
  /** Accessible label of the right icon button (`rightIconType="button-container"`) */
  rightIconLabel?: string;
  onRightIconClick?: () => void;
  /** Replaces the right icon container entirely (e.g. clear/expand buttons) */
  rightSlot?: ReactNode;
  /** Text of the nested ODS Support Message (shown in Error/Informative mode) */
  supportText?: ReactNode;
  /** Controlled value */
  value?: string;
  /** Uncontrolled initial value */
  defaultValue?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  onValueChange?: (value: string) => void;
  /** Extra attributes for the native `<input>` (type, name, maxLength, autoComplete, aria-*, …) */
  inputProps?: InputHTMLAttributes<HTMLInputElement>;
  inputRef?: Ref<HTMLInputElement>;
}

export function OdsTextField({
  size = 'large',
  mode = 'standard',
  showPlaceholder = false,
  filled,
  disabled = false,
  readOnly = false,
  showRightIcon = false,
  showLeftIcon = false,
  showCounter = false,
  showAsterisk = false,
  showSuffixText = false,
  showPrefixText = false,
  labelText = 'Label',
  inputText,
  suffixText = 'Kg',
  prefixText = '€',
  counterText,
  placeholderText = 'Mask Placeholder',
  leftIconValue = 'credit-card',
  rightIcon,
  rightIconType = 'icon-container',
  rightIconLabel,
  onRightIconClick,
  rightSlot,
  supportText = 'Message',
  value,
  defaultValue,
  onChange,
  onValueChange,
  inputProps,
  inputRef,
  className,
  ...rest
}: OdsTextFieldProps) {
  const id = useId();
  const inputId = inputProps?.id ?? `${id}-input`;
  const supportId = `${id}-support`;
  const localRef = useRef<HTMLInputElement | null>(null);
  const [current, setCurrent] = useControllable(value, defaultValue ?? inputText ?? '', onValueChange);
  const isFilled = filled ?? current.length > 0;
  const floating = isFilled || showPlaceholder;
  const hasSupport = mode !== 'standard' || showCounter;
  const maxLength = inputProps?.maxLength;
  const Icon = size === 'small' ? OdsTextFieldIconSmall : OdsTextFieldIconLarge;

  const setRefs = (el: HTMLInputElement | null) => {
    localRef.current = el;
    if (typeof inputRef === 'function') inputRef(el);
    else if (inputRef) (inputRef as { current: HTMLInputElement | null }).current = el;
  };

  return (
    <div
      className={[
        'ods-text-field',
        `ods-text-field--${size}`,
        `ods-text-field--${mode}`,
        floating && 'ods-text-field--floating',
        disabled && 'ods-text-field--disabled',
        readOnly && 'ods-text-field--read-only',
        className,
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      <div
        className="ods-text-field__field"
        onMouseDown={(e) => {
          if (e.target === localRef.current || (e.target as HTMLElement).closest('button')) return;
          e.preventDefault();
          localRef.current?.focus();
        }}
      >
        <div className="ods-text-field__content">
          <label className="ods-text-field__eyebrow" htmlFor={inputId}>
            <span className="ods-text-field__label">{labelText}</span>
            {showAsterisk ? <span className="ods-text-field__required" aria-hidden="true">*</span> : null}
          </label>
          <div className="ods-text-field__input-row">
            {showLeftIcon ? <OdsIcon name={leftIconValue} className="ods-text-field__left-icon" /> : null}
            {showPrefixText ? <span className="ods-text-field__affix">{prefixText}</span> : null}
            <input
              className="ods-text-field__input"
              disabled={disabled}
              readOnly={readOnly}
              required={showAsterisk || undefined}
              aria-invalid={mode === 'error' || undefined}
              aria-describedby={hasSupport ? supportId : undefined}
              placeholder={showPlaceholder ? placeholderText : undefined}
              {...inputProps}
              id={inputId}
              ref={setRefs}
              value={current}
              onChange={(e) => {
                onChange?.(e);
                setCurrent(e.target.value);
              }}
            />
            {showSuffixText ? <span className="ods-text-field__affix ods-text-field__affix--suffix">{suffixText}</span> : null}
          </div>
        </div>
        {rightSlot ?? (showRightIcon ? (
          <Icon icon={rightIcon} type={rightIconType} label={rightIconLabel} onClick={onRightIconClick} disabled={disabled || undefined} />
        ) : null)}
      </div>
      {hasSupport ? (
        <div className="ods-text-field__support" id={supportId}>
          {mode !== 'standard' ? <SupportMessage mode={mode} disabled={disabled}>{supportText}</SupportMessage> : null}
          {showCounter ? (
            <span className="ods-text-field__counter" aria-live="polite">
              {counterText ?? (maxLength ? `${current.length}/${maxLength}` : '0/140')}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
