import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import { OdsBadgeNumber } from '../badge';
import './OdsTabElement.css';

/** Shared props of [Sub] ODS Tab Element Large / Small */
export interface OdsTabElementProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Show Icon" */
  showIcon?: boolean;
  /** Figma "Show Badge" – notification dot */
  showBadge?: boolean;
  /** Figma "Show Label" */
  showLabel?: boolean;
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Figma "Variant" */
  variant?: 'hug' | 'fill';
  /** Figma "Selected" */
  selected?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
}

type Size = 'large' | 'small';

function make(size: Size, displayName: string) {
  const C = forwardRef<HTMLButtonElement, OdsTabElementProps>(function TabElement(
    { label = 'Label', showIcon = false, showBadge = false, showLabel = true, icon = 'home', variant = 'hug', selected = false, disabled = false, className, ...rest },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        aria-selected={selected}
        disabled={disabled}
        className={['ods-tab-element', `ods-tab-element--${size}`, `ods-tab-element--${variant}`, selected && 'ods-tab-element--selected', className].filter(Boolean).join(' ')}
        {...rest}
      >
        <span className="ods-tab-element__content">
          {showIcon && <OdsIcon name={icon} size={size === 'small' ? 'small' : 'standard'} className="ods-tab-element__icon" />}
          {showLabel && <span className="ods-tab-element__label">{label}</span>}
          {showBadge && <OdsBadgeNumber size="small" className="ods-tab-element__badge" aria-hidden="true" />}
        </span>
        <span className="ods-tab-element__line" aria-hidden="true" />
      </button>
    );
  });
  C.displayName = displayName;
  return C;
}

/**
 * @sub [Sub] ODS Tab Element Large – Figma 65778:10814
 */
export const OdsTabElementLarge = make('large', 'OdsTabElementLarge');
export type OdsTabElementLargeProps = OdsTabElementProps;

/** @sub [Sub] ODS Tab Element Small – Figma 65778:10927 */
export const OdsTabElementSmall = make('small', 'OdsTabElementSmall');
export type OdsTabElementSmallProps = OdsTabElementProps;
