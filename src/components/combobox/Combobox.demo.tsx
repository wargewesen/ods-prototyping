import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsCombobox } from './OdsCombobox';

const countries = ['Austria', 'Belgium', 'Croatia', 'Czechia', 'Germany', 'Greece', 'Hungary', 'Netherlands', 'Poland', 'Slovakia'];
const grid = { display: 'grid', gridTemplateColumns: 'repeat(2, 400px)', gap: 24, alignItems: 'start' } as const;

function Controlled() {
  const [v, setV] = useState<string | null>('Germany');
  return (
    <div style={{ ...grid, gridTemplateColumns: '400px auto' }}>
      <OdsCombobox label="Country" options={countries} value={v} onValueChange={setV} required />
      <small>value: {String(v)}</small>
    </div>
  );
}

export default {
  page: 'Combobox',
  status: 'ready',
  figmaPageId: '52939:445',
  demos: [
    {
      title: 'Size × Mode – unfilled / filled',
      render: () => (
        <div style={grid}>
          {(['large', 'small'] as const).flatMap((size) => (['standard', 'informative', 'error'] as const).flatMap((mode) => [
            <OdsCombobox key={`${size}${mode}u`} size={size} mode={mode} options={countries} />,
            <OdsCombobox key={`${size}${mode}f`} size={size} mode={mode} options={countries} defaultValue="Germany" />,
          ]))}
        </div>
      ),
    },
    {
      title: 'Disabled / Read Only / Show Icon / no expand icon',
      render: () => (
        <div style={grid}>
          <OdsCombobox disabled options={countries} />
          <OdsCombobox readOnly options={countries} defaultValue="Austria" />
          <OdsCombobox showIcon options={countries} />
          <OdsCombobox showIcon showExpandIcon={false} options={countries} defaultValue="Poland" size="small" />
        </div>
      ),
    },
    {
      title: 'Open (Typing) / Loading',
      render: () => (
        <div style={{ ...grid, minHeight: 520 }}>
          <OdsCombobox options={countries} defaultOpen inputText="" />
          <OdsCombobox options={countries} defaultOpen loading />
        </div>
      ),
    },
    { title: 'Controlled', render: () => <Controlled /> },
  ],
} satisfies OdsDemoPage;
