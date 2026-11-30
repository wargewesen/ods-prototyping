import { useEffect, useState, type HTMLAttributes, type ReactNode } from 'react';
import { useControllable } from '../_internal/useControllable';
import { OdsSliderThumb } from './OdsSliderThumb';
import { OdsSliderInputFieldGroup } from './OdsSliderInputFieldGroup';
import './OdsSlider.css';

type Value = number | [number, number];

/**
 * ODS Slider – Figma: "✅ Slider" › ODS Slider (47890:8701)
 * Single or range slider with linked numeric fields. Each thumb is a native `<input type="range">`
 * (keyboard + screen reader support); the visual thumbs/track are drawn on top.
 */
export interface OdsSliderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange' | 'prefix'> {
  /** Figma "Min" – lowest value (shown as the left track label) */
  min?: number | string;
  /** Figma "Max" – highest value (shown as the right track label). Figma default text is "0"; code default 100 */
  max?: number | string;
  /** Figma "Two Thumbs" */
  twoThumbs?: boolean;
  /** Figma "Range" – Max = uncontrolled default starts at max, Selected = starts mid-range */
  range?: 'max' | 'selected';
  /** Value (number, or [low, high] with twoThumbs) – controlled */
  value?: Value;
  defaultValue?: Value;
  onValueChange?: (value: Value) => void;
  step?: number;
  /** Labels of the input fields */
  labelMin?: ReactNode;
  labelMax?: ReactNode;
  /** Input field prefix (Figma "[Sub] ODS Slider Input Field" › Prefix) */
  prefix?: ReactNode;
  showPrefix?: boolean;
  /** Show the input field group */
  showInputs?: boolean;
  /** Layout of the field group (defaults: single → 'single', twoThumbs → 'side-by-side') */
  inputVariant?: 'single' | 'side-by-side' | 'stacked';
  /** Accessible names of the thumbs */
  thumbLabels?: [string, string?];
  disabled?: boolean;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function OdsSlider({
  min = 0, max = 100, twoThumbs = false, range = 'max', value, defaultValue, onValueChange, step = 1,
  labelMin = 'Label', labelMax = 'Label', prefix = '€', showPrefix = true, showInputs = true, inputVariant,
  thumbLabels, disabled = false, className, ...rest
}: OdsSliderProps) {
  const lo = Number(min);
  const hi = Number(max);
  const span = hi - lo || 1;
  const initial: Value = defaultValue ?? (twoThumbs
    ? (range === 'max' ? [lo, hi] : [lo + Math.round(span * 0.3), lo + Math.round(span * 0.6)])
    : (range === 'max' ? hi : lo + Math.round(span * 0.65)));
  const [val, setVal] = useControllable<Value>(value, initial, onValueChange);
  const [a, b] = Array.isArray(val) ? val : [lo, val];
  const pct = (v: number) => ((clamp(v, lo, hi) - lo) / span) * 100;

  // Text drafts so users can type freely; committed on blur/Enter.
  const [draft, setDraft] = useState<[string, string]>([String(a), String(b)]);
  useEffect(() => setDraft([String(a), String(b)]), [a, b]);

  const setLow = (n: number) => setVal(twoThumbs ? [clamp(n, lo, b), b] : n);
  const setHigh = (n: number) => setVal(twoThumbs ? [a, clamp(n, a, hi)] : clamp(n, lo, hi));
  const commit = (i: 0 | 1) => {
    const n = Number(draft[i].replace(',', '.'));
    if (Number.isNaN(n)) return setDraft([String(a), String(b)]);
    if (i === 0 && twoThumbs) setLow(n);
    else setHigh(n);
  };
  const field = (i: 0 | 1) => ({
    value: draft[i], prefix, showPrefix, disabled,
    'aria-label': typeof (i === 0 ? labelMin : labelMax) === 'string' ? undefined : thumbLabels?.[i] ?? (i === 0 ? 'Minimum' : 'Maximum'),
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setDraft(i === 0 ? [e.target.value, draft[1]] : [draft[0], e.target.value]),
    onBlur: () => commit(i),
    onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => e.key === 'Enter' && commit(i),
  });

  const rangeInput = (v: number, onSet: (n: number) => void, label: string) => (
    <input
      type="range"
      className="ods-slider__range"
      min={lo}
      max={hi}
      step={step}
      value={v}
      disabled={disabled}
      aria-label={label}
      onChange={(e) => onSet(Number(e.target.value))}
    />
  );

  return (
    <div className={['ods-slider', twoThumbs && 'ods-slider--two-thumbs', disabled && 'ods-slider--disabled', className].filter(Boolean).join(' ')} {...rest}>
      {showInputs && (
        <OdsSliderInputFieldGroup
          variant={inputVariant ?? (twoThumbs ? 'side-by-side' : 'single')}
          labelMin={labelMin}
          labelMax={labelMax}
          minField={field(twoThumbs ? 0 : 1)}
          maxField={field(1)}
        />
      )}
      <div className="ods-slider__track-labels">
        <div className="ods-slider__track">
          <span className="ods-slider__rail" />
          <span className="ods-slider__indicator ods-slider__indicator--start" />
          <span className="ods-slider__indicator ods-slider__indicator--end" />
          <span className="ods-slider__progress" style={{ left: `${twoThumbs ? pct(a) : 0}%`, width: `${pct(b) - (twoThumbs ? pct(a) : 0)}%` }} />
          {twoThumbs && (
            <>
              {rangeInput(a, setLow, thumbLabels?.[0] ?? 'Minimum')}
              <OdsSliderThumb className="ods-slider__thumb" style={{ left: `${pct(a)}%` }} />
            </>
          )}
          {rangeInput(b, setHigh, (twoThumbs ? thumbLabels?.[1] : thumbLabels?.[0]) ?? (twoThumbs ? 'Maximum' : 'Value'))}
          <OdsSliderThumb className="ods-slider__thumb" style={{ left: `${pct(b)}%` }} />
        </div>
        <div className="ods-slider__labels" aria-hidden="true">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      </div>
    </div>
  );
}
