import { OdsCardChoiceBase, type OdsCardChoiceCommonProps, type OdsCardChoiceImageProps } from './OdsCardChoiceBase';

/**
 * ODS Card Choice Image Checkbox – Figma: "⏳ Card - Choice" › [Legacy] ODS Card Choice Image Checkbox (74752:22123)
 * Selector: ODS Checkbox Icon (Large). Image (4:3) on top, selector on the right.
 */
export interface OdsCardChoiceImageCheckboxProps extends OdsCardChoiceCommonProps, OdsCardChoiceImageProps {}

export function OdsCardChoiceImageCheckbox({ ...props }: OdsCardChoiceImageCheckboxProps) {
  return <OdsCardChoiceBase control="checkbox" image {...props} />;
}
