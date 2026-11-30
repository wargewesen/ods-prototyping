import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsButton } from '../button';
import { OdsNonModalDialog } from './OdsNonModalDialog';

const slot = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 30,
  background: 'var(--ods-colours-shades-neutral-shades-300)', fontSize: 12,
} as const;
const Slot = () => <div style={slot}>Slot Component</div>;
const Actions = () => (
  <>
    <OdsButton label="Button label" variant="outline" />
    <OdsButton label="Button label" variant="primary" />
  </>
);
const desktop = { display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' } as const;

function InteractiveNonModal() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <OdsButton label={open ? 'Close non-modal dialog' : 'Open non-modal dialog'} variant="outline" onClick={() => setOpen(!open)} />
      <OdsNonModalDialog
        open={open}
        onOpenChange={setOpen}
        headerText="Cookie settings"
        bodyText="The page stays usable while this dialog is open. Escape closes it."
        showContentSlot={false}
        actionSlot={<OdsButton label="Accept" onClick={() => setOpen(false)} />}
      />
    </>
  );
}

export default {
  page: 'Non-modal Dialog',
  status: 'ready',
  figmaPageId: '60728:14622',
  demos: [
    {
      title: 'Sticky Button=False | True (desktop breakpoint)',
      render: () => (
        <div style={desktop} data-ods-breakpoint="xl-desktop">
          <div data-variant="Sticky Button=False"><OdsNonModalDialog inline contentSlot={<Slot />} actionSlot={<Actions />} /></div>
          <div data-variant="Sticky Button=True"><OdsNonModalDialog inline stickyButton contentSlot={<Slot />} actionSlot={<Actions />} style={{ height: 289 }} /></div>
        </div>
      ),
    },
    {
      title: 'Scrollable=True',
      render: () => (
        <div style={desktop} data-ods-breakpoint="xl-desktop">
          <OdsNonModalDialog inline scrollable stickyButton contentSlot={<div style={{ ...slot, minHeight: 300 }}>Long content</div>} actionSlot={<Actions />} style={{ height: 400 }} />
        </div>
      ),
    },
    { title: 'Interactive (non-blocking, bottom-right)', render: () => <InteractiveNonModal /> },
  ],
} satisfies OdsDemoPage;
