import type { OdsDemoPage } from '../demo';
import { OdsLogo } from './OdsLogo';

export default {
  page: 'Logo',
  status: 'ready',
  figmaPageId: '957:13559',
  demos: [
    {
      title: 'Type',
      render: () => (
        <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
          <OdsLogo type="primary" href="#home" data-variant="Type=Primary" />
          <OdsLogo type="secondary" href="#home" data-variant="Type=Secondary" />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
