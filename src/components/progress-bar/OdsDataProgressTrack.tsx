import type { HTMLAttributes } from 'react';
import './OdsDataProgressTrack.css';

/**
 * @sub
 * ODS Data Progress Track – Figma: "✅ Progress Bar" › [Sub] ODS Data Progress Track (9493:195079)
 * The track with start/end indicator dots and the filled progress part.
 */
export interface OdsDataProgressTrackProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Size" */
  size?: 'large' | 'medium' | 'small';
  /** Figma "Mode" */
  mode?: 'standard' | 'highlight' | 'error' | 'success' | 'disabled';
  /** Figma "Progress*" (0 % … 100 %) – any number 0–100 */
  progress?: number;
}

export function OdsDataProgressTrack({ size = 'large', mode = 'standard', progress = 0, className, ...rest }: OdsDataProgressTrackProps) {
  const pct = Math.max(0, Math.min(100, progress));
  return (
    <div
      className={['ods-data-progress-track', `ods-data-progress-track--${size}`, `ods-data-progress-track--${mode}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-data-progress-track__indicator" />
      <span className="ods-data-progress-track__indicator" />
      {mode !== 'disabled' && pct > 0 ? <span className="ods-data-progress-track__progress" style={{ width: `${pct}%` }} /> : null}
    </div>
  );
}
