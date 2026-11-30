import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsInputStepper } from './OdsInputStepper';

const row = { display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' } as const;
const col = { display: 'flex', flexDirection: 'column', gap: 24 } as const;

function Controlled() {
  const [v, setV] = useState(1);
  const [removed, setRemoved] = useState(false);
  return (
    <div style={row}>
      <OdsInputStepper value={v} onValueChange={setV} min={1} max={10} showRemoveIcon onRemove={() => setRemoved(true)} />
      <small>{removed ? 'removed' : `value: ${v}`}</small>
    </div>
  );
}

export default {
  page: 'Input Stepper',
  status: 'ready',
  figmaPageId: '65666:1880',
  demos: [
    {
      title: 'Type × Size × Show Remove Icon',
      render: () => (
        <div style={col}>
          {(['outline', 'ghost'] as const).map((type) => (
            <div key={type} style={row}>
              {(['small', 'large'] as const).flatMap((size) => [false, true].map((r) => (
                <OdsInputStepper key={`${size}${r}`} type={type} size={size} showRemoveIcon={r} min={1} />
              )))}
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Disabled / Read Only',
      render: () => (
        <div style={col}>
          {(['outline', 'ghost'] as const).map((type) => (
            <div key={type} style={row}>
              {(['small', 'large'] as const).flatMap((size) => [
                <OdsInputStepper key={`${size}d`} type={type} size={size} disabled />,
                <OdsInputStepper key={`${size}r`} type={type} size={size} readOnly />,
              ])}
            </div>
          ))}
        </div>
      ),
    },
    { title: 'Controlled (1–10, remove at 1)', render: () => <Controlled /> },
  ],
} satisfies OdsDemoPage;
