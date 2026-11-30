import { useEffect, useId, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import type { OdsIconName } from '../../icons';
import { OdsButton } from '../button';
import { OdsFlyoutListContainerLarge, OdsFlyoutListContainerSmall, type OdsFlyoutListContainerProps } from './OdsFlyoutListContainer';
import './OdsFlyoutMenu.css';

type Expanded = 'closed' | '1st-level' | '2nd-level';

/**
 * ODS Flyout Menu – Figma: "✅ Flyout Menu" › ODS Flyout Menu (47943:9966)
 * Outline icon-only trigger that opens a flyout list (role="menu"); a cascade item can open a 2nd level.
 * `expanded` is controlled (with `onExpandedChange`) or uncontrolled (`defaultExpanded`).
 * Keyboard: Enter/Space on the trigger opens and focuses the first item, arrows move, Escape closes one level,
 * a click outside closes the menu.
 */
export interface OdsFlyoutMenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Figma "Menu Size" */
  menuSize?: 'large' | 'small';
  /** Figma "Expanded" */
  expanded?: Expanded;
  defaultExpanded?: Expanded;
  onExpandedChange?: (expanded: Expanded) => void;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** 1st level items (ODS Flyout List Items) */
  children?: ReactNode;
  /** 2nd level items, opened by a cascade item */
  secondLevel?: ReactNode;
  /** Figma "Items" of the list containers */
  items?: OdsFlyoutListContainerProps['items'];
  /** Show a loading spinner in the 1st level list */
  loading?: boolean;
  /** Icon of the trigger button */
  triggerIcon?: OdsIconName;
  /** Accessible label of the trigger button */
  triggerLabel?: string;
}

export function OdsFlyoutMenu({
  menuSize = 'large', expanded, defaultExpanded = 'closed', onExpandedChange, disabled = false, children, secondLevel, items, loading,
  triggerIcon = 'settings', triggerLabel = 'Menu', className, ...rest
}: OdsFlyoutMenuProps) {
  const [inner, setInner] = useState<Expanded>(defaultExpanded);
  const state: Expanded = disabled ? 'closed' : expanded ?? inner;
  const setState = (next: Expanded) => { if (expanded === undefined) setInner(next); onExpandedChange?.(next); };
  const rootRef = useRef<HTMLDivElement>(null);
  const prev = useRef(state);
  const id = useId();
  const Container = menuSize === 'large' ? OdsFlyoutListContainerLarge : OdsFlyoutListContainerSmall;

  useEffect(() => {
    const root = rootRef.current;
    if (root && state !== prev.current) {
      if (state === '1st-level' && prev.current === 'closed') root.querySelector<HTMLElement>('.ods-flyout-menu__level-1 [role^="menuitem"]:not([aria-disabled="true"])')?.focus();
      if (state === '2nd-level') root.querySelector<HTMLElement>('.ods-flyout-menu__level-2 [role^="menuitem"]:not([aria-disabled="true"])')?.focus();
    }
    prev.current = state;
  }, [state]);

  useEffect(() => {
    if (state === 'closed') return;
    const onDown = (e: PointerEvent) => { if (!rootRef.current?.contains(e.target as Node)) setState('closed'); };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  });

  const focusTrigger = () => rootRef.current?.querySelector<HTMLElement>('.ods-flyout-menu__trigger')?.focus();

  return (
    <div
      ref={rootRef}
      className={['ods-flyout-menu', `ods-flyout-menu--${menuSize}`, className].filter(Boolean).join(' ')}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || state === 'closed') return;
        e.stopPropagation();
        if (state === '2nd-level') { setState('1st-level'); rootRef.current?.querySelector<HTMLElement>('.ods-flyout-menu__level-1 [aria-haspopup="menu"]')?.focus(); }
        else { setState('closed'); focusTrigger(); }
      }}
      {...rest}
    >
      <span data-ods-restricted="to-neutral-and-magenta" className="ods-flyout-menu__trigger-wrap">
        <OdsButton
          className="ods-flyout-menu__trigger" variant="outline" size="small" buttonType="icon-only" buttonIcon={triggerIcon} label={triggerLabel}
          disabled={disabled} aria-haspopup="menu" aria-expanded={state !== 'closed'} aria-controls={`${id}-menu`}
          onClick={() => setState(state === 'closed' ? '1st-level' : 'closed')}
        />
      </span>
      {state !== 'closed' && (
        <div className="ods-flyout-menu__flyout">
          <Container
            id={`${id}-menu`} aria-label={triggerLabel} items={items} loading={loading} className="ods-flyout-menu__level-1"
            onClick={(e) => { if ((e.target as HTMLElement).closest('[aria-haspopup="menu"]')) setState(state === '2nd-level' ? '1st-level' : '2nd-level'); }}
          >
            {children}
          </Container>
          {state === '2nd-level' && secondLevel != null && (
            <Container className="ods-flyout-menu__level-2" items={items}>{secondLevel}</Container>
          )}
        </div>
      )}
    </div>
  );
}
