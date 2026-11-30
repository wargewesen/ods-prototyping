import type { HTMLAttributes, ReactNode } from 'react';
import { OdsButton } from '../../button';
import { OdsCardContentBasic } from '../../preferred-content';
import './OdsCardBasic.css';

/**
 * ODS Card Basic – Figma: "⏳ Card - Basic - Image" › [Legacy] ODS Card Basic (52940:9078)
 * Legacy content card (the page is in progress in Figma). No card/section mode is set by the component:
 * the background is `colours/basic/background-card` of the surrounding context.
 * State (hover / pressed / focus) is CSS: the background grows 4px on hover, focus draws the ODS focus ring.
 * The Figma set is documented at breakpoint XL Desktop (6 / 3 column widths).
 */
export interface OdsCardBasicProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Size" */
  size?: 'small' | 'medium' | 'large';
  /** Figma "Custom Height" – the card fills the height given by its parent, the action slot sticks to the bottom */
  customHeight?: boolean;
  /** Figma "Content Slot" (also accepts children). Default: [Pref Cont] ODS Card Content Basic */
  contentSlot?: ReactNode;
  /** Figma "Show Action Slot" */
  showActionSlot?: boolean;
  /** Figma "Action Slot". Default: one small primary button ([Pref Cont] ODS Cards Preferred Actions / Single Action) */
  actionSlot?: ReactNode;
}

export function OdsCardBasic({
  size = 'large', customHeight = false, contentSlot, children, showActionSlot = true, actionSlot, className, ...rest
}: OdsCardBasicProps) {
  return (
    <div
      className={['ods-card-basic', `ods-card-basic--${size}`, customHeight && 'ods-card-basic--custom-height', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className="ods-card-basic__content">
        <span className="ods-card-basic__bg" aria-hidden="true" />
        <div className="ods-card-basic__copy">{contentSlot ?? children ?? <OdsCardContentBasic />}</div>
        {showActionSlot && (
          <div className="ods-card-basic__actions">{actionSlot ?? <OdsButton label="Button label" variant="primary" size="small" />}</div>
        )}
      </div>
    </div>
  );
}
