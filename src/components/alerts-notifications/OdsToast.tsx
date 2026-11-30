import { OdsNotificationBase, type OdsNotificationCommonProps } from './OdsNotificationBase';

/**
 * ODS Toast – Figma: "✅ Alerts & Notifications" › ODS Toast (19231:45353)
 * Short-lived, inverted-scheme notification (`role="status"`).
 */
export interface OdsToastProps extends OdsNotificationCommonProps {
  /** Figma "Mode" */
  mode?: 'success' | 'informative';
}

const TEXT = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.';

export function OdsToast({ mode = 'success', showLinks = false, text = TEXT, ...rest }: OdsToastProps) {
  return <OdsNotificationBase kind="toast" mode={mode} showLinks={showLinks} text={text} {...rest} />;
}
