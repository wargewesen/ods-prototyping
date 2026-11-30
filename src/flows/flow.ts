import type { ComponentType } from 'react';

/**
 * Every flow lives in its own folder: src/flows/<flow-slug>/ and default-exports an OdsFlow
 * from src/flows/<flow-slug>/index.ts. Flows are registered automatically (import.meta.glob).
 */
export interface OdsFlow {
  /** Folder name, kebab-case, e.g. "thank-you-page" – also the ?flow= URL param */
  slug: string;
  /** Human-readable name (Figma section name) */
  name: string;
  /** Figma source of the flow (section URL) */
  figma: string;
  /** Steps/screens of the flow in order; the first one is the entry screen */
  screens: { id: string; name: string; component: ComponentType }[];
}
