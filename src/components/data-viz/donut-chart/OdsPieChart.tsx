import type { HTMLAttributes } from 'react';
import { chartRootModeAttrs } from '../shared';
import { Slices, sliceSummary, type OdsSliceDatum } from './slices';
import './OdsDonutChart.css';

/**
 * ODS Pie Chart – Figma: "✅ Data Viz - Donut Chart" › ODS Pie Chart (96712:2855)
 * Figma "Sections" (1–7) = number of `data` items.
 */
export interface OdsPieChartProps extends HTMLAttributes<HTMLElement> {
  data: OdsSliceDatum[];
  /** Figma "Show Slices Slots" */
  showSlicesSlots?: boolean;
  /** Rendered width in px (Figma: 300) */
  size?: number;
  label: string;
}

export function OdsPieChart({ data, showSlicesSlots = true, size = 300, label, className, style, ...rest }: OdsPieChartProps) {
  const S = 300;
  return (
    <figure role="img" aria-label={sliceSummary(label, data)} {...chartRootModeAttrs}
      className={['ods-pie-chart', className].filter(Boolean).join(' ')} style={{ width: size, ...style }} {...rest}>
      <Slices block="ods-pie-chart" data={data}
        layout={{ width: S, height: S, cx: S / 2, cy: S / 2, outer: S / 2, inner: 0, start: -Math.PI / 2, sweep: Math.PI * 2, gap: 2, corner: 1, showSlots: showSlicesSlots }} />
    </figure>
  );
}
