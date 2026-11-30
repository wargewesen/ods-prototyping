import { useState, type HTMLAttributes } from 'react';
import { OdsIconButtonXSmall } from '../icon-button-xsmall';
import { OdsCarouselDot } from './OdsCarouselDot';
import './OdsCarouselNavigation.css';

/**
 * ODS Carousel Navigation – Figma: "✅ Carousel Navigation" › ODS Carousel Navigation (49292:45602)
 * Previous/next arrows around a row of dots. Controlled (`selectedIndex`) or uncontrolled (`defaultSelectedIndex`).
 */
export interface OdsCarouselNavigationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Figma "Dots" – number of slides */
  dots?: '3' | '4' | '5' | '6' | '7' | number;
  /** Figma "Show Arrows" */
  showArrows?: boolean;
  selectedIndex?: number;
  defaultSelectedIndex?: number;
  onSelectedIndexChange?: (index: number) => void;
  /** Wrap around at the ends */
  loop?: boolean;
  /** Accessible name of the navigation */
  label?: string;
}

export function OdsCarouselNavigation({
  dots = '7', showArrows = true, selectedIndex, defaultSelectedIndex = 0, onSelectedIndexChange, loop = false, label = 'Carousel navigation', className, ...rest
}: OdsCarouselNavigationProps) {
  const count = Number(dots);
  const [inner, setInner] = useState(defaultSelectedIndex);
  const current = selectedIndex ?? inner;
  const go = (i: number) => {
    const next = loop ? (i + count) % count : Math.max(0, Math.min(count - 1, i));
    if (selectedIndex === undefined) setInner(next);
    onSelectedIndexChange?.(next);
  };
  return (
    <nav aria-label={label} className={['ods-carousel-navigation', className].filter(Boolean).join(' ')} {...rest}>
      {showArrows ? <OdsIconButtonXSmall variant="ghost" buttonIcon="navigation-left" aria-label="Previous slide" onClick={() => go(current - 1)} /> : null}
      <span className="ods-carousel-navigation__dots">
        {Array.from({ length: count }, (_, i) => (
          <OdsCarouselDot key={i} selected={i === current} aria-label={`Slide ${i + 1} of ${count}`} onClick={() => go(i)} />
        ))}
      </span>
      {showArrows ? <OdsIconButtonXSmall variant="ghost" buttonIcon="navigation-right" aria-label="Next slide" onClick={() => go(current + 1)} /> : null}
    </nav>
  );
}
