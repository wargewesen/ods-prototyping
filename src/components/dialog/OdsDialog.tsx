import { useEffect, useId, useRef, type ReactNode } from 'react';
import { OdsDim } from '../dim';
import { OdsDialogPanel, type OdsDialogPanelProps } from './OdsDialogPanel';
import { useOdsOpenState } from './useOdsOpenState';
import './OdsDialog.css';

/**
 * ODS Dialog – Figma: "✅ Dialog" › ODS Dialog (40702:5331)
 * Modal dialog on top of an ODS Dim. Uses a native `<dialog>` with `showModal()`, so the rest of the page is inert,
 * focus moves into the dialog and returns to the trigger on close; Escape and a click on the dim close it.
 * Works controlled (`open` + `onOpenChange`) and uncontrolled (`defaultOpen`).
 */
export interface OdsDialogProps extends Omit<OdsDialogPanelProps, 'scrollable' | 'onClose' | 'titleId' | 'bodyId'> {
  /** Figma "Show Title" */
  showTitle?: boolean;
  /** Figma "Header Text" */
  headerText?: ReactNode;
  /** Figma "Show Text Section" */
  showTextSection?: boolean;
  /** Figma "Body Text" */
  bodyText?: ReactNode;
  /** Figma "Show Content Slot" */
  showContentSlot?: boolean;
  /** Figma "Content Slot" (or `children`) */
  contentSlot?: ReactNode;
  /** Figma "Show Action Slot" */
  showActionSlot?: boolean;
  /** Figma "Action Slot" – usually the preferred actions (buttons) */
  actionSlot?: ReactNode;
  /** Figma "Show Close Button" */
  showCloseButton?: boolean;
  /** Figma "Sticky Button" – actions stay visible while the content scrolls */
  stickyButton?: boolean;
  /** Figma "Show Scrollbar" – content scrolls; header and action dividers are shown */
  showScrollbar?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Close when the dim is clicked (default true) */
  closeOnDimClick?: boolean;
  /** Render only the panel in the page flow (documentation / static previews) */
  inline?: boolean;
}

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.';

export function OdsDialog({
  open, defaultOpen = false, onOpenChange, closeOnDimClick = true, inline = false, showScrollbar = false,
  showTitle = true, bodyText = LOREM, className, ...rest
}: OdsDialogProps) {
  const [isOpen, setOpen] = useOdsOpenState(open, defaultOpen, onOpenChange);
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const titleId = `${id}-title`;
  const bodyId = `${id}-body`;

  useEffect(() => {
    const el = ref.current;
    if (!el || inline) return;
    if (isOpen && !el.open) el.showModal();
    if (!isOpen && el.open) el.close();
  }, [isOpen, inline]);

  const panel = (
    <OdsDialogPanel
      {...rest}
      showTitle={showTitle}
      bodyText={bodyText}
      scrollable={showScrollbar}
      titleId={titleId}
      bodyId={bodyId}
      onClose={() => setOpen(false)}
      className={['ods-dialog', className].filter(Boolean).join(' ')}
      {...(inline ? { role: 'dialog', 'aria-labelledby': showTitle ? titleId : undefined, 'aria-describedby': bodyId } : {})}
    />
  );
  if (inline) return panel;

  return (
    <dialog
      ref={ref}
      className="ods-dialog-layer"
      aria-labelledby={showTitle ? titleId : undefined}
      aria-describedby={bodyId}
      aria-modal="true"
      onCancel={(e) => { e.preventDefault(); setOpen(false); }}
      onClose={() => { if (isOpen) setOpen(false); }}
    >
      {isOpen && (
        <>
          <OdsDim fixed onClick={closeOnDimClick ? () => setOpen(false) : undefined} />
          <div className="ods-dialog-layer__center">{panel}</div>
        </>
      )}
    </dialog>
  );
}
