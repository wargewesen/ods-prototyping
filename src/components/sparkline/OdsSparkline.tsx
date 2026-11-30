import { useId, type SVGProps } from 'react';
import './OdsSparkline.css';

type Pct = '0%' | '25%' | '50%' | '75%' | '100%';

/**
 * ODS Sparkline – Figma: "✅ Sparkline" › ODS Sparkline (52946:7568)
 * Tiny SVG progress indicator: 8 bars of varying height, or a rounded progress bar,
 * with start/end dot indicators. Geometry mirrors the Figma sizing tokens 1:1
 * (bars: sizing-component-3/4 wide, 2px gap; bar: sizing-component-4 high).
 */
export interface OdsSparklineProps extends Omit<SVGProps<SVGSVGElement>, 'type'> {
  /** Figma "Type" */
  type?: 'progress-bar' | 'bars';
  /** Figma "Size" */
  size?: 'small' | 'large';
  /** Figma "Percentage" – the Figma steps or any number 0–100 */
  percentage?: Pct | number;
  /** Accessible label; defaults to "<n>%" */
  label?: string;
}

// Bar heights in px = Figma sizing tokens (small: 6,7,6,5,4,6,7,5 · large: 10,12,10,8,7,10,12,8)
const BARS = {
  small: { w: 4, gap: 2, h: [12, 16, 12, 10, 8, 12, 16, 10], dotInset: 0 },
  large: { w: 8, gap: 2, h: [24, 32, 24, 20, 16, 24, 32, 20], dotInset: 2 },
};
const BAR_TRACK = { small: 56, large: 120 };
const DOT = 4;

export function OdsSparkline({ type = 'bars', size = 'small', percentage = '0%', label, className, ...rest }: OdsSparklineProps) {
  const clipId = useId();
  const pct = Math.max(0, Math.min(100, typeof percentage === 'number' ? percentage : parseFloat(percentage)));
  const cls = ['ods-sparkline', `ods-sparkline--${type}`, `ods-sparkline--${size}`, className].filter(Boolean).join(' ');
  const a11y = { role: 'img', 'aria-label': label ?? `${Math.round(pct)}%` } as const;

  if (type === 'progress-bar') {
    const w = BAR_TRACK[size];
    const h = 8;
    return (
      <svg className={cls} width={w} height={h} viewBox={`0 0 ${w} ${h}`} {...a11y} {...rest}>
        <defs><clipPath id={clipId}><rect width={w} height={h} rx={h / 2} /></clipPath></defs>
        <g clipPath={`url(#${clipId})`}>
          <rect className="ods-sparkline__track" width={w} height={h} />
          <rect className="ods-sparkline__fill" width={(w * pct) / 100} height={h} />
        </g>
        <rect className="ods-sparkline__dot" x={2} y={2} width={DOT} height={DOT} rx={DOT / 2} />
        <rect className="ods-sparkline__dot" x={w - 2 - DOT} y={2} width={DOT} height={DOT} rx={DOT / 2} />
      </svg>
    );
  }

  const g = BARS[size];
  const max = Math.max(...g.h);
  const w = g.h.length * g.w + (g.h.length - 1) * g.gap;
  const filled = Math.round((pct / 100) * g.h.length);
  const dot = (i: number) => {
    const x = i * (g.w + g.gap) + (g.w - DOT) / 2;
    return <rect className="ods-sparkline__dot" x={x} y={max - g.dotInset - DOT} width={DOT} height={DOT} rx={DOT / 2} />;
  };
  return (
    <svg className={cls} width={w} height={max} viewBox={`0 0 ${w} ${max}`} {...a11y} {...rest}>
      {g.h.map((bh, i) => (
        <rect key={i} className={i < filled ? 'ods-sparkline__fill' : 'ods-sparkline__track'} x={i * (g.w + g.gap)} y={max - bh} width={g.w} height={bh} rx={g.w / 2} />
      ))}
      {dot(0)}
      {dot(g.h.length - 1)}
    </svg>
  );
}
