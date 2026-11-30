import type { OdsDemoPage } from '../demo';
import { OdsSkeleton } from './OdsSkeleton';

const variants = ['full', 'small', 'medium', 'large'] as const;

export default {
  page: 'Skeleton Loading',
  status: 'ready',
  figmaPageId: '47890:8382',
  demos: [
    {
      title: 'Variant',
      render: () => (
        <div style={{ width: 454, display: 'grid', gap: 80, justifyItems: 'center' }}>
          {variants.map((v) => (
            <div key={v} style={{ width: '100%', display: 'flex', justifyContent: 'center' }} data-variant={`Variant=${v[0].toUpperCase()}${v.slice(1)}`}>
              <OdsSkeleton variant={v} />
            </div>
          ))}
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
