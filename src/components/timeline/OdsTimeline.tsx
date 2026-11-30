import type { HTMLAttributes, ReactNode } from 'react';
import { OdsButton } from '../button';
import { OdsDivider } from '../divider';
import { OdsTimelineContent } from './OdsTimelineContent';
import { OdsTimelineIndicator, type OdsTimelineIndicatorProps } from './OdsTimelineIndicator';
import './OdsTimeline.css';

/**
 * ODS Timeline – Figma: "✅ Timeline" › ODS Timeline (118775:21221)
 * One timeline step: indicator + divider, status, content slot and action slot.
 * Stack several steps (e.g. in an `<ol>`) to build a timeline.
 */
export interface OdsTimelineProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Variant" */
  variant?: 'horizontal' | 'vertical';
  /** Figma "Status" */
  status?: ReactNode;
  /** Figma "Show Content Slot" */
  showContentSlot?: boolean;
  /** Figma "Content Slot" – defaults to [Sub] ODS Timeline Content */
  contentSlot?: ReactNode;
  /** Figma "Show Action Slot" */
  showActionSlot?: boolean;
  /** Figma "Action Slot" – defaults to an Outline/Small "Action" button */
  actionSlot?: ReactNode;
  /** Figma "Show Divider" */
  showDivider?: boolean;
  /** Nested indicator "Type" */
  indicatorType?: OdsTimelineIndicatorProps['type'];
  /** Nested indicator "Size" */
  indicatorSize?: OdsTimelineIndicatorProps['size'];
}

export function OdsTimeline({
  variant = 'horizontal', status = 'Status', showContentSlot = true, contentSlot, showActionSlot = true, actionSlot, showDivider = true,
  indicatorType = 'current', indicatorSize = 'standard', className, children, ...rest
}: OdsTimelineProps) {
  return (
    <div className={['ods-timeline', `ods-timeline--${variant}`, className].filter(Boolean).join(' ')} {...rest}>
      <div className="ods-timeline__step">
        <OdsTimelineIndicator type={indicatorType} size={indicatorSize} />
        {showDivider ? <OdsDivider className="ods-timeline__divider" variant={variant} /> : null}
      </div>
      <div className="ods-timeline__body">
        <div className="ods-timeline__status">{status}</div>
        {showContentSlot ? <div className="ods-timeline__content">{contentSlot ?? children ?? <OdsTimelineContent />}</div> : null}
        {showActionSlot ? <div className="ods-timeline__action">{actionSlot ?? <OdsButton variant="outline" size="small" label="Action" />}</div> : null}
      </div>
    </div>
  );
}
