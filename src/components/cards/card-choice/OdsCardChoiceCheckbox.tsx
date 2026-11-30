import { OdsCardChoiceBase, type OdsCardChoiceCommonProps, type OdsCardChoiceSelectorProps } from './OdsCardChoiceBase';

/**
 * ODS Card Choice Checkbox – Figma: "⏳ Card - Choice" › [Legacy] ODS Card Choice Checkbox (74752:25245)
 * Selector: ODS Checkbox Icon (Large).
 */
export interface OdsCardChoiceCheckboxProps extends OdsCardChoiceCommonProps, OdsCardChoiceSelectorProps {}

export function OdsCardChoiceCheckbox({ selectorPosition = 'left', ...props }: OdsCardChoiceCheckboxProps) {
  return <OdsCardChoiceBase control="checkbox" selectorPosition={selectorPosition} {...props} />;
}
