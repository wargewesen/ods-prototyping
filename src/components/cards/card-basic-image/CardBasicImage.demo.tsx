import type { OdsDemoPage } from '../../demo';
import { OdsCardBasic } from './OdsCardBasic';
import { OdsCardImage } from './OdsCardImage';
import logo from '../card-widget/assets/logo.png';

// The Figma sets are documented at breakpoint XL Desktop (explicit mode on the set) – mirror that here.
const xl = { 'data-ods-breakpoint': 'xl-desktop' } as const;
const row = { display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start' } as const;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const sizes = ['large', 'medium', 'small'] as const;

export default {
  page: 'Card - Basic - Image',
  group: 'Cards',
  status: 'in-progress',
  figmaPageId: '5605:2',
  demos: [
    {
      title: 'ODS Card Basic – Size',
      render: () => (
        <div {...xl} style={row}>
          {sizes.map((size) => (
            <div key={size} data-variant={`Size=${cap(size)}, Custom Height=False, State=Standard`}>
              <OdsCardBasic size={size} tabIndex={0} />
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'ODS Card Basic – Custom Height · Show Action Slot=False',
      render: () => (
        <div {...xl} style={row}>
          <div style={{ height: 560 }} data-variant="Size=Medium, Custom Height=True, State=Standard"><OdsCardBasic size="medium" customHeight /></div>
          <div data-variant="Size=Small, Custom Height=False, State=Standard"><OdsCardBasic size="small" showActionSlot={false} /></div>
        </div>
      ),
    },
    {
      title: 'ODS Card Image – Size=Small|Medium × Image Position=Top|Bottom',
      render: () => (
        <div {...xl} style={row}>
          {(['small', 'medium'] as const).flatMap((size) => (['top', 'bottom'] as const).map((pos) => (
            <div key={size + pos} data-variant={`Size=${cap(size)}, Image Position=${cap(pos)}, Custom Height=False, State=Standard`}>
              <OdsCardImage size={size} imagePosition={pos} tabIndex={0} />
            </div>
          )))}
        </div>
      ),
    },
    {
      title: 'ODS Card Image – Size=Large|Hero × Image Position=Left|Right',
      render: () => (
        <div {...xl} style={{ ...row, flexDirection: 'column' }}>
          {(['large', 'hero'] as const).flatMap((size) => (['left', 'right'] as const).map((pos) => (
            <div key={size + pos} data-variant={`Size=${cap(size)}, Image Position=${cap(pos)}, Custom Height=False, State=Standard`}>
              <OdsCardImage size={size} imagePosition={pos} />
            </div>
          )))}
        </div>
      ),
    },
    {
      title: 'ODS Card Image – Show Logo · Custom Height',
      render: () => (
        <div {...xl} style={row}>
          <OdsCardImage size="small" showLogo logoSrc={logo} />
          <OdsCardImage size="large" imagePosition="left" showLogo logoSrc={logo} showActionSlot={false} />
          <div style={{ height: 720 }}><OdsCardImage size="small" imagePosition="bottom" customHeight /></div>
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
