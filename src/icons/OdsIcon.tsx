import type { SVGProps } from 'react';
import './OdsIcon.css';

// Icons are SVGs exported from the ODS icon library (via Figma), fills = currentColor.
// File naming: <icon-name>[-bold][-small].svg   e.g. happy-person.svg, happy-person-bold-small.svg
const files = import.meta.glob('./svg/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const icons: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([p, svg]) => [p.slice(6, -4), svg.replace(/<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')]),
);
const viewBoxes: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([p, svg]) => [p.slice(6, -4), /viewBox="([^"]+)"/.exec(svg)?.[1] ?? '0 0 24 24']),
);

/** Icon name as in the Figma icon library, kebab-cased ("Happy Person" -> "happy-person"). */
export type OdsIconName = string;
export const odsIconNames = () => [...new Set(Object.keys(icons).map((k) => k.replace(/(-bold)?(-small)?$/, '')))].sort();

export interface OdsIconProps extends Omit<SVGProps<SVGSVGElement>, 'type'> {
  name: OdsIconName;
  /** Figma "Type" */
  type?: 'standard' | 'bold';
  /** Figma "Size": standard = 24px artwork, small = 16px artwork */
  size?: 'standard' | 'small';
  /** Accessible label; omit for decorative icons */
  label?: string;
}

export function OdsIcon({ name, type = 'standard', size = 'standard', label, className, ...rest }: OdsIconProps) {
  const candidates = [
    `${name}${type === 'bold' ? '-bold' : ''}${size === 'small' ? '-small' : ''}`,
    `${name}${size === 'small' ? '-small' : ''}`,
    `${name}${type === 'bold' ? '-bold' : ''}`,
    name,
  ];
  const key = candidates.find((k) => k in icons);
  if (!key) {
    if (import.meta.env.DEV) console.warn(`[OdsIcon] missing icon "${name}" – export it to src/icons/svg/`);
    return null;
  }
  return (
    <svg
      viewBox={viewBoxes[key]}
      className={['ods-icon', `ods-icon--${size}`, className].filter(Boolean).join(' ')}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      dangerouslySetInnerHTML={{ __html: icons[key] }}
      {...rest}
    />
  );
}
