import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsButton } from '../button';
import { OdsSheet } from './OdsSheet';
import { OdsSheetHeaderImage } from './OdsSheetHeaderImage';
import { OdsSheetImage } from './OdsSheetImage';

const slot = (h: number) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: h, background: 'var(--ods-colours-shades-neutral-shades-300)', fontSize: 12 }}>Slot</div>
);
const Action = () => <OdsButton label="Button label" textWrap />;
const row = { display: 'flex', gap: 24, alignItems: 'flex-start', padding: 24, background: 'var(--ods-colours-basic-background-subtle)', flexWrap: 'wrap' } as const;
const b = (v: boolean) => (v ? 'True' : 'False');

function InteractiveSheet() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <OdsButton label="Open sheet" onClick={() => setOpen(true)} />
      <OdsSheet open={open} onOpenChange={setOpen} headerText="Filter" contentSlot={<div style={{ padding: '0 32px' }}>{slot(900)}</div>} actionSlot={<OdsButton label="Apply" textWrap onClick={() => setOpen(false)} />} />
    </>
  );
}

export default {
  page: 'Sheet',
  status: 'ready',
  figmaPageId: '2829:10148',
  demos: [
    {
      title: 'ODS Sheet – Sticky Buttons × Scrolled',
      render: () => (
        <div style={row}>
          {[true, false].flatMap((sticky) => [false, true].map((scrolled) => (
            <div key={`${sticky}${scrolled}`} data-variant={`Sticky Buttons=${b(sticky)}, Scrolled=${b(scrolled)}`} style={{ height: sticky ? 600 : 'auto', display: 'flex' }}>
              <OdsSheet inline stickyButtons={sticky} scrolled={scrolled} contentSlot={slot(sticky ? 800 : 120)} actionSlot={<Action />} style={{ width: 300 }} />
            </div>
          )))}
        </div>
      ),
    },
    {
      title: 'ODS Sheet Image – Sticky Buttons × Scrolled',
      render: () => (
        <div style={row}>
          {[true, false].flatMap((sticky) => [false, true].map((scrolled) => (
            <div key={`${sticky}${scrolled}`} data-variant={`Sticky Buttons=${b(sticky)}, Scrolled=${b(scrolled)}`} style={{ height: sticky ? 600 : 'auto', display: 'flex' }}>
              <OdsSheetImage inline stickyButtons={sticky} scrolled={scrolled} contentSlot={slot(sticky ? 800 : 120)} actionSlot={<Action />} style={{ width: 300 }} />
            </div>
          )))}
        </div>
      ),
    },
    {
      title: '[Sub] ODS Sheet Header Image – Scrolled',
      render: () => (
        <div style={{ ...row, flexDirection: 'column', alignItems: 'stretch', width: 382 }}>
          <div data-variant="Scrolled=False"><OdsSheetHeaderImage /></div>
          <div data-variant="Scrolled=True"><OdsSheetHeaderImage scrolled /></div>
        </div>
      ),
    },
    {
      title: 'Show Action Slot=False / scroll-driven header',
      render: () => (
        <div style={row}>
          <div style={{ height: 400, display: 'flex' }}><OdsSheet inline showActionSlot={false} contentSlot={slot(800)} style={{ width: 300 }} /></div>
        </div>
      ),
    },
    { title: 'Interactive (modal side sheet)', render: () => <InteractiveSheet /> },
  ],
} satisfies OdsDemoPage;
