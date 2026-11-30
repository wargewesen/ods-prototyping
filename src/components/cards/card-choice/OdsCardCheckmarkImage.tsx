import { OdsCardChoiceBase, type OdsCardChoiceCommonProps, type OdsCardChoiceImageProps } from './OdsCardChoiceBase';

/**
 * ODS Card Checkmark Image – Figma: "⏳ Card - Choice" › [Legacy] ODS Card Checkmark Image (74752:18977)
 * Selector: Checkmark icon (shown when selected; hidden native checkbox). Image (4:3) on top, selector on the right.
 */
export interface OdsCardCheckmarkImageProps extends OdsCardChoiceCommonProps, OdsCardChoiceImageProps {}

export function OdsCardCheckmarkImage({ ...props }: OdsCardCheckmarkImageProps) {
  return <OdsCardChoiceBase control="checkmark" image {...props} />;
}
