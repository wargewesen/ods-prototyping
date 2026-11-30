import type { HTMLAttributes } from 'react';
import { OdsIcon } from '../../icons';
import './OdsTimelineIndicator.css';

/**
 * @sub
 * ODS Timeline Indicator – Figma: "✅ Timeline" › [Sub] ODS Timeline Indicator (118775:21137)
 * Status dot inside a 32×32 box.
 */
export interface OdsTimelineIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma "Type" */
  type?: 'current' | 'next' | 'pending' | 'success' | 'error';
  /** Figma "Size" */
  size?: 'standard' | 'small';
}

const labels = { current: 'Current', next: 'Next', pending: 'Pending', success: 'Completed', error: 'Error' } as const;

export function OdsTimelineIndicator({ type = 'current', size = 'standard', className, ...rest }: OdsTimelineIndicatorProps) {
  let glyph = null;
  if (type === 'success' && size === 'standard') glyph = <OdsIcon className="ods-timeline-indicator__icon" name="checkmark" type="bold" size="small" />;
  if (type === 'error') glyph = <OdsIcon className="ods-timeline-indicator__icon" name="error" type={size === 'small' ? 'bold' : 'standard'} />;
  return (
    <span role="img" aria-label={labels[type]} className={['ods-timeline-indicator', `ods-timeline-indicator--${type}`, `ods-timeline-indicator--${size}`, className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-timeline-indicator__bg">
        <span className="ods-timeline-indicator__content">{glyph}</span>
      </span>
    </span>
  );
}
