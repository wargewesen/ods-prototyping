import type { HTMLAttributes, ReactNode } from 'react';
import './OdsLoadingSpinner.css';

/**
 * ODS Loading Spinner – Figma: "✅ Loading Spinner" › ODS Loading Spinner (79372:134)
 * Signals that the system is executing a process.
 * The Figma "[Sub] ODS Loading Spinner Large/Small/XSmall" Position=1…6 frames are
 * implemented as a CSS keyframe animation of four 101° arcs (see OdsLoadingSpinner.css).
 */
export interface OdsLoadingSpinnerProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Label Text" */
  labelText?: ReactNode;
  /** Figma "Variant" – Standard = accent, White = for dark/accent surfaces, Black = neutral */
  variant?: 'standard' | 'white' | 'black';
  /** Figma "Size" – 48 / 24 / 16 px */
  size?: 'large' | 'small' | 'x-small';
  /** Figma "Label Alignment" */
  labelAlignment?: 'horizontal' | 'vertical' | 'none';
}

// Ring geometry in a 48-unit viewBox: outer radius 24, Figma innerRadius 0.85 → 3.6 wide ring, 101° arcs.
const R = 22.2;
const C = 2 * Math.PI * R;
const ARC = (101 / 360) * C;

export function OdsLoadingSpinner({
  labelText = 'Loading …',
  variant = 'standard',
  size = 'large',
  labelAlignment = 'none',
  className,
  ...rest
}: OdsLoadingSpinnerProps) {
  const hasLabel = labelAlignment !== 'none';
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={hasLabel ? undefined : typeof labelText === 'string' ? labelText : 'Loading'}
      className={['ods-loading-spinner', `ods-loading-spinner--${variant}`, `ods-loading-spinner--${size}`, `ods-loading-spinner--${labelAlignment}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-loading-spinner__container" aria-hidden="true">
        <svg className="ods-loading-spinner__svg" viewBox="0 0 48 48" focusable="false">
          {[1, 2, 3, 4].map((i) => (
            <circle
              key={i}
              className={`ods-loading-spinner__arc ods-loading-spinner__arc--${i}`}
              cx="24"
              cy="24"
              r={R}
              fill="none"
              strokeDasharray={`${ARC} ${C}`}
            />
          ))}
        </svg>
      </span>
      {hasLabel ? <span className="ods-loading-spinner__label">{labelText}</span> : null}
    </div>
  );
}
