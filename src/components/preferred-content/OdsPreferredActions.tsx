import { useState, type HTMLAttributes, type ReactNode } from 'react';
import { OdsButton, type OdsButtonProps } from '../button';
import './OdsPreferredContent.css';

/**
 * [Pref Cont] ODS Dialog & Sheet Preferred Actions – Figma: "✅ Preferred Content" (19467:11217)
 * Up to three large buttons (two outline + primary) for dialog/sheet footers.
 */
export interface OdsDialogSheetPreferredActionsProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Show 3rd Button" */
  show3rdButton?: boolean;
  /** Figma "Show 2nd Button" */
  show2ndButton?: boolean;
  /** Figma "Show Button" (the primary button) */
  showButton?: boolean;
  /** Figma "Variant" */
  variant?: 'stacked' | 'side-by-side' | 'side-by-side-fill';
  /** Props for [3rd, 2nd, primary] buttons (label, onClick …) */
  buttons?: [OdsButtonProps?, OdsButtonProps?, OdsButtonProps?];
}

export function OdsDialogSheetPreferredActions({ show3rdButton = true, show2ndButton = true, showButton = true, variant = 'side-by-side', buttons = [], className, ...rest }: OdsDialogSheetPreferredActionsProps) {
  const [b3, b2, b1] = buttons;
  return (
    <div className={['ods-dialog-sheet-preferred-actions', `ods-dialog-sheet-preferred-actions--${variant}`, className].filter(Boolean).join(' ')} {...rest}>
      {show3rdButton && <OdsButton variant="outline" size="large" label="Button label" {...b3} />}
      {show2ndButton && <OdsButton variant="outline" size="large" label="Button label" {...b2} />}
      {showButton && <OdsButton variant="primary" size="large" label="Button label" {...b1} />}
    </div>
  );
}

/**
 * [Pref Cont] ODS Cards Preferred Actions – Figma: "✅ Preferred Content" (52940:6403)
 * Card action area: one/two small buttons, or a "more" toggle that reveals secondary actions.
 * Type=More Actions ↔ More Actions Expanded is interactive (`expanded`/`defaultExpanded`/`onExpandedChange`).
 */
export interface OdsCardsPreferredActionsProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Show First Action" */
  showFirstAction?: boolean;
  /** Figma "Type" */
  type?: 'single-action' | 'double-action' | 'more-actions' | 'more-actions-expanded';
  /** Main / secondary button props (Single/Double Action) */
  mainAction?: OdsButtonProps;
  secondaryAction?: OdsButtonProps;
  /** Labels of the actions behind the "more" button */
  actions?: ReactNode[];
  onAction?: (index: number) => void;
  /** Expanded state for the "more" types (controlled) */
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  moreLabel?: string;
}

export function OdsCardsPreferredActions({
  showFirstAction = true, type = 'single-action', mainAction, secondaryAction, actions = ['Action 1', 'Action 2', 'Action 3', 'Action 4'], onAction,
  expanded, onExpandedChange, moreLabel = 'More actions', className, ...rest
}: OdsCardsPreferredActionsProps) {
  const [innerOpen, setInnerOpen] = useState(type === 'more-actions-expanded');
  const isMore = type === 'more-actions' || type === 'more-actions-expanded';
  const open = expanded ?? innerOpen;
  const toggle = () => { setInnerOpen(!open); onExpandedChange?.(!open); };
  const shownType = isMore ? (open ? 'more-actions-expanded' : 'more-actions') : type;
  return (
    <div className={['ods-cards-preferred-actions', `ods-cards-preferred-actions--${shownType}`, className].filter(Boolean).join(' ')} {...rest}>
      {type === 'single-action' && <OdsButton variant="primary" size="small" label="Button label" {...mainAction} />}
      {type === 'double-action' && (
        <>
          <OdsButton variant="outline" size="small" label="Button label" {...secondaryAction} />
          <OdsButton variant="primary" size="small" label="Button label" {...mainAction} />
        </>
      )}
      {isMore && (
        <>
          <OdsButton variant="secondary" size="small" buttonType="icon-only" buttonIcon={open ? 'close' : 'more'} label={moreLabel} aria-label={moreLabel} aria-expanded={open} onClick={toggle} />
          <div className="ods-cards-preferred-actions__list">
            {(open ? actions : showFirstAction ? actions.slice(0, 1) : []).map((a, i) => (
              <OdsButton key={i} variant="secondary" size="small" label={a} onClick={() => onAction?.(i)} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
