import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsTextArea } from './OdsTextArea';

const grid = { display: 'grid', gridTemplateColumns: 'repeat(2, 431px)', gap: 24 } as const;
const sizes = ['large', 'small'] as const;
const modes = ['standard', 'error', 'informative'] as const;

function Controlled() {
  const [v, setV] = useState('');
  return <div style={{ width: 431 }}><OdsTextArea labelText="Controlled (max 140)" value={v} onValueChange={setV} showCounter textareaProps={{ maxLength: 140 }} /></div>;
}

export default {
  page: 'Text Area',
  status: 'ready',
  figmaPageId: '796:3123',
  demos: [
    {
      title: 'Size × Mode – empty / filled',
      render: () => (
        <div style={grid}>
          {sizes.flatMap((size) => modes.flatMap((mode) => [false, true].map((f) => (
            <OdsTextArea key={`${size}${mode}${f}`} size={size} mode={mode} defaultValue={f ? 'Input value' : undefined} />
          ))))}
        </div>
      ),
    },
    {
      title: 'Disabled / Read Only / Counter / Asterisk / no handle',
      render: () => (
        <div style={grid}>
          {sizes.flatMap((size) => [
            <OdsTextArea key={`${size}d`} size={size} disabled />,
            <OdsTextArea key={`${size}r`} size={size} readOnly defaultValue="Input value" />,
            <OdsTextArea key={`${size}c`} size={size} showCounter showAsterisk defaultValue="Input value" />,
            <OdsTextArea key={`${size}h`} size={size} showHandle={false} showScrollbar={false} defaultValue={'Line 1\nLine 2\nLine 3\nLine 4\nLine 5\nLine 6\nLine 7'} />,
          ])}
        </div>
      ),
    },
    { title: 'Controlled', render: () => <Controlled /> },
  ],
} satisfies OdsDemoPage;
