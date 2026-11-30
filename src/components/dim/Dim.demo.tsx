import type { OdsDemoPage } from '../demo';
import { OdsDim } from './OdsDim';

const frame = { position: 'relative', width: 500, height: 500, overflow: 'hidden' } as const;

export default {
  page: 'Dim',
  status: 'ready',
  figmaPageId: '2834:5451',
  demos: [
    {
      title: 'ODS Dim',
      render: () => (
        <div style={frame} data-variant="ODS Dim">
          <p style={{ margin: 24 }}>Page content behind the dim</p>
          <OdsDim />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
