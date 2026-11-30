import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { OdsCheckbox, type OdsCheckboxSelected } from '../checkbox';
import { useControllable } from '../_internal/useControllable';
import { SupportMessage } from '../checkbox/SupportMessage';
import { OdsCheckboxListLarge, OdsCheckboxListSmall } from './OdsCheckboxList';
import './OdsCheckboxGroup.css';

export interface OdsCheckboxGroupItem {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

/**
 * ODS Checkbox Group – Figma: "✅ Checkbox Group" › ODS Checkbox Group (47890:11174)
 * A titled group of checkboxes. `Type=Nested` adds a parent checkbox that selects/clears all items
 * and shows "indeterminate" when only some are selected.
 * Pass `items` (+ `value`/`defaultValue`/`onValueChange`) or your own `<OdsCheckbox>` children.
 */
export interface OdsCheckboxGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'defaultValue'> {
  /** Figma "Title" */
  title?: boolean;
  /** Figma "Title Text" */
  titleText?: ReactNode;
  /** Figma "Support Message" */
  supportMessage?: boolean;
  /** Support message text */
  message?: ReactNode;
  /** Support message mode */
  messageMode?: 'informative' | 'error';
  /** Figma "Type" */
  type?: 'standard' | 'nested';
  /** Figma "Size" */
  size?: 'small' | 'large';
  /** Options to render */
  items?: OdsCheckboxGroupItem[];
  /** Selected item values (controlled) */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Label of the parent checkbox (Type=Nested) */
  parentLabel?: ReactNode;
  disabled?: boolean;
  /** Custom rows instead of `items` */
  children?: ReactNode;
}

const defaultItems: OdsCheckboxGroupItem[] = [1, 2, 3, 4, 5].map((i) => ({ value: `option-${i}`, label: 'Checkbox label' }));

export function OdsCheckboxGroup({
  title = true, titleText = 'Title', supportMessage = true, message = 'Message', messageMode = 'informative', type = 'standard', size = 'large',
  items, value, defaultValue = [], onValueChange, parentLabel = 'Checkbox label', disabled = false, children, className, ...rest
}: OdsCheckboxGroupProps) {
  const id = useId();
  const [selected, setSelected] = useControllable(value, defaultValue, onValueChange);
  const opts = items ?? (type === 'nested' ? defaultItems.slice(0, 4) : defaultItems);
  const List = size === 'large' ? OdsCheckboxListLarge : OdsCheckboxListSmall;

  const rows = children ?? opts.map((o) => (
    <OdsCheckbox
      key={o.value}
      size={size}
      label={o.label}
      value={o.value}
      disabled={disabled || o.disabled}
      selected={selected.includes(o.value) ? 'selected' : 'unselected'}
      onSelectedChange={(s) => setSelected(s === 'selected' ? [...selected, o.value] : selected.filter((v) => v !== o.value))}
    />
  ));

  const enabled = opts.filter((o) => !o.disabled).map((o) => o.value);
  const count = opts.filter((o) => selected.includes(o.value)).length;
  const parentState: OdsCheckboxSelected = count === 0 ? 'unselected' : count === opts.length ? 'selected' : 'indeterminate';

  return (
    <div
      role="group"
      aria-labelledby={title ? `${id}-title` : undefined}
      aria-describedby={supportMessage ? `${id}-msg` : undefined}
      className={['ods-checkbox-group', `ods-checkbox-group--${size}`, `ods-checkbox-group--${type}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {title && <div className="ods-checkbox-group__title" id={`${id}-title`}>{titleText}</div>}
      {type === 'nested' ? (
        <div className="ods-checkbox-group__nested">
          <OdsCheckbox
            size={size}
            label={parentLabel}
            disabled={disabled}
            selected={parentState}
            onSelectedChange={() => setSelected(parentState === 'selected' ? selected.filter((v) => !enabled.includes(v)) : [...new Set([...selected, ...enabled])])}
          />
          <div className="ods-checkbox-group__second-level"><List>{rows}</List></div>
        </div>
      ) : (
        <List>{rows}</List>
      )}
      {supportMessage && (
        <div className="ods-checkbox-group__message">
          <SupportMessage id={`${id}-msg`} mode={messageMode} disabled={disabled}>{message}</SupportMessage>
        </div>
      )}
    </div>
  );
}
