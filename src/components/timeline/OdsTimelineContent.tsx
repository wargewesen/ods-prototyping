import type { HTMLAttributes, ReactNode } from 'react';
import './OdsTimelineContent.css';

/**
 * @sub
 * ODS Timeline Content – Figma: "✅ Timeline" › [Sub] ODS Timeline Content (118775:21176)
 * Default content of the timeline's Content Slot.
 */
export interface OdsTimelineContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Show Main Text" */
  showMainText?: boolean;
  /** Figma "Main Left Text" */
  mainLeftText?: ReactNode;
  /** Figma "Show Main Right Text" */
  showMainRightText?: boolean;
  /** Figma "Main Right Text" */
  mainRightText?: ReactNode;
  /** Figma "Show Description" */
  showDescription?: boolean;
  /** Figma "Description" */
  description?: ReactNode;
}

export function OdsTimelineContent({
  showMainText = true, mainLeftText = 'Left Text', showMainRightText = true, mainRightText = 'Right Text', showDescription = true, description = 'Description', className, ...rest
}: OdsTimelineContentProps) {
  return (
    <div className={['ods-timeline-content', className].filter(Boolean).join(' ')} {...rest}>
      {showMainText ? (
        <div className="ods-timeline-content__main">
          <span className="ods-timeline-content__left">{mainLeftText}</span>
          {showMainRightText ? <span className="ods-timeline-content__right">{mainRightText}</span> : null}
        </div>
      ) : null}
      {showDescription ? <p className="ods-timeline-content__description">{description}</p> : null}
    </div>
  );
}
