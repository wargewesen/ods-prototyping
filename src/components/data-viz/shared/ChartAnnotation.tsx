import type { HTMLAttributes, ReactNode } from 'react';
import './shared.css';

/**
 * Chart tooltip – Figma: "[Figma only] ODS Chart Annotation" (+ "Tooltip Slot Container").
 * Shared by bar chart and line chart. Placement = side of the anchor the tooltip sits on.
 */
export interface ChartAnnotationProps extends HTMLAttributes<HTMLDivElement> {
  placement?: 'top' | 'bottom' | 'left' | 'right';
  alignment?: 'start' | 'center' | 'end';
  children: ReactNode;
}

export function ChartAnnotation({ placement = 'top', alignment = 'center', className, children, ...rest }: ChartAnnotationProps) {
  return (
    <div className={['ods-chart-annotation', `ods-chart-annotation--${placement}`, `ods-chart-annotation--align-${alignment}`, className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-chart-annotation__label">{children}</span>
      <svg className="ods-chart-annotation__pin" viewBox="0 0 12 6" aria-hidden="true" focusable="false"><path d="M0 0h12L6 6z" /></svg>
    </div>
  );
}
