import { TextFieldIcon, type OdsTextFieldIconLargeProps } from './OdsTextFieldIconLarge';

/**
 * @sub [Sub] ODS Text Field Icon Small – Figma: "✅ Text Field" › 83664:7015
 * Same as the Large variant, with a 16px icon in the icon container.
 */
export type OdsTextFieldIconSmallProps = OdsTextFieldIconLargeProps;

export function OdsTextFieldIconSmall(props: OdsTextFieldIconSmallProps) {
  return <TextFieldIcon {...props} size="small" />;
}
