import { DatePickerDay, type OdsDatePickerDayLargeProps } from './OdsDatePickerDayLarge';

/**
 * @sub [Sub] ODS Date Picker Day Small – Figma: "✅ Date Picker" › 70138:5847
 * 44×44 day cell with a 34px selection circle.
 */
export type OdsDatePickerDaySmallProps = OdsDatePickerDayLargeProps;

export function OdsDatePickerDaySmall(props: OdsDatePickerDaySmallProps) {
  return <DatePickerDay {...props} size="small" />;
}
