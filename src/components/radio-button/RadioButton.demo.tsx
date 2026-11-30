import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsRadioButton } from './OdsRadioButton';
import { OdsRadioIcon } from './OdsRadioIcon';

const row = { display: 'flex', gap: 24, alignItems: 'center' } as const;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

function Interactive() {
  const [v, setV] = useState('a');
  return (
    <div style={{ width: 360 }}>
      {['a', 'b'].map((x) => <OdsRadioButton key={x} name="demo-ctl" value={x} label={`Controlled ${x} (${v})`} selected={v === x} onSelectedChange={() => setV(x)} />)}
      {['c', 'd'].map((x) => <OdsRadioButton key={x} size="small" name="demo-unc" value={x} label={`Uncontrolled ${x}`} defaultSelected={x === 'c'} />)}
    </div>
  );
}

export default {
  page: 'Radio Button',
  status: 'ready',
  figmaPageId: '1:16',
  demos: [
    ...(['large', 'small'] as const).map((size) => ({
      title: `ODS Radio Icon – Size=${cap(size)} × Selected × Error / Disabled / Read Only`,
      render: () => (
        <div style={{ display: 'grid', gap: 16 }}>
          {[{ label: 'Standard' }, { label: 'Error', error: true }, { label: 'Disabled', disabled: true }, { label: 'Read Only', readOnly: true }].map(({ label, ...p }) => (
            <div key={label} style={row}>
              <span style={{ width: 80 }}>{label}</span>
              {[false, true].map((s) => <OdsRadioIcon key={String(s)} size={size} selected={s} aria-label={`${label} ${s}`} onSelectedChange={() => {}} {...p} />)}
            </div>
          ))}
        </div>
      ),
    })),
    ...(['large', 'small'] as const).map((size) => ({
      title: `ODS Radio Button – Size=${cap(size)} × Mode × Selected`,
      render: () => (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 320px)', gap: '0 24px' }}>
          {(['standard', 'informative', 'error'] as const).flatMap((mode) =>
            [false, true].map((s) => <OdsRadioButton key={mode + s} size={size} mode={mode} selected={s} onSelectedChange={() => {}} />),
          )}
        </div>
      ),
    })),
    {
      title: 'ODS Radio Button – Disabled / Read Only',
      render: () => (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 320px)', gap: '0 24px' }}>
          {[false, true].map((s) => <OdsRadioButton key={'d' + s} selected={s} disabled onSelectedChange={() => {}} />)}
          {[false, true].map((s) => <OdsRadioButton key={'di' + s} selected={s} mode="informative" disabled onSelectedChange={() => {}} />)}
          {[false, true].map((s) => <OdsRadioButton key={'r' + s} selected={s} readOnly label="Read only" onSelectedChange={() => {}} />)}
        </div>
      ),
    },
    { title: 'Interactive (controlled + uncontrolled)', render: () => <Interactive /> },
  ],
} satisfies OdsDemoPage;
