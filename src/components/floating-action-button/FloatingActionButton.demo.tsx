import type { OdsDemoPage } from '../demo';
import { OdsFloatingActionButton, type OdsFloatingActionButtonProps } from './OdsFloatingActionButton';

const variants: NonNullable<OdsFloatingActionButtonProps['variant']>[] = ['primary', 'secondary', 'outline'];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const row = { display: 'flex', gap: 32, alignItems: 'center', flexWrap: 'wrap' } as const;

const matrix = (size: 'large' | 'small') => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
    {variants.map((v) => (
      <div key={v} style={row} data-variant={`Variant=${cap(v)}, Size=${cap(size)}`}>
        <OdsFloatingActionButton variant={v} size={size} />
        <OdsFloatingActionButton variant={v} size={size} leftIcon />
        <OdsFloatingActionButton variant={v} size={size} type="standard" />
        <OdsFloatingActionButton variant={v} size={size} disabled />
        <OdsFloatingActionButton variant={v} size={size} type="standard" disabled />
      </div>
    ))}
  </div>
);

export default {
  page: 'Floating Action Button',
  status: 'ready',
  figmaPageId: '4378:19149',
  demos: [
    { title: 'Size=Large × Variant (Extended, Extended + Left Icon, Standard, Disabled)', render: () => matrix('large') },
    { title: 'Size=Small × Variant (Extended, Extended + Left Icon, Standard, Disabled)', render: () => matrix('small') },
  ],
} satisfies OdsDemoPage;
