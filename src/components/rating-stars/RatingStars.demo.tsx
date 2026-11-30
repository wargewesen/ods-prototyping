import type { OdsDemoPage } from '../demo';
import { OdsRatingStarsInteractive } from './OdsRatingStarsInteractive';
import { OdsRatingStarsStatic } from './OdsRatingStarsStatic';
import { OdsStarListItem } from './OdsStarListItem';

const col = { display: 'flex', flexDirection: 'column', gap: 24 } as const;

export default {
  page: 'Rating Stars',
  status: 'ready',
  figmaPageId: '1845:3198',
  demos: [
    {
      title: 'ODS Rating Stars Interactive – Read Only × Disabled',
      render: () => (
        <div style={col}>
          <OdsRatingStarsInteractive data-variant="Read Only=False, Disabled=False" />
          <OdsRatingStarsInteractive disabled data-variant="Read Only=False, Disabled=True" />
          <OdsRatingStarsInteractive readOnly defaultValue={3} data-variant="Read Only=True, Disabled=False" />
          <OdsRatingStarsInteractive showRatingLabel={false} showHelperText={false} defaultValue={4} />
        </div>
      ),
    },
    {
      title: 'ODS Rating Stars Static – Stars',
      render: () => (
        <div style={col}>
          {(['1', '2', '3', '4', '5'] as const).map((s) => <OdsRatingStarsStatic key={s} stars={s} data-variant={`Stars=${s}`} />)}
          <OdsRatingStarsStatic stars="4" showLabel={false} helperText="(128 reviews)" />
        </div>
      ),
    },
    {
      title: '[Sub] ODS Star List Item – Selected × Read Only / Disabled',
      render: () => (
        <div style={{ display: 'flex' }}>
          <OdsStarListItem selected={false} />
          <OdsStarListItem />
          <OdsStarListItem selected={false} readOnly />
          <OdsStarListItem readOnly />
          <OdsStarListItem selected={false} disabled />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
