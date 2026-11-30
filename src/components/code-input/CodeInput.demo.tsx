import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsCodeInput } from './OdsCodeInput';

const col = { display: 'flex', flexDirection: 'column', gap: 24 } as const;
const row = { display: 'flex', gap: 32, alignItems: 'flex-start', flexWrap: 'wrap' } as const;

function Controlled() {
  const [v, setV] = useState('');
  const [done, setDone] = useState('');
  return (
    <div style={col}>
      <OdsCodeInput numberOfInputs={6} value={v} onValueChange={setV} onComplete={setDone} />
      <small>value: “{v}” {done && `– completed: ${done}`}</small>
    </div>
  );
}

export default {
  page: 'Code Input',
  status: 'ready',
  figmaPageId: '24760:5102',
  demos: [
    {
      title: 'Number of Inputs × Filled × Masked',
      render: () => (
        <div style={col}>
          {([4, 5, 6] as const).map((n) => (
            <div key={n} style={row}>
              <OdsCodeInput numberOfInputs={n} />
              <OdsCodeInput numberOfInputs={n} filled />
              <OdsCodeInput numberOfInputs={n} filled masked />
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Mode=Error / Read Only / Disabled',
      render: () => (
        <div style={row}>
          <OdsCodeInput mode="error" />
          <OdsCodeInput mode="error" filled />
          <OdsCodeInput mode="error" filled masked />
          <OdsCodeInput readOnly filled />
          <OdsCodeInput disabled />
        </div>
      ),
    },
    { title: 'Controlled (6 digits, paste supported)', render: () => <Controlled /> },
  ],
} satisfies OdsDemoPage;
