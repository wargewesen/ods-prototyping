import { OdsSheetBase, type OdsSheetCommonProps } from './OdsSheetBase';

/**
 * ODS Sheet – Figma: "✅ Sheet" › ODS Sheet (108385:2599)
 * Modal side sheet on an ODS Dim: native `<dialog>` + `showModal()` (inert page, focus trap, Escape and dim click close,
 * focus returns to the trigger). Controlled (`open` + `onOpenChange`) or uncontrolled (`defaultOpen`).
 * The default header (title + close) mirrors the Figma-only "ODS Sheet Header No Image"; pass `headerSlot` to replace it.
 */
export type OdsSheetProps = OdsSheetCommonProps;

export function OdsSheet(props: OdsSheetProps) {
  return <OdsSheetBase {...props} />;
}
