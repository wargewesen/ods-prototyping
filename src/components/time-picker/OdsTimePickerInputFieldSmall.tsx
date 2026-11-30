import { TimePickerInputField, type OdsTimePickerInputFieldLargeProps } from './OdsTimePickerInputFieldLarge';

/**
 * @sub [Sub] ODS Time Picker Input Field Small – Figma: "✅ Time Picker" › 60484:5765
 */
export type OdsTimePickerInputFieldSmallProps = OdsTimePickerInputFieldLargeProps;

export function OdsTimePickerInputFieldSmall(props: OdsTimePickerInputFieldSmallProps) {
  return <TimePickerInputField {...props} size="small" />;
}
