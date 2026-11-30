import { DatePickerFlyout, type OdsDatePickerFlyoutLargeProps } from './OdsDatePickerFlyoutLarge';

/**
 * @sub [Sub] ODS Date Picker Flyout Small – Figma: "✅ Date Picker" › 52939:12739
 * Compact calendar (424px wide, 44px day cells).
 */
export type OdsDatePickerFlyoutSmallProps = OdsDatePickerFlyoutLargeProps;

export function OdsDatePickerFlyoutSmall(props: OdsDatePickerFlyoutSmallProps) {
  return <DatePickerFlyout {...props} size="small" />;
}
