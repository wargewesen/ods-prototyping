import { OdsSegment, type OdsSegmentsProps } from './OdsSegment';

/**
 * @sub [Sub] ODS Segments Small – Figma: "✅ Segmented Button" (79543:1477)
 * One segment of OdsSegmentedButton (Size=small, Type=primary).
 */
export type OdsSegmentsSmallProps = OdsSegmentsProps;

export function OdsSegmentsSmall(props: OdsSegmentsSmallProps) {
  return <OdsSegment size="small" segmentType="primary" {...props} />;
}
