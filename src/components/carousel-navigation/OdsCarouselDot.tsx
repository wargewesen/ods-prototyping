import type { ButtonHTMLAttributes } from 'react';
import './OdsCarouselDot.css';

/**
 * @sub
 * ODS Carousel Dot – Figma: "✅ Carousel Navigation" › [Sub] ODS Carousel Dot (124613:231)
 * 24px round button holding an 8px dot (filled when selected, 60 % ring otherwise).
 * State via :hover / :active / :focus-visible.
 */
export interface OdsCarouselDotProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Nested [Figma only] ODS Carousel Dot "Selected" */
  selected?: boolean;
}

export function OdsCarouselDot({ selected = false, className, type = 'button', ...rest }: OdsCarouselDotProps) {
  return (
    <button type={type} aria-current={selected || undefined} className={['ods-carousel-dot', selected && 'ods-carousel-dot--selected', className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-carousel-dot__dot" aria-hidden="true" />
    </button>
  );
}
