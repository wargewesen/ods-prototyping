import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { OdsButton } from '../../button';
import defaultDevice from './assets/device.png';
import './OdsCardNotification.css';
import { OdsCardsPreferredActions } from '../../preferred-content';

/**
 * [Sub] ODS Card Notification – Figma: "Card - Notification" › [Sub] ODS Card Notification (60728:3613)
 * @sub A notification card with title, text, close button, action and optional image. Used by ODS Card Notification Stack.
 * Pass `href` or `onClick` to make the whole card clickable (stretched link; close/action stay separately focusable).
 * Uses the `_restricted` mode "unrestricted" like Figma.
 */
export interface OdsCardNotificationProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  /** Figma "Title Label" */
  titleLabel?: ReactNode;
  /** Figma "Text" */
  text?: ReactNode;
  /** Figma "Show Text" */
  showText?: boolean;
  /** Figma "Show Close Button" */
  showCloseButton?: boolean;
  /** Called when the close button is pressed */
  onClose?: MouseEventHandler<HTMLButtonElement>;
  /** Accessible name of the close button */
  closeLabel?: string;
  /** Figma "Action Slot" – defaults to a primary small button */
  actionSlot?: ReactNode;
  /** Figma "Show Action Slot" */
  showActionSlot?: boolean;
  /** Figma "Image Slot" – defaults to a device image */
  imageSlot?: ReactNode;
  /** Figma "Show Image Slot" */
  showImageSlot?: boolean;
  /** Makes the card clickable */
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
}

const LOREM = 'Lorem ipsum dolor sit amet consectetur.';

export function OdsCardNotification({
  titleLabel = LOREM, text = LOREM, showText = true, showCloseButton = true, onClose, closeLabel = 'Close',
  actionSlot, showActionSlot = true, imageSlot, showImageSlot = true, href, onClick, className, ...rest
}: OdsCardNotificationProps) {
  const interactive = href !== undefined || onClick !== undefined;
  const cls = ['ods-card-notification', showImageSlot && 'ods-card-notification--image', interactive && 'ods-card-notification--interactive', className].filter(Boolean).join(' ');
  return (
    <div data-ods-restricted="unrestricted" className={cls} {...rest}>
      <div className="ods-card-notification__bg" aria-hidden="true">
        {showImageSlot && <div className="ods-card-notification__image">{imageSlot ?? <img className="ods-card-notification__image-img" src={defaultDevice} alt="" />}</div>}
      </div>
      {interactive && (href !== undefined
        ? <a className="ods-card-notification__link" href={href} onClick={onClick}><span className="ods-card-notification__sr">{titleLabel}</span></a>
        : <button type="button" className="ods-card-notification__link" onClick={onClick}><span className="ods-card-notification__sr">{titleLabel}</span></button>)}
      <div className="ods-card-notification__header">
        <div className="ods-card-notification__header-content">
          <div className="ods-card-notification__title">{titleLabel}</div>
          {showText && <div className="ods-card-notification__text">{text}</div>}
        </div>
        {showCloseButton && (
          <div className="ods-card-notification__close">
            <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="close" label={closeLabel} aria-label={closeLabel} onClick={onClose} />
          </div>
        )}
      </div>
      {showActionSlot && <div className="ods-card-notification__action">{actionSlot ?? <OdsCardsPreferredActions />}</div>}
    </div>
  );
}
