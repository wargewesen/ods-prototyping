import type { OdsDemoPage } from '../../demo';
import { OdsCardFeature, OdsCardFeaturePreferredContent } from './OdsCardFeature';

export default {
  page: 'Card - Feature',
  group: 'Cards',
  status: 'in-progress',
  figmaPageId: '79454:25415',
  demos: [
    {
      title: 'ODS Card Feature (on background-subtle, as in Figma)',
      render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, padding: 24, background: 'var(--ods-colours-basic-background-subtle)' }}>
          <div style={{ width: 353 }} data-variant="[Legacy] ODS Card Feature"><OdsCardFeature /></div>
          <div style={{ width: 480 }}><OdsCardFeature contentSlot={<OdsCardFeaturePreferredContent productName="Apple iPhone 15" productPrice="ab 1,00 €" />} /></div>
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
