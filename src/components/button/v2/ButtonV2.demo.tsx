import type { ComponentType } from 'react';
import type { OdsDemoPage } from '../../demo';
// the comparison imports through the public entry points, exactly as consumers do
import { OdsButton as OdsButtonV1 } from '@ods/components';
import { OdsButton as OdsButtonV2 } from '@ods/components/v2';
import { OdsButton, type OdsButtonProps } from './OdsButton';

const variants: NonNullable<OdsButtonProps['variant']>[] = ['primary', 'secondary', 'outline', 'subtle', 'ghost'];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const row = { display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' } as const;
const col = { display: 'flex', flexDirection: 'column', gap: 16 } as const;

const matrix = (size: 'large' | 'small') => (
  <div style={col}>
    {variants.map((v) => (
      <div key={v} style={row}>
        <OdsButton variant={v} size={size} data-variant={`Variant=${cap(v)}, Size=${cap(size)}`} />
        <OdsButton variant={v} size={size} leftIcon />
        <OdsButton variant={v} size={size} rightIcon />
        <OdsButton variant={v} size={size} buttonType="icon-only" />
        <OdsButton variant={v} size={size} loading />
        <OdsButton variant={v} size={size} buttonType="icon-only" loading />
        <OdsButton variant={v} size={size} disabled />
        <OdsButton variant={v} size={size} buttonType="icon-only" disabled />
      </div>
    ))}
  </div>
);

const versions: [string, ComponentType<OdsButtonProps>][] = [['v1 – @ods/components', OdsButtonV1], ['v2 – @ods/components/v2', OdsButtonV2]];
const compare = (
  <div style={col}>
    {versions.map(([name, Button]) => (
      <div key={name} style={{ ...col, gap: 8 }}>
        <code>{name}</code>
        <div style={row}>
          <Button variant="primary" />
          <Button variant="secondary" leftIcon />
          <Button variant="outline" rightIcon />
          <Button variant="subtle" size="small" />
          <Button variant="primary" buttonType="icon-only" />
        </div>
      </div>
    ))}
  </div>
);

export default {
  page: 'Button v2',
  status: 'ready',
  figmaPageId: '2180:36622',
  demos: [
    { title: 'v1 vs v2 – same props, only the corner radius differs', render: () => compare },
    { title: 'Size=Large × Variant (standard, left icon, right icon, icon only, loading, disabled)', render: () => matrix('large') },
    { title: 'Size=Small × Variant (standard, left icon, right icon, icon only, loading, disabled)', render: () => matrix('small') },
    {
      title: 'Text Wrap=True',
      render: () => (
        <div style={{ ...col, width: 320 }}>
          <OdsButton textWrap label="A long button label that wraps onto a second line" />
          <OdsButton textWrap size="small" variant="outline" leftIcon label="A long small button label that wraps onto a second line" />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
