import type { HTMLAttributes } from 'react';
import { OdsGlobalHeaderMenuLabel } from './OdsGlobalHeaderMenuLabel';
import type { OdsGlobalHeaderTopic } from './types';
import './OdsGlobalHeader.css';

/** @sub [Sub] ODS Global Header Menu – Figma 68546:14896. Row of primary topics. */
export interface OdsGlobalHeaderMenuProps extends Omit<HTMLAttributes<HTMLUListElement>, 'onSelect'> {
  /** Figma "Size" */
  size?: 'standard' | 'small';
  /** Figma "Labels" – number of placeholder topics when `topics` is not given */
  labels?: '7' | '6' | '5' | '4' | '3';
  topics?: OdsGlobalHeaderTopic[];
  selectedIndex?: number;
  /** Index whose flyout / mega menu is open (aria-expanded) */
  openIndex?: number;
  onTopicClick?: (index: number) => void;
}

export function OdsGlobalHeaderMenu({ size = 'standard', labels = '7', topics, selectedIndex = 0, openIndex, onTopicClick, className, ...rest }: OdsGlobalHeaderMenuProps) {
  const items: OdsGlobalHeaderTopic[] = topics ?? Array.from({ length: Number(labels) }, () => ({ label: 'Topic' }));
  return (
    <ul className={['ods-gh-menu', `ods-gh-menu--${size}`, className].filter(Boolean).join(' ')} {...rest}>
      {items.map((t, i) => {
        const hasPopup = !!(t.flyout || t.megaMenu);
        return (
          <li key={i}>
            <OdsGlobalHeaderMenuLabel
              label={t.label} size={size} selected={i === selectedIndex}
              href={hasPopup ? undefined : t.href ?? '#'}
              aria-expanded={hasPopup ? openIndex === i : undefined}
              onClick={() => onTopicClick?.(i)}
            />
          </li>
        );
      })}
    </ul>
  );
}
