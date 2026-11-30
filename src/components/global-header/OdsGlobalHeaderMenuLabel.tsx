import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import './OdsGlobalHeader.css';

/** @sub [Sub] ODS Global Header Menu Label – Figma 68546:14827. A primary topic with the selection line. */
export interface OdsGlobalHeaderMenuLabelProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Size" */
  size?: 'standard' | 'small';
  /** Figma "Selected" */
  selected?: boolean;
  /** Render as a link instead of a button */
  href?: string;
}

export const OdsGlobalHeaderMenuLabel = forwardRef<HTMLButtonElement & HTMLAnchorElement, OdsGlobalHeaderMenuLabelProps>(function OdsGlobalHeaderMenuLabel(
  { label = 'Topic', size = 'standard', selected = false, href, className, ...rest }, ref,
) {
  const cls = ['ods-gh-menu-label', `ods-gh-menu-label--${size}`, selected && 'ods-gh-menu-label--selected', className].filter(Boolean).join(' ');
  const inner = <><span className="ods-gh-menu-label__label">{label}</span><span className="ods-gh-menu-label__line" aria-hidden="true" /></>;
  return href
    ? <a ref={ref} href={href} className={cls} aria-current={selected ? 'page' : undefined} {...(rest as object)}>{inner}</a>
    : <button ref={ref} type="button" className={cls} {...rest}>{inner}</button>;
});
