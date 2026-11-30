import type { HTMLAttributes, ReactNode } from 'react';
import { OdsButton } from '../../button';
import { PromoControls } from './OdsContentPanelDesktop';
import { PromoTimer } from './PromoTimer';
import './OdsCardPromo.css';

/**
 * @sub ODS Content Panel - Mobile – Figma: "⏳ Card - Promo" › [Sub] ODS Content Panel - Mobile (70154:2987)
 */
export interface OdsContentPanelMobileProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Segments" */
  segments?: '1' | '2' | '3';
  /** Figma "Title Slot". Default: "Title Label" */
  titleSlot?: ReactNode;
  /** Figma "Segment Text" */
  segmentText?: ReactNode;
  buttonLabel?: ReactNode;
}

export function OdsContentPanelMobile({ segments = '3', titleSlot, segmentText = 'Segment text', buttonLabel = 'Learn more', className, ...rest }: OdsContentPanelMobileProps) {
  return (
    <div className={['ods-content-panel', 'ods-content-panel--mobile', className].filter(Boolean).join(' ')} {...rest}>
      <div className="ods-content-panel__card-content">
        <PromoTimer segments={Number(segments)} />
        <div className="ods-content-panel__content">
          <div className="ods-content-panel__title">{titleSlot ?? 'Title Label'}</div>
          <span className="ods-content-panel__segment-text">{segmentText}</span>
        </div>
      </div>
      <div className="ods-content-panel__actions">
        <OdsButton variant="primary" size="small" label={buttonLabel} />
        <PromoControls />
      </div>
    </div>
  );
}
