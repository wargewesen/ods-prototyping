import type { OdsDemoPage } from '../demo';
import { OdsFooter } from './OdsFooter';
import { OdsFooterMenuItem } from './OdsFooterMenuItem';
import { OdsExtendedNav } from './OdsExtendedNav';

const viewports = ['large-xx-large', 'medium', 'small'] as const;
const widths = { 'large-xx-large': 1440, medium: 768, small: 360 } as const;
// Figma frames are up to 1574px wide – scaled down for the gallery
const frame = (v: (typeof viewports)[number]) => ({ width: widths[v], zoom: v === 'large-xx-large' ? 0.75 : 1 }) as const;

export default {
  page: 'Footer',
  status: 'ready',
  figmaPageId: '2755:57797',
  demos: [
    ...(['standard', 'extended', 'minimal'] as const).map((variant) => ({
      title: `Variant=${variant} × Viewport`,
      render: () => viewports.map((v) => <div key={v} style={frame(v)} data-variant={`Variant=${variant}, Viewport=${v}`}><OdsFooter variant={variant} viewport={v} /></div>),
    })),
    {
      title: 'Footer Logo – With Social Icons / With Slot (responsive to its width)',
      render: () => (
        <>
          <div style={{ width: '100%' }}><OdsFooter logoVariant="with-social-icons" /></div>
          <div style={{ width: '100%' }}><OdsFooter logoVariant="with-slot" contentSlot={<span>Content slot</span>} /></div>
        </>
      ),
    },
    {
      title: '[Sub] ODS Extended Nav – Categories=2|3 / [Sub] ODS Footer Menu Item',
      render: () => (
        <>
          <div style={{ width: '100%' }}><OdsExtendedNav viewport="large-xx-large" categoriesCount="3" /></div>
          <div style={{ width: 768 }}><OdsExtendedNav viewport="medium" categoriesCount="2" /></div>
          <div style={{ display: 'flex', gap: 24 }}>
            <OdsFooterMenuItem /><OdsFooterMenuItem viewport="small" /><OdsFooterMenuItem disabled />
          </div>
        </>
      ),
    },
  ],
} satisfies OdsDemoPage;
