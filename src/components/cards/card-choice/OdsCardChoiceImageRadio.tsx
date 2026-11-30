import { OdsCardChoiceBase, type OdsCardChoiceCommonProps, type OdsCardChoiceImageProps } from './OdsCardChoiceBase';

/**
 * ODS Card Choice Image Radio – Figma: "⏳ Card - Choice" › [Legacy] ODS Card Choice Image Radio (74752:20562)
 * Selector: ODS Radio Icon (Large). Image (4:3) on top, selector on the right.
 */
export interface OdsCardChoiceImageRadioProps extends OdsCardChoiceCommonProps, OdsCardChoiceImageProps {}

export function OdsCardChoiceImageRadio({ ...props }: OdsCardChoiceImageRadioProps) {
  return <OdsCardChoiceBase control="radio" image {...props} />;
}
