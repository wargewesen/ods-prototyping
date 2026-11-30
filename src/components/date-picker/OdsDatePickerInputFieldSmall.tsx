import { DatePickerInputField, type OdsDatePickerInputFieldLargeProps } from './OdsDatePickerInputFieldLarge';

/**
 * @sub [Sub] ODS Date Picker Input Field Small – Figma: "✅ Date Picker" › 52939:13300
 */
export type OdsDatePickerInputFieldSmallProps = OdsDatePickerInputFieldLargeProps;

export function OdsDatePickerInputFieldSmall(props: OdsDatePickerInputFieldSmallProps) {
  return <DatePickerInputField {...props} size="small" />;
}
