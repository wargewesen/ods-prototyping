import type { OdsDemoPage } from '../demo';
import { OdsInlineTrigger, type OdsInlineTriggerProps } from './OdsInlineTrigger';

const types: NonNullable<OdsInlineTriggerProps['type']>[] = ['basic', 'subtle', 'medium', 'strong', 'promotion', 'savings'];
const row = { display: 'flex', gap: 32, alignItems: 'center', flexWrap: 'wrap' } as const;

export default {
  page: 'Inline Trigger',
  status: 'ready',
  figmaPageId: '118710:8176',
  demos: [
    {
      title: 'Type × (Standard, No Icons, Disabled)',
      render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {types.map((t) => (
            <div key={t} style={row} data-variant={`Type=${t}`}>
              <OdsInlineTrigger type={t} />
              <OdsInlineTrigger type={t} showLeftIcon={false} showRightIcon={false} />
              <OdsInlineTrigger type={t} disabled />
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Text Wrap=True',
      render: () => (
        <div style={{ width: 220, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <OdsInlineTrigger textWrap />
          <OdsInlineTrigger textWrap type="subtle" label="A longer label that wraps onto two lines" />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
