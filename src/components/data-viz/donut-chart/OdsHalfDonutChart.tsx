import type { HTMLAttributes, ReactNode } from 'react';
import { chartRootModeAttrs } from '../shared';
import { Slices, sliceSummary, type OdsSliceDatum } from './slices';
import { DonutText } from './DonutText';
import './OdsDonutChart.css';

/**
 * ODS Half Donut Chart – Figma: "✅ Data Viz - Donut Chart" › ODS Half Donut Chart (96712:2778)
 * Figma "Sections" (1–3) = number of `data` items.
 */
export interface OdsHalfDonutChartProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  data: OdsSliceDatum[];
  /** Figma "Thickness" */
  thickness?: 'thick' | 'thin';
  /** Figma "Show Slices Slot" */
  showSlicesSlot?: boolean;
  /** Figma "Show Text Slot" */
  showTextSlot?: boolean;
  title?: ReactNode;
  description?: ReactNode;
  showTitle?: boolean;
  showSmallDescription?: boolean;
  /** Rendered width in px (Figma: 300 × 150) */
  size?: number;
  label: string;
}

export function OdsHalfDonutChart({
  data, thickness = 'thin', showSlicesSlot = true, showTextSlot = true, title = 'Title', description = 'Description',
  showTitle = true, showSmallDescription = true, size = 300, label, className, style, ...rest
}: OdsHalfDonutChartProps) {
  const S = 300;
  const inner = (thickness === 'thick' ? 0.46 : 0.6414) * 187.5;
  return (
    <figure role="img" aria-label={sliceSummary(label, data)} {...chartRootModeAttrs}
      className={['ods-half-donut-chart', `ods-half-donut-chart--${thickness}`, className].filter(Boolean).join(' ')} style={{ width: size, ...style }} {...rest}>
      <Slices block="ods-half-donut-chart" data={data}
        layout={{ width: S, height: S / 2, cx: S / 2, cy: S / 2, outer: S / 2, inner, start: Math.PI, sweep: Math.PI, gap: 4, corner: 3, showSlots: showSlicesSlot && thickness === 'thick' }} />
      {showTextSlot ? <DonutText title={title} description={description} showTitle={showTitle} showSmallDescription={showSmallDescription} /> : null}
    </figure>
  );
}
