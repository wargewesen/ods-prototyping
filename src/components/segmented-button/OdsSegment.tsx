import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import './OdsSegment.css';

/** Shared props of the four "[Sub] ODS Segments …" sets (Figma #COMPONENT-NAME=ODS Segments) */
export interface OdsSegmentsProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Show Label" */
  showLabel?: boolean;
  /** Figma "Show Icon" */
  showIcon?: boolean;
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Figma "Variant" – hug the content or fill the available width */
  variant?: 'hug' | 'fill';
  /** Figma "Selected" */
  selected?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
  children?: ReactNode;
}

/** @internal base for OdsSegmentsLarge / …Secondary / OdsSegmentsSmall / …Secondary */
export function OdsSegment({
  size, segmentType, label = 'Label', showLabel = true, showIcon = false, icon = 'happy-person', variant = 'hug',
  selected = false, disabled = false, className, children, 'aria-label': ariaLabel, ...rest
}: OdsSegmentsProps & { size: 'large' | 'small'; segmentType: 'primary' | 'secondary' }) {
  const content = children ?? label;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      disabled={disabled}
      aria-label={ariaLabel ?? (!showLabel && typeof content === 'string' ? content : undefined)}
      className={['ods-segment', `ods-segment--${size}`, `ods-segment--${segmentType}`, `ods-segment--${variant}`, selected && 'ods-segment--selected', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-segment__content">
        {showIcon && <OdsIcon name={icon} type="bold" size={size === 'large' ? 'standard' : 'small'} />}
        {showLabel && <span className="ods-segment__label">{content}</span>}
      </span>
    </button>
  );
}
