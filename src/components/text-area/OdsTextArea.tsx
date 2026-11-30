import { useId, useRef, type ChangeEvent, type HTMLAttributes, type ReactNode, type Ref, type TextareaHTMLAttributes } from 'react';
import { SupportMessage } from '../text-field/SupportMessage';
import { useControllable } from '../_internal/useControllable';
import './OdsTextArea.css';

/**
 * ODS Text Area – Figma: "✅ Text Area" › ODS Text Area (47892:5553)
 * Multi-line text input with floating label, resize handle, counter and support message.
 * The Figma-only "ODS Text Area Resize" handle is the native vertical resize grip.
 */
export interface OdsTextAreaProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Filled" – derived from the value; set to force the filled look */
  filled?: boolean;
  /** Figma "Mode" */
  mode?: 'standard' | 'error' | 'informative';
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Read Only" */
  readOnly?: boolean;
  /** Figma "Show Counter" */
  showCounter?: boolean;
  /** Figma "Show Asterisk" */
  showAsterisk?: boolean;
  /** Figma "Show Handle" – user can resize the field vertically */
  showHandle?: boolean;
  /** Figma "Show Scrollbar" */
  showScrollbar?: boolean;
  /** Figma "Label Text" */
  labelText?: ReactNode;
  /** Figma "Input Text" – initial value of the uncontrolled textarea */
  inputText?: string;
  /** Figma "Counter Text" – defaults to `<length>/<maxLength>` when `maxLength` is set */
  counterText?: ReactNode;
  /** Text of the nested ODS Support Message (Error/Informative) */
  supportText?: ReactNode;
  value?: string;
  defaultValue?: string;
  onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  textareaProps?: TextareaHTMLAttributes<HTMLTextAreaElement>;
  textareaRef?: Ref<HTMLTextAreaElement>;
}

export function OdsTextArea({
  size = 'large',
  filled,
  mode = 'standard',
  disabled = false,
  readOnly = false,
  showCounter = false,
  showAsterisk = false,
  showHandle = true,
  showScrollbar = true,
  labelText = 'Label',
  inputText,
  counterText,
  supportText = 'Message',
  value,
  defaultValue,
  onChange,
  onValueChange,
  placeholder,
  textareaProps,
  textareaRef,
  className,
  ...rest
}: OdsTextAreaProps) {
  const id = useId();
  const inputId = textareaProps?.id ?? `${id}-input`;
  const supportId = `${id}-support`;
  const local = useRef<HTMLTextAreaElement | null>(null);
  const [current, setCurrent] = useControllable(value, defaultValue ?? inputText ?? '', onValueChange);
  const floating = (filled ?? current.length > 0) || !!placeholder;
  const hasSupport = mode !== 'standard' || showCounter;
  const maxLength = textareaProps?.maxLength;
  const setRefs = (el: HTMLTextAreaElement | null) => {
    local.current = el;
    if (typeof textareaRef === 'function') textareaRef(el);
    else if (textareaRef) (textareaRef as { current: HTMLTextAreaElement | null }).current = el;
  };

  return (
    <div
      className={[
        'ods-text-area', `ods-text-area--${size}`, `ods-text-area--${mode}`,
        floating && 'ods-text-area--floating', disabled && 'ods-text-area--disabled', readOnly && 'ods-text-area--read-only',
        showHandle && 'ods-text-area--handle', !showScrollbar && 'ods-text-area--no-scrollbar', className,
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      <div
        className="ods-text-area__field"
        onMouseDown={(e) => {
          if (e.target === local.current) return;
          const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
          if (showHandle && e.clientX > r.right - 24 && e.clientY > r.bottom - 24) return; // keep the resize grip usable
          e.preventDefault();
          local.current?.focus();
        }}
      >
        <label className="ods-text-area__eyebrow" htmlFor={inputId}>
          <span className="ods-text-area__label">{labelText}</span>
          {showAsterisk ? <span aria-hidden="true">*</span> : null}
        </label>
        <textarea
          className="ods-text-area__input"
          disabled={disabled}
          readOnly={readOnly}
          required={showAsterisk || undefined}
          placeholder={placeholder}
          aria-invalid={mode === 'error' || undefined}
          aria-describedby={hasSupport ? supportId : undefined}
          {...textareaProps}
          id={inputId}
          ref={setRefs}
          value={current}
          onChange={(e) => {
            onChange?.(e);
            setCurrent(e.target.value);
          }}
        />
      </div>
      {hasSupport ? (
        <div className="ods-text-area__support" id={supportId}>
          {mode !== 'standard' ? <SupportMessage mode={mode} disabled={disabled}>{supportText}</SupportMessage> : null}
          {showCounter ? <span className="ods-text-area__counter" aria-live="polite">{counterText ?? (maxLength ? `${current.length}/${maxLength}` : '0/140')}</span> : null}
        </div>
      ) : null}
    </div>
  );
}
