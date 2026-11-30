import type { OdsDemoPage } from '../demo';
import { OdsTagDismissible } from './OdsTagDismissible';
import { OdsTagStatic, type OdsTagStaticProps } from './OdsTagStatic';

const row = { display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' } as const;
const col = { display: 'flex', flexDirection: 'column', gap: 12 } as const;
const staticTypes: NonNullable<OdsTagStaticProps['type']>[] = ['basic', 'subtle', 'promotion', 'savings', 'strong', 'medium', 'secondary-subtle', 'success', 'warning', 'error'];

export default {
  page: 'Tags',
  status: 'ready',
  figmaPageId: '1124:15438',
  demos: [
    {
      title: 'ODS Tag Dismissible – Type × (Standard, No Icon, Disabled)',
      render: () => (
        <div style={col}>
          {(['basic', 'subtle', 'strong'] as const).map((t) => (
            <div key={t} style={row} data-variant={`Type=${t}`}>
              <OdsTagDismissible type={t} />
              <OdsTagDismissible type={t} showIcon={false} />
              <OdsTagDismissible type={t} disabled />
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'ODS Tag Static – Type × Size (+ Disabled)',
      render: () => (
        <div style={col}>
          {staticTypes.map((t) => (
            <div key={t} style={row} data-variant={`Type=${t}`}>
              <OdsTagStatic type={t} />
              <OdsTagStatic type={t} size="medium" />
              <OdsTagStatic type={t} size="small" />
              <OdsTagStatic type={t} showIcon={false} />
              <OdsTagStatic type={t} disabled />
            </div>
          ))}
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
