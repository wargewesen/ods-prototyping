import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsSwitch } from './OdsSwitch';
import { OdsSwitchIcon } from './OdsSwitchIcon';

const row = { display: 'flex', gap: 24, alignItems: 'center' } as const;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const states = [{ label: 'Standard' }, { label: 'Loading', loading: true }, { label: 'Disabled', disabled: true }, { label: 'Read Only', readOnly: true }];

function Interactive() {
  const [on, setOn] = useState(true);
  return (
    <div style={{ width: 360 }}>
      <OdsSwitch label={`Controlled (${on ? 'on' : 'off'})`} selected={on} onSelectedChange={setOn} />
      <OdsSwitch label="Uncontrolled" size="small" />
    </div>
  );
}

export default {
  page: 'Switch',
  status: 'ready',
  figmaPageId: '612:743',
  demos: [
    ...(['large', 'small'] as const).map((size) => ({
      title: `ODS Switch Icon – Size=${cap(size)} × Selected × Loading / Disabled / Read Only`,
      render: () => (
        <div style={{ display: 'grid', gap: 16 }}>
          {states.map(({ label, ...p }) => (
            <div key={label} style={row}>
              <span style={{ width: 80 }}>{label}</span>
              {[false, true].map((s) => <OdsSwitchIcon key={String(s)} size={size} selected={s} aria-label={`${label} ${s}`} onSelectedChange={() => {}} {...p} />)}
            </div>
          ))}
        </div>
      ),
    })),
    ...(['large', 'small'] as const).map((size) => ({
      title: `ODS Switch – Size=${cap(size)} × Selected × Loading / Disabled / Read Only`,
      render: () => (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 300px)', gap: '0 24px' }}>
          {states.flatMap(({ label, ...p }) => [false, true].map((s) => (
            <OdsSwitch key={label + s} size={size} selected={s} label={label === 'Standard' ? 'Switch Label' : label} onSelectedChange={() => {}} {...p} />
          )))}
        </div>
      ),
    })),
    { title: 'Interactive (controlled + uncontrolled)', render: () => <Interactive /> },
  ],
} satisfies OdsDemoPage;
