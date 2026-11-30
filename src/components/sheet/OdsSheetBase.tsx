import { useEffect, useId, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { OdsButton } from '../button';
import { useOdsOpenState } from '../dialog';
import { OdsDim } from '../dim';
import { OdsSheetHeaderImage } from './OdsSheetHeaderImage';
import './OdsSheet.css';

/** Figma props shared by ODS Sheet and ODS Sheet Image, plus the overlay behaviour */
export interface OdsSheetCommonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma "Header Slot" – replaces the default header built from `headerText` */
  headerSlot?: ReactNode;
  /** Title of the default header (also the accessible name of the sheet) */
  headerText?: ReactNode;
  /** Figma "Content Slot" (or `children`) */
  contentSlot?: ReactNode;
  /** Figma "Action Slot" */
  actionSlot?: ReactNode;
  /** Figma "Show Action Slot" */
  showActionSlot?: boolean;
  /** Figma "Sticky Buttons" – actions stay at the bottom while the content scrolls */
  stickyButtons?: boolean;
  /** Figma "Scrolled" – compact header with elevation. Omit to follow the real scroll position */
  scrolled?: boolean;
  /** Show the close button of the default header / image sheet */
  showCloseButton?: boolean;
  closeLabel?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Close when the dim is clicked (default true) */
  closeOnDimClick?: boolean;
  /** Render only the sheet panel in the page flow (documentation / static previews) */
  inline?: boolean;
}

/** @internal */
export function OdsSheetBase({
  image, imageAlt = '', headerSlot, headerText = 'Title', contentSlot, children, actionSlot, showActionSlot = true, stickyButtons = true,
  scrolled, showCloseButton = true, closeLabel = 'Close', open, defaultOpen = false, onOpenChange, closeOnDimClick = true, inline = false,
  className, ...rest
}: OdsSheetCommonProps & { image?: string | null; imageAlt?: string }) {
  const [isOpen, setOpen] = useOdsOpenState(open, defaultOpen, onOpenChange);
  const [autoScrolled, setAutoScrolled] = useState(false);
  const isScrolled = scrolled ?? autoScrolled;
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = `${useId()}-title`;
  const withImage = image !== undefined;

  useEffect(() => {
    const el = ref.current;
    if (!el || inline) return;
    if (isOpen && !el.open) {
      el.showModal();
      (el.querySelector<HTMLElement>('.ods-sheet__close') ?? el.querySelector<HTMLElement>('button, [href], input'))?.focus();
    }
    if (!isOpen && el.open) el.close();
  }, [isOpen, inline]);

  const close = () => setOpen(false);
  const closeBtn = (variant: 'subtle') => (
    <OdsButton className="ods-sheet__close" variant={variant} size="small" buttonType="icon-only" buttonIcon="close" label={closeLabel} onClick={close} />
  );

  const header = headerSlot ?? (withImage
    ? <OdsSheetHeaderImage scrolled={isScrolled} title={headerText} titleId={titleId} />
    : (
      <div className={['ods-sheet__default-header', isScrolled && 'ods-sheet__default-header--scrolled'].filter(Boolean).join(' ')}>
        <h2 className="ods-sheet__title" id={titleId}>{headerText}</h2>
        {showCloseButton && <span data-ods-restricted="to-neutral-and-secondary">{closeBtn('subtle')}</span>}
      </div>
    ));

  const actions = showActionSlot && actionSlot != null ? <div className="ods-sheet__action-slot">{actionSlot}</div> : null;
  const content = children ?? contentSlot;

  const panel = (
    <div
      className={['ods-sheet', withImage && 'ods-sheet--image', stickyButtons && 'ods-sheet--sticky-buttons', isScrolled && 'ods-sheet--scrolled', className].filter(Boolean).join(' ')}
      data-ods-restricted="to-neutral"
      {...(inline ? { role: 'dialog', 'aria-labelledby': headerSlot ? undefined : titleId } : {})}
      {...rest}
    >
      <div className="ods-sheet__scroll" onScroll={scrolled === undefined ? (e) => setAutoScrolled(e.currentTarget.scrollTop > 0) : undefined}>
        {withImage && !isScrolled && (
          <div className="ods-sheet__image">{image && <img src={image} alt={imageAlt} />}</div>
        )}
        <div className={['ods-sheet__header-slot', withImage && 'ods-sheet__header-slot--image'].filter(Boolean).join(' ')}>{header}</div>
        <div className="ods-sheet__content-slot">{content}</div>
        {!stickyButtons && actions}
      </div>
      {stickyButtons && actions && <><div className="ods-sheet__button-divider" />{actions}</>}
      {withImage && showCloseButton && <span className="ods-sheet__image-close" data-ods-restricted="to-neutral-and-secondary">{closeBtn('subtle')}</span>}
    </div>
  );
  if (inline) return panel;

  return (
    <dialog
      ref={ref}
      className="ods-sheet-layer"
      aria-labelledby={headerSlot ? undefined : titleId}
      aria-modal="true"
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClose={() => { if (isOpen) close(); }}
    >
      {isOpen && (
        <>
          <OdsDim fixed onClick={closeOnDimClick ? close : undefined} />
          <div className="ods-sheet-layer__side">{panel}</div>
        </>
      )}
    </dialog>
  );
}
