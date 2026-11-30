import { useId, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { OdsIcon } from '../../icons';
import { OdsDivider } from '../divider';
import { useControllable } from '../_internal/useControllable';
import './OdsInlineSearch.css';

/**
 * ODS Inline Search – Figma: "✅ Inline Search" › ODS Inline Search (48282:8956)
 * Search field that expands into an inline result list (ARIA combobox + listbox).
 * The Figma-only result list / result item / icon button parts are rendered inline.
 * ↑/↓ move through results, Enter selects (or submits the query), Escape closes, then clears.
 */
export interface OdsInlineSearchProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue' | 'onSubmit' | 'results'> {
  /** Figma "Label Text" – shown while the field is empty */
  labelText?: string;
  /** Figma "Input Text" – initial value of the uncontrolled input */
  inputText?: string;
  /** Figma "Show Suggestion List" – show `suggestions` while the query is empty */
  showSuggestionList?: boolean;
  /** Figma "Show Result List" */
  showResultList?: boolean;
  /** Figma "Show 2nd Result List" – show `secondResults` as a second group */
  show2ndResultList?: boolean;
  /** Figma "Usage State" – derived from interaction; set to force a state (e.g. for documentation) */
  usageState?: 'unfilled' | 'cleared' | 'typing' | 'submitted';
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Disabled" */
  disabled?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Candidate results; filtered by the query (case-insensitive "contains") */
  results?: string[];
  resultListLabel?: ReactNode;
  secondResults?: string[];
  secondResultListLabel?: ReactNode;
  suggestions?: string[];
  suggestionListLabel?: ReactNode;
  onSubmit?: (query: string) => void;
  onResultSelect?: (result: string) => void;
  clearLabel?: string;
}

interface Group { key: string; label?: ReactNode; items: string[] }

export function OdsInlineSearch({
  labelText = 'Search',
  inputText,
  showSuggestionList = false,
  showResultList = true,
  show2ndResultList = false,
  usageState,
  size = 'large',
  disabled = false,
  value,
  defaultValue,
  onValueChange,
  results = [],
  resultListLabel,
  secondResults = [],
  secondResultListLabel = 'Label',
  suggestions = [],
  suggestionListLabel = 'Label',
  onSubmit,
  onResultSelect,
  clearLabel = 'Clear search',
  className,
  ...rest
}: OdsInlineSearchProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useControllable(value, defaultValue ?? inputText ?? '', onValueChange);
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const q = query.trim().toLowerCase();
  const state = usageState ?? (query ? (open ? 'typing' : 'submitted') : focused ? 'cleared' : 'unfilled');
  const groups: Group[] = [];
  if (state === 'typing') {
    if (showResultList) groups.push({ key: 'r', label: resultListLabel, items: results.filter((r) => !q || r.toLowerCase().includes(q)) });
    if (show2ndResultList) groups.push({ key: 's', label: secondResultListLabel, items: secondResults.filter((r) => !q || r.toLowerCase().includes(q)) });
  } else if (state === 'cleared' && showSuggestionList && suggestions.length) {
    groups.push({ key: 'g', label: suggestionListLabel, items: suggestions });
  }
  const visible = groups.filter((g) => g.items.length);
  const flat = visible.flatMap((g) => g.items);
  const expanded = flat.length > 0;
  const listId = `${id}-list`;
  const optId = (i: number) => `${id}-opt-${i}`;

  const select = (item: string) => {
    setQuery(item);
    setOpen(false);
    setActive(-1);
    onResultSelect?.(item);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) setOpen(true);
      if (!flat.length) return;
      const d = e.key === 'ArrowDown' ? 1 : -1;
      setActive((a) => (a + d + flat.length) % flat.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (expanded && active >= 0 && flat[active]) select(flat[active]);
      else { setOpen(false); onSubmit?.(query); }
    } else if (e.key === 'Escape') {
      if (open && expanded) setOpen(false);
      else setQuery('');
      setActive(-1);
    }
  };

  let index = -1;
  return (
    <div
      className={['ods-inline-search', `ods-inline-search--${size}`, `ods-inline-search--${state}`, expanded && 'ods-inline-search--expanded', disabled && 'ods-inline-search--disabled', className].filter(Boolean).join(' ')}
      onMouseDown={(e) => { if (e.target === e.currentTarget) { e.preventDefault(); inputRef.current?.focus(); } }}
      {...rest}
    >
      <div className="ods-inline-search__field">
        <div className="ods-inline-search__content">
          <input
            ref={inputRef}
            className="ods-inline-search__input"
            type="search"
            role="combobox"
            aria-label={labelText}
            aria-expanded={expanded}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={expanded && active >= 0 ? optId(active) : undefined}
            placeholder={labelText}
            disabled={disabled}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(-1); }}
            onFocus={() => setFocused(true)}
            onBlur={() => { setFocused(false); setOpen(false); setActive(-1); }}
            onKeyDown={onKeyDown}
          />
        </div>
        <div className="ods-inline-search__actions">
          {query && state !== 'submitted' ? (
            <button
              type="button"
              className="ods-inline-search__icon-button"
              aria-label={clearLabel}
              disabled={disabled}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => { setQuery(''); setActive(-1); inputRef.current?.focus(); }}
            >
              <OdsIcon name="close" type="bold" />
            </button>
          ) : (
            <span className="ods-inline-search__icon"><OdsIcon name="search" type="bold" /></span>
          )}
        </div>
      </div>
      <div className="ods-inline-search__results" id={listId} role="listbox" aria-label={labelText} hidden={!expanded}>
        {expanded ? (
          <>
            <div className="ods-inline-search__divider"><OdsDivider /></div>
            {visible.map((g) => (
              <div key={g.key} role="group" aria-labelledby={g.label ? `${id}-${g.key}` : undefined} className="ods-inline-search__group">
                {g.label ? <div id={`${id}-${g.key}`} className="ods-inline-search__group-label">{g.label}</div> : null}
                <div className="ods-inline-search__items">
                  {g.items.map((item) => {
                    index += 1;
                    const i = index;
                    const lower = item.toLowerCase();
                    const pre = q && lower.startsWith(q) ? item.slice(0, q.length) : '';
                    return (
                      <div
                        key={`${g.key}-${item}`}
                        id={optId(i)}
                        role="option"
                        aria-selected={i === active}
                        className={['ods-inline-search__item', i === active && 'ods-inline-search__item--active'].filter(Boolean).join(' ')}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => select(item)}
                        onMouseEnter={() => setActive(i)}
                      >
                        <span className="ods-inline-search__item-icon"><OdsIcon name="search" /></span>
                        <span className="ods-inline-search__item-label">
                          {pre ? <span className="ods-inline-search__item-recessive">{pre}</span> : null}
                          <span>{item.slice(pre.length)}</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </>
        ) : null}
      </div>
    </div>
  );
}
