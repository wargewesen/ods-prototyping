import { useEffect, useState } from 'react';

/** Figma ".breakpoint" modes (data-ods-breakpoint values) by viewport width – same thresholds as the ODS Global Header. */
export type OdsBreakpoint = 's-mobile' | 'm-tablet' | 'l-laptop' | 'xl-desktop' | 'xxl-large-desktop';

const toBreakpoint = (w: number): OdsBreakpoint =>
  w >= 1680 ? 'xxl-large-desktop' : w >= 1280 ? 'xl-desktop' : w >= 1024 ? 'l-laptop' : w >= 768 ? 'm-tablet' : 's-mobile';

/** Current breakpoint of the viewport; set it as data-ods-breakpoint on the flow root so breakpoint tokens resolve. */
export function useOdsBreakpoint(): OdsBreakpoint {
  const [bp, setBp] = useState(() => toBreakpoint(window.innerWidth));
  useEffect(() => {
    const onResize = () => setBp(toBreakpoint(window.innerWidth));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return bp;
}
