import type { OdsDemoPage } from '../demo';
import { OdsCardContentBasic, OdsContentLabel, OdsGroupOfTags, OdsSheetTitleLabel, OdsTextBody } from './OdsTextContent';
import { OdsDialogPreferredContent } from './OdsDialogPreferredContent';
import { OdsCardsPreferredActions, OdsDialogSheetPreferredActions } from './OdsPreferredActions';
import { OdsCardAnchoredImagePreferredContent } from './OdsCardAnchoredImagePreferredContent';

const col = { display: 'flex', flexDirection: 'column', gap: 32 } as const;
const grid = { display: 'grid', gridTemplateColumns: 'repeat(2, 535px)', gap: 32, alignItems: 'start' } as const;

export default {
  page: 'Preferred Content',
  status: 'ready',
  figmaPageId: '48002:2213',
  demos: [
    { title: '[Pref Cont] ODS Card Content Basic – Size', render: () => <div style={grid}><OdsCardContentBasic size="large" /><OdsCardContentBasic size="small" /></div> },
    { title: '[Pref Cont] ODS Dialog Preferred Content – Type', render: () => <div style={grid}><OdsDialogPreferredContent /><OdsDialogPreferredContent type="text-area-input" /></div> },
    {
      title: '[Pref Cont] ODS Dialog & Sheet Preferred Actions – Variant',
      render: () => (
        <div style={{ ...col, width: 630 }}>
          <OdsDialogSheetPreferredActions variant="side-by-side" />
          <OdsDialogSheetPreferredActions variant="side-by-side-fill" />
          <OdsDialogSheetPreferredActions variant="stacked" />
        </div>
      ),
    },
    {
      title: '[Pref Cont] ODS Cards Preferred Actions – Type (the "more" button toggles)',
      render: () => (
        <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <OdsCardsPreferredActions type="single-action" />
          <OdsCardsPreferredActions type="double-action" />
          <OdsCardsPreferredActions type="more-actions" />
          <OdsCardsPreferredActions type="more-actions-expanded" />
        </div>
      ),
    },
    {
      title: '[Pref Cont] ODS Card Anchored Image Preferred Content – Content',
      render: () => (
        <div style={{ display: 'flex', gap: 48, alignItems: 'flex-end' }}>
          <OdsCardAnchoredImagePreferredContent content="overview" />
          <OdsCardAnchoredImagePreferredContent content="progress-bar" />
          <OdsCardAnchoredImagePreferredContent content="bars" />
        </div>
      ),
    },
    {
      title: '[Pref Cont] ODS Text Body · Sheet Title Label · Content Label · Group Of Tags',
      render: () => (
        <div style={{ ...col, width: 640 }}>
          <OdsTextBody />
          <OdsSheetTitleLabel />
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}><OdsContentLabel text="€ 29,95" /></div>
          <OdsGroupOfTags />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
