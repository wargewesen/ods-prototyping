import type { HTMLAttributes, ReactNode } from 'react';
import { OdsButton } from '../../button';
import { OdsDivider } from '../../divider';
import { OdsContentPanelSegment } from './OdsContentPanelSegment';
import { PromoTimer } from './PromoTimer';
import './OdsCardPromo.css';

/**
 * @sub ODS Content Panel - Desktop – Figma: "⏳ Card - Promo" › [Sub] ODS Content Panel - Desktop (70154:2923)
 * White panel with carousel timer, title, segments, CTA and carousel controls.
 */
export interface OdsContentPanelDesktopProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Segments" */
  segments?: '1' | '2' | '3';
  /** Figma "Show Scrollbar" (also shows the divider above the actions) */
  showScrollbar?: boolean;
  /** Figma "Title Slot". Default: "Title Label" */
  titleSlot?: ReactNode;
  /** Segment texts */
  segmentTexts?: ReactNode[];
  buttonLabel?: ReactNode;
}

export function OdsContentPanelDesktop({ segments = '3', showScrollbar = true, titleSlot, segmentTexts, buttonLabel = 'Button label', className, ...rest }: OdsContentPanelDesktopProps) {
  const n = Number(segments);
  return (
    <div className={['ods-content-panel', 'ods-content-panel--desktop', className].filter(Boolean).join(' ')} {...rest}>
      <div className="ods-content-panel__card-content">
        <PromoTimer segments={n} />
        <div className="ods-content-panel__content">
          <div className="ods-content-panel__title">{titleSlot ?? 'Title Label'}</div>
          <div className="ods-content-panel__segments">
            {Array.from({ length: n }, (_, i) => <OdsContentPanelSegment key={i} text={segmentTexts?.[i]} showDivider={i < n - 1} />)}
          </div>
        </div>
      </div>
      <div className="ods-content-panel__actions-container">
        {showScrollbar && <OdsDivider />}
        <div className="ods-content-panel__actions">
          <OdsButton variant="primary" size="small" label={buttonLabel} />
          <PromoControls />
        </div>
      </div>
      {showScrollbar && <span className="ods-content-panel__scrollbar" aria-hidden="true"><span className="ods-content-panel__thumb" /></span>}
    </div>
  );
}

/** Previous / next / pause controls (outline button restricted to neutral+magenta, as in Figma) */
export function PromoControls() {
  return (
    <div className="ods-content-panel__controls">
      <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="navigation-left" label="Previous segment" />
      <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="navigation-right" label="Next segment" />
      <OdsButton variant="outline" size="small" buttonType="icon-only" buttonIcon="pause" label="Pause" data-ods-restricted="to-neutral-and-magenta" />
    </div>
  );
}
