/**
 * Data-viz series colours. In Figma every series/slice is the foundation token
 * `colours/shades/neutral-shades/700` evaluated with `.scheme = secondary` and a
 * `.secondary` mode, inside a `.restricted = to-neutral-and-secondary` root.
 * We reproduce that with the token modes (data-ods-* attributes), so the
 * colour is always `var(--ods-colours-shades-neutral-shades-700)`.
 * Order = Figma "Content Slot 1…7".
 */
export const odsSeriesPalette = ['basketball', 'egg', 'hummingbird', 'lagoon', 'macaw', 'frog', 'cheddar'] as const;

export type OdsSecondaryColour =
  | 'aperitif' | 'basketball' | 'cheddar' | 'dandelion' | 'egg' | 'frog' | 'guacamole' | 'hummingbird'
  | 'iguana' | 'jacuzzi' | 'kingfisher' | 'lagoon' | 'macaw' | 'nebula' | 'orchid';

export const seriesColour = (index: number, override?: OdsSecondaryColour): OdsSecondaryColour =>
  override ?? odsSeriesPalette[index % odsSeriesPalette.length];

/** Attributes that switch the token modes for one series (spread onto an SVG <g> or HTML element). */
export const seriesModeAttrs = (colour: OdsSecondaryColour) => ({ 'data-ods-scheme': 'secondary', 'data-ods-secondary': colour });

/** Root attributes used by every ODS data-viz component in Figma. */
export const chartRootModeAttrs = { 'data-ods-restricted': 'to-neutral-and-secondary' } as const;
