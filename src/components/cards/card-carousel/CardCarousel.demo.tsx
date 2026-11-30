import type { OdsDemoPage } from '../../demo';
import { OdsCardCarousel } from './OdsCardCarousel';
import { OdsCardEngagement } from './OdsCardEngagement';

export default {
  page: 'Card - Carousel',
  group: 'Cards',
  status: 'ready',
  figmaPageId: '26121:4121',
  demos: [
    {
      title: 'ODS Card Carousel',
      render: () => (
        <div style={{ width: 470 }} data-variant="ODS Card Carousel">
          <OdsCardCarousel items={['Get 20% off your next device', 'Upgrade your plan', 'Add a second SIM', 'Roaming in Europe', 'Refer a friend', 'Your bill is ready'].map((label) => ({ label }))} />
        </div>
      ),
    },
    {
      title: 'Show Arrows=False · 3 slides',
      render: () => <div style={{ width: 470 }}><OdsCardCarousel showArrows={false} items={[{ label: 'Label' }, { label: 'Label' }, { label: 'Label' }]} /></div>,
    },
    {
      title: '[Sub] ODS Card Engagement – State=Standard (hover / press / focus are interactive)',
      render: () => (
        <div style={{ display: 'flex', gap: 24 }}>
          <div style={{ width: 328 }} data-variant="State=Standard"><OdsCardEngagement /></div>
          <div style={{ width: 328 }}><OdsCardEngagement href="#" label="A longer label that wraps onto a second line inside the card" /></div>
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
