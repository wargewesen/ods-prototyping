import { useId, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { OdsIcon } from '../../icons';
import { OdsButton } from '../button';
import { OdsDivider } from '../divider';
import { useControllable } from '../_internal/useControllable';
import { OdsResultItemLarge } from './OdsResultItemLarge';
import { OdsResultItemSmall } from './OdsResultItemSmall';
import { OdsSearchResultListLXxl } from './OdsSearchResultListLXxl';
import { OdsSearchResultListSM } from './OdsSearchResultListSM';
import './OdsSearch.css';

/**
 * ODS Search – Figma: "✅ Search" › ODS Search (60635:6420)
 * Page-level search with an underlined prompt and a result list below (ARIA combobox + listbox).
 * The Figma-only "ODS Search Input Large/Small" are rendered inline. Breakpoint L-XXL uses Title M and a
 * "Clear" text button, S-M uses Body L with back + clear icon buttons.
 */
export interface OdsSearchProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue' | 'onSubmit' | 'results'> {
  /** Figma "Breakpoint" */
  breakpoint?: 'l-xxl' | 's-m';
  /** Figma "Type" – derived from interaction; set to force a state */
  type?: 'unfilled' | 'clear' | 'typing' | 'submitted';
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Show Result List" */
  showResultList?: boolean;
  /** Figma "Show Suggestion List" – show `suggestions` while the query is empty */
  showSuggestionList?: boolean;
  /** Figma "Result List Slot L-XXL" – replaces the generated result list */
  resultListSlotLXxl?: ReactNode;
  /** Figma "Result List Slot S-M" */
  resultListSlotSM?: ReactNode;
  /** Figma "Suggestion List Slot L-XXL" */
  suggestionListSlotLXxl?: ReactNode;
  /** Figma "Suggestion List Slot S-M" */
  suggestionListSlotSM?: ReactNode;
  /** Prompt shown while empty */
  prompt?: string;
  /** Prompt shown when disabled */
  disabledPrompt?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Candidate results, filtered by the query */
  results?: string[];
  suggestions?: string[];
  suggestionListLabel?: ReactNode;
  onSubmit?: (query: string) => void;
  onResultSelect?: (result: string) => void;
  /** S-M back button */
  onBack?: () => void;
}

export function OdsSearch({
  breakpoint = 'l-xxl',
  type,
  disabled = false,
  showResultList = true,
  showSuggestionList = false,
  resultListSlotLXxl,
  resultListSlotSM,
  suggestionListSlotLXxl,
  suggestionListSlotSM,
  prompt = 'How can we help you?',
  disabledPrompt = 'Search unavailable',
  value,
  defaultValue,
  onValueChange,
  results = [],
  suggestions = [],
  suggestionListLabel = 'Suggestions',
  onSubmit,
  onResultSelect,
  onBack,
  className,
  ...rest
}: OdsSearchProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useControllable(value, defaultValue ?? '', onValueChange);
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const large = breakpoint === 'l-xxl';
  const Item = large ? OdsResultItemLarge : OdsResultItemSmall;
  const List = large ? OdsSearchResultListLXxl : OdsSearchResultListSM;

  const q = query.trim().toLowerCase();
  const state = type ?? (query ? (open ? 'typing' : 'submitted') : focused ? 'clear' : 'unfilled');
  const items = state === 'typing' && showResultList ? results.filter((r) => !q || r.toLowerCase().includes(q))
    : state === 'clear' && showSuggestionList ? suggestions : [];
  const slot = state === 'typing' && showResultList ? (large ? resultListSlotLXxl : resultListSlotSM)
    : state === 'clear' && showSuggestionList ? (large ? suggestionListSlotLXxl : suggestionListSlotSM) : undefined;
  const expanded = !!slot || items.length > 0;
  const listId = `${id}-list`;
  const optId = (i: number) => `${id}-opt-${i}`;

  const select = (item: string) => { setQuery(item); setOpen(false); setActive(-1); onResultSelect?.(item); };
  const clear = () => { setQuery(''); setActive(-1); inputRef.current?.focus(); };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
      if (!items.length) return;
      const d = e.key === 'ArrowDown' ? 1 : -1;
      setActive((a) => (a + d + items.length) % items.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (active >= 0 && items[active]) select(items[active]);
      else { setOpen(false); onSubmit?.(query); }
    } else if (e.key === 'Escape') {
      if (open && expanded) setOpen(false); else setQuery('');
      setActive(-1);
    }
  };

  return (
    <div className={['ods-search', `ods-search--${breakpoint}`, `ods-search--${state}`, disabled && 'ods-search--disabled', className].filter(Boolean).join(' ')} {...rest}>
      <div className="ods-search__input">
        <div className="ods-search__container">
          {!large ? (
            <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="arrow-left" label="Back" disabled={disabled} onClick={onBack} />
          ) : null}
          <input
            ref={inputRef}
            className="ods-search__field"
            type="search"
            role="combobox"
            aria-label={prompt}
            aria-expanded={expanded}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={expanded && active >= 0 ? optId(active) : undefined}
            placeholder={disabled ? disabledPrompt : prompt}
            disabled={disabled}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(-1); }}
            onFocus={() => setFocused(true)}
            onBlur={() => { setFocused(false); setOpen(false); setActive(-1); }}
            onKeyDown={onKeyDown}
          />
          {query ? (
            large ? (
              <OdsButton variant="ghost" size="small" label="Clear" onMouseDown={(e) => e.preventDefault()} onClick={clear} disabled={disabled} />
            ) : (
              <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="close" label="Clear" onMouseDown={(e) => e.preventDefault()} onClick={clear} disabled={disabled} />
            )
          ) : (
            <span className="ods-search__icon"><OdsIcon name="search" type="bold" /></span>
          )}
        </div>
        <div className="ods-search__divider"><OdsDivider /></div>
      </div>
      <div id={listId} role="listbox" aria-label={prompt} hidden={!expanded}>
        {slot ?? (items.length ? (
          <List showLabel={state === 'clear'} label={suggestionListLabel}>
            {items.map((item, i) => {
              const pre = q && item.toLowerCase().startsWith(q) ? item.slice(0, q.length) : '';
              return (
                <Item
                  key={item}
                  className="ods-result-item--match"
                  id={optId(i)}
                  active={i === active}
                  showRecessiveText={!!pre}
                  recessiveLabel={pre}
                  label={item.slice(pre.length)}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => select(item)}
                />
              );
            })}
          </List>
        ) : null)}
      </div>
    </div>
  );
}
