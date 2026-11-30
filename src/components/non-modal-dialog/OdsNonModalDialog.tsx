import { useEffect, useId, useRef, type ReactNode } from 'react';
import { OdsDialogPanel, useOdsOpenState, type OdsDialogPanelProps } from '../dialog';
import './OdsNonModalDialog.css';

/**
 * ODS Non-modal Dialog – Figma: "✅ Non-modal Dialog" › ODS Non-modal Dialog (60728:15340)
 * A dialog that does not block the page (no dim). Rendered as a native `<dialog>` opened with `show()`;
 * focus moves into it on open and back to the previously focused element on close; Escape closes it.
 * By default it floats fixed in the bottom-right corner – override with `className`/`style`.
 */
export interface OdsNonModalDialogProps extends Omit<OdsDialogPanelProps, 'scrollable' | 'onClose' | 'titleId' | 'bodyId'> {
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
  /** Figma "Action Slot" */
  actionSlot?: ReactNode;
  /** Figma "Show Close Button" */
  showCloseButton?: boolean;
  /** Figma "Sticky Button" */
  stickyButton?: boolean;
  /** Figma "Scrollable" – content scrolls; header and action dividers are shown */
  scrollable?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Render only the panel in the page flow (documentation / static previews) */
  inline?: boolean;
}

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.';

export function OdsNonModalDialog({
  open, defaultOpen = false, onOpenChange, inline = false, scrollable = false, showTitle = true,
  headerText = 'Header', bodyText = LOREM, className, style, ...rest
}: OdsNonModalDialogProps) {
  const [isOpen, setOpen] = useOdsOpenState(open, defaultOpen, onOpenChange);
  const ref = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const id = useId();
  const titleId = `${id}-title`;
  const bodyId = `${id}-body`;

  useEffect(() => {
    const el = ref.current;
    if (!el || inline) return;
    if (isOpen && !el.open) {
      returnFocus.current = document.activeElement as HTMLElement | null;
      el.show();
      el.querySelector<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')?.focus();
    }
    if (!isOpen && el.open) {
      el.close();
      returnFocus.current?.focus?.();
    }
  }, [isOpen, inline]);

  const panel = (
    <OdsDialogPanel
      {...rest}
      showTitle={showTitle}
      headerText={headerText}
      bodyText={bodyText}
      scrollable={scrollable}
      titleId={titleId}
      bodyId={bodyId}
      onClose={() => setOpen(false)}
      className={['ods-non-modal-dialog', inline && className].filter(Boolean).join(' ')}
      style={inline ? style : undefined}
      {...(inline ? { role: 'dialog', 'aria-modal': false, 'aria-labelledby': showTitle ? titleId : undefined, 'aria-describedby': bodyId } : {})}
    />
  );
  if (inline) return panel;

  return (
    <dialog
      ref={ref}
      className={['ods-non-modal-dialog-layer', className].filter(Boolean).join(' ')}
      style={style}
      aria-labelledby={showTitle ? titleId : undefined}
      aria-describedby={bodyId}
      onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); } }}
    >
      {isOpen && panel}
    </dialog>
  );
}
