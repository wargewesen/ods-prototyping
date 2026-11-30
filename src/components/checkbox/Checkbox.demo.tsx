import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsCheckbox } from './OdsCheckbox';
import { OdsCheckboxIcon, type OdsCheckboxSelected } from './OdsCheckboxIcon';

const sels: OdsCheckboxSelected[] = ['unselected', 'selected', 'indeterminate'];
const row = { display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' } as const;
const col = { width: 360 } as const;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

function Interactive() {
  const [v, setV] = useState<OdsCheckboxSelected>('indeterminate');
  return (
    <div style={col}>
      <OdsCheckbox label={`Controlled (${v})`} selected={v} onSelectedChange={setV} />
      <OdsCheckbox label="Uncontrolled" size="small" defaultSelected="selected" />
    </div>
  );
}

export default {
  page: 'Checkbox',
  status: 'ready',
  figmaPageId: '686:4481',
  demos: [
    ...(['large', 'small'] as const).map((size) => ({
      title: `ODS Checkbox Icon – Size=${cap(size)} × Selected × Error / Disabled / Read Only`,
      render: () => (
        <div style={{ display: 'grid', gap: 16 }}>
          {[{ label: 'Standard' }, { label: 'Error', error: true }, { label: 'Disabled', disabled: true }, { label: 'Read Only', readOnly: true }].map(({ label, ...p }) => (
            <div key={label} style={row}>
              <span style={{ width: 80 }}>{label}</span>
              {sels.map((s) => (
                <OdsCheckboxIcon key={s} size={size} selected={s} aria-label={`${label} ${s}`} data-variant={`Size=${cap(size)}, Selected=${cap(s)}`} onSelectedChange={() => {}} {...p} />
              ))}
            </div>
          ))}
        </div>
      ),
    })),
    ...(['large', 'small'] as const).map((size) => ({
      title: `ODS Checkbox – Size=${cap(size)} × Mode × Selected`,
      render: () => (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 320px)', gap: '0 24px' }}>
          {(['standard', 'informative', 'error'] as const).flatMap((mode) =>
            sels.map((s) => (
              <OdsCheckbox key={mode + s} size={size} mode={mode} selected={s} onSelectedChange={() => {}} data-variant={`Size=${cap(size)}, Mode=${cap(mode)}, Selected=${cap(s)}`} />
            )),
          )}
        </div>
      ),
    })),
    {
      title: 'ODS Checkbox – Disabled / Read Only',
      render: () => (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 320px)', gap: '0 24px' }}>
          {sels.map((s) => <OdsCheckbox key={'d' + s} selected={s} disabled onSelectedChange={() => {}} />)}
          {sels.map((s) => <OdsCheckbox key={'di' + s} selected={s} mode="informative" disabled onSelectedChange={() => {}} />)}
          {sels.map((s) => <OdsCheckbox key={'r' + s} selected={s} readOnly label="Read only" onSelectedChange={() => {}} />)}
        </div>
      ),
    },
    { title: 'Interactive (controlled + uncontrolled)', render: () => <Interactive /> },
  ],
} satisfies OdsDemoPage;
