import { OdsCardChoiceBase, type OdsCardChoiceCommonProps, type OdsCardChoiceSelectorProps } from './OdsCardChoiceBase';

/**
 * ODS Card Choice Switch – Figma: "⏳ Card - Choice" › [Legacy] ODS Card Choice Switch (74752:29567)
 * Selector: ODS Switch Icon (Small).
 */
export interface OdsCardChoiceSwitchProps extends OdsCardChoiceCommonProps, OdsCardChoiceSelectorProps {}

export function OdsCardChoiceSwitch({ selectorPosition = 'left', ...props }: OdsCardChoiceSwitchProps) {
  return <OdsCardChoiceBase control="switch" selectorPosition={selectorPosition} {...props} />;
}
