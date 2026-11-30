import type { HTMLAttributes, ReactNode } from 'react';
import { OdsDivider } from '../../divider';
import './OdsCardPromo.css';

/**
 * @sub ODS Content Panel Segment – Figma: "⏳ Card - Promo" › [Sub] ODS Content Panel Segment (70154:3027)
 */
export interface OdsContentPanelSegmentProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Text" */
  text?: ReactNode;
  /** Figma "Show Divider" */
  showDivider?: boolean;
}

export function OdsContentPanelSegment({ text = 'Segment text', showDivider = true, className, ...rest }: OdsContentPanelSegmentProps) {
  return (
    <div className={['ods-content-panel-segment', className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-content-panel-segment__text">{text}</span>
      {showDivider && <OdsDivider />}
    </div>
  );
}
