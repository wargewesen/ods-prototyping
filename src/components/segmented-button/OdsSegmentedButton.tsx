import { useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import type { OdsIconName } from '../../icons';
import { OdsSegment } from './OdsSegment';
import './OdsSegmentedButton.css';

export interface OdsSegmentedButtonItem {
  label: ReactNode;
  icon?: OdsIconName;
  /** show the icon (defaults to true when `icon` is set) */
  showIcon?: boolean;
  showLabel?: boolean;
  disabled?: boolean;
}

/**
 * ODS Segmented Button – Figma: "✅ Segmented Button" › ODS Segmented Button (79543:1114)
 * A single-select radio group. Controlled (`value` + `onValueChange`) or uncontrolled (`defaultValue`).
 */
export interface OdsSegmentedButtonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Figma "Type" */
  type?: 'primary' | 'secondary';
  /** Figma "Variant" */
  variant?: 'hug' | 'fill';
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Segments" – number of placeholder segments when `items` is not given */
  segments?: '5' | '4' | '3' | '2';
  /** Segment content (overrides `segments`) */
  items?: OdsSegmentedButtonItem[];
  /** Selected segment index (controlled) */
  value?: number;
  /** Initially selected segment index (uncontrolled) */
  defaultValue?: number;
  onValueChange?: (index: number) => void;
  /** Disable all segments */
  disabled?: boolean;
}

export function OdsSegmentedButton({
  type = 'primary', variant = 'hug', size = 'large', segments = '5', items, value, defaultValue = 0, onValueChange,
  disabled = false, className, ...rest
}: OdsSegmentedButtonProps) {
  const [inner, setInner] = useState(defaultValue);
  const selected = value ?? inner;
  const list: OdsSegmentedButtonItem[] = items ?? Array.from({ length: Number(segments) }, () => ({ label: 'Label' }));
  const select = (i: number) => { if (value === undefined) setInner(i); onValueChange?.(i); };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    for (let k = 1; k <= list.length; k++) {
      const i = (selected + dir * k + list.length) % list.length;
      if (!disabled && !list[i].disabled) {
        select(i);
        (e.currentTarget.children[i] as HTMLElement | undefined)?.focus();
        break;
      }
    }
  };
  return (
    <div
      role="radiogroup"
      onKeyDown={onKeyDown}
      className={['ods-segmented-button', `ods-segmented-button--${size}`, `ods-segmented-button--${variant}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {list.map((it, i) => (
        <OdsSegment
          key={i}
          size={size}
          segmentType={type}
          variant={variant}
          label={it.label}
          icon={it.icon}
          showIcon={it.showIcon ?? !!it.icon}
          showLabel={it.showLabel ?? true}
          selected={i === selected}
          disabled={disabled || it.disabled}
          tabIndex={i === selected ? 0 : -1}
          onClick={() => select(i)}
        />
      ))}
    </div>
  );
}
