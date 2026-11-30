import { OdsSegment, type OdsSegmentsProps } from './OdsSegment';

/**
 * @sub [Sub] ODS Segments Large – Figma: "✅ Segmented Button" (79543:1307)
 * One segment of OdsSegmentedButton (Size=large, Type=primary).
 */
export type OdsSegmentsLargeProps = OdsSegmentsProps;

export function OdsSegmentsLarge(props: OdsSegmentsLargeProps) {
  return <OdsSegment size="large" segmentType="primary" {...props} />;
}
