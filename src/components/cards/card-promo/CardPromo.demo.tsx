import type { OdsDemoPage } from '../../demo';
import { OdsCardPromo } from './OdsCardPromo';
import { OdsContentPanelDesktop } from './OdsContentPanelDesktop';
import { OdsContentPanelMobile } from './OdsContentPanelMobile';
import { OdsContentPanelSegment } from './OdsContentPanelSegment';

const row = { display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' } as const;

export default {
  page: 'Card - Promo',
  group: 'Cards',
  status: 'in-progress',
  figmaPageId: '70154:2801',
  demos: [
    { title: 'Viewport=XL Desktop', render: () => <div style={{ width: "100%", maxWidth: 1192 }} data-variant="Viewport=XL Desktop"><OdsCardPromo /></div> },
    { title: 'Viewport=S Mobile', render: () => <div style={{ width: 420 }} data-variant="Viewport=S Mobile"><OdsCardPromo viewport="s-mobile" /></div> },
    {
      title: '[Sub] ODS Content Panel - Desktop × Segments',
      render: () => (
        <div style={{ ...row, padding: 24, background: 'var(--ods-colours-basic-background-subtle)' }}>
          {(['1', '2', '3'] as const).map((s) => <OdsContentPanelDesktop key={s} segments={s} showScrollbar={s !== '1'} />)}
        </div>
      ),
    },
    {
      title: '[Sub] ODS Content Panel - Mobile × Segments · Segment',
      render: () => (
        <div style={{ ...row, padding: 24, background: 'var(--ods-colours-basic-background-subtle)' }}>
          {(['1', '2', '3'] as const).map((s) => <div key={s} style={{ width: 384 }}><OdsContentPanelMobile segments={s} /></div>)}
          <div style={{ width: 296, background: 'var(--ods-colours-basic-background)' }}><OdsContentPanelSegment /></div>
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
