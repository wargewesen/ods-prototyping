import { cloneElement, isValidElement, useEffect, useId, useRef, type HTMLAttributes, type ReactElement, type ReactNode } from 'react';
import { OdsButton } from '../button';
import { useOdsOpenState } from '../dialog';
import './OdsPopover.css';

/**
 * ODS Popover – Figma: "✅ Popover" › ODS Popover (47894:6398)
 * Inverted-scheme bubble with title, text, content slot and action slot.
 * Without `children` it renders the static popover. With a trigger element as `children` it anchors to it:
 * the trigger toggles it (`aria-expanded`, `aria-controls`, `aria-haspopup="dialog"`), Escape / outside click /
 * the close button close it and focus returns to the trigger. Controlled (`open`) or uncontrolled (`defaultOpen`).
 */
export interface OdsPopoverProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Figma "Show Label" */
  showLabel?: boolean;
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Show Text" */
  showText?: boolean;
  /** Figma "Text" */
  text?: ReactNode;
  /** Figma "Show Content Slot" */
  showContentSlot?: boolean;
  /** Figma "Content Slot" */
  contentSlot?: ReactNode;
  /** Figma "Show Action Slot" */
  showActionSlot?: boolean;
  /** Figma "Action Slot" – usually links */
  actionSlot?: ReactNode;
  /** Figma "Show Close Button" */
  showCloseButton?: boolean;
  /** Figma "Placement" – where the popover sits relative to its trigger (Bottom = below, pin pointing up) */
  placement?: 'bottom' | 'right' | 'top' | 'left';
  /** Figma "Alignment" – position of the pin along the popover edge */
  alignment?: 'start' | 'center' | 'end';
  /** Trigger element to anchor to */
  children?: ReactElement<HTMLAttributes<HTMLElement>>;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Accessible label of the close button */
  closeLabel?: string;
}

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ';

export function OdsPopover({
  showLabel = true, label = 'Tooltip label', showText = true, text = LOREM, showContentSlot = true, contentSlot,
  showActionSlot = true, actionSlot, showCloseButton = true, placement = 'bottom', alignment = 'start',
  children, open, defaultOpen = false, onOpenChange, closeLabel = 'Close', className, id, ...rest
}: OdsPopoverProps) {
  const autoId = useId();
  const popId = id ?? autoId;
  const labelId = `${popId}-label`;
  const anchored = !!children && isValidElement(children);
  const [isOpen, setOpen] = useOdsOpenState(open, defaultOpen, onOpenChange);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(isOpen);

  // Move focus into the popover when it opens from its trigger
  useEffect(() => {
    if (anchored && isOpen && !wasOpen.current) bubbleRef.current?.querySelector<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')?.focus();
    wasOpen.current = isOpen;
  }, [anchored, isOpen]);

  const close = () => {
    setOpen(false);
    if (anchored) anchorRef.current?.querySelector<HTMLElement>(':scope > :first-child')?.focus();
  };

  useEffect(() => {
    if (!anchored || !isOpen) return;
    const onDown = (e: PointerEvent) => { if (!anchorRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [anchored, isOpen, setOpen]);

  const bubble = (
    <div
      ref={bubbleRef}
      id={popId}
      role="dialog"
      aria-labelledby={showLabel ? labelId : undefined}
      data-ods-scheme="inverted"
      data-ods-restricted="to-neutral"
      hidden={anchored ? !isOpen : undefined}
      className={['ods-popover', `ods-popover--${placement}`, `ods-popover--${alignment}`, anchored && 'ods-popover--anchored', className].filter(Boolean).join(' ')}
      onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } }}
      {...rest}
    >
      {(showLabel || showCloseButton) && (
        <div className="ods-popover__title-row">
          <div className="ods-popover__title">{showLabel && <span className="ods-popover__label" id={labelId}>{label}</span>}</div>
          {showCloseButton && <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="close" label={closeLabel} onClick={close} />}
        </div>
      )}
      <div className="ods-popover__body">
        {(showText || showContentSlot) && (
          <div className="ods-popover__content">
            {showText && <p className="ods-popover__text">{text}</p>}
            {showContentSlot && contentSlot != null && <div className="ods-popover__content-slot">{contentSlot}</div>}
          </div>
        )}
        {showActionSlot && actionSlot != null && <div className="ods-popover__actions">{actionSlot}</div>}
      </div>
    </div>
  );
  if (!anchored) return bubble;

  const trigger = cloneElement(children, {
    'aria-expanded': isOpen,
    'aria-controls': popId,
    'aria-haspopup': 'dialog',
    onClick: (e: React.MouseEvent<HTMLElement>) => { children.props.onClick?.(e); setOpen(!isOpen); },
  } as HTMLAttributes<HTMLElement>);
  return (
    <span className="ods-popover-anchor" ref={anchorRef} onKeyDown={(e) => { if (e.key === 'Escape' && isOpen) close(); }}>
      {trigger}
      {bubble}
    </span>
  );
}
