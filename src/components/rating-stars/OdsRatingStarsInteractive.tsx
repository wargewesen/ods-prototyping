import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { useControllable } from '../_internal/useControllable';
import { OdsStarListItem } from './OdsStarListItem';
import './OdsRatingStars.css';

/**
 * ODS Rating Stars Interactive – Figma: "✅ Rating Stars" › ODS Rating Stars Interactive (17568:19467)
 * A 1–5 star rating input. Built as a native radio group (arrow keys change the rating);
 * hovering previews the rating up to the hovered star.
 */
export interface OdsRatingStarsInteractiveProps extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  /** Figma "Rating Label" */
  ratingLabel?: ReactNode;
  /** Figma "Helper Text" */
  helperText?: ReactNode;
  /** Figma "Show Helper Text" */
  showHelperText?: boolean;
  /** Figma "Show Rating Label" */
  showRatingLabel?: boolean;
  /** Figma "Read Only" */
  readOnly?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Rating 0–5 (controlled); 0 = no rating */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Input name (auto-generated) */
  name?: string;
  /** Accessible name per star, default "n stars" */
  starLabel?: (n: number) => string;
}

export function OdsRatingStarsInteractive({
  ratingLabel = 'Rating Label', helperText = 'Helper Text', showHelperText = true, showRatingLabel = true, readOnly = false, disabled = false,
  value, defaultValue = 1, onValueChange, name, starLabel = (n) => `${n} star${n > 1 ? 's' : ''}`, className, ...rest
}: OdsRatingStarsInteractiveProps) {
  const id = useId();
  const [rating, setRating] = useControllable(value, defaultValue, onValueChange);
  const interactive = !readOnly && !disabled;
  return (
    <div className={['ods-rating-stars', 'ods-rating-stars--interactive', interactive && 'ods-rating-stars--active', disabled && 'ods-rating-stars--disabled', className].filter(Boolean).join(' ')} {...rest}>
      {showRatingLabel && <div className="ods-rating-stars__label ods-rating-stars__label--large" id={`${id}-label`}>{ratingLabel}</div>}
      <div className="ods-rating-stars__rating">
        <div
          className="ods-rating-stars__list"
          role="radiogroup"
          aria-labelledby={showRatingLabel ? `${id}-label` : undefined}
          aria-describedby={showHelperText ? `${id}-helper` : undefined}
          aria-readonly={readOnly || undefined}
          aria-disabled={disabled || undefined}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="ods-rating-stars__item">
              <input
                type="radio"
                className="ods-rating-stars__input"
                name={name ?? id}
                value={n}
                checked={rating === n}
                disabled={disabled}
                aria-label={starLabel(n)}
                onClick={(e) => readOnly && e.preventDefault()}
                onChange={() => interactive && setRating(n)}
              />
              <OdsStarListItem selected={!disabled && n <= rating} readOnly={readOnly} disabled={disabled} />
            </label>
          ))}
        </div>
        {showHelperText && <span className="ods-rating-stars__helper" id={`${id}-helper`}>{helperText}</span>}
      </div>
    </div>
  );
}
