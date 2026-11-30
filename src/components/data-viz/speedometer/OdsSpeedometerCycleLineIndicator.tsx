import type { SVGProps } from 'react';
import { arcPath, polar } from '../shared';
import { A0, A1, CX, CY, R_MID, THICK, VB, angleAt } from './geometry';
import './OdsSpeedometer.css';

/**
 * @sub [Sub] ODS Speedometer Cycle Line Indicator – Figma: "✅ Data Viz - Speedometer" › (96963:33811)
 * Ring track + progress arc with round ends and dot indicators.
 */
export interface OdsSpeedometerCycleLineIndicatorProps extends Omit<SVGProps<SVGSVGElement>, 'colour'> {
  /** Figma "Percentage" (0 | 25 | 50 | 75 | 100 – any value 0–100 is accepted) */
  percentage?: number;
  /** Figma "Colour" – Neutral = accent, Secondary = secondary scheme background */
  colour?: 'neutral' | 'secondary';
  /** Rendered size in px (Figma sub component 37, inside the speedometer 359) */
  size?: number;
}

export function OdsSpeedometerCycleLineIndicator({ percentage = 0, colour = 'neutral', size = 37, className, ...rest }: OdsSpeedometerCycleLineIndicatorProps) {
  const p = Math.max(0, Math.min(100, percentage)) / 100;
  const aP = angleAt(p);
  const dot = (a: number, cls: string) => { const [x, y] = polar(CX, CY, R_MID, a); return <circle className={`ods-speedometer-indicator__dot ${cls}`} cx={x} cy={y} r={4} />; };
  return (
    <svg viewBox={`0 0 ${VB} ${VB}`} width={size} height={size} aria-hidden="true" focusable="false"
      className={['ods-speedometer-indicator', `ods-speedometer-indicator--${colour}`, className].filter(Boolean).join(' ')} {...rest}>
      <path className="ods-speedometer-indicator__track" d={arcPath(CX, CY, R_MID, A0, A1)} strokeWidth={THICK} />
      {p > 0 ? (
        <g {...(colour === 'secondary' ? { 'data-ods-scheme': 'secondary' } : {})}>
          {p < 1e-3 ? null : <path className="ods-speedometer-indicator__progress" d={arcPath(CX, CY, R_MID, A0, aP)} strokeWidth={THICK} />}
        </g>
      ) : null}
      {dot(A0, p > 0 ? 'is-on' : 'is-off')}
      {p > 0 ? dot(aP, 'is-on') : null}
      {p < 1 ? dot(A1, 'is-off') : null}
    </svg>
  );
}
