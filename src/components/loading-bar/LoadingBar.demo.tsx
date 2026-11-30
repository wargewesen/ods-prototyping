import type { OdsDemoPage } from '../demo';
import { OdsLoadingBar } from './OdsLoadingBar';

const box = { width: 765 } as const;
const statuses = ['start', 'second', 'third', 'end'] as const;

export default {
  page: 'Loading Bar',
  status: 'ready',
  figmaPageId: '65780:10031',
  demos: [
    { title: 'Animated (Start → Second → Third → End)', render: () => <div style={box}><OdsLoadingBar /></div> },
    {
      title: 'Status (static frames)',
      render: () => (
        <div style={{ ...box, display: 'grid', gap: 24 }}>
          {statuses.map((s) => (
            <div key={s} data-variant={`Status=${s[0].toUpperCase()}${s.slice(1)}`}><OdsLoadingBar status={s} /></div>
          ))}
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
