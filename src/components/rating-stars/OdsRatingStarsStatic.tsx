import type { HTMLAttributes, ReactNode } from 'react';
import { OdsIcon } from '../../icons';
import './OdsRatingStars.css';

/**
 * ODS Rating Stars Static – Figma: "✅ Rating Stars" › ODS Rating Stars Static (18836:11566)
 * Read-only display of a 1–5 star rating (only the rated stars are drawn, as in Figma).
 */
export interface OdsRatingStarsStaticProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Show Label" */
  showLabel?: boolean;
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Helper Text" */
  helperText?: ReactNode;
  /** Figma "Show Helper Text" */
  showHelperText?: boolean;
  /** Figma "Stars" */
  stars?: '1' | '2' | '3' | '4' | '5';
}

export function OdsRatingStarsStatic({ showLabel = true, label = 'Rating Label', helperText = 'Helper Text', showHelperText = true, stars = '1', className, ...rest }: OdsRatingStarsStaticProps) {
  const n = Number(stars);
  return (
    <div className={['ods-rating-stars', 'ods-rating-stars--static', className].filter(Boolean).join(' ')} {...rest}>
      {showLabel && <div className="ods-rating-stars__label ods-rating-stars__label--small">{label}</div>}
      <div className="ods-rating-stars__rating">
        <span className="ods-rating-stars__static-list" role="img" aria-label={`${n} of 5 stars`}>
          {Array.from({ length: n }, (_, i) => <OdsIcon key={i} className="ods-rating-stars__static-star" name="star" type="bold" />)}
        </span>
        {showHelperText && <span className="ods-rating-stars__helper">{helperText}</span>}
      </div>
    </div>
  );
}
