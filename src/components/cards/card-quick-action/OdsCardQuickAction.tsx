import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { OdsIcon } from '../../../icons';
import { OdsSparkline } from '../../sparkline';
import { OdsTagStatic } from '../../tags';
import './OdsCardQuickAction.css';

/**
 * ODS Card Quick Action – Figma: "⏳ Card - Quick Action" › [Legacy] ODS Card Quick Action (79550:20055)
 * A whole-card link/button with a content slot and a trailing arrow.
 * Like Figma, the card restricts its colour context to neutral + secondary
 * (data-ods-restricted="to-neutral-and-secondary"). No card mode is set.
 * Renders an `<a>` when `href` is given, otherwise a `<button>`.
 */
export interface OdsCardQuickActionProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  /** Figma "Size" */
  size?: 'small' | 'medium';
  /** Figma "Filled" – False draws an outline instead of the card background */
  filled?: boolean;
  /** Figma "Subtle" */
  subtle?: boolean;
  /** Figma "Custom Height" – the card fills the height given by its parent */
  customHeight?: boolean;
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Content Slot" (also accepts children). Default: Title / Subtitle / Sparkline / Tags */
  contentSlot?: ReactNode;
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
}

/** Default content ([Figma only] ODS Quick Action Card Content / Title Type=Text) */
export function OdsCardQuickActionContent({
  title = 'Title', subtitle = 'Subtitle', showSubtitle = true, showSparkline = true, showTags = true,
}: { title?: ReactNode; subtitle?: ReactNode; showSubtitle?: boolean; showSparkline?: boolean; showTags?: boolean }) {
  return (
    <span className="ods-card-quick-action__pref">
      <span className="ods-card-quick-action__copy">
        <span className="ods-card-quick-action__title">{title}</span>
        {showSubtitle && <span className="ods-card-quick-action__subtitle">{subtitle}</span>}
        {showSparkline && <OdsSparkline type="progress-bar" size="small" percentage={50} className="ods-card-quick-action__spark" aria-hidden="true" />}
      </span>
      {showTags && (
        <span className="ods-card-quick-action__tags">
          {['Label', 'Label'].map((l, i) => <OdsTagStatic key={i} type="basic" size="small" label={l} />)}
        </span>
      )}
    </span>
  );
}

export function OdsCardQuickAction({
  size = 'medium', filled = true, subtle = false, customHeight = false, disabled = false,
  contentSlot, children, href, onClick, className, ...rest
}: OdsCardQuickActionProps) {
  const cls = [
    'ods-card-quick-action', `ods-card-quick-action--${size}`, filled ? 'ods-card-quick-action--filled' : 'ods-card-quick-action--outline',
    subtle && 'ods-card-quick-action--subtle', customHeight && 'ods-card-quick-action--custom-height',
    disabled && 'ods-card-quick-action--disabled', className,
  ].filter(Boolean).join(' ');
  const inner = (
    <>
      <span className="ods-card-quick-action__bg" aria-hidden="true" />
      <span className="ods-card-quick-action__content">
        <span className="ods-card-quick-action__slot">{contentSlot ?? children ?? <OdsCardQuickActionContent />}</span>
        <span className="ods-card-quick-action__arrow"><OdsIcon name="arrow-right" type="bold" size="small" /></span>
      </span>
    </>
  );
  const common = { 'data-ods-restricted': 'to-neutral-and-secondary', className: cls, ...rest };
  return href && !disabled
    ? <a href={href} onClick={onClick} {...common}>{inner}</a>
    : <button type="button" disabled={disabled} onClick={onClick} {...common}>{inner}</button>;
}
