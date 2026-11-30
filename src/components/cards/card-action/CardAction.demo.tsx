import type { OdsDemoPage } from '../../demo';
import { OdsActionCard } from './OdsActionCard';

const images = ['none', 'top', 'bottom', 'left', 'right', 'full'] as const;
const types = ['filled', 'outline'] as const;
const grid = { display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' } as const;
const cell = { width: 400 } as const;
const tall = { width: 400, height: 400 } as const;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export default {
  page: 'Card - Action',
  group: 'Cards',
  status: 'ready',
  figmaPageId: '118996:21295',
  demos: [
    ...types.map((type) => ({
      title: `Type=${cap(type)} × Image`,
      render: () => (
        <div style={grid}>
          {images.map((image) => (
            <div key={image} style={cell} data-variant={`Type=${cap(type)}, Image=${cap(image)}, Custom Height=False, Disabled=False, State=Standard`}>
              <OdsActionCard type={type} image={image} />
            </div>
          ))}
        </div>
      ),
    })),
    {
      title: 'Custom Height=True × Image (Filled)',
      render: () => (
        <div style={grid}>
          {images.map((image) => (
            <div key={image} style={tall} data-variant={`Type=Filled, Image=${cap(image)}, Custom Height=True, Disabled=False, State=Standard`}>
              <OdsActionCard image={image} customHeight />
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Disabled=True',
      render: () => (
        <div style={grid}>
          {types.flatMap((type) => (['none', 'top'] as const).map((image) => (
            <div key={type + image} style={cell} data-variant={`Type=${cap(type)}, Image=${cap(image)}, Custom Height=False, Disabled=True, State=Standard`}>
              <OdsActionCard type={type} image={image} disabled />
            </div>
          )))}
        </div>
      ),
    },
    {
      title: 'Slots off (Show Indicator Slot=False, Show Anchored Image Slot=False) · link',
      render: () => (
        <div style={grid}>
          <div style={cell}><OdsActionCard showIndicatorSlot={false} showAnchoredImageSlot={false} /></div>
          <div style={cell}><OdsActionCard type="outline" href="#" /></div>
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
