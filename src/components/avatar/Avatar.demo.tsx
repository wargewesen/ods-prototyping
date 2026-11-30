import type { OdsDemoPage } from '../demo';
import { OdsAvatar } from './OdsAvatar';

const row = { display: 'flex', gap: 40, alignItems: 'center' } as const;
const col = { display: 'flex', flexDirection: 'column', gap: 24 } as const;
const variants = ['avatar', 'icon', 'initials'] as const;
const sizes = ['large', 'medium', 'small'] as const;

export default {
  page: 'Avatar',
  status: 'ready',
  figmaPageId: '3142:57554',
  demos: [
    {
      title: 'Variant × Size (Badge Type=Number)',
      render: () => (
        <div style={col}>
          {sizes.map((s) => (
            <div key={s} style={row} data-variant={`Size=${s}`}>
              {variants.map((v) => <OdsAvatar key={v} variant={v} size={s} />)}
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Variant × Size (Badge Type=Icon)',
      render: () => (
        <div style={col}>
          {sizes.map((s) => (
            <div key={s} style={row}>
              {variants.map((v) => <OdsAvatar key={v} variant={v} size={s} badgeType="icon" />)}
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Show Badge=False / Show Background=False',
      render: () => (
        <div style={row}>
          {variants.map((v) => <OdsAvatar key={v} variant={v} showBadge={false} />)}
          <OdsAvatar variant="icon" showBadge={false} showBackground={false} />
          <OdsAvatar variant="initials" showBadge={false} showBackground={false} />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
