import { DatePickerInputField, type OdsDatePickerInputFieldLargeProps } from '../date-picker/OdsDatePickerInputFieldLarge';

/**
 * @sub [Sub] ODS Time Picker Input Field Large – Figma: "✅ Time Picker" › 60484:5505
 * Text field for HH:MM with a clock icon button (built on OdsTextField).
 */
export type OdsTimePickerInputFieldLargeProps = Omit<OdsDatePickerInputFieldLargeProps, 'onCalendarClick' | 'calendarLabel'> & {
  onClockClick?: () => void;
  clockLabel?: string;
};

export function OdsTimePickerInputFieldLarge(props: OdsTimePickerInputFieldLargeProps) {
  return <TimePickerInputField {...props} size="large" />;
}

export function TimePickerInputField({ onClockClick, clockLabel = 'Choose time', placeholderText = '00:00', label = 'Time', size, ...rest }: OdsTimePickerInputFieldLargeProps & { size: 'large' | 'small' }) {
  return (
    <DatePickerInputField
      {...rest}
      size={size}
      label={label}
      placeholderText={placeholderText}
      onCalendarClick={onClockClick}
      calendarLabel={clockLabel}
      buttonIcon="clock"
      buttonSize="small"
      popup="listbox"
      className={['ods-time-picker-input', rest.className].filter(Boolean).join(' ')}
    />
  );
}
