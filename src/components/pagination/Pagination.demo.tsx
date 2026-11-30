import type { OdsDemoPage } from '../demo';
import { OdsPagination } from './OdsPagination';
import { OdsPaginationCompressed } from './OdsPaginationCompressed';
import { OdsPaginationTable } from './OdsPaginationTable';
import { OdsPageNumber } from './OdsPageNumber';
import { OdsPaginationItemDropdown } from './OdsPaginationItemDropdown';
import { OdsPaginationItemFlyout } from './OdsPaginationItemFlyout';

const col = { display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start', width: '100%' } as const;
const row = { display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' } as const;

export default {
  page: 'Pagination',
  status: 'ready',
  figmaPageId: '1387:12594',
  demos: [
    {
      title: 'ODS Pagination – Total Pages',
      render: () => (
        <div style={col}>
          {(['2', '3', '4', '5', '6', '7+'] as const).map((t) => <div key={t} data-variant={`Total Pages=${t}`}><OdsPagination totalPages={t} /></div>)}
          <div data-variant="pageCount=20, defaultPage=10"><OdsPagination pageCount={20} defaultPage={10} /></div>
        </div>
      ),
    },
    {
      title: 'ODS Pagination Compressed – Show Go to Page',
      render: () => (
        <div style={col}>
          <div data-variant="Show Go to Page=False"><OdsPaginationCompressed /></div>
          <div data-variant="Show Go to Page=True"><OdsPaginationCompressed showGoToPage pageCount={10} /></div>
        </div>
      ),
    },
    {
      title: 'ODS Pagination Table – Show Rows per Page',
      render: () => (
        <div style={col}>
          <div style={{ width: '100%' }} data-variant="Show Rows per Page=True"><OdsPaginationTable /></div>
          <div style={{ width: '100%' }} data-variant="Show Rows per Page=False"><OdsPaginationTable showRowsPerPage={false} /></div>
        </div>
      ),
    },
    {
      title: '[Sub] ODS Page Number / Item Dropdown / Item Flyout',
      render: () => (
        <div style={row}>
          <OdsPageNumber label="1" selected /><OdsPageNumber label="2" /><OdsPageNumber dots />
          <OdsPaginationItemDropdown />
          <OdsPaginationItemDropdown variant="page-range" />
          <OdsPaginationItemDropdown disabled />
          <OdsPaginationItemFlyout />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
