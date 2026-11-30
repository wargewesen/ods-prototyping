import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsDropdownSelect } from './OdsDropdownSelect';

const opts = ['Option 1', 'Option 2', 'Option 3', { value: 'Option 4 (disabled)', disabled: true }, 'Something else'];
const grid = { display: 'grid', gridTemplateColumns: 'repeat(2, 364px)', gap: 24, alignItems: 'start' } as const;

function Controlled() {
  const [v, setV] = useState<string>('Option 2');
  const [open, setOpen] = useState(false);
  return (
    <div style={{ ...grid, gridTemplateColumns: '364px auto', minHeight: 420 }}>
      <OdsDropdownSelect label="Controlled" options={opts} value={v} onValueChange={setV} expanded={open} onExpandedChange={setOpen} showAsterisk />
      <small>value: {v} · expanded: {String(open)}</small>
    </div>
  );
}

export default {
  page: 'Dropdown Select',
  status: 'ready',
  figmaPageId: '769:10995',
  demos: [
    {
      title: 'Size × Mode × Selected',
      render: () => (
        <div style={grid}>
          {(['large', 'small'] as const).flatMap((size) => (['standard', 'informative', 'error'] as const).flatMap((mode) => [false, true].map((s) => (
            <OdsDropdownSelect key={`${size}${mode}${s}`} size={size} mode={mode} options={opts} defaultValue={s ? 'Option 1' : null} />
          ))))}
        </div>
      ),
    },
    {
      title: 'Disabled / Read Only / Show Icon / Show Asterisk',
      render: () => (
        <div style={grid}>
          <OdsDropdownSelect disabled options={opts} />
          <OdsDropdownSelect readOnly options={opts} defaultValue="Option 1" />
          <OdsDropdownSelect showIcon options={opts} defaultValue="Option 2" />
          <OdsDropdownSelect showAsterisk size="small" options={opts} />
        </div>
      ),
    },
    {
      title: 'Expanded × Selected',
      render: () => (
        <div style={{ ...grid, minHeight: 440 }}>
          <OdsDropdownSelect options={opts} defaultExpanded />
          <OdsDropdownSelect options={opts} defaultExpanded defaultValue="Option 2" size="small" />
        </div>
      ),
    },
    { title: 'Controlled', render: () => <Controlled /> },
  ],
} satisfies OdsDemoPage;
