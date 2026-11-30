import { GlobalHeaderBase, type OdsGlobalHeaderBaseProps } from './GlobalHeaderBase';

/**
 * ODS Slim Global Header – Figma: "✅ Global Header" › ODS Slim Global Header (68546:14386)
 * One row: application name, topics and tool buttons.
 */
export type OdsSlimGlobalHeaderProps = OdsGlobalHeaderBaseProps;

export function OdsSlimGlobalHeader(props: OdsSlimGlobalHeaderProps) {
  return <GlobalHeaderBase variant={{ type: 'slim', showTools: false, showSecondaryLinks: false, showPrimaryLinks: true, showLanguageSelection: false }} {...props} />;
}
