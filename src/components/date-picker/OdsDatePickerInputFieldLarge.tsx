import type { ReactNode } from 'react';
import type { OdsIconName } from '../../icons';
import { OdsButton } from '../button';
import { OdsTextField, type OdsTextFieldProps } from '../text-field';
import './OdsDatePickerInputField.css';

/**
 * @sub [Sub] ODS Date Picker Input Field Large – Figma: "✅ Date Picker" › 52939:13040
 * Text field for dd.mm.yyyy with a calendar icon button (built on OdsTextField).
 */
export interface OdsDatePickerInputFieldLargeProps extends Omit<OdsTextFieldProps, 'size' | 'mode' | 'rightSlot' | 'labelText'> {
  /** Figma "Placeholder Text" */
  placeholderText?: string;
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Show Cusor" – the native caret is used; kept for API parity */
  showCusor?: boolean;
  /** Figma "Input Text" */
  inputText?: string;
  /** Figma "Show Asterisk" */
  showAsterisk?: boolean;
  /** Figma "Status" – derived from value/focus; set to force the look */
  status?: 'unfilled' | 'editing' | 'filled';
  /** Figma "Mode" */
  mode?: 'standard' | 'informative' | 'error';
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Read Only" */
  readOnly?: boolean;
  onCalendarClick?: () => void;
  /** Whether the calendar flyout is open (for aria-expanded) */
  expanded?: boolean;
  calendarLabel?: string;
}

export function OdsDatePickerInputFieldLarge(props: OdsDatePickerInputFieldLargeProps) {
  return <DatePickerInputField {...props} size="large" />;
}

/** Shared by the Date and Time Picker input fields (`buttonIcon`/`buttonSize`/`popup` differ). */
export function DatePickerInputField({
  placeholderText = 'dd.mm.yyyy', label = 'Date', showCusor: _showCusor, status, mode = 'standard', onCalendarClick, expanded,
  calendarLabel = 'Choose date', buttonIcon = 'calendar', buttonSize, popup = 'dialog', size, className, inputProps, disabled, readOnly, ...rest
}: OdsDatePickerInputFieldLargeProps & { size: 'large' | 'small'; buttonIcon?: OdsIconName; buttonSize?: 'large' | 'small'; popup?: 'dialog' | 'listbox' }) {
  return (
    <OdsTextField
      size={size}
      mode={mode === 'informative' ? 'informative' : mode}
      labelText={label}
      filled={status === 'filled' ? true : undefined}
      showPlaceholder={status === 'editing'}
      placeholderText={placeholderText}
      disabled={disabled}
      readOnly={readOnly}
      className={['ods-date-picker-input', `ods-date-picker-input--${size}`, className].filter(Boolean).join(' ')}
      inputProps={{ placeholder: placeholderText, inputMode: 'numeric', autoComplete: 'off', ...inputProps }}
      rightSlot={
        <OdsButton
          className="ods-date-picker-input__button"
          variant="ghost"
          size={buttonSize ?? size}
          buttonType="icon-only"
          buttonIcon={buttonIcon}
          label={calendarLabel}
          aria-haspopup={popup}
          aria-expanded={expanded}
          disabled={disabled || readOnly}
          onClick={onCalendarClick}
        />
      }
      {...rest}
    />
  );
}
