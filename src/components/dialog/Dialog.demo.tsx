import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsButton } from '../button';
import { OdsDialog } from './OdsDialog';

const slot = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 30,
  background: 'var(--ods-colours-shades-neutral-shades-300)', font: 'inherit', fontSize: 12,
} as const;
const Slot = () => <div style={slot}>Slot Component</div>;
const Actions = () => (
  <>
    <OdsButton label="Button label" variant="outline" />
    <OdsButton label="Button label" variant="primary" />
  </>
);
const desktop = { display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start', padding: 24, background: 'var(--ods-colours-basic-background-subtle)' } as const;

function InteractiveDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <OdsButton label="Open dialog" onClick={() => setOpen(true)} />
      <OdsDialog
        open={open}
        onOpenChange={setOpen}
        headerText="Delete item?"
        bodyText="This action cannot be undone. Press Escape, the close button or the dim to dismiss."
        showContentSlot={false}
        actionSlot={(
          <>
            <OdsButton label="Cancel" variant="outline" onClick={() => setOpen(false)} />
            <OdsButton label="Delete" variant="primary" onClick={() => setOpen(false)} />
          </>
        )}
      />
    </>
  );
}

export default {
  page: 'Dialog',
  status: 'ready',
  figmaPageId: '2024:3083',
  demos: [
    {
      title: 'Sticky Button=False | True (desktop breakpoint)',
      render: () => (
        <div style={desktop} data-ods-breakpoint="xl-desktop">
          <div data-variant="Sticky Button=False">
            <OdsDialog inline contentSlot={<Slot />} actionSlot={<Actions />} />
          </div>
          <div data-variant="Sticky Button=True">
            <OdsDialog inline stickyButton contentSlot={<Slot />} actionSlot={<Actions />} style={{ height: 289 }} />
          </div>
        </div>
      ),
    },
    {
      title: 'Show Scrollbar=True × Sticky Button (scrolling content)',
      render: () => (
        <div style={desktop} data-ods-breakpoint="xl-desktop">
          <div data-variant="Sticky Button=False, Show Scrollbar=True">
            <OdsDialog inline showScrollbar contentSlot={<div style={{ ...slot, minHeight: 300 }}>Long content</div>} actionSlot={<Actions />} style={{ height: 400 }} />
          </div>
          <div data-variant="Sticky Button=True, Show Scrollbar=True">
            <OdsDialog inline showScrollbar stickyButton contentSlot={<div style={{ ...slot, minHeight: 300 }}>Long content</div>} actionSlot={<Actions />} style={{ height: 400 }} />
          </div>
        </div>
      ),
    },
    {
      title: 'Booleans: no title / no text / no close / no actions',
      render: () => (
        <div style={desktop}>
          <OdsDialog inline showTitle={false} contentSlot={<Slot />} actionSlot={<Actions />} />
          <OdsDialog inline showTextSection={false} contentSlot={<Slot />} showActionSlot={false} />
          <OdsDialog inline showCloseButton={false} showContentSlot={false} actionSlot={<Actions />} />
        </div>
      ),
    },
    { title: 'Interactive (modal, Escape / dim click closes)', render: () => <InteractiveDialog /> },
  ],
} satisfies OdsDemoPage;
