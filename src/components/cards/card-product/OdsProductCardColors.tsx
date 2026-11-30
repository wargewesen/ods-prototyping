import type { HTMLAttributes, ReactNode } from 'react';
import './OdsCardProduct.css';

/**
 * @sub ODS Product Card Colors – Figma: "⏳ Card - Product" › [Sub] ODS Product Card Colors (83796:2538)
 * Row of colour swatches. Swatch colours are product data in Figma (raw fills); the defaults here use
 * existing ODS core colour tokens. Pass `colors` (CSS colour values from your product data) to override.
 */
export interface OdsProductCardColorsProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Number of Colors" */
  numberOfColors?: '1' | '2' | '3' | '4' | '5+';
  /** Figma "Show Overflow Count" */
  showOverflowCount?: boolean;
  /** Figma "Additional colors" */
  additionalColors?: ReactNode;
  /** Optional product colours (one per swatch) */
  colors?: string[];
}

export function OdsProductCardColors({ numberOfColors = '3', showOverflowCount = false, additionalColors = '+3', colors, className, ...rest }: OdsProductCardColorsProps) {
  const n = numberOfColors === '5+' ? 5 : Number(numberOfColors);
  return (
    <div className={['ods-product-card-colors', className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-product-card-colors__list">
        {Array.from({ length: n }, (_, i) => (
          <span key={i} className={`ods-product-card-colors__swatch ods-product-card-colors__swatch--${i + 1}`} style={colors?.[i] ? { background: colors[i] } : undefined} />
        ))}
      </span>
      {showOverflowCount && <span className="ods-product-card-colors__count">{additionalColors}</span>}
    </div>
  );
}
