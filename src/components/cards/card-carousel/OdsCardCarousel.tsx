import { useState, type HTMLAttributes, type ReactNode } from 'react';
import { OdsCarouselNavigation } from '../../carousel-navigation';
import { OdsCardEngagement, type OdsCardEngagementProps } from './OdsCardEngagement';
import './OdsCardCarousel.css';

export type OdsCardCarouselItem = Pick<OdsCardEngagementProps, 'label' | 'imageSrc' | 'imageAlt'> & { href?: string; onClick?: () => void };

/**
 * ODS Card Carousel – Figma: "Card - Carousel" › ODS Card Carousel (47894:5904)
 * One engagement card at a time with carousel navigation (arrows + dots) below.
 */
export interface OdsCardCarouselProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Content Slot" – replaces the engagement card entirely (navigation stays) */
  contentSlot?: ReactNode;
  /** Slides; default = 6 × "Label" (Figma Dots=6) */
  items?: OdsCardCarouselItem[];
  /** Active slide (controlled) */
  activeIndex?: number;
  defaultActiveIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  /** Carousel navigation "Show Arrows" */
  showArrows?: boolean;
}

const defaultItems: OdsCardCarouselItem[] = Array.from({ length: 6 }, () => ({ label: 'Label' }));

export function OdsCardCarousel({
  contentSlot, items = defaultItems, activeIndex, defaultActiveIndex = 0, onActiveIndexChange, showArrows = true, className, ...rest
}: OdsCardCarouselProps) {
  const [inner, setInner] = useState(defaultActiveIndex);
  const count = Math.max(items.length, 1);
  const index = Math.min(activeIndex ?? inner, count - 1);
  const go = (i: number) => {
    const next = (i + count) % count;
    if (activeIndex === undefined) setInner(next);
    onActiveIndexChange?.(next);
  };
  const item = items[index];
  return (
    <div className={['ods-card-carousel', className].filter(Boolean).join(' ')} role="region" aria-roledescription="carousel" {...rest}>
      <div className="ods-card-carousel__slide" aria-live="polite" aria-roledescription="slide" aria-label={`${index + 1} / ${count}`}>
        {contentSlot ?? (item && (item.href !== undefined
          ? <OdsCardEngagement label={item.label} imageSrc={item.imageSrc} imageAlt={item.imageAlt} href={item.href} />
          : <OdsCardEngagement label={item.label} imageSrc={item.imageSrc} imageAlt={item.imageAlt} onClick={item.onClick} />))}
      </div>
      <OdsCarouselNavigation className="ods-card-carousel__navigation" dots={count} showArrows={showArrows} selectedIndex={index} onSelectedIndexChange={go} />
    </div>
  );
}
