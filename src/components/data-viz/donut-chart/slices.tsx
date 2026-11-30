import type { ReactNode } from 'react';
import { polar, ringSlicePath, seriesColour, seriesModeAttrs, type OdsSecondaryColour } from '../shared';

/** One slice of a donut / half donut / pie chart. */
export interface OdsSliceDatum {
  label: string;
  value: number;
  /** Figma "Content Slot n" – usually a white 24px icon, centred in the slice */
  content?: ReactNode;
  /** Override the series colour (secondary palette name) */
  colour?: OdsSecondaryColour;
}

const f = (n: number) => +n.toFixed(3);

/**
 * Slice outline with a constant-width gap (h0/h1 = half gap at start/end edge),
 * shrunk by `k` so a round-joined stroke of width 2k restores the size with radius-k corners.
 */
function gappedSlice(cx: number, cy: number, R: number, r: number, a0: number, a1: number, h0: number, h1: number, k: number) {
  const Ro = R - k, Ri = r > 0 ? r + k : 0, g0 = h0 + k, g1 = h1 + k;
  const oa0 = a0 + Math.asin(Math.min(1, g0 / Ro)), oa1 = a1 - Math.asin(Math.min(1, g1 / Ro));
  const [x0, y0] = polar(cx, cy, Ro, oa0); const [x1, y1] = polar(cx, cy, Ro, oa1);
  const large = oa1 - oa0 > Math.PI ? 1 : 0;
  let d = `M${f(x0)} ${f(y0)}A${f(Ro)} ${f(Ro)} 0 ${large} 1 ${f(x1)} ${f(y1)}`;
  const span = a1 - a0;
  const ia0 = Ri > 0 ? a0 + Math.asin(Math.min(1, g0 / Ri)) : 0, ia1 = Ri > 0 ? a1 - Math.asin(Math.min(1, g1 / Ri)) : 0;
  if (Ri > 0 && ia1 > ia0) {
    const [x2, y2] = polar(cx, cy, Ri, ia1); const [x3, y3] = polar(cx, cy, Ri, ia0);
    d += `L${f(x2)} ${f(y2)}A${f(Ri)} ${f(Ri)} 0 ${ia1 - ia0 > Math.PI ? 1 : 0} 0 ${f(x3)} ${f(y3)}Z`;
  } else if (span < Math.PI - 1e-6) {
    const [ax, ay] = polar(cx, cy, Math.max(g0, g1) / Math.sin(span / 2), (a0 + a1) / 2);
    d += `L${f(ax)} ${f(ay)}Z`;
  } else {
    const [px1, py1] = polar(cx, cy, g1, a1 - Math.PI / 2); const [px0, py0] = polar(cx, cy, g0, a0 + Math.PI / 2);
    d += `L${f(px1)} ${f(py1)}L${f(px0)} ${f(py0)}Z`;
  }
  return d;
}

export interface SliceLayout {
  width: number; height: number; cx: number; cy: number; outer: number; inner: number;
  start: number; sweep: number; gap: number; corner: number; showSlots: boolean;
}

/** Renders the SVG slices + the HTML content slots (absolutely positioned in %). */
export function Slices({ data, layout, block }: { data: OdsSliceDatum[]; layout: SliceLayout; block: string }) {
  const { width, height, cx, cy, outer, inner, start, sweep, gap, corner, showSlots } = layout;
  const total = data.reduce((s, d) => s + Math.max(0, d.value), 0) || 1;
  const full = sweep >= Math.PI * 2 - 1e-6;
  let a = start;
  const items = data.map((d, i) => {
    const a0 = a; const a1 = a + (Math.max(0, d.value) / total) * sweep; a = a1;
    return { d, i, a0, a1 };
  });
  const single = items.filter((s) => s.a1 - s.a0 > 1e-6).length <= 1;
  return (
    <>
      <svg className={`${block}__svg`} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false">
        {items.map(({ d, i, a0, a1 }) => {
          if (a1 - a0 <= 1e-6) return null;
          const colour = seriesColour(i, d.colour);
          if (single && full) {
            return <g key={i} {...seriesModeAttrs(colour)}><path className={`${block}__slice`} d={ringSlicePath(cx, cy, outer, inner, 0, Math.PI * 2)} fillRule="evenodd" /></g>;
          }
          // ends of a half donut have no neighbour: no gap there
          const h0 = !full && i === 0 ? 0 : gap / 2;
          const h1 = !full && i === items.length - 1 ? 0 : gap / 2;
          return (
            <g key={i} {...seriesModeAttrs(colour)}>
              <path className={`${block}__slice ${block}__slice--rounded`} d={gappedSlice(cx, cy, outer, inner, a0, a1, single ? 0 : h0, single ? 0 : h1, corner)} strokeWidth={corner * 2} />
            </g>
          );
        })}
      </svg>
      {showSlots ? items.map(({ d, i, a0, a1 }) => {
        if (d.content == null || a1 - a0 <= 1e-6) return null;
        const mid = single && full ? Math.PI / 2 : (a0 + a1) / 2;
        const [x, y] = polar(cx, cy, inner > 0 ? (outer + inner) / 2 : outer * 0.62, mid);
        return <span key={i} className={`${block}__slot`} style={{ left: `${(x / width) * 100}%`, top: `${(y / height) * 100}%` }}>{d.content}</span>;
      }) : null}
    </>
  );
}

export const sliceSummary = (label: string, data: OdsSliceDatum[]) => {
  const total = data.reduce((s, d) => s + Math.max(0, d.value), 0) || 1;
  return `${label}: ${data.map((d) => `${d.label} ${Math.round((d.value / total) * 100)}%`).join(', ')}`;
};
