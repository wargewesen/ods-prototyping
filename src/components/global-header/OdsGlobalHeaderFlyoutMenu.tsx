import { useState, type HTMLAttributes } from 'react';
import { OdsIcon } from '../../icons';
import type { OdsGlobalHeaderCategory } from './types';
import './OdsGlobalHeader.css';

/**
 * @sub [Sub] ODS Global Header Flyout Menu – Figma 68546:13235
 * Cascading list panels (renders the Figma-only "Flyout Menu With List Sub-Item" / "Flyout Menu List Item").
 */
export interface OdsGlobalHeaderFlyoutMenuProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Level" – how many cascade levels are open initially */
  level?: '1' | '2' | '3';
  items?: OdsGlobalHeaderCategory[];
}

const sample = (depth: number): OdsGlobalHeaderCategory[] =>
  [{ label: 'Option' }, { label: 'Option', children: depth > 1 ? sample(depth - 1) : [{ label: 'Option' }] }, { label: 'Option' }];

export function OdsGlobalHeaderFlyoutMenu({ level = '1', items = sample(3), className, ...rest }: OdsGlobalHeaderFlyoutMenuProps) {
  // open path: index of the expanded item per level
  const [path, setPath] = useState<number[]>(() => {
    const p: number[] = []; let list = items;
    for (let l = 1; l < Number(level); l++) { const i = list.findIndex((c) => c.children?.length); if (i < 0) break; p.push(i); list = list[i].children!; }
    return p;
  });
  const panels: OdsGlobalHeaderCategory[][] = [items];
  path.forEach((i, l) => { const c = panels[l][i]?.children; if (c) panels.push(c); });
  return (
    <div className={['ods-gh-flyout', className].filter(Boolean).join(' ')} {...rest}>
      {panels.map((list, l) => (
        <ul key={l} className="ods-gh-flyout__panel" role="menu">
          {list.map((c, i) => {
            const cascade = !!c.children?.length;
            const open = path[l] === i;
            return (
              <li key={i} role="none">
                {cascade ? (
                  <button type="button" role="menuitem" aria-haspopup="menu" aria-expanded={open} disabled={c.disabled}
                    className={['ods-gh-flyout-item', open && 'ods-gh-flyout-item--open'].filter(Boolean).join(' ')}
                    onClick={() => setPath(open ? path.slice(0, l) : [...path.slice(0, l), i])}>
                    {c.icon && <OdsIcon name={c.icon} />}<span className="ods-gh-flyout-item__label">{c.label}</span><OdsIcon name="navigation-right" />
                  </button>
                ) : (
                  <a role="menuitem" href={c.href ?? '#'} aria-current={c.active ? 'page' : undefined} aria-disabled={c.disabled || undefined} className="ods-gh-flyout-item">
                    {c.icon && <OdsIcon name={c.icon} />}<span className="ods-gh-flyout-item__label">{c.label}</span>
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}
