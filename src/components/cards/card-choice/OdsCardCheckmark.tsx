import { OdsCardChoiceBase, type OdsCardChoiceCommonProps, type OdsCardChoiceSelectorProps } from './OdsCardChoiceBase';

/**
 * ODS Card Checkmark – Figma: "⏳ Card - Choice" › [Legacy] ODS Card Checkmark (74752:17248)
 * Selector: Checkmark icon (shown when selected; hidden native checkbox).
 */
export interface OdsCardCheckmarkProps extends OdsCardChoiceCommonProps, Pick<OdsCardChoiceSelectorProps, 'selectorAlignment'> {}

export function OdsCardCheckmark({ ...props }: OdsCardCheckmarkProps) {
  return <OdsCardChoiceBase control="checkmark" {...props} />;
}
