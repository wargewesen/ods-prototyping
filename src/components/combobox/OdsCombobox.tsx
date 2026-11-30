import { useEffect, useId, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import { OdsButton } from '../button';
import { SupportMessage } from '../text-field/SupportMessage';
import { useControllable } from '../_internal/useControllable';
import { FlyoutList, type FlyoutOption } from './FlyoutList';
import './OdsCombobox.css';

/**
 * ODS Combobox – Figma: "✅ Combobox" › ODS Combobox (60631:10232)
 * Editable select: type to filter the options, pick one from the flyout list (ARIA 1.2 combobox).
 * Keyboard: ↓/↑ open + move, Enter selects, Escape closes (then clears), Alt+↓ opens without moving.
 * "Status" (Unfilled/Cleared/Typing/Filled) and "State" are derived from interaction.
 */
export interface OdsComboboxProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Figma "Show Icon" */
  showIcon?: boolean;
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Selected Value" – label shown for a selected option when `options` don't contain it */
  selectedValue?: string;
  /** Figma "Input Text" – initial text of the uncontrolled input */
  inputText?: string;
  /** Figma "Placeholder Text" */
  placeholderText?: string;
  /** Figma "Show Expand Icon" */
  showExpandIcon?: boolean;
  /** Figma "Required" */
  required?: boolean;
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Status" – derived; set to force the look (e.g. documentation) */
  status?: 'unfilled' | 'cleared' | 'typing' | 'filled';
  /** Figma "Mode" */
  mode?: 'standard' | 'informative' | 'error';
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Read Only" */
  readOnly?: boolean;
  /** Figma "Loading" – shows a spinner in the flyout */
  loading?: boolean;
  /** Text of the nested ODS Support Message */
  supportText?: ReactNode;
  options?: (string | FlyoutOption)[];
  /** Selected option value (controlled); `null` = nothing selected */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  /** Input text (controlled) */
  inputValue?: string;
  onInputValueChange?: (text: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Shown in the flyout when nothing matches */
  emptyText?: ReactNode;
  clearLabel?: string;
}

const norm = (o: string | FlyoutOption): FlyoutOption => (typeof o === 'string' ? { value: o } : o);
const text = (o?: FlyoutOption) => (o ? (typeof o.label === 'string' ? o.label : o.value) : '');

export function OdsCombobox({
  showIcon = false,
  icon = 'credit-card',
  label = 'Label',
  selectedValue,
  inputText,
  placeholderText = 'Placeholder',
  showExpandIcon = true,
  required = false,
  size = 'large',
  status,
  mode = 'standard',
  disabled = false,
  readOnly = false,
  loading = false,
  supportText = 'Message',
  options: rawOptions = ['Input value option 1', 'Input value option 2', 'Input value option 3'],
  value,
  defaultValue = null,
  onValueChange,
  inputValue,
  onInputValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  emptyText = 'No results',
  clearLabel = 'Clear',
  className,
  ...rest
}: OdsComboboxProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const options = rawOptions.map(norm);
  const [selected, setSelected] = useControllable<string | null>(value, defaultValue ?? selectedValue ?? null, onValueChange);
  const selectedOption = options.find((o) => o.value === selected) ?? (selected ? { value: selected } : undefined);
  const [query, setQuery] = useControllable(inputValue, inputText ?? text(selectedOption), onInputValueChange);
  const [open, setOpenState] = useControllable(openProp, defaultOpen, onOpenChange);
  const [filtering, setFiltering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(-1);
  const locked = disabled || readOnly;

  // keep the input text in sync when the selection changes from outside
  useEffect(() => {
    if (!focused && inputValue === undefined) setQuery(text(selectedOption));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  const q = query.trim().toLowerCase();
  const filtered = filtering && q ? options.filter((o) => text(o).toLowerCase().includes(q)) : options;
  const derived = query ? (filtering ? 'typing' : 'filled') : focused ? 'cleared' : 'unfilled';
  const st = status ?? derived;
  const floating = st !== 'unfilled';
  const expanded = open && !locked;
  const listId = `${id}-list`;
  const optId = (i: number) => `${id}-opt-${i}`;
  const hasSupport = mode !== 'standard';

  const setOpen = (o: boolean) => { if (o !== open) setOpenState(o); if (!o) setActive(-1); };
  const choose = (o: FlyoutOption) => {
    setSelected(o.value);
    setQuery(text(o));
    setFiltering(false);
    setOpen(false);
  };
  const clear = () => {
    setSelected(null);
    setQuery('');
    setFiltering(false);
    inputRef.current?.focus();
  };
  const move = (d: number) => {
    if (!filtered.length) return;
    let i = active;
    for (let k = 0; k < filtered.length; k++) {
      i = (i + d + filtered.length) % filtered.length;
      if (!filtered[i].disabled) break;
    }
    setActive(i);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (locked) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!expanded) { setOpen(true); if (e.altKey) return; }
      move(e.key === 'ArrowDown' ? 1 : -1);
    } else if (e.key === 'Enter') {
      if (expanded && active >= 0 && filtered[active]) { e.preventDefault(); choose(filtered[active]); }
    } else if (e.key === 'Escape') {
      if (expanded) setOpen(false);
      else clear();
    } else if (e.key === 'Home' || e.key === 'End') {
      if (expanded && filtered.length) { e.preventDefault(); setActive(e.key === 'Home' ? 0 : filtered.length - 1); }
    }
  };

  return (
    <div
      className={[
        'ods-combobox', `ods-combobox--${size}`, `ods-combobox--${mode}`, `ods-combobox--${st}`,
        floating && 'ods-combobox--floating', expanded && 'ods-combobox--expanded',
        disabled && 'ods-combobox--disabled', readOnly && 'ods-combobox--read-only', className,
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className="ods-combobox__anchor">
        <div
          className="ods-combobox__field"
          onMouseDown={(e) => {
            if (e.target === inputRef.current || (e.target as HTMLElement).closest('button')) return;
            e.preventDefault();
            inputRef.current?.focus();
            if (!locked) setOpen(!expanded);
          }}
        >
          <div className="ods-combobox__content">
            <label className="ods-combobox__eyebrow" htmlFor={`${id}-input`}>
              {showIcon && !floating ? <OdsIcon name={icon} className="ods-combobox__icon" /> : null}
              <span className="ods-combobox__label">{label}</span>
              {required ? <span aria-hidden="true">*</span> : null}
            </label>
            <div className="ods-combobox__input-row">
              {showIcon ? <OdsIcon name={icon} className="ods-combobox__icon" /> : null}
              <input
                ref={inputRef}
                id={`${id}-input`}
                className="ods-combobox__input"
                role="combobox"
                aria-expanded={expanded}
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={expanded && active >= 0 ? optId(active) : undefined}
                aria-invalid={mode === 'error' || undefined}
                aria-describedby={hasSupport ? `${id}-support` : undefined}
                aria-busy={loading || undefined}
                autoComplete="off"
                required={required}
                disabled={disabled}
                readOnly={readOnly}
                placeholder={placeholderText}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setFiltering(true); setOpen(true); setActive(-1); }}
                onFocus={() => setFocused(true)}
                onBlur={() => {
                  setFocused(false);
                  setOpen(false);
                  setFiltering(false);
                  // restore the selected option's text if the user typed something that wasn't chosen
                  if (inputValue === undefined) setQuery(query ? text(selectedOption) : '');
                  if (!query && selected) setSelected(null);
                }}
                onKeyDown={onKeyDown}
              />
            </div>
          </div>
          <div className="ods-combobox__actions">
            {query && !locked ? (
              <>
                <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="close" label={clearLabel} tabIndex={-1} onClick={clear} />
                {showExpandIcon ? <span className="ods-combobox__separator" aria-hidden="true" /> : null}
              </>
            ) : null}
            {showExpandIcon ? (
              <span className="ods-combobox__expand" aria-hidden="true">
                <OdsIcon name={expanded ? 'collapse-up' : 'collapse-down'} />
              </span>
            ) : null}
          </div>
        </div>
        {expanded ? (
          <FlyoutList
            id={listId}
            size={size}
            options={filtered}
            activeIndex={active}
            selectedValue={selected}
            optionId={optId}
            onSelect={choose}
            onActivate={setActive}
            loading={loading}
            emptyText={emptyText}
            label={typeof label === 'string' ? label : undefined}
          />
        ) : null}
      </div>
      {hasSupport ? (
        <div className="ods-combobox__support" id={`${id}-support`}>
          <SupportMessage mode={mode === 'error' ? 'error' : 'informative'} disabled={disabled}>{supportText}</SupportMessage>
        </div>
      ) : null}
    </div>
  );
}
