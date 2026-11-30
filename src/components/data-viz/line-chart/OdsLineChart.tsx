import { useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { ChartAnnotation, ChartDataTable, chartRootModeAttrs, seriesModeAttrs, useElementWidth, type OdsSecondaryColour } from '../shared';
import './OdsLineChart.css';

export interface OdsLineSeries {
  label: string;
  values: number[];
  /** "[Figma only] ODS Line Graph" Fill=Dashed */
  dashed?: boolean;
  /** "[Figma only] ODS Point" Point Type */
  pointType?: 'solid' | 'outline';
  /** Series colour from the secondary palette; default = neutral (Figma) */
  colour?: OdsSecondaryColour;
}

/**
 * ODS Line Chart – Figma: "✅ Data Viz - Line Chart" › ODS Line Chart (83685:1019)
 * Figma "Selected" = a point is selected (`selectedIndex`); State (hover/press/focus) is interactive.
 */
export interface OdsLineChartProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  series: OdsLineSeries[];
  /** x categories (tooltip, data table, optional axis) */
  labels?: string[];
  /** Figma "Show Graph 1" – first series */
  showGraph1?: boolean;
  /** Figma "Show Graph 2" – second series */
  showGraph2?: boolean;
  selectedIndex?: number | null;
  defaultSelectedIndex?: number | null;
  onSelectedIndexChange?: (index: number | null) => void;
  min?: number;
  max?: number;
  formatValue?: (v: number) => string;
  /** Tooltip content for an x index; default = formatted values */
  renderTooltip?: (index: number) => ReactNode;
  /** Show the x labels under the chart */
  showLabels?: boolean;
  /** Height in px (Figma: 377) */
  height?: number;
  /** Accessible name */
  label: string;
}

const TOP = 56, PAD_X = 12, PAD_B = 24, LABELS_H = 24;

export function OdsLineChart({
  series, labels, showGraph1 = true, showGraph2 = false, selectedIndex, defaultSelectedIndex = null, onSelectedIndexChange,
  min, max, formatValue = String, renderTooltip, showLabels = false, height = 377, label, className, ...rest
}: OdsLineChartProps) {
  const [ref, width] = useElementWidth<HTMLDivElement>(764);
  const [inner, setInner] = useState<number | null>(defaultSelectedIndex);
  const [hover, setHover] = useState<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const sel = selectedIndex !== undefined ? selectedIndex : inner;
  const toggle = (i: number) => { const n = sel === i ? null : i; if (selectedIndex === undefined) setInner(n); onSelectedIndexChange?.(n); };

  const visible = series.map((s, i) => ({ s, i })).filter(({ i }) => (i === 0 ? showGraph1 : i === 1 ? showGraph2 : true));
  const count = Math.max(0, ...series.map((s) => s.values.length));
  const all = visible.flatMap(({ s }) => s.values);
  const lo = min ?? Math.min(...all, Infinity);
  const hi = max ?? Math.max(...all, -Infinity);
  const span = hi - lo || 1;
  const plotH = height - TOP - PAD_B - (showLabels ? LABELS_H : 0);
  const x = (i: number) => PAD_X + (count > 1 ? (i / (count - 1)) * (width - PAD_X * 2) : (width - PAD_X * 2) / 2);
  const y = (v: number) => TOP + (1 - (v - lo) / span) * plotH;
  const active = hover ?? focus ?? sel;
  const tip = (i: number) => renderTooltip?.(i) ?? visible.map(({ s }) => formatValue(s.values[i])).join(' / ');
  const describe = (i: number) => `${labels?.[i] ?? `Point ${i + 1}`}: ${visible.map(({ s }) => `${s.label} ${formatValue(s.values[i])}`).join(', ')}`;

  const onKey = (e: KeyboardEvent) => {
    if (!count) return;
    const cur = focus ?? sel ?? -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); setFocus(Math.max(0, Math.min(count - 1, cur + (e.key === 'ArrowRight' ? 1 : -1)))); }
    else if (e.key === 'Home') { e.preventDefault(); setFocus(0); }
    else if (e.key === 'End') { e.preventDefault(); setFocus(count - 1); }
    else if ((e.key === 'Enter' || e.key === ' ') && focus != null) { e.preventDefault(); toggle(focus); }
    else if (e.key === 'Escape') setFocus(null);
  };

  return (
    <figure className={['ods-line-chart', className].filter(Boolean).join(' ')} aria-label={label} {...chartRootModeAttrs} {...rest}>
      <div ref={ref} className="ods-line-chart__canvas" style={{ height }}
        tabIndex={0} role="group" aria-roledescription="line chart" aria-label={`${label}. Use arrow keys to move between points, Enter to select.`}
        onKeyDown={onKey} onBlur={() => setFocus(null)} onPointerLeave={() => setHover(null)}>
        <svg className="ods-line-chart__svg" width={width} height={height} aria-hidden="true" focusable="false">
          {active != null ? <line className="ods-line-chart__guide" x1={x(active)} x2={x(active)} y1={32} y2={height - (showLabels ? LABELS_H : 0)} /> : null}
          {visible.map(({ s, i }) => (
            <g key={i} {...(s.colour ? seriesModeAttrs(s.colour) : {})}>
              <polyline className={['ods-line-chart__line', s.dashed && 'ods-line-chart__line--dashed'].filter(Boolean).join(' ')}
                points={s.values.map((v, j) => `${x(j)},${y(v)}`).join(' ')} />
            </g>
          ))}
          {Array.from({ length: count }, (_, j) => {
            const isSel = sel === j;
            const cls = ['ods-line-chart__column', isSel && 'is-selected', hover === j && 'is-hovered', focus === j && 'is-focused'].filter(Boolean).join(' ');
            const half = count > 1 ? (width - PAD_X * 2) / (count - 1) / 2 : width / 2;
            return (
              <g key={j} className={cls} onPointerEnter={() => setHover(j)} onClick={() => toggle(j)}>
                <rect className="ods-line-chart__hit" x={x(j) - half} y={0} width={half * 2} height={height} />
                {visible.map(({ s, i }) => (
                  <g key={i} {...(s.colour ? seriesModeAttrs(s.colour) : {})}>
                    <circle className="ods-line-chart__ring" cx={x(j)} cy={y(s.values[j])} />
                    <circle className={`ods-line-chart__point ods-line-chart__point--${s.pointType ?? 'solid'}`} cx={x(j)} cy={y(s.values[j])} />
                  </g>
                ))}
              </g>
            );
          })}
        </svg>
        {active != null ? (
          <ChartAnnotation className="ods-line-chart__tooltip" placement="top" style={{ left: x(active) }} aria-hidden="true">{tip(active)}</ChartAnnotation>
        ) : null}
        {showLabels && labels ? labels.map((l, j) => (
          <span key={j} className="ods-line-chart__label ods-dataviz-axis-label" style={{ left: x(j) }} aria-hidden="true">{l}</span>
        )) : null}
      </div>
      <span className="ods-dataviz-sr-only" aria-live="polite">{focus != null ? `${describe(focus)}${sel === focus ? ', selected' : ''}` : ''}</span>
      <ChartDataTable caption={label} columns={['', ...visible.map(({ s }) => s.label)]}
        rows={Array.from({ length: count }, (_, j) => [labels?.[j] ?? `${j + 1}`, ...visible.map(({ s }) => formatValue(s.values[j]))])} />
    </figure>
  );
}
