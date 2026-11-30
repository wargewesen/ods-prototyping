import type { HTMLAttributes, ReactNode } from 'react';
import { OdsAvatar } from '../avatar';
import { OdsTypingAnimation } from './OdsTypingAnimation';
import './OdsChatBubble.css';

/**
 * ODS Chat Bubble – Figma: "✅ Chat Bubble" › ODS Chat Bubble (108178:8508)
 * One chat turn: optional avatar (incoming), a group of message bubbles and a footer with helper text (time) and actions.
 * The message group is "[Figma only] ODS Chat Text Group" in Figma; here pass `messages` (one bubble each) or `children`.
 */
export interface OdsChatBubbleProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Variant" */
  variant?: 'incoming' | 'outgoing';
  /** Figma "Show Avatar" (incoming only) */
  showAvatar?: boolean;
  /** Avatar to show; defaults to a small ODS Avatar */
  avatar?: ReactNode;
  /** Message bubbles (text or slot content); the first gets the "first message" corner */
  messages?: ReactNode[];
  /** Show the typing indicator as last bubble */
  typing?: boolean;
  /** Figma "Show Footer" */
  showFooter?: boolean;
  /** Figma "Show Helper Text" */
  showHelperText?: boolean;
  /** Figma "Helper Text" */
  helperText?: ReactNode;
  /** Figma "Show Actions" */
  showActions?: boolean;
  /** Figma "Action Slot" */
  actionSlot?: ReactNode;
}

export function OdsChatBubble({
  variant = 'incoming', showAvatar = true, avatar, messages, typing = false, showFooter = true, showHelperText = true,
  helperText = '19:12 pm', showActions = true, actionSlot, className, children, ...rest
}: OdsChatBubbleProps) {
  const items = messages ?? (children != null ? [children] : ['Message content']);
  const incoming = variant === 'incoming';
  return (
    <div className={['ods-chat-bubble', `ods-chat-bubble--${variant}`, className].filter(Boolean).join(' ')} data-ods-restricted="to-neutral" {...rest}>
      {incoming && (
        <div className="ods-chat-bubble__avatar">
          {showAvatar && (avatar ?? <OdsAvatar size="small" />)}
        </div>
      )}
      <div className="ods-chat-bubble__content">
        <div className="ods-chat-bubble__group">
          {items.map((m, i) => (
            <div key={i} className={['ods-chat-bubble__message', i === 0 && 'ods-chat-bubble__message--first', typeof m !== 'string' && 'ods-chat-bubble__message--slot'].filter(Boolean).join(' ')}>
              {m}
            </div>
          ))}
          {typing && <div className="ods-chat-bubble__message ods-chat-bubble__message--typing"><OdsTypingAnimation /></div>}
        </div>
        {showFooter && (showHelperText || (showActions && actionSlot != null)) && (
          <div className="ods-chat-bubble__footer">
            {showHelperText && <span className="ods-chat-bubble__helper-text">{helperText}</span>}
            {showActions && actionSlot != null && <div className="ods-chat-bubble__actions">{actionSlot}</div>}
          </div>
        )}
      </div>
    </div>
  );
}
