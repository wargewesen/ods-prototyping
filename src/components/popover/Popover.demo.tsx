import type { OdsDemoPage } from '../demo';
import { OdsButton } from '../button';
import { OdsLink } from '../link';
import { OdsPopover, type OdsPopoverProps } from './OdsPopover';

const placements: NonNullable<OdsPopoverProps['placement']>[] = ['bottom', 'top', 'right', 'left'];
const alignments: NonNullable<OdsPopoverProps['alignment']>[] = ['start', 'center', 'end'];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const slot = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 30,
  background: 'var(--ods-colours-shades-neutral-shades-300)', color: 'var(--ods-colours-basic-text)', fontSize: 12,
} as const;
const Links = () => (<><OdsLink label="Link" type="secondary" href="#" /><OdsLink label="Link" type="secondary" href="#" /></>);
const grid = { display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: 40, padding: 16 } as const;

export default {
  page: 'Popover',
  status: 'ready',
  figmaPageId: '27245:5677',
  demos: [
    ...alignments.map((alignment) => ({
      title: `Placement × Alignment=${cap(alignment)}`,
      render: () => (
        <div style={grid}>
          {placements.map((placement) => (
            <div key={placement} data-variant={`Placement=${cap(placement)}, Alignment=${cap(alignment)}`}>
              <OdsPopover placement={placement} alignment={alignment} contentSlot={<div style={slot}>Slot Component</div>} actionSlot={<Links />} />
            </div>
          ))}
        </div>
      ),
    })),
    {
      title: 'Booleans: text only / no close / label only',
      render: () => (
        <div style={grid}>
          <OdsPopover showContentSlot={false} showActionSlot={false} />
          <OdsPopover showCloseButton={false} showContentSlot={false} actionSlot={<Links />} />
          <OdsPopover showText={false} showContentSlot={false} showActionSlot={false} />
        </div>
      ),
    },
    {
      title: 'Interactive (click the trigger; Escape / outside click closes)',
      render: () => (
        <div style={{ minHeight: 300 }}>
          <OdsPopover label="Need help?" text="Popovers can hold short rich content and links." showContentSlot={false} actionSlot={<Links />}>
            <OdsButton label="More info" buttonType="icon-only" buttonIcon="information" variant="outline" size="small" />
          </OdsPopover>
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
