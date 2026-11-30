import type { ReactNode, ThHTMLAttributes } from 'react';
import { OdsIcon } from '../../icons';
import './OdsTableHeadCell.css';

/**
 * @sub
 * ODS Table Head Cell – Figma: "✅ Table" › [Sub] ODS Table Head Cell (65727:3536)
 * `<th>`; with `showSortIndicator` the content is a sort `<button>` (State via :hover/:active/:focus-visible).
 */
export interface OdsTableHeadCellProps extends Omit<ThHTMLAttributes<HTMLTableCellElement>, 'onClick'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Show Label" */
  showLabel?: boolean;
  /** Figma "Type" */
  type?: 'unsorted' | 'sorted-down' | 'sorted-up';
  /** Figma "Alignment" */
  alignment?: 'left' | 'right';
  /** Figma "Show Sort Indicator" – makes the header a sort button */
  showSortIndicator?: boolean;
  /** Called when the sort button is pressed */
  onSort?: () => void;
}

const sortIcon = { unsorted: 'sort', 'sorted-down': 'sort-indicator-down', 'sorted-up': 'sort-indicator-up' } as const;

export function OdsTableHeadCell({ label = 'Label', showLabel = true, type = 'unsorted', alignment = 'left', showSortIndicator = false, onSort, className, children, ...rest }: OdsTableHeadCellProps) {
  const text = showLabel ? <span className="ods-table-head-cell__label">{children ?? label}</span> : null;
  return (
    <th
      scope="col"
      aria-sort={showSortIndicator ? (type === 'sorted-down' ? 'descending' : type === 'sorted-up' ? 'ascending' : 'none') : undefined}
      className={['ods-table-head-cell', `ods-table-head-cell--${alignment}`, `ods-table-head-cell--${type}`, showSortIndicator && 'ods-table-head-cell--sortable', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {showSortIndicator ? (
        <button type="button" className="ods-table-head-cell__inner" onClick={onSort}>
          {text}
          <OdsIcon className="ods-table-head-cell__sort" name={sortIcon[type]} />
        </button>
      ) : (
        <span className="ods-table-head-cell__inner">{text}</span>
      )}
    </th>
  );
}
