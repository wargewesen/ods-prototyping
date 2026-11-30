import { OdsCardChoiceBase, type OdsCardChoiceCommonProps, type OdsCardChoiceImageProps } from './OdsCardChoiceBase';

/**
 * ODS Card Choice Image Switch – Figma: "⏳ Card - Choice" › [Legacy] ODS Card Choice Image Switch (74752:23684)
 * Selector: ODS Switch Icon (Small). Image (4:3) on top, selector on the right.
 */
export interface OdsCardChoiceImageSwitchProps extends OdsCardChoiceCommonProps, OdsCardChoiceImageProps {}

export function OdsCardChoiceImageSwitch({ ...props }: OdsCardChoiceImageSwitchProps) {
  return <OdsCardChoiceBase control="switch" image {...props} />;
}
