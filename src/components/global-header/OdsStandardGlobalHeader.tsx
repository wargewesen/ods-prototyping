import { GlobalHeaderBase, type OdsGlobalHeaderBaseProps } from './GlobalHeaderBase';

/**
 * ODS Standard Global Header – Figma: "✅ Global Header" › ODS Standard Global Header (68546:13740)
 * Two rows on desktop (secondary navigation + topics/tools), one row when scrolled, logo + icon menu on tablet/mobile.
 */
export interface OdsStandardGlobalHeaderProps extends OdsGlobalHeaderBaseProps {
  /** Figma "Show Tools" */
  showTools?: boolean;
  /** Figma "Show Secondary Links" */
  showSecondaryLinks?: boolean;
  /** Figma "Show Primary Links" */
  showPrimaryLinks?: boolean;
  /** Figma "Show Language Selection" */
  showLanguageSelection?: boolean;
}

export function OdsStandardGlobalHeader({ showTools = true, showSecondaryLinks = true, showPrimaryLinks = true, showLanguageSelection = true, ...rest }: OdsStandardGlobalHeaderProps) {
  return <GlobalHeaderBase variant={{ type: 'standard', showTools, showSecondaryLinks, showPrimaryLinks, showLanguageSelection }} {...rest} />;
}
