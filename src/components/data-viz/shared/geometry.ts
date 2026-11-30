/** Geometry helpers for SVG charts. Angles in radians, Figma convention: 0 = 3 o'clock, clockwise. */
export const polar = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;

const f = (n: number) => +n.toFixed(3);

/** Annular sector (ring slice) path. innerR = 0 gives a pie wedge. */
export function ringSlicePath(cx: number, cy: number, outerR: number, innerR: number, a0: number, a1: number) {
  const large = a1 - a0 > Math.PI ? 1 : 0;
  if (a1 - a0 >= Math.PI * 2 - 1e-6) {
    // full ring: two half arcs (outer) + two half arcs (inner, reversed) with evenodd
    const o = `M${f(cx + outerR)} ${f(cy)}A${f(outerR)} ${f(outerR)} 0 1 1 ${f(cx - outerR)} ${f(cy)}A${f(outerR)} ${f(outerR)} 0 1 1 ${f(cx + outerR)} ${f(cy)}Z`;
    if (innerR <= 0) return o;
    return `${o}M${f(cx + innerR)} ${f(cy)}A${f(innerR)} ${f(innerR)} 0 1 0 ${f(cx - innerR)} ${f(cy)}A${f(innerR)} ${f(innerR)} 0 1 0 ${f(cx + innerR)} ${f(cy)}Z`;
  }
  const [x0, y0] = polar(cx, cy, outerR, a0);
  const [x1, y1] = polar(cx, cy, outerR, a1);
  if (innerR <= 0) return `M${f(cx)} ${f(cy)}L${f(x0)} ${f(y0)}A${f(outerR)} ${f(outerR)} 0 ${large} 1 ${f(x1)} ${f(y1)}Z`;
  const [x2, y2] = polar(cx, cy, innerR, a1);
  const [x3, y3] = polar(cx, cy, innerR, a0);
  return `M${f(x0)} ${f(y0)}A${f(outerR)} ${f(outerR)} 0 ${large} 1 ${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}A${f(innerR)} ${f(innerR)} 0 ${large} 0 ${f(x3)} ${f(y3)}Z`;
}

/** Centre-line arc path (for stroked arcs with round caps). */
export function arcPath(cx: number, cy: number, r: number, a0: number, a1: number) {
  const [x0, y0] = polar(cx, cy, r, a0);
  const [x1, y1] = polar(cx, cy, r, a1);
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${f(x0)} ${f(y0)}A${f(r)} ${f(r)} 0 ${large} 1 ${f(x1)} ${f(y1)}`;
}

/** "Nice" axis maximum + tick values. */
export function niceTicks(max: number, count = 5): number[] {
  if (!(max > 0)) return [0, 1];
  const raw = max / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw;
  const top = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let v = 0; v <= top + step / 2; v += step) ticks.push(+v.toFixed(10));
  return ticks;
}
