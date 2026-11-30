import { OdsNotificationBase, type OdsNotificationCommonProps } from './OdsNotificationBase';

/**
 * ODS Banner – Figma: "✅ Alerts & Notifications" › ODS Banner (19231:45427)
 * Full-width, inverted-scheme notification at the top of a page; content is capped at the Figma max width.
 */
export interface OdsBannerProps extends OdsNotificationCommonProps {
  /** Figma "Mode" */
  mode?: 'error' | 'warning' | 'success' | 'informative';
}

const TEXT = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.";

export function OdsBanner({ mode = 'error', showLinks = true, text = TEXT, ...rest }: OdsBannerProps) {
  return <OdsNotificationBase kind="banner" mode={mode} showLinks={showLinks} text={text} {...rest} />;
}
