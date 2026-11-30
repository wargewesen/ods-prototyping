import { GlobalHeaderBase, type OdsGlobalHeaderBaseProps } from './GlobalHeaderBase';

/**
 * ODS Subtle Global Header – Figma: "✅ Global Header" › ODS Subtle Global Header (68546:14673)
 * Secondary navigation + tool buttons, no primary topics by default.
 */
export interface OdsSubtleGlobalHeaderProps extends Omit<OdsGlobalHeaderBaseProps, 'megaMenu' | 'flyoutMenu' | 'viewport'> {
  viewport?: 'xxl-large-desktop' | 'xl-desktop' | 'l-laptop' | 'm-tablet' | 's-mobile';
  /** Figma "Show Tools" */
  showTools?: boolean;
  /** Figma "Show Primary Links" – the left secondary links (Subtle has no topic row) */
  showPrimaryLinks?: boolean;
  /** Figma "Show Secondary Links" – the right tool links */
  showSecondaryLinks?: boolean;
  /** Figma "Show Language Selection" */
  showLanguageSelection?: boolean;
}

export function OdsSubtleGlobalHeader({ showTools = true, showPrimaryLinks = true, showSecondaryLinks = true, showLanguageSelection = true, toolLinks, ...rest }: OdsSubtleGlobalHeaderProps) {
  return (
    <GlobalHeaderBase
      variant={{ type: 'subtle', showTools, showSecondaryLinks: showPrimaryLinks, showPrimaryLinks: false, showLanguageSelection }}
      toolLinks={showSecondaryLinks ? toolLinks ?? [{ label: 'Label', active: true, showIcon: false }, { label: 'Label', active: true, showIcon: false }] : []}
      {...rest}
    />
  );
}
