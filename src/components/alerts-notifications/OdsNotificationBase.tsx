import type { HTMLAttributes, ReactNode } from 'react';
import { OdsIcon } from '../../icons';
import { OdsButton } from '../button';
import { OdsLink } from '../link';
import './OdsNotificationBase.css';

/** Shared Figma props of ODS Toast / ODS Inline Notification / ODS Banner */
export interface OdsNotificationCommonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma "Show Title" */
  showTitle?: boolean;
  /** Figma "Title" */
  title?: ReactNode;
  /** Figma "Show Text" */
  showText?: boolean;
  /** Figma "Text" */
  text?: ReactNode;
  /** Figma "Show Links" */
  showLinks?: boolean;
  /** Figma "Show 2nd Link" */
  show2ndLink?: boolean;
  /** Content of the links row (defaults to one or two secondary ODS Links labelled "Link") */
  links?: ReactNode;
  /** Figma "Show Close Button" */
  showCloseButton?: boolean;
  /** Called by the close button */
  onClose?: () => void;
  /** Accessible label of the close button */
  closeLabel?: string;
}

type Mode = 'error' | 'warning' | 'success' | 'informative';
const ICON: Record<Mode, string> = { error: 'error', warning: 'warning', success: 'success', informative: 'information' };

/** @internal renders the common anatomy; `kind` selects Toast / Inline / Banner styling */
export function OdsNotificationBase({
  kind, mode, showTitle = true, title = 'Notification title', showText = true, text, showLinks = false, show2ndLink = true, links,
  showCloseButton = true, onClose, closeLabel = 'Close', className, role, ...rest
}: OdsNotificationCommonProps & { kind: 'toast' | 'inline-notification' | 'banner'; mode: Mode }) {
  const inverted = kind !== 'inline-notification';
  const block = `ods-${kind}`;
  const body = (
    <>
      <div className="ods-notification__main">
        <OdsIcon name={ICON[mode]} type="bold" className="ods-notification__icon" />
        <div className="ods-notification__content">
          {(showTitle || showText) && (
            <div className="ods-notification__texts">
              {showTitle && <p className="ods-notification__title">{title}</p>}
              {showText && <p className="ods-notification__text">{text}</p>}
            </div>
          )}
          {showLinks && (
            <div className="ods-notification__links" data-ods-restricted="to-neutral">
              {links ?? (<><OdsLink label="Link" type="secondary" href="#" />{show2ndLink && <OdsLink label="Link" type="secondary" href="#" />}</>)}
            </div>
          )}
        </div>
      </div>
      {showCloseButton && (
        <div className="ods-notification__close">
          <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="close" label={closeLabel} onClick={onClose} />
        </div>
      )}
    </>
  );
  return (
    <div
      role={role ?? (mode === 'error' || mode === 'warning' ? 'alert' : 'status')}
      data-ods-scheme={inverted ? 'inverted' : undefined}
      data-ods-restricted="to-neutral"
      className={['ods-notification', block, `${block}--${mode}`, `ods-notification--${mode}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {kind === 'banner' ? <div className="ods-banner__wrapper">{body}</div> : body}
    </div>
  );
}
