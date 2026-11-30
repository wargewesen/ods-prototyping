import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsCarouselTimer } from './OdsCarouselTimer';

function AutoTimer() {
  const [current, setCurrent] = useState(0);
  return <OdsCarouselTimer segments="4" current={current} duration={3000} onSegmentComplete={(i) => setCurrent((i + 1) % 4)} />;
}

export default {
  page: 'Carousel Timer',
  status: 'ready',
  figmaPageId: '1396:18010',
  demos: [
    {
      title: 'Segments (all Idle)',
      render: () => (
        <div style={{ width: 728, display: 'grid', gap: 40 }}>
          {(['1', '2', '3', '4', '5'] as const).map((s) => <div key={s} data-variant={`Segments=${s}`}><OdsCarouselTimer segments={s} /></div>)}
        </div>
      ),
    },
    { title: 'Complete → In Progress → Idle', render: () => <div style={{ width: 728 }}><OdsCarouselTimer segments="5" current={2} progress={40} /></div> },
    { title: 'Animated (duration = 3s, loops)', render: () => <div style={{ width: 728 }}><AutoTimer /></div> },
  ],
} satisfies OdsDemoPage;
