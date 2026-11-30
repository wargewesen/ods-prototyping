import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { OdsButton } from '../button';
import { OdsDivider } from '../divider';
import './OdsDialogPanel.css';

/**
 * Internal panel shared by ODS Dialog and ODS Non-modal Dialog (same Figma anatomy):
 * Header Container (title + close) › Scroll Container (text section, content slot) › Action Slot Container.
 */
export interface OdsDialogPanelProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  showTitle?: boolean;
  headerText?: ReactNode;
  showTextSection?: boolean;
  bodyText?: ReactNode;
  showContentSlot?: boolean;
  contentSlot?: ReactNode;
  showActionSlot?: boolean;
  actionSlot?: ReactNode;
  showCloseButton?: boolean;
  stickyButton?: boolean;
  /** Figma "Show Scrollbar" / "Scrollable" – shows the header/action dividers and lets the content scroll */
  scrollable?: boolean;
  /** Accessible label of the close button */
  closeLabel?: string;
  onClose?: () => void;
  /** ids forwarded to the outer element for aria-labelledby / aria-describedby */
  titleId?: string;
  bodyId?: string;
}

export function OdsDialogPanel({
  showTitle = true, headerText = 'Label', showTextSection = true, bodyText, showContentSlot = true, contentSlot,
  showActionSlot = true, actionSlot, showCloseButton = true, stickyButton = false, scrollable = false,
  closeLabel = 'Close', onClose, titleId, bodyId, className, children, ...rest
}: OdsDialogPanelProps) {
  const fallbackId = useId();
  const tId = titleId ?? `${fallbackId}-title`;
  const bId = bodyId ?? `${fallbackId}-body`;
  const content = children ?? contentSlot;
  const actions = showActionSlot && actionSlot != null ? (
    <div className="ods-dialog-panel__actions">
      {scrollable && <OdsDivider />}
      <div className="ods-dialog-panel__action-slot">{actionSlot}</div>
    </div>
  ) : null;
  return (
    <div
      className={['ods-dialog-panel', stickyButton && 'ods-dialog-panel--sticky-button', scrollable && 'ods-dialog-panel--scrollable', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className="ods-dialog-panel__header">
        <div className="ods-dialog-panel__title-container">
          {showTitle && <h2 className="ods-dialog-panel__title" id={tId}>{headerText}</h2>}
        </div>
        {scrollable && <OdsDivider />}
        {showCloseButton && (
          <OdsButton
            className="ods-dialog-panel__close" variant="ghost" size="small" buttonType="icon-only" buttonIcon="close"
            label={closeLabel} onClick={onClose}
          />
        )}
      </div>
      <div className="ods-dialog-panel__scroll">
        {showTextSection && bodyText != null && <div className="ods-dialog-panel__text-section"><p className="ods-dialog-panel__text" id={bId}>{bodyText}</p></div>}
        {showContentSlot && content != null && <div className="ods-dialog-panel__content-slot">{content}</div>}
        {!stickyButton && actions}
      </div>
      {stickyButton && actions}
    </div>
  );
}
