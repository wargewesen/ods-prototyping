import { useLayoutEffect, useState, type RefObject } from 'react';

export type FooterBreakpoint = 'xxl-large-desktop' | 'xl-desktop' | 'l-laptop' | 'm-tablet' | 's-mobile';
const bpOf = (w: number): FooterBreakpoint => (w >= 1680 ? 'xxl-large-desktop' : w >= 1440 ? 'xl-desktop' : w >= 1040 ? 'l-laptop' : w >= 768 ? 'm-tablet' : 's-mobile');

/** Tracks the element's own width and maps it to an ODS breakpoint mode (for data-ods-breakpoint). */
export function useBreakpoint(ref: RefObject<HTMLElement | null>, enabled: boolean): FooterBreakpoint {
  const [bp, setBp] = useState<FooterBreakpoint>('xl-desktop');
  useLayoutEffect(() => {
    if (!enabled || !ref.current) return;
    const el = ref.current;
    const update = () => setBp(bpOf(el.getBoundingClientRect().width));
    const ro = new ResizeObserver(update); ro.observe(el); update();
    return () => ro.disconnect();
  }, [enabled, ref]);
  return bp;
}

export type FooterViewport = 'large-xx-large' | 'medium' | 'small';
export const viewportOf = (bp: FooterBreakpoint): FooterViewport => (bp === 's-mobile' ? 'small' : bp === 'm-tablet' ? 'medium' : 'large-xx-large');
export const bpOfViewport = (v: FooterViewport): FooterBreakpoint => (v === 'small' ? 's-mobile' : v === 'medium' ? 'm-tablet' : 'xl-desktop');
