import type { ReactNode } from 'react';
import { OdsFlyoutListContainerBase, OdsFlyoutListItemBase } from '../flyout-menu';
import './FlyoutList.css';

export interface FlyoutOption { value: string; label?: ReactNode; disabled?: boolean }

/**
 * Listbox popup for Combobox and Dropdown Select, built from the real
 * "[Sub] ODS Flyout List Container" + "[Sub] ODS Flyout List Item" (../flyout-menu).
 * Semantics are switched from menu to listbox: focus stays in the input and the
 * active option is announced via aria-activedescendant.
 */
export function FlyoutList({
  id, size, options, activeIndex, selectedValue, optionId, onSelect, onActivate, loading, emptyText, label,
}: {
  id: string;
  size: 'large' | 'small';
  options: FlyoutOption[];
  activeIndex: number;
  selectedValue?: string | null;
  optionId: (i: number) => string;
  onSelect: (o: FlyoutOption) => void;
  onActivate: (i: number) => void;
  loading?: boolean;
  emptyText?: ReactNode;
  label?: string;
}) {
  return (
    <OdsFlyoutListContainerBase
      id={id}
      size={size}
      role="listbox"
      aria-label={label}
      loading={loading}
      items={options.length > 5 ? 'scroll' : undefined}
      className="ods-flyout-list"
      onKeyDown={undefined}
    >
      {options.length === 0 && emptyText ? <div className="ods-flyout-list__empty">{emptyText}</div> : null}
      {options.map((o, i) => {
        const selected = o.value === selectedValue;
        return (
          <OdsFlyoutListItemBase
            key={o.value}
            id={optionId(i)}
            size={size}
            role="option"
            tabIndex={-1}
            aria-selected={selected}
            aria-checked={undefined}
            label={o.label ?? o.value}
            variant={selected ? 'checked' : 'standard'}
            disabled={o.disabled}
            className={i === activeIndex ? 'ods-flyout-list__item--active' : undefined}
            onMouseDown={(e) => e.preventDefault()}
            onMouseEnter={() => onActivate(i)}
            onClick={() => onSelect(o)}
          />
        );
      })}
    </OdsFlyoutListContainerBase>
  );
}
