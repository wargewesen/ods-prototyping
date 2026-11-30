import type { ReactNode } from 'react';

/** Every component page folder exports one of these from <Component>.demo.tsx (default export). */
export interface OdsDemoPage {
  /** Figma page name without status emoji, e.g. "Button", "Card - Action" */
  page: string;
  /** Figma group for nested pages ("Cards", "Data Viz"), else undefined */
  group?: string;
  /** Figma page status: ✅ ready, ⏳ in progress */
  status: 'ready' | 'in-progress';
  /** Figma page node id, e.g. "2180:36622" */
  figmaPageId: string;
  /** One entry per demo block; render the variant matrix of the main component set */
  demos: { title: string; render: () => ReactNode }[];
}
