import type { OdsDemoPage } from '../demo';
import { OdsLink } from './OdsLink';

const row = { display: 'flex', gap: 32, alignItems: 'center', flexWrap: 'wrap' } as const;
const types = ['primary', 'secondary'] as const;
const alignments = ['left', 'centered', 'right'] as const;

export default {
  page: 'Link',
  status: 'ready',
  figmaPageId: '440:2643',
  demos: [
    {
      title: 'Type × (Standard, Left Icon, Right Icon, Disabled)',
      render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {types.map((t) => (
            <div key={t} style={row} data-variant={`Type=${t}`}>
              <OdsLink type={t} href="#link" />
              <OdsLink type={t} href="#link" showLeftIcon label="Back" />
              <OdsLink type={t} href="#link" showRightIcon label="Continue" />
              <OdsLink type={t} href="#link" disabled />
              <OdsLink type={t} href="#link" disabled showRightIcon label="Continue" />
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Alignment (in a 200px wide box)',
      render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {alignments.map((a) => (
            <div key={a} style={{ width: 200, display: 'flex' }}>
              <OdsLink alignment={a} href="#link" style={{ flex: 1 }} label={`Link ${a}`} />
            </div>
          ))}
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
