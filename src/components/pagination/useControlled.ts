import { useState } from 'react';

/** Controlled/uncontrolled value helper used by the pagination components. */
export function useControlled<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void): [T, (v: T) => void] {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  return [current, (v: T) => { if (value === undefined) setInner(v); onChange?.(v); }];
}
