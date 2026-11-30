import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsButton } from '../button';
import { OdsBanner } from './OdsBanner';
import { OdsInlineNotification } from './OdsInlineNotification';
import { OdsToast } from './OdsToast';

const modes4 = ['success', 'informative', 'warning', 'error'] as const;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const col = { display: 'flex', flexDirection: 'column', gap: 24, width: 544 } as const;

function ToastTrigger() {
  const [shown, setShown] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-start' }}>
      <OdsButton label="Show toast" variant="outline" onClick={() => setShown(true)} />
      {shown && <div style={{ width: 544 }}><OdsToast title="Saved" text="Your changes have been saved." onClose={() => setShown(false)} /></div>}
    </div>
  );
}

export default {
  page: 'Alerts & Notifications',
  status: 'ready',
  figmaPageId: '3360:35501',
  demos: [
    {
      title: 'ODS Toast – Mode',
      render: () => (
        <div style={col}>
          {(['success', 'informative'] as const).map((m) => <div key={m} data-variant={`Mode=${cap(m)}`}><OdsToast mode={m} /></div>)}
          <div data-variant="Mode=Success, Show Links=True"><OdsToast mode="success" showLinks /></div>
        </div>
      ),
    },
    {
      title: 'ODS Inline Notification – Mode',
      render: () => <div style={col}>{modes4.map((m) => <div key={m} data-variant={`Mode=${cap(m)}`}><OdsInlineNotification mode={m} /></div>)}</div>,
    },
    {
      title: 'ODS Inline Notification – booleans',
      render: () => (
        <div style={col}>
          <OdsInlineNotification mode="informative" showLinks={false} showCloseButton={false} />
          <OdsInlineNotification mode="warning" showTitle={false} show2ndLink={false} />
          <OdsInlineNotification mode="success" showText={false} showLinks={false} />
        </div>
      ),
    },
    {
      title: 'ODS Banner – Mode',
      render: () => <div style={{ ...col, width: 1100 }}>{modes4.map((m) => <div key={m} data-variant={`Mode=${cap(m)}`}><OdsBanner mode={m} /></div>)}</div>,
    },
    { title: 'Interactive toast', render: () => <ToastTrigger /> },
  ],
} satisfies OdsDemoPage;
