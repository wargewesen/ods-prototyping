import type { OdsDemoPage } from '../demo';
import { OdsLoadingSpinner, type OdsLoadingSpinnerProps } from './OdsLoadingSpinner';

const variants = ['standard', 'white', 'black'] as const;
const sizes = ['large', 'small', 'x-small'] as const;
const aligns = ['none', 'horizontal', 'vertical'] as const;
const cap = (s: string) => s.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('-');
const dark = { background: 'var(--ods-colours-basic-accent-secondary)', padding: 16, display: 'flex', gap: 32, alignItems: 'center' } as const;
const light = { padding: 16, display: 'flex', gap: 32, alignItems: 'center' } as const;

export default {
  page: 'Loading Spinner',
  status: 'ready',
  figmaPageId: '1524:35895',
  demos: variants.map((variant) => ({
    title: `Variant=${cap(variant)} × Size × Label Alignment`,
    render: () =>
      sizes.map((size) => (
        <div key={size} style={variant === 'white' ? dark : light}>
          {aligns.map((labelAlignment) => (
            <div key={labelAlignment} data-variant={`Variant=${cap(variant)}, Size=${cap(size)}, Label Alignment=${cap(labelAlignment)}`}>
              <OdsLoadingSpinner {...({ variant, size, labelAlignment } satisfies OdsLoadingSpinnerProps)} />
            </div>
          ))}
        </div>
      )),
  })),
} satisfies OdsDemoPage;
