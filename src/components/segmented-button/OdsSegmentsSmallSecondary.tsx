import { OdsSegment, type OdsSegmentsProps } from './OdsSegment';

/**
 * @sub [Sub] ODS Segments Small Secondary – Figma: "✅ Segmented Button" (79543:1562)
 * One segment of OdsSegmentedButton (Size=small, Type=secondary).
 */
export type OdsSegmentsSmallSecondaryProps = OdsSegmentsProps;

export function OdsSegmentsSmallSecondary(props: OdsSegmentsSmallSecondaryProps) {
  return <OdsSegment size="small" segmentType="secondary" {...props} />;
}
