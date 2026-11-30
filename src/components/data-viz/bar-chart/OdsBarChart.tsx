import { useState, type HTMLAttributes, type ReactNode } from 'react';
import { ChartDataTable, niceTicks } from '../shared';
import { OdsBarItemVertical } from './OdsBarItemVertical';
import { OdsBarItemHorizontal } from './OdsBarItemHorizontal';
import './OdsBarChart.css';

export interface OdsBarDatum {
  label: string;
  value: number;
  /** Tooltip content; defaults to the formatted value */
  tooltip?: ReactNode;
  /** Per-bar override of the chart's `recessive` */
  recessive?: boolean;
}

/**
 * ODS Bar Chart – data-driven composition of ODS Bar Item Vertical / Horizontal on the
 * Figma chart background (grid lines + Microcopy Bold labels, "[Figma only] ODS Chart Background").
 */
export interface OdsBarChartProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  data: OdsBarDatum[];
  /** vertical = columns (ODS Bar Item Vertical), horizontal = bars (ODS Bar Item Horizontal) */
  orientation?: 'vertical' | 'horizontal';
  /** Figma "Shape" of the bar items */
  shape?: 'squared' | 'pilled';
  /** Figma "Recessive" for unselected bars */
  recessive?: boolean;
  /** Axis maximum; defaults to a "nice" value above the data maximum */
  max?: number;
  /** Approximate number of grid intervals */
  ticks?: number;
  formatValue?: (v: number) => string;
  /** Accessible name (summary) of the chart */
  label: string;
  /** Selected bar (controlled) */
  selectedIndex?: number | null;
  defaultSelectedIndex?: number | null;
  onSelectedIndexChange?: (index: number | null) => void;
  /** Bars are toggle buttons (default true) */
  selectable?: boolean;
  showGrid?: boolean;
  showValueAxis?: boolean;
  showCategoryAxis?: boolean;
}

export function OdsBarChart({
  data, orientation = 'vertical', shape = 'squared', recessive = false, max, ticks = 5, formatValue = String, label,
  selectedIndex, defaultSelectedIndex = null, onSelectedIndexChange, selectable = true,
  showGrid = true, showValueAxis = true, showCategoryAxis = true, className, ...rest
}: OdsBarChartProps) {
  const [inner, setInner] = useState<number | null>(defaultSelectedIndex);
  const sel = selectedIndex !== undefined ? selectedIndex : inner;
  const select = (i: number) => { const next = sel === i ? null : i; if (selectedIndex === undefined) setInner(next); onSelectedIndexChange?.(next); };
  const tickValues = niceTicks(max ?? Math.max(0, ...data.map((d) => d.value)), ticks);
  const top = max ?? tickValues[tickValues.length - 1];
  const vertical = orientation === 'vertical';
  const Item = vertical ? OdsBarItemVertical : OdsBarItemHorizontal;
  const pos = (v: number) => `${(v / top) * 100}%`;

  return (
    <figure className={['ods-bar-chart', `ods-bar-chart--${orientation}`, className].filter(Boolean).join(' ')} aria-label={label} {...rest}>
      <div className="ods-bar-chart__value-axis" aria-hidden="true">
        {showValueAxis ? tickValues.map((t) => (
          <span key={t} className="ods-bar-chart__tick ods-dataviz-axis-label" style={vertical ? { bottom: pos(t) } : { left: pos(t) }}>{formatValue(t)}</span>
        )) : null}
      </div>
      <div className="ods-bar-chart__plot">
        {showGrid ? (
          <svg className="ods-bar-chart__grid" aria-hidden="true" focusable="false">
            {tickValues.map((t) => {
              const p = `${100 - (t / top) * 100}%`;
              return vertical
                ? <line key={t} x1="0" x2="100%" y1={p} y2={p} />
                : <line key={t} y1="0" y2="100%" x1={pos(t)} x2={pos(t)} />;
            })}
          </svg>
        ) : null}
        <div className="ods-bar-chart__bars">
          {data.map((d, i) => (
            <div key={i} className="ods-bar-chart__slot">
              <Item
                shape={shape}
                fill={top ? d.value / top : 0}
                selected={sel === i}
                recessive={d.recessive ?? recessive}
                tooltip={d.tooltip ?? formatValue(d.value)}
                onClick={selectable ? () => select(i) : undefined}
                aria-label={`${d.label}: ${formatValue(d.value)}`}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="ods-bar-chart__categories" aria-hidden="true">
        {showCategoryAxis ? data.map((d, i) => <span key={i} className="ods-bar-chart__category ods-dataviz-axis-label">{d.label}</span>) : null}
      </div>
      <ChartDataTable caption={label} columns={['Category', 'Value']} rows={data.map((d) => [d.label, formatValue(d.value)])} />
    </figure>
  );
}
