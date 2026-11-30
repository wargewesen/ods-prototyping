/** Figma Cycle Line Indicator geometry (359px artboard): ring Ø295 at (34,32), innerRadius 0.7, arc 2.158 → 7.246 rad. */
export const VB = 359;
export const CX = 34 + 147.5, CY = 32 + 147.5;
export const R_OUT = 147.5, R_IN = 147.5 * 0.7;
export const THICK = R_OUT - R_IN, R_MID = (R_OUT + R_IN) / 2;
export const A_START = 2.158, A_END = 7.246;
/** Angle of a round cap (Figma rounds the arc ends inside the arc) */
export const CAP = THICK / 2 / R_MID;
export const A0 = A_START + CAP, A1 = A_END - CAP;
export const angleAt = (p: number) => A0 + Math.max(0, Math.min(1, p)) * (A1 - A0);
