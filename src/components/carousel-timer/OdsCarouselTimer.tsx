import type { HTMLAttributes } from 'react';
import './OdsCarouselTimer.css';

/**
 * ODS Carousel Timer – Figma: "✅ Carousel Timer" › ODS Carousel Timer (47894:7560)
 * One segment per slide; segments before `current` are complete, `current` is in progress, the rest idle
 * (the Figma-only "ODS Timer Segment" Complete / In Progress / Idle). Set `duration` to animate the
 * current segment; `onSegmentComplete` fires when it fills.
 */
export interface OdsCarouselTimerProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Segments" */
  segments?: '1' | '2' | '3' | '4' | '5' | number;
  /** Index of the in-progress segment */
  current?: number;
  /** Static progress of the current segment, 0–100 (ignored while `duration` animates) */
  progress?: number;
  /** Animate the current segment over this many ms */
  duration?: number;
  /** Pause the animation */
  paused?: boolean;
  onSegmentComplete?: (index: number) => void;
}

export function OdsCarouselTimer({ segments = '1', current = 0, progress = 0, duration, paused = false, onSegmentComplete, className, ...rest }: OdsCarouselTimerProps) {
  const count = Number(segments);
  return (
    <div role="progressbar" aria-valuemin={1} aria-valuemax={count} aria-valuenow={current + 1} aria-label="Slide timer" className={['ods-carousel-timer', className].filter(Boolean).join(' ')} {...rest}>
      {Array.from({ length: count }, (_, i) => {
        const status = i < current ? 'complete' : i === current ? 'in-progress' : 'idle';
        const animated = status === 'in-progress' && duration !== undefined;
        return (
          <span key={i} className={['ods-carousel-timer__segment', `ods-carousel-timer__segment--${status}`].join(' ')}>
            {status !== 'idle' ? (
              <span
                key={animated ? `${i}-${duration}` : undefined}
                className={['ods-carousel-timer__progress', animated && 'ods-carousel-timer__progress--animated'].filter(Boolean).join(' ')}
                style={animated ? { animationDuration: `${duration}ms`, animationPlayState: paused ? 'paused' : 'running' } : { width: `${status === 'complete' ? 100 : Math.max(0, Math.min(100, progress))}%` }}
                onAnimationEnd={animated ? () => onSegmentComplete?.(i) : undefined}
              />
            ) : null}
            <span className="ods-carousel-timer__indicator" />
          </span>
        );
      })}
    </div>
  );
}
