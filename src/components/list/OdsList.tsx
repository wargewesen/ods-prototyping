import type { HTMLAttributes, ReactNode } from 'react';
import type { OdsIconName } from '../../icons';
import { OdsListItem } from './OdsListItem';
import './OdsList.css';

export interface OdsListEntry {
  text: ReactNode;
  /** Renders the label as a link */
  href?: string;
  /** Per-item icon (Variant=Icon) */
  icon?: OdsIconName;
  /** Nested level (indented by spacing-layout-1) */
  items?: OdsListEntry[];
}

/**
 * ODS List – Figma: "✅ List" › ODS List (19742:7876)
 * Bulleted, numbered or icon list with nested levels. Level 1 bullets are filled, deeper
 * levels use the outline bullet; numbers are generated hierarchically ("2.", "2.1", "2.1.1").
 * Pass `items`, or compose `<OdsListItem>` children yourself.
 */
export interface OdsListProps extends HTMLAttributes<HTMLUListElement> {
  /** Figma "Variant" */
  variant?: 'icon' | 'bulleted' | 'numbered';
  items?: OdsListEntry[];
  /** Default icon for Variant=Icon */
  icon?: OdsIconName;
}

const sample: OdsListEntry[] = [
  { text: 'List item label' },
  { text: 'List item label', items: [{ text: 'List item label' }, { text: 'List item label', items: [{ text: 'List item label' }] }] },
];

function Level({ entries, variant, icon, prefix, depth }: { entries: OdsListEntry[]; variant: OdsListProps['variant']; icon: OdsIconName; prefix: string; depth: number }) {
  return (
    <>
      {entries.map((e, i) => {
        const num = prefix ? `${prefix}.${i + 1}` : `${i + 1}`;
        const itemVariant = variant === 'numbered' ? 'number' : variant === 'icon' ? 'icon' : depth === 0 ? 'bulletpoint' : 'outline-bullet';
        const Tag = variant === 'numbered' ? 'ol' : 'ul';
        return (
          <OdsListItem key={i} variant={itemVariant} text={e.text} number={depth === 0 ? `${num}.` : num} icon={e.icon ?? icon} link={!!e.href} href={e.href}>
            {e.items?.length ? (
              <Tag className="ods-list__level" role="list">
                <Level entries={e.items} variant={variant} icon={icon} prefix={num} depth={depth + 1} />
              </Tag>
            ) : null}
          </OdsListItem>
        );
      })}
    </>
  );
}

export function OdsList({ variant = 'numbered', items = sample, icon = 'checkmark', className, children, ...rest }: OdsListProps) {
  const Tag = variant === 'numbered' ? 'ol' : 'ul';
  return (
    <Tag role="list" className={['ods-list', `ods-list--${variant}`, className].filter(Boolean).join(' ')} {...(rest as HTMLAttributes<HTMLElement>)}>
      {children ?? <Level entries={items} variant={variant} icon={icon} prefix="" depth={0} />}
    </Tag>
  );
}
