import type { OdsDemoPage } from '../demo';
import { OdsButton } from '../button';
import { OdsTooltip, type OdsTooltipProps } from './OdsTooltip';

const placements: NonNullable<OdsTooltipProps['placement']>[] = ['bottom', 'top', 'right', 'left'];
const alignments: NonNullable<OdsTooltipProps['alignment']>[] = ['start', 'center', 'end'];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const grid = { display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: '24px 40px' } as const;

export default {
  page: 'Tooltip',
  status: 'ready',
  figmaPageId: '2825:45613',
  demos: [
    {
      title: 'Placement × Alignment',
      render: () => (
        <div style={grid}>
          {alignments.flatMap((alignment) => placements.map((placement) => (
            <div key={placement + alignment} data-variant={`Placement=${cap(placement)}, Alignment=${cap(alignment)}`}>
              <OdsTooltip placement={placement} alignment={alignment} />
            </div>
          )))}
        </div>
      ),
    },
    {
      title: 'Anchored to a trigger (always open)',
      render: () => (
        <div style={{ display: 'flex', gap: 200, padding: '48px 120px' }}>
          {placements.map((p) => (
            <OdsTooltip key={p} placement={p} open label={cap(p)}>
              <OdsButton label="Trigger" variant="outline" size="small" />
            </OdsTooltip>
          ))}
        </div>
      ),
    },
    {
      title: 'Interactive (hover or focus the button)',
      render: () => (
        <div style={{ padding: '48px 0 0' }}>
          <OdsTooltip label="Adds the item to your basket" placement="top" alignment="start">
            <OdsButton label="Add" buttonType="icon-only" buttonIcon="add" variant="outline" size="small" />
          </OdsTooltip>
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
