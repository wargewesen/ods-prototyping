import { cloneElement, isValidElement, useId, useState, type HTMLAttributes, type ReactElement, type ReactNode } from 'react';
import './OdsTooltip.css';

/**
 * ODS Tooltip – Figma: "✅ Tooltip" › ODS Tooltip (2828:3577)
 * Without `children` it renders the static bubble (role="tooltip").
 * With a single trigger element as `children` it anchors to it: shown on hover and keyboard focus,
 * hidden on Escape, and wired to the trigger via `aria-describedby`.
 * `placement` is where the tooltip sits relative to the trigger (Bottom = below, pin pointing up).
 */
export interface OdsTooltipProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Placement" */
  placement?: 'top' | 'bottom' | 'right' | 'left';
  /** Figma "Alignment" – position of the pin along the tooltip edge */
  alignment?: 'start' | 'center' | 'end';
  /** Trigger element to anchor to */
  children?: ReactElement<HTMLAttributes<HTMLElement>>;
  /** Force visibility when anchored (controlled); omit for hover/focus behaviour */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function OdsTooltip({ label = 'Tooltip label', placement = 'top', alignment = 'center', children, open, onOpenChange, className, id, ...rest }: OdsTooltipProps) {
  const autoId = useId();
  const tipId = id ?? autoId;
  const [hover, setHover] = useState(false);
  const visible = open ?? hover;
  const set = (v: boolean) => { if (open === undefined) setHover(v); onOpenChange?.(v); };

  const bubble = (
    <span
      role="tooltip"
      id={tipId}
      className={['ods-tooltip', `ods-tooltip--${placement}`, `ods-tooltip--${alignment}`, children && 'ods-tooltip--anchored', className].filter(Boolean).join(' ')}
      hidden={children ? !visible : undefined}
      {...rest}
    >
      <span className="ods-tooltip__label">{label}</span>
    </span>
  );
  if (!children || !isValidElement(children)) return bubble;

  const trigger = cloneElement(children, { 'aria-describedby': [children.props['aria-describedby'], tipId].filter(Boolean).join(' ') });
  return (
    <span
      className="ods-tooltip-anchor"
      onMouseEnter={() => set(true)}
      onMouseLeave={() => set(false)}
      onFocus={() => set(true)}
      onBlur={() => set(false)}
      onKeyDown={(e) => { if (e.key === 'Escape' && visible) set(false); }}
    >
      {trigger}
      {bubble}
    </span>
  );
}
