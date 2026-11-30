import { useEffect, useId, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import type { OdsIconName } from '../../icons';
import { OdsTabElementLarge, OdsTabElementSmall } from './OdsTabElement';
import { OdsNavigationButtonLarge, OdsNavigationButtonSmall } from './OdsNavigationButton';
import './OdsTabs.css';

export interface OdsTabItem {
  label: ReactNode;
  icon?: OdsIconName;
  showIcon?: boolean;
  showBadge?: boolean;
  showLabel?: boolean;
  disabled?: boolean;
  /** Content of the associated tabpanel */
  panel?: ReactNode;
}

/**
 * ODS Tabs – Figma: "✅ Tabs" › ODS Tabs (65778:11040)
 * WAI-ARIA tabs pattern: roving tabindex, ←/→/Home/End move focus and select (automatic activation).
 * Controlled (`selectedIndex` + `onSelectedIndexChange`) or uncontrolled (`defaultSelectedIndex`).
 */
export interface OdsTabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Figma "Variant" */
  variant?: 'hug' | 'fill';
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Number Of Tabs" – only used when `tabs` is not given (placeholder labels) */
  numberOfTabs?: '5' | '4' | '3' | '2';
  /** Figma "Show Dividing Line" */
  showDividingLine?: boolean;
  /** Figma "Show Left Nav Button Small" (applies to both sizes) */
  showLeftNavButtonSmall?: boolean;
  /** Figma "Show Right Nav Button Small" (applies to both sizes) */
  showRightNavButtonSmall?: boolean;
  tabs?: OdsTabItem[];
  selectedIndex?: number;
  defaultSelectedIndex?: number;
  onSelectedIndexChange?: (index: number) => void;
  /** Accessible name of the tablist */
  label?: string;
}

export function OdsTabs({
  variant = 'hug',
  size = 'small',
  numberOfTabs = '5',
  showDividingLine = false,
  showLeftNavButtonSmall = false,
  showRightNavButtonSmall = false,
  tabs,
  selectedIndex,
  defaultSelectedIndex = 0,
  onSelectedIndexChange,
  label,
  className,
  ...rest
}: OdsTabsProps) {
  const items: OdsTabItem[] = tabs ?? Array.from({ length: Number(numberOfTabs) }, () => ({ label: 'Label' }));
  const [inner, setInner] = useState(defaultSelectedIndex);
  const current = selectedIndex ?? inner;
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const scroller = useRef<HTMLDivElement>(null);
  const Tab = size === 'large' ? OdsTabElementLarge : OdsTabElementSmall;
  const Nav = size === 'large' ? OdsNavigationButtonLarge : OdsNavigationButtonSmall;
  const hasPanels = items.some((t) => t.panel !== undefined);

  const select = (i: number) => {
    if (selectedIndex === undefined) setInner(i);
    onSelectedIndexChange?.(i);
  };
  useEffect(() => { refs.current[current]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' }); }, [current]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const enabled = items.map((t, i) => (t.disabled ? -1 : i)).filter((i) => i >= 0);
    if (!enabled.length) return;
    const pos = enabled.indexOf(current);
    let next: number | undefined;
    if (e.key === 'ArrowRight') next = enabled[(pos + 1) % enabled.length];
    else if (e.key === 'ArrowLeft') next = enabled[(pos - 1 + enabled.length) % enabled.length];
    else if (e.key === 'Home') next = enabled[0];
    else if (e.key === 'End') next = enabled[enabled.length - 1];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
    refs.current[next]?.focus();
  };
  const scrollBy = (dir: -1 | 1) => scroller.current?.scrollBy({ left: dir * scroller.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <div className={['ods-tabs', `ods-tabs--${size}`, `ods-tabs--${variant}`, className].filter(Boolean).join(' ')} {...rest}>
      <div className="ods-tabs__bar">
        {showLeftNavButtonSmall && <Nav className="ods-tabs__nav ods-tabs__nav--left" overflowDirection="left" onClick={() => scrollBy(-1)} />}
        <div className="ods-tabs__scroll" ref={scroller}>
          <div className="ods-tabs__tab-bar">
            {showDividingLine && <span className="ods-tabs__divider" aria-hidden="true" />}
            <div className="ods-tabs__list" role="tablist" aria-label={label} aria-orientation="horizontal" onKeyDown={onKeyDown}>
              {items.map((t, i) => (
                <Tab
                  key={i}
                  ref={(el) => { refs.current[i] = el; }}
                  id={`${id}-tab-${i}`}
                  aria-controls={hasPanels ? `${id}-panel-${i}` : undefined}
                  tabIndex={i === current ? 0 : -1}
                  label={t.label}
                  icon={t.icon}
                  showIcon={t.showIcon ?? !!t.icon}
                  showBadge={t.showBadge}
                  showLabel={t.showLabel}
                  disabled={t.disabled}
                  variant={variant}
                  selected={i === current}
                  onClick={() => select(i)}
                />
              ))}
            </div>
          </div>
        </div>
        {showRightNavButtonSmall && <Nav className="ods-tabs__nav ods-tabs__nav--right" overflowDirection="right" onClick={() => scrollBy(1)} />}
      </div>
      {hasPanels && items.map((t, i) => (
        <div key={i} id={`${id}-panel-${i}`} role="tabpanel" aria-labelledby={`${id}-tab-${i}`} tabIndex={0} hidden={i !== current} className="ods-tabs__panel">
          {t.panel}
        </div>
      ))}
    </div>
  );
}
