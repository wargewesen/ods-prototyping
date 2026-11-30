import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './OdsPageNumber.css';

/** @sub [Sub] ODS Page Number – Figma 15662:6800. A page button (or the "…" gap when `dots`). */
export interface OdsPageNumberProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Selected" – sets aria-current="page" */
  selected?: boolean;
  /** Figma "Dots" – renders the non-interactive "…" placeholder */
  dots?: boolean;
}

export function OdsPageNumber({ label = '1', selected = false, dots = false, className, ...rest }: OdsPageNumberProps) {
  const cls = ['ods-page-number', selected && 'ods-page-number--selected', dots && 'ods-page-number--dots', className].filter(Boolean).join(' ');
  if (dots) return <span className={cls} aria-hidden="true"><span className="ods-page-number__label">…</span></span>;
  return (
    <button type="button" className={cls} aria-current={selected ? 'page' : undefined} {...rest}>
      <span className="ods-page-number__label">{label}</span>
      {selected && <span className="ods-page-number__dot" aria-hidden="true" />}
    </button>
  );
}
