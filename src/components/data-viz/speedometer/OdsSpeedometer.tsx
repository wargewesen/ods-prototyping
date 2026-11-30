import type { HTMLAttributes, ReactNode } from 'react';
import { polar } from '../shared';
import { A0, A1, CX, CY, VB } from './geometry';
import { OdsSpeedometerCycleLineIndicator } from './OdsSpeedometerCycleLineIndicator';
import { OdsSpeedometerContentSlot } from './OdsSpeedometerContentSlot';
import './OdsSpeedometer.css';

/**
 * ODS Speedometer – Figma: "✅ Data Viz - Speedometer" › ODS Speedometer (96963:33950)
 * Gauge with metric labels around the arc. `value` is mapped piecewise-linearly between the
 * metrics, which are spread evenly along the arc (as in Figma: 0 1 5 10 20 50 100 125).
 */
export interface OdsSpeedometerProps extends HTMLAttributes<HTMLElement> {
  value: number;
  /** Tick values shown around the arc (Figma "Metric Slot" numbers) */
  metrics?: number[];
  /** Figma "Show Metrics" */
  showMetrics?: boolean;
  /** Figma "Show Content" */
  showContent?: boolean;
  /** Figma "Content Slot" – defaults to OdsSpeedometerContentSlot with the value and `unit` */
  contentSlot?: ReactNode;
  /** Helper text of the default content slot */
  unit?: ReactNode;
  /** Colour of the progress arc (Cycle Line Indicator "Colour") */
  colour?: 'neutral' | 'secondary';
  formatMetric?: (v: number) => string;
  /** Rendered size in px (Figma: 383) */
  size?: number;
  /** Accessible name, e.g. "Download speed" */
  label: string;
}

/** value → fraction of the arc */
export function speedometerFraction(value: number, metrics: number[]) {
  const n = metrics.length;
  if (n < 2) return 0;
  if (value <= metrics[0]) return 0;
  for (let i = 1; i < n; i++) if (value <= metrics[i]) return (i - 1 + (value - metrics[i - 1]) / (metrics[i] - metrics[i - 1] || 1)) / (n - 1);
  return 1;
}

const BOX = 383, PAD = 12, LABEL_R = 167;

export function OdsSpeedometer({
  value, metrics = [0, 1, 5, 10, 20, 50, 100, 125], showMetrics = true, showContent = true, contentSlot, unit = 'mb/s',
  colour = 'neutral', formatMetric = String, size = BOX, label, className, style, ...rest
}: OdsSpeedometerProps) {
  const frac = speedometerFraction(value, metrics);
  const cx = PAD + CX, cy = PAD + CY;
  return (
    <figure role="img" aria-label={`${label}: ${value}${typeof unit === 'string' ? ` ${unit}` : ''} (scale ${metrics[0]}–${metrics[metrics.length - 1]})`}
      className={['ods-speedometer', className].filter(Boolean).join(' ')} style={{ width: size, height: size, ...style }} {...rest}>
      <OdsSpeedometerCycleLineIndicator className="ods-speedometer__indicator" percentage={frac * 100} colour={colour} size={undefined} />
      {showMetrics ? metrics.map((m, i) => {
        const [x, y] = polar(cx, cy, LABEL_R, A0 + (i / Math.max(1, metrics.length - 1)) * (A1 - A0));
        return <span key={i} className="ods-speedometer__metric" style={{ left: `${(x / BOX) * 100}%`, top: `${(y / BOX) * 100}%` }} aria-hidden="true">{formatMetric(m)}</span>;
      }) : null}
      {showContent ? (
        <div className="ods-speedometer__content" style={{ left: `${(cx / BOX) * 100}%`, top: `${(cy / BOX) * 100}%` }} aria-hidden="true">
          {contentSlot ?? <OdsSpeedometerContentSlot title={value} helperText={unit} showHelperText={unit != null} />}
        </div>
      ) : null}
    </figure>
  );
}

export const SPEEDOMETER_VIEWBOX = VB;
