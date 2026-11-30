import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { ChartAnnotation } from '../shared';
import './OdsBarItem.css';

export interface OdsBarItemBaseProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  /** Figma "Shape" */
  shape?: 'squared' | 'pilled';
  /** Figma "Selected" – accent colour, tooltip always visible */
  selected?: boolean;
  /** Figma "Recessive" – lighter neutral (only applies when not selected) */
  recessive?: boolean;
  /** Figma "Tooltip Slot" – content of the chart annotation shown on hover / focus / selection */
  tooltip?: ReactNode;
  /** Length of the bar as a fraction (0–1) of the item's length. Default 1 (Figma: Fill Bar = FILL). */
  fill?: number;
  /** Makes the bar a toggle button */
  onClick?: MouseEventHandler<HTMLElement>;
}

export function BarItem({ direction, shape = 'squared', selected = false, recessive = true, tooltip, fill = 1, onClick, className, children, ...rest }: OdsBarItemBaseProps & { direction: 'vertical' | 'horizontal' }) {
  const pct = `${Math.max(0, Math.min(1, fill)) * 100}%`;
  const cls = ['ods-bar-item', `ods-bar-item--${direction}`, `ods-bar-item--${shape}`, selected && 'ods-bar-item--selected', recessive && !selected && 'ods-bar-item--recessive', className].filter(Boolean).join(' ');
  const bar = (
    <span className="ods-bar-item__fill" style={direction === 'vertical' ? { height: pct } : { width: pct }}>
      {tooltip != null ? (
        <ChartAnnotation className="ods-bar-item__tooltip" placement={direction === 'vertical' ? 'top' : 'right'} aria-hidden="true">{tooltip}</ChartAnnotation>
      ) : null}
      {children}
    </span>
  );
  return onClick ? (
    <button type="button" className={cls} aria-pressed={selected} onClick={onClick} {...rest}>{bar}</button>
  ) : (
    <div className={cls} {...rest}>{bar}</div>
  );
}
