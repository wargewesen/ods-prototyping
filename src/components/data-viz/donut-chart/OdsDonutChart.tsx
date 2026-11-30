import type { HTMLAttributes, ReactNode } from 'react';
import { chartRootModeAttrs } from '../shared';
import { Slices, sliceSummary, type OdsSliceDatum } from './slices';
import { DonutText } from './DonutText';
import './OdsDonutChart.css';

/**
 * ODS Donut Chart – Figma: "✅ Data Viz - Donut Chart" › ODS Donut Chart (96712:2463)
 * Figma "Sections" (1–7) = number of `data` items; slice sizes are proportional to the values.
 */
export interface OdsDonutChartProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  data: OdsSliceDatum[];
  /** Figma "Thickness" */
  thickness?: 'thick' | 'thin';
  /** Figma "Show Slices Slots" – renders each datum's `content` in its slice */
  showSlicesSlots?: boolean;
  /** Figma "Show Text Slot" */
  showTextSlot?: boolean;
  /** Text Slot › Title */
  title?: ReactNode;
  /** Text Slot › Description */
  description?: ReactNode;
  /** Text Slot › Show Title */
  showTitle?: boolean;
  /** Text Slot › Show Small Description */
  showSmallDescription?: boolean;
  /** Rendered width in px (Figma: 300) */
  size?: number;
  /** Accessible name; the slice shares are appended automatically */
  label: string;
}

export function OdsDonutChart({
  data, thickness = 'thick', showSlicesSlots = true, showTextSlot = true, title = 'Title', description = 'Description',
  showTitle = true, showSmallDescription = true, size = 300, label, className, style, ...rest
}: OdsDonutChartProps) {
  const S = 300;
  // Figma: ring = 375px ellipse arc clipped to 300px, innerRadius 0.46 (thick) / 0.6414 (thin) of 187.5
  const inner = (thickness === 'thick' ? 0.46 : 0.6414) * 187.5;
  return (
    <figure role="img" aria-label={sliceSummary(label, data)} {...chartRootModeAttrs}
      className={['ods-donut-chart', `ods-donut-chart--${thickness}`, className].filter(Boolean).join(' ')} style={{ width: size, ...style }} {...rest}>
      <Slices block="ods-donut-chart" data={data}
        layout={{ width: S, height: S, cx: S / 2, cy: S / 2, outer: S / 2, inner, start: -Math.PI / 2, sweep: Math.PI * 2, gap: 4, corner: 3, showSlots: showSlicesSlots && thickness === 'thick' }} />
      {showTextSlot ? <DonutText title={title} description={description} showTitle={showTitle} showSmallDescription={showSmallDescription} /> : null}
    </figure>
  );
}
