import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsTextField } from './OdsTextField';
import { OdsTextFieldIconLarge } from './OdsTextFieldIconLarge';
import { OdsTextFieldIconSmall } from './OdsTextFieldIconSmall';

const box = { width: 400 } as const;
const grid = { display: 'grid', gridTemplateColumns: 'repeat(2, 400px)', gap: 24 } as const;
const sizes = ['large', 'small'] as const;
const modes = ['standard', 'error', 'informative'] as const;

function Controlled() {
  const [v, setV] = useState('');
  return (
    <div style={box}>
      <OdsTextField labelText="Controlled (max 20)" value={v} onValueChange={setV} showCounter inputProps={{ maxLength: 20 }} showRightIcon={v.length > 0} />
    </div>
  );
}

export default {
  page: 'Text Field',
  status: 'ready',
  figmaPageId: '353:11917',
  demos: [
    {
      title: 'Size × Mode – empty / filled',
      render: () => (
        <div style={grid}>
          {sizes.flatMap((size) => modes.flatMap((mode) => [false, true].map((filled) => (
            <OdsTextField key={`${size}${mode}${filled}`} size={size} mode={mode} defaultValue={filled ? 'Input value' : undefined} data-variant={`Size=${size}, Mode=${mode}, Filled=${filled}`} />
          ))))}
        </div>
      ),
    },
    {
      title: 'Disabled / Read Only / Show Placeholder',
      render: () => (
        <div style={grid}>
          {sizes.flatMap((size) => [
            <OdsTextField key={`${size}d`} size={size} disabled />,
            <OdsTextField key={`${size}df`} size={size} disabled defaultValue="Input value" mode="informative" />,
            <OdsTextField key={`${size}r`} size={size} readOnly defaultValue="Input value" />,
            <OdsTextField key={`${size}p`} size={size} showPlaceholder />,
          ])}
        </div>
      ),
    },
    {
      title: 'Booleans – icons, prefix/suffix, counter, asterisk',
      render: () => (
        <div style={grid}>
          {sizes.flatMap((size) => [
            <OdsTextField key={`${size}1`} size={size} showLeftIcon showRightIcon showAsterisk defaultValue="1234 5678 9012" labelText="Card number" />,
            <OdsTextField key={`${size}2`} size={size} showPrefixText showSuffixText defaultValue="42" labelText="Weight" />,
            <OdsTextField key={`${size}3`} size={size} showCounter defaultValue="Input value" />,
            <OdsTextField key={`${size}4`} size={size} showRightIcon rightIconType="button-container" rightIcon="visibility-on" rightIconLabel="Show password" defaultValue="secret" inputProps={{ type: 'password' }} labelText="Password" />,
          ])}
        </div>
      ),
    },
    { title: 'Controlled', render: () => <Controlled /> },
    {
      title: '[Sub] ODS Text Field Icon Large / Small',
      render: () => (
        <div style={{ display: 'flex', gap: 16 }}>
          <OdsTextFieldIconLarge />
          <OdsTextFieldIconLarge type="button-container" label="Show" />
          <OdsTextFieldIconSmall />
          <OdsTextFieldIconSmall type="button-container" label="Show" />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
