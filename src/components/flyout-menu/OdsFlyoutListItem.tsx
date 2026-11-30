import type { HTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import { OdsButton } from '../button';
import './OdsFlyoutListItem.css';

/** Figma props shared by [Sub] ODS Flyout List Item Large / Small */
export interface OdsFlyoutListItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Show Helper Text" */
  showHelperText?: boolean;
  /** Figma "Helper Text" */
  helperText?: ReactNode;
  /** Figma "Show Icon Before" */
  showIconBefore?: boolean;
  /** Figma "Icon Before" */
  iconBefore?: OdsIconName;
  /** Figma "Show Icon After" (Variant=Standard) */
  showIconAfter?: boolean;
  /** Figma "Icon After" */
  iconAfter?: OdsIconName;
  /** Figma "Variant" – checked = selected option, cascade = opens a 2nd level, buttons = minus/plus stepper */
  variant?: 'standard' | 'checked' | 'cascade' | 'buttons';
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Variant=Buttons: called by the minus / plus buttons */
  onDecrement?: () => void;
  onIncrement?: () => void;
}

/** @internal */
export function OdsFlyoutListItemBase({
  size, label = 'Option', showHelperText = false, helperText = 'Helper text', showIconBefore = false, iconBefore = 'credit-card',
  showIconAfter = false, iconAfter = 'history', variant = 'standard', disabled = false, onDecrement, onIncrement,
  className, onClick, onKeyDown, ...rest
}: OdsFlyoutListItemProps & { size: 'large' | 'small' }) {
  const iconSize = 'standard';
  const role = variant === 'checked' ? 'menuitemcheckbox' : 'menuitem';
  return (
    <div
      role={role}
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      aria-checked={variant === 'checked' ? true : undefined}
      aria-haspopup={variant === 'cascade' ? 'menu' : undefined}
      className={['ods-flyout-list-item', `ods-flyout-list-item--${size}`, `ods-flyout-list-item--${variant}`, disabled && 'ods-flyout-list-item--disabled', className].filter(Boolean).join(' ')}
      onClick={disabled ? undefined : onClick}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (!disabled && variant !== 'buttons' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.currentTarget.click(); }
      }}
      {...rest}
    >
      {showIconBefore && <OdsIcon name={iconBefore} size={iconSize} className="ods-flyout-list-item__icon" />}
      <span className="ods-flyout-list-item__text">
        <span className="ods-flyout-list-item__label">{label}</span>
        {showHelperText && <span className="ods-flyout-list-item__helper">{helperText}</span>}
      </span>
      {variant === 'standard' && showIconAfter && <OdsIcon name={iconAfter} size={iconSize} className="ods-flyout-list-item__icon" />}
      {variant === 'checked' && <OdsIcon name="checkmark" type="bold" className="ods-flyout-list-item__icon" />}
      {variant === 'cascade' && <OdsIcon name="navigation-right" type="bold" className="ods-flyout-list-item__icon" />}
      {variant === 'buttons' && (
        <span className="ods-flyout-list-item__buttons" data-ods-restricted="to-neutral-and-magenta">
          <OdsButton variant="outline" size="small" buttonType="icon-only" buttonIcon="minus" label="Decrease" disabled={disabled} tabIndex={-1} onClick={(e) => { e.stopPropagation(); onDecrement?.(); }} />
          <OdsButton variant="outline" size="small" buttonType="icon-only" buttonIcon="add" label="Increase" disabled={disabled} tabIndex={-1} onClick={(e) => { e.stopPropagation(); onIncrement?.(); }} />
        </span>
      )}
    </div>
  );
}

/**
 * @sub ODS Flyout List Item Large – Figma: "✅ Flyout Menu" › [Sub] ODS Flyout List Item Large (47943:9610)
 * Hover / pressed / focus are CSS states.
 */
export function OdsFlyoutListItemLarge(props: OdsFlyoutListItemProps) {
  return <OdsFlyoutListItemBase size="large" {...props} />;
}

/**
 * @sub ODS Flyout List Item Small – Figma: "✅ Flyout Menu" › [Sub] ODS Flyout List Item Small (47943:9745)
 */
export function OdsFlyoutListItemSmall(props: OdsFlyoutListItemProps) {
  return <OdsFlyoutListItemBase size="small" {...props} />;
}
