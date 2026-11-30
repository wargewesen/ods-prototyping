import type { OdsDemoPage } from '../demo';
import { OdsBreadcrumb } from './OdsBreadcrumb';

const box = { width: 491 } as const;

export default {
  page: 'Breadcrumb',
  status: 'ready',
  figmaPageId: '605:3607',
  demos: [
    {
      title: 'Items=Current Page Only | Up To 4',
      render: () => (
        <>
          <div style={box} data-variant="Items=Current Page Only"><OdsBreadcrumb items="current-page-only" /></div>
          <div style={box} data-variant="Items=Up To 4"><OdsBreadcrumb items="up-to-4" /></div>
        </>
      ),
    },
    {
      title: 'Up To 4 × Show Overflow / Show Page 2 / Show Page 3',
      render: () => (
        <>
          <div style={box} data-variant="Show Overflow=False"><OdsBreadcrumb items="up-to-4" showOverflow={false} links={[{ label: 'Home', href: '#' }, { label: 'Products', href: '#' }, { label: 'Phones', href: '#' }]} currentPage="iPhone" /></div>
          <div style={box} data-variant="Show Page 3=False"><OdsBreadcrumb items="up-to-4" showPage3={false} /></div>
          <div style={box} data-variant="Show Page 2=False, Show Page 3=False"><OdsBreadcrumb items="up-to-4" showPage2={false} showPage3={false} /></div>
        </>
      ),
    },
  ],
} satisfies OdsDemoPage;
