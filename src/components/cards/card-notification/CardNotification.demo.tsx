import type { OdsDemoPage } from '../../demo';
import { OdsCardNotification } from './OdsCardNotification';
import { OdsCardNotificationStack } from './OdsCardNotificationStack';

const col = { display: 'flex', flexDirection: 'column', gap: 32 } as const;

export default {
  page: 'Card - Notification',
  group: 'Cards',
  status: 'ready',
  figmaPageId: '11831:21708',
  demos: [
    {
      title: 'ODS Card Notification Stack – View All',
      render: () => (
        <div style={col}>
          {(['centered', 'right-side', 'left-side'] as const).map((v) => (
            <div key={v} data-variant={`View All=${v === 'centered' ? 'Centered' : v === 'right-side' ? 'Right Side' : 'Left Side'}`}>
              <OdsCardNotificationStack viewAll={v} style={{ width: 413 }} />
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Show Second Card / Show Third Card / Show Action = False',
      render: () => (
        <div style={col}>
          <OdsCardNotificationStack showThirdCard={false} style={{ width: 413 }} />
          <OdsCardNotificationStack showSecondCard={false} showAction={false} style={{ width: 413 }} />
        </div>
      ),
    },
    {
      title: '[Sub] ODS Card Notification – Show Image Slot × options',
      render: () => (
        <div style={{ ...col, width: 480 }}>
          <div data-variant="State=Standard, Show Image Slot=True"><OdsCardNotification /></div>
          <div data-variant="State=Standard, Show Image Slot=False"><OdsCardNotification showImageSlot={false} /></div>
          <OdsCardNotification showImageSlot={false} showText={false} showActionSlot={false} />
          <OdsCardNotification href="#" titleLabel="Clickable notification (hover / focus)" />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
