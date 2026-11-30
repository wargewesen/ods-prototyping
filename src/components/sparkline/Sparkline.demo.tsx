import type { OdsDemoPage } from '../demo';
import { OdsSparkline } from './OdsSparkline';

const pcts = ['0%', '25%', '50%', '75%', '100%'] as const;
const cap = (s: string) => s.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

export default {
  page: 'Sparkline',
  status: 'ready',
  figmaPageId: '19181:47941',
  demos: (['small', 'large'] as const).flatMap((size) => (['bars', 'progress-bar'] as const).map((type) => ({
    title: `Type=${cap(type)}, Size=${cap(size)} × Percentage`,
    render: () => pcts.map((p) => (
      <span key={p} data-variant={`Type=${type === 'bars' ? 'Bars' : 'Progress bar'}, Size=${cap(size)}, Percentage=${p}`}>
        <OdsSparkline type={type} size={size} percentage={p} />
      </span>
    )),
  }))),
} satisfies OdsDemoPage;
