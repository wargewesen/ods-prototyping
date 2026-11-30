import { OdsCardChoiceBase, type OdsCardChoiceCommonProps, type OdsCardChoiceSelectorProps } from './OdsCardChoiceBase';

/**
 * ODS Card Choice Radio – Figma: "⏳ Card - Choice" › [Legacy] ODS Card Choice Radio (74752:12927)
 * Selector: ODS Radio Icon (Large).
 */
export interface OdsCardChoiceRadioProps extends OdsCardChoiceCommonProps, OdsCardChoiceSelectorProps {}

export function OdsCardChoiceRadio({ selectorPosition = 'left', ...props }: OdsCardChoiceRadioProps) {
  return <OdsCardChoiceBase control="radio" selectorPosition={selectorPosition} {...props} />;
}
