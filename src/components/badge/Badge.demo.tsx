import type { OdsDemoPage } from '../demo';
import { OdsBadgeIcon } from './OdsBadgeIcon';
import { OdsBadgeNumber } from './OdsBadgeNumber';

const row = { display: 'flex', gap: 32, alignItems: 'center' } as const;
const col = { display: 'flex', flexDirection: 'column', gap: 24 } as const;
const sizes = ['large', 'standard', 'small'] as const;

export default {
  page: 'Badge',
  status: 'ready',
  figmaPageId: '3899:21256',
  demos: [
    {
      title: 'ODS Badge Icon – Mode × Size',
      render: () => (
        <div style={col}>
          {sizes.map((s) => (
            <div key={s} style={row} data-variant={`Size=${s}`}>
              <OdsBadgeIcon size={s} mode="success" />
              <OdsBadgeIcon size={s} mode="error" />
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'ODS Badge Number – Variant × Size',
      render: () => (
        <div style={col}>
          {sizes.map((s) => (
            <div key={s} style={row} data-variant={`Size=${s}`}>
              <OdsBadgeNumber size={s} />
              <OdsBadgeNumber size={s} variant="neutral" />
              <OdsBadgeNumber size={s} notificationNumber="99+" />
            </div>
          ))}
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
