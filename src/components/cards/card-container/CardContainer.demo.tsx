import type { OdsDemoPage } from '../../demo';
import { OdsContainerCard } from './OdsContainerCard';

const images = ['none', 'top', 'bottom', 'left', 'right', 'full'] as const;
const types = ['filled', 'ghost', 'outline'] as const;
const grid = { display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' } as const;
const cell = { width: 360 } as const;
const tall = { width: 360, height: 400 } as const;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export default {
  page: 'Card - Container',
  group: 'Cards',
  status: 'ready',
  figmaPageId: '118996:17389',
  demos: [
    ...types.map((type) => ({
      title: `Type=${cap(type)} × Image`,
      render: () => (
        <div style={grid}>
          {images.map((image) => (
            <div key={image} style={cell} data-variant={`Type=${cap(type)}, Image=${cap(image)}, Custom Height=False`}>
              <OdsContainerCard type={type} image={image} />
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
            <div key={image} style={tall} data-variant={`Type=Filled, Image=${cap(image)}, Custom Height=True`}>
              <OdsContainerCard image={image} customHeight />
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Show Anchored Image Slot · Show Action Slot=False',
      render: () => (
        <div style={grid}>
          <div style={cell}><OdsContainerCard showAnchoredImageSlot /></div>
          <div style={cell}><OdsContainerCard type="outline" showActionSlot={false} /></div>
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
