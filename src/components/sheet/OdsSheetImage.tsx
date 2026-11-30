import { OdsSheetBase, type OdsSheetCommonProps } from './OdsSheetBase';

/**
 * ODS Sheet Image – Figma: "✅ Sheet" › ODS Sheet Image (108385:2538)
 * ODS Sheet with a 16:9 image on top, an [Sub] ODS Sheet Header Image and a floating subtle close button.
 * When scrolled, the image collapses and the header becomes compact with elevation.
 */
export interface OdsSheetImageProps extends OdsSheetCommonProps {
  /** Image URL (16:9) */
  imageSrc?: string;
  imageAlt?: string;
}

export function OdsSheetImage({ imageSrc, imageAlt, ...rest }: OdsSheetImageProps) {
  return <OdsSheetBase image={imageSrc ?? null} imageAlt={imageAlt} {...rest} />;
}
