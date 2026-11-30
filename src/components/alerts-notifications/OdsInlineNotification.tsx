import { OdsNotificationBase, type OdsNotificationCommonProps } from './OdsNotificationBase';

/**
 * ODS Inline Notification – Figma: "✅ Alerts & Notifications" › ODS Inline Notification (19231:45378)
 * In-content notification on a functional subtle background. Error/Warning use `role="alert"`, others `role="status"`.
 */
export interface OdsInlineNotificationProps extends OdsNotificationCommonProps {
  /** Figma "Mode" */
  mode?: 'error' | 'warning' | 'success' | 'informative';
}

const TEXT = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.';

export function OdsInlineNotification({ mode = 'error', showLinks = true, text = TEXT, ...rest }: OdsInlineNotificationProps) {
  return <OdsNotificationBase kind="inline-notification" mode={mode} showLinks={showLinks} text={text} {...rest} />;
}
