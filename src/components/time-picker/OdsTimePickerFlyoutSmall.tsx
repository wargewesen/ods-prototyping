import { TimePickerFlyout, type OdsTimePickerFlyoutLargeProps } from './OdsTimePickerFlyoutLarge';

/**
 * @sub [Sub] ODS Time Picker Flyout Small – Figma: "✅ Time Picker" › 60484:5389
 */
export type OdsTimePickerFlyoutSmallProps = OdsTimePickerFlyoutLargeProps;

export function OdsTimePickerFlyoutSmall(props: OdsTimePickerFlyoutSmallProps) {
  return <TimePickerFlyout {...props} size="small" />;
}
