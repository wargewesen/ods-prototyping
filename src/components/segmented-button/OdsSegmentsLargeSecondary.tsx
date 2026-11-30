import { OdsSegment, type OdsSegmentsProps } from './OdsSegment';

/**
 * @sub [Sub] ODS Segments Large Secondary – Figma: "✅ Segmented Button" (79543:1392)
 * One segment of OdsSegmentedButton (Size=large, Type=secondary).
 */
export type OdsSegmentsLargeSecondaryProps = OdsSegmentsProps;

export function OdsSegmentsLargeSecondary(props: OdsSegmentsLargeSecondaryProps) {
  return <OdsSegment size="large" segmentType="secondary" {...props} />;
}
