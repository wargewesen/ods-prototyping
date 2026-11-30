import type { HTMLAttributes } from 'react';
import { OdsIcon } from '../../icons';
import './OdsRatingStars.css';

/**
 * @sub [Sub] ODS Star List Item – Figma: "✅ Rating Stars" (5650:57129)
 * One 48px star of the interactive rating (visual only; OdsRatingStarsInteractive wraps it with a radio input).
 * Hover / pressed / focus are CSS-driven.
 */
export interface OdsStarListItemProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma "Selected" */
  selected?: boolean;
  /** Figma "Read Only" */
  readOnly?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
}

export function OdsStarListItem({ selected = true, readOnly = false, disabled = false, className, ...rest }: OdsStarListItemProps) {
  return (
    <span
      className={['ods-star-list-item', selected && 'ods-star-list-item--selected', readOnly && 'ods-star-list-item--read-only', disabled && 'ods-star-list-item--disabled', className].filter(Boolean).join(' ')}
      aria-hidden="true"
      {...rest}
    >
      <OdsIcon className="ods-star-list-item__outline" name="star" />
      <OdsIcon className="ods-star-list-item__filled" name="star" type="bold" />
      <span className="ods-star-list-item__focus" />
    </span>
  );
}
