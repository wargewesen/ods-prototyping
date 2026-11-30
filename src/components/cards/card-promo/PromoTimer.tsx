import { OdsCarouselTimer } from '../../carousel-timer';

/** ODS Carousel Timer as used inside the promo content panels (active segment in progress). */
export function PromoTimer({ segments, active = 0 }: { segments: number; active?: number }) {
  return <OdsCarouselTimer segments={segments} current={active} progress={50} aria-hidden="true" />;
}
