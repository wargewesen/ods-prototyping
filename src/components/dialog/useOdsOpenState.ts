import { useCallback, useState } from 'react';

/** Controlled/uncontrolled open state shared by the ODS overlay components. */
export function useOdsOpenState(open: boolean | undefined, defaultOpen: boolean, onOpenChange?: (open: boolean) => void) {
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  const setOpen = useCallback((next: boolean) => {
    if (open === undefined) setInner(next);
    onOpenChange?.(next);
  }, [open, onOpenChange]);
  return [isOpen, setOpen] as const;
}
