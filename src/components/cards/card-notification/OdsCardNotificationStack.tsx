import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { OdsButton } from '../../button';
import { OdsCardNotification, type OdsCardNotificationProps } from './OdsCardNotification';
import './OdsCardNotificationStack.css';

/**
 * ODS Card Notification Stack – Figma: "Card - Notification" › ODS Card Notification Stack (60728:3704)
 * The newest notification on top; up to two more peek out 12px below it, plus a "View All" button.
 */
export interface OdsCardNotificationStackProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Show Second Card" */
  showSecondCard?: boolean;
  /** Figma "Show Third Card" */
  showThirdCard?: boolean;
  /** Figma "Show Action" – the View All button */
  showAction?: boolean;
  /** Figma "View All" – alignment of the View All button */
  viewAll?: 'centered' | 'right-side' | 'left-side';
  /** Notifications, newest first (first three are rendered) */
  cards?: OdsCardNotificationProps[];
  viewAllLabel?: ReactNode;
  onViewAllClick?: MouseEventHandler<HTMLButtonElement>;
}

export function OdsCardNotificationStack({
  showSecondCard = true, showThirdCard = true, showAction = true, viewAll = 'centered',
  cards = [{}, { showImageSlot: false, showText: false, showActionSlot: false }, { showImageSlot: false, showText: false, showActionSlot: false, showCloseButton: false }],
  viewAllLabel = 'View All', onViewAllClick, className, ...rest
}: OdsCardNotificationStackProps) {
  const [first, second, third] = cards;
  const peek = (card: OdsCardNotificationProps | undefined, level: 2 | 3) => card && (
    <div className={`ods-card-notification-stack__holder ods-card-notification-stack__holder--${level}`} aria-hidden="true" inert>
      <OdsCardNotification {...card} className="ods-card-notification-stack__peek" />
    </div>
  );
  return (
    <div className={['ods-card-notification-stack', `ods-card-notification-stack--view-all-${viewAll}`, className].filter(Boolean).join(' ')} {...rest}>
      {first && <OdsCardNotification {...first} className={['ods-card-notification-stack__first', first.className].filter(Boolean).join(' ')} />}
      {showSecondCard && peek(second, 2)}
      {showThirdCard && showSecondCard && peek(third, 3)}
      {showAction && (
        <div className="ods-card-notification-stack__view-all">
          <OdsButton variant="ghost" size="small" label={viewAllLabel} rightIcon buttonIcon="navigation-right" onClick={onViewAllClick} />
        </div>
      )}
    </div>
  );
}
