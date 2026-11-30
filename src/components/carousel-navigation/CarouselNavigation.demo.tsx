import type { OdsDemoPage } from '../demo';
import { OdsCarouselNavigation } from './OdsCarouselNavigation';
import { OdsCarouselDot } from './OdsCarouselDot';

export default {
  page: 'Carousel Navigation',
  status: 'ready',
  figmaPageId: '49292:45101',
  demos: [
    {
      title: 'Dots (click dots / arrows)',
      render: () => (
        <div style={{ display: 'grid', gap: 24 }}>
          {(['7', '6', '5', '4', '3'] as const).map((d) => <div key={d} data-variant={`Dots=${d}`}><OdsCarouselNavigation dots={d} /></div>)}
        </div>
      ),
    },
    { title: 'Show Arrows=False, loop', render: () => <OdsCarouselNavigation dots="5" showArrows={false} defaultSelectedIndex={2} loop /> },
    {
      title: '[Sub] ODS Carousel Dot – selected / unselected (hover, press, Tab to focus)',
      render: () => <><OdsCarouselDot aria-label="Unselected" /><OdsCarouselDot selected aria-label="Selected" /></>,
    },
  ],
} satisfies OdsDemoPage;
