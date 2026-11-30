import type { HTMLAttributes } from 'react';
import './OdsSlider.css';

/**
 * @sub [Sub] ODS Slider Thumb – Figma: "✅ Slider" (47890:8694)
 * Visual thumb (48px tappable area, 24px dot). Hover/pressed are CSS states driven by the
 * paired range input inside OdsSlider (Figma "State" is not a prop, see docs/COMPONENTS.md).
 */
export type OdsSliderThumbProps = HTMLAttributes<HTMLSpanElement>;

export function OdsSliderThumb({ className, ...rest }: OdsSliderThumbProps) {
  return (
    <span className={['ods-slider-thumb', className].filter(Boolean).join(' ')} aria-hidden="true" {...rest}>
      <span className="ods-slider-thumb__dot" />
    </span>
  );
}
