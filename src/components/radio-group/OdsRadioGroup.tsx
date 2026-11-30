import { Children, useId, type HTMLAttributes, type ReactNode } from 'react';
import { useControllable } from '../_internal/useControllable';
import { SupportMessage } from '../checkbox/SupportMessage';
import { OdsRadioButton } from '../radio-button';
import './OdsRadioGroup.css';

export interface OdsRadioGroupItem {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

/**
 * ODS Radio Group – Figma: "✅ Radio Group" › ODS Radio Group (47890:9815)
 * A titled `radiogroup` of ODS Radio Buttons sharing one `name` (native arrow-key navigation).
 * Pass `items` + `value`/`defaultValue`/`onValueChange`, or your own `<OdsRadioButton>` children.
 */
export interface OdsRadioGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'defaultValue' | 'onChange'> {
  /** Figma "Title" */
  title?: boolean;
  /** Figma "Title Text" */
  titleText?: ReactNode;
  /** Figma "Support Message" */
  supportMessage?: boolean;
  /** Support message text */
  message?: ReactNode;
  messageMode?: 'informative' | 'error';
  /** Figma "Size" */
  size?: 'small' | 'large';
  /** Figma "List items" – placeholder row count when neither `items` nor children are given */
  listItems?: '2' | '3' | '4' | '5';
  items?: OdsRadioGroupItem[];
  /** Selected value (controlled) */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Shared input name (auto-generated if omitted) */
  name?: string;
  disabled?: boolean;
  readOnly?: boolean;
  children?: ReactNode;
}

export function OdsRadioGroup({
  title = true, titleText = 'Title', supportMessage = true, message = 'Message', messageMode = 'informative', size = 'large', listItems = '5',
  items, value, defaultValue = '', onValueChange, name, disabled = false, readOnly = false, children, className, ...rest
}: OdsRadioGroupProps) {
  const id = useId();
  const [current, setCurrent] = useControllable(value, defaultValue, onValueChange);
  const opts = items ?? Array.from({ length: Number(listItems) }, (_, i) => ({ value: `option-${i + 1}`, label: 'Radio label' }) as OdsRadioGroupItem);
  const rows = Children.count(children)
    ? children
    : opts.map((o) => (
        <OdsRadioButton
          key={o.value}
          size={size}
          name={name ?? id}
          value={o.value}
          label={o.label}
          disabled={disabled || o.disabled}
          readOnly={readOnly}
          mode={messageMode === 'error' && supportMessage ? 'error' : 'standard'}
          message={null}
          selected={current === o.value}
          onSelectedChange={(s) => s && setCurrent(o.value)}
        />
      ));
  return (
    <div
      role="radiogroup"
      aria-labelledby={title ? `${id}-title` : undefined}
      aria-describedby={supportMessage ? `${id}-msg` : undefined}
      aria-disabled={disabled || undefined}
      aria-readonly={readOnly || undefined}
      className={['ods-radio-group', `ods-radio-group--${size}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {title && <div className="ods-radio-group__title" id={`${id}-title`}>{titleText}</div>}
      <div className="ods-radio-group__list">{rows}</div>
      {supportMessage && (
        <div className="ods-radio-group__message">
          <SupportMessage id={`${id}-msg`} mode={messageMode} disabled={disabled}>{message}</SupportMessage>
        </div>
      )}
    </div>
  );
}
