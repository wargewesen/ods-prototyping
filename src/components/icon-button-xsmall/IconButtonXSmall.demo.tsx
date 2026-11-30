import type { OdsDemoPage } from '../demo';
import { OdsIconButtonXSmall, type OdsIconButtonXSmallProps } from './OdsIconButtonXSmall';

const variants: NonNullable<OdsIconButtonXSmallProps['variant']>[] = ['primary', 'secondary', 'outline', 'subtle', 'ghost'];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const row = { display: 'flex', gap: 48, alignItems: 'center' } as const;

export default {
  page: 'Icon Button XSmall',
  status: 'ready',
  figmaPageId: '118775:17266',
  demos: [
    {
      title: 'Variant × (Standard, Loading, Disabled)',
      render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {variants.map((v) => (
            <div key={v} style={row} data-variant={`Variant=${cap(v)}`}>
              <OdsIconButtonXSmall variant={v} aria-label="Action" />
              <OdsIconButtonXSmall variant={v} loading aria-label="Action" />
              <OdsIconButtonXSmall variant={v} disabled aria-label="Action" />
            </div>
          ))}
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
