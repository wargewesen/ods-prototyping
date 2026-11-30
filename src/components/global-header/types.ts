import type { ReactNode } from 'react';
import type { OdsIconName } from '../../icons';

/** A link in the secondary navigation / tablet menu */
export interface OdsGlobalHeaderLink {
  label: ReactNode;
  href?: string;
  active?: boolean;
  /** Icon after the label (Figma default: external-link) */
  icon?: OdsIconName;
  showIcon?: boolean;
  onClick?: () => void;
}

/** A category in a flyout / mega menu / tablet menu (nest via children) */
export interface OdsGlobalHeaderCategory {
  label: ReactNode;
  href?: string;
  icon?: OdsIconName;
  active?: boolean;
  disabled?: boolean;
  children?: OdsGlobalHeaderCategory[];
}

/** A primary topic in the header menu */
export interface OdsGlobalHeaderTopic {
  label: ReactNode;
  href?: string;
  /** Opens a flyout menu (cascading list) */
  flyout?: OdsGlobalHeaderCategory[];
  /** Opens the mega menu; each entry is one header + its subcategories */
  megaMenu?: OdsGlobalHeaderCategory[];
}

export interface OdsGlobalHeaderLanguage { label: ReactNode; lang?: string; selected?: boolean }

export type OdsGlobalHeaderBreakpoint = 'xxl-large-desktop' | 'xl-desktop' | 'l-laptop' | 'm-tablet' | 's-mobile';
