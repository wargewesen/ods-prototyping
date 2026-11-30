import type { HTMLAttributes, ReactNode } from 'react';
import './OdsSearchResultList.css';

/**
 * @sub [Sub] ODS Search Result List L-XXL – Figma: "✅ Search" › 60635:6315
 * Listbox wrapper for ODS Result Item Large rows. Pass the items as children.
 */
export interface OdsSearchResultListLXxlProps extends Omit<HTMLAttributes<HTMLDivElement>, 'results'> {
  /** Figma "Show Label" */
  showLabel?: boolean;
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Results" – number of placeholder rows; real usage passes children */
  results?: '3' | '4' | '5' | 3 | 4 | 5;
  children?: ReactNode;
}

export function OdsSearchResultListLXxl(props: OdsSearchResultListLXxlProps) {
  return <ResultList {...props} breakpoint="l-xxl" />;
}

export function ResultList({ showLabel = false, label = 'Label', results: _results, breakpoint, className, children, id, ...rest }: OdsSearchResultListLXxlProps & { breakpoint: 'l-xxl' | 's-m' }) {
  const labelId = id ? `${id}-label` : undefined;
  return (
    <div className={['ods-search-result-list', `ods-search-result-list--${breakpoint}`, className].filter(Boolean).join(' ')} id={id} {...rest}>
      {showLabel ? <div className="ods-search-result-list__label" id={labelId}>{label}</div> : null}
      <div className="ods-search-result-list__items" role="group" aria-labelledby={showLabel ? labelId : undefined}>{children}</div>
    </div>
  );
}
