import type { OdsDemoPage } from '../../demo';
import { OdsCardAnchoredImage } from './OdsCardAnchoredImage';
import avatar from './assets/avatar.jpg';

const xl = { 'data-ods-breakpoint': 'xl-desktop' } as const;
const row = { display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start' } as const;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const avatarSlot = <img src={avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />;

export default {
  page: 'Card - Anchored Image',
  group: 'Cards',
  status: 'in-progress',
  figmaPageId: '51280:3568',
  demos: [
    {
      title: 'Size (State via :hover / :active / :focus-visible)',
      render: () => (
        <div {...xl} style={row}>
          {(['large', 'medium', 'small'] as const).map((size) => (
            <div key={size} data-variant={`Size=${cap(size)}, Custom Height=False, State=Standard`}>
              <OdsCardAnchoredImage size={size} tabIndex={0} />
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Custom Height · Show Label/Content/Action=False · Image Slot=Avatar',
      render: () => (
        <div {...xl} style={row}>
          <div style={{ height: 560 }} data-variant="Size=Medium, Custom Height=True, State=Standard"><OdsCardAnchoredImage size="medium" customHeight /></div>
          <OdsCardAnchoredImage size="medium" showLabel={false} showContent={false} showActionSlot={false} />
          <OdsCardAnchoredImage size="small" showImageSlot={false} />
          <OdsCardAnchoredImage size="small" imageSlotSmall={avatarSlot} />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
