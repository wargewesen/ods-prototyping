import { useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import { OdsIcon } from '../../icons';
import './OdsAccordion.css';

/**
 * ODS Accordion – Figma: "✅ Accordion" › ODS Accordion (47890:13180)
 * A header button that expands/collapses a content region.
 * Works controlled (`expanded` + `onExpandedChange`) and uncontrolled (`defaultExpanded`).
 */
export interface OdsAccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma "Header Text" */
  headerText?: ReactNode;
  /** Figma "Content Slot" (also accepts children) */
  contentSlot?: ReactNode;
  children?: ReactNode;
  /** Figma "Size" */
  size?: 'large' | 'small';
  /** Figma "Expanded" (controlled) */
  expanded?: boolean;
  /** Initial expanded state when uncontrolled */
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Heading level wrapping the header button (WAI-ARIA accordion pattern) */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

export function OdsAccordion({
  headerText = 'Header',
  contentSlot,
  children,
  size = 'large',
  expanded,
  defaultExpanded = false,
  onExpandedChange,
  disabled = false,
  headingLevel = 3,
  className,
  ...rest
}: OdsAccordionProps) {
  const [inner, setInner] = useState(defaultExpanded);
  const isOpen = (expanded ?? inner) && !disabled;
  const id = useId();
  const Heading = `h${headingLevel}` as const;
  const content = contentSlot ?? children;
  const toggle = () => {
    if (disabled) return;
    if (expanded === undefined) setInner(!isOpen);
    onExpandedChange?.(!isOpen);
  };
  return (
    <div
      className={['ods-accordion', `ods-accordion--${size}`, isOpen && 'ods-accordion--expanded', disabled && 'ods-accordion--disabled', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <Heading className="ods-accordion__heading">
        <button
          type="button"
          id={`${id}-header`}
          className="ods-accordion__header"
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          disabled={disabled}
          onClick={toggle}
        >
          <span className="ods-accordion__header-text">{headerText}</span>
          <span className="ods-accordion__icon">
            <OdsIcon name={isOpen ? 'collapse-up' : 'collapse-down'} />
          </span>
        </button>
      </Heading>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-header`} className="ods-accordion__content" hidden={!isOpen}>
        {typeof content === 'string' ? <p className="ods-accordion__text">{content}</p> : content}
      </div>
    </div>
  );
}
