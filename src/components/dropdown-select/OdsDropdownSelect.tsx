import { useId, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import { FlyoutList, type FlyoutOption } from '../combobox/FlyoutList';
import { SupportMessage } from '../text-field/SupportMessage';
import { useControllable } from '../_internal/useControllable';
import './OdsDropdownSelect.css';

/**
 * ODS Dropdown Select – Figma: "✅ Dropdown Select" › ODS Dropdown Select (60543:23957)
 * Select-only combobox (ARIA APG pattern): Enter/Space/↓ open, ↑/↓/Home/End move, Enter/Space pick,
 * Escape closes, typing a letter jumps to the next matching option.
 * "Selected" is derived from the value, "Expanded" is controlled/uncontrolled, states are CSS.
 */
export interface OdsDropdownSelectProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Figma "Show Icon" */
  showIcon?: boolean;
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Selected Value" – label shown when the value isn't in `options` */
  selectedValue?: string;
  /** Figma "Show Asterisk" */
  showAsterisk?: boolean;
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Mode" */
  mode?: 'standard' | 'informative' | 'error';
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Read Only" */
  readOnly?: boolean;
  /** Figma "Expanded" (controlled) */
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Figma "Selected" – derived from `value`; set to force the selected look */
  selected?: boolean;
  /** Text of the nested ODS Support Message */
  supportText?: ReactNode;
  options?: (string | FlyoutOption)[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  /** Name for form submission (hidden input) */
  name?: string;
}

const norm = (o: string | FlyoutOption): FlyoutOption => (typeof o === 'string' ? { value: o } : o);

export function OdsDropdownSelect({
  showIcon = false,
  icon = 'credit-card',
  label = 'Label',
  selectedValue,
  showAsterisk = false,
  size = 'large',
  mode = 'standard',
  disabled = false,
  readOnly = false,
  expanded: expandedProp,
  defaultExpanded = false,
  onExpandedChange,
  selected: selectedProp,
  supportText = 'Message',
  options: raw = ['Option 1', 'Option 2'],
  value,
  defaultValue = null,
  onValueChange,
  name,
  className,
  ...rest
}: OdsDropdownSelectProps) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const typeahead = useRef({ text: '', at: 0 });
  const options = raw.map(norm);
  const [current, setCurrent] = useControllable<string | null>(value, defaultValue ?? (selectedProp ? selectedValue ?? options[0]?.value ?? null : null), onValueChange as (v: string | null) => void);
  const [open, setOpenState] = useControllable(expandedProp, defaultExpanded, onExpandedChange);
  const [active, setActive] = useState(-1);
  const locked = disabled || readOnly;
  const expanded = open && !locked;
  const sel = options.find((o) => o.value === current);
  const isSelected = selectedProp ?? current != null;
  const listId = `${id}-list`;
  const optId = (i: number) => `${id}-opt-${i}`;
  const hasSupport = mode !== 'standard';

  const setOpen = (o: boolean) => {
    if (o === open) return;
    setOpenState(o);
    setActive(o ? Math.max(0, options.findIndex((x) => x.value === current)) : -1);
  };
  const choose = (o: FlyoutOption) => { setCurrent(o.value); setOpen(false); ref.current?.focus(); };
  const move = (d: number) => {
    let i = active;
    for (let k = 0; k < options.length; k++) { i = Math.min(options.length - 1, Math.max(0, i + d)); if (!options[i].disabled) break; }
    setActive(i);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (locked) return;
    const k = e.key;
    if (!expanded) {
      if (k === 'Enter' || k === ' ' || k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); setOpen(true); }
      else if (k === 'Home' || k === 'End') { e.preventDefault(); setOpen(true); setActive(k === 'Home' ? 0 : options.length - 1); }
    } else if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); move(k === 'ArrowDown' ? 1 : -1); }
    else if (k === 'Home' || k === 'End') { e.preventDefault(); setActive(k === 'Home' ? 0 : options.length - 1); }
    else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (options[active] && !options[active].disabled) choose(options[active]); }
    else if (k === 'Escape') { e.preventDefault(); setOpen(false); }
    else if (k === 'Tab') { if (options[active]) setCurrent(options[active].value); setOpen(false); }
    if (k.length === 1 && k !== ' ' && !e.metaKey && !e.ctrlKey) {
      const t = typeahead.current;
      t.text = (e.timeStamp - t.at > 600 ? '' : t.text) + k.toLowerCase();
      t.at = e.timeStamp;
      const start = Math.max(0, active);
      const order = [...options.slice(start + (t.text.length === 1 ? 1 : 0)), ...options.slice(0, start + 1)];
      const hit = order.find((o) => !o.disabled && String(o.label ?? o.value).toLowerCase().startsWith(t.text));
      if (hit) { const i = options.indexOf(hit); if (!expanded) setOpen(true); setActive(i); }
    }
  };

  return (
    <div
      className={[
        'ods-dropdown-select', `ods-dropdown-select--${size}`, `ods-dropdown-select--${mode}`,
        isSelected && 'ods-dropdown-select--selected', expanded && 'ods-dropdown-select--expanded',
        disabled && 'ods-dropdown-select--disabled', readOnly && 'ods-dropdown-select--read-only', className,
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className="ods-dropdown-select__anchor">
        <div
          ref={ref}
          className="ods-dropdown-select__field"
          role="combobox"
          tabIndex={disabled ? -1 : 0}
          aria-haspopup="listbox"
          aria-expanded={expanded}
          aria-controls={listId}
          aria-labelledby={`${id}-label ${id}-value`}
          aria-activedescendant={expanded && active >= 0 ? optId(active) : undefined}
          aria-disabled={disabled || undefined}
          aria-readonly={readOnly || undefined}
          aria-required={showAsterisk || undefined}
          aria-invalid={mode === 'error' || undefined}
          aria-describedby={hasSupport ? `${id}-support` : undefined}
          onClick={() => !locked && setOpen(!expanded)}
          onKeyDown={onKeyDown}
          onBlur={() => setOpen(false)}
        >
          <div className="ods-dropdown-select__content">
            <span className="ods-dropdown-select__eyebrow" id={`${id}-label`}>
              <span className="ods-dropdown-select__label">{label}</span>
              {showAsterisk ? <span aria-hidden="true">*</span> : null}
            </span>
            <span className="ods-dropdown-select__input" id={`${id}-value`}>
              {showIcon ? <OdsIcon name={icon} className="ods-dropdown-select__icon" /> : null}
              <span className="ods-dropdown-select__value">{sel?.label ?? sel?.value ?? selectedValue ?? current ?? ''}</span>
            </span>
          </div>
          <span className="ods-dropdown-select__expand" aria-hidden="true">
            <OdsIcon name={expanded ? 'collapse-up' : 'collapse-down'} />
          </span>
        </div>
        {expanded ? (
          <FlyoutList id={listId} size={size} options={options} activeIndex={active} selectedValue={current} optionId={optId} onSelect={choose} onActivate={setActive} label={typeof label === 'string' ? label : undefined} />
        ) : null}
      </div>
      {name ? <input type="hidden" name={name} value={current ?? ''} /> : null}
      {hasSupport ? (
        <div className="ods-dropdown-select__support" id={`${id}-support`}>
          <SupportMessage mode={mode === 'error' ? 'error' : 'informative'} disabled={disabled}>{supportText}</SupportMessage>
        </div>
      ) : null}
    </div>
  );
}
