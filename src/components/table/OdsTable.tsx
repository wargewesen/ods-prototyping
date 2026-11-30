import { Fragment, useState, type HTMLAttributes, type ReactNode } from 'react';
import { OdsButton } from '../button';
import { OdsCheckboxIcon } from '../checkbox';
import { OdsPaginationTable } from '../pagination';
import { OdsTableHeadCell, type OdsTableHeadCellProps } from './OdsTableHeadCell';
import { OdsTableRowCell, type OdsTableRowCellProps } from './OdsTableRowCell';
import './OdsTable.css';

export interface OdsTableColumn extends Omit<OdsTableHeadCellProps, 'children'> {
  key: string;
  /** Fixed column (48px action / menu column) */
  narrow?: boolean;
}

export interface OdsTableRow {
  id: string;
  /** One cell per column key */
  cells: Record<string, OdsTableRowCellProps>;
  /** Content revealed by the row's dropdown (Dropdown=True) */
  details?: ReactNode;
}

/**
 * ODS Table – Figma: "✅ Table" › ODS Table - Detach Template (65727:3411)
 * Head row of [Sub] ODS Table Head Cell, body rows of [Sub] ODS Table Row Cell and a pagination footer.
 * `checkbox` adds a selection column (header toggles all), `dropdown` adds an expand button per row.
 */
export interface OdsTableProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Checkbox" */
  checkbox?: boolean;
  /** Figma "Dropdown" */
  dropdown?: boolean;
  columns?: OdsTableColumn[];
  rows?: OdsTableRow[];
  /** Footer content; defaults to ODS Pagination Table. Pass `null` to hide. */
  footer?: ReactNode;
  /** Selected row ids (controlled) */
  selected?: string[];
  defaultSelected?: string[];
  onSelectedChange?: (ids: string[]) => void;
  /** Accessible table caption */
  caption?: string;
}

const defaultColumns: OdsTableColumn[] = [
  { key: 'a', label: 'Label' },
  { key: 'b', label: 'Label' },
  { key: 'c', label: 'Label' },
  { key: 'd', label: 'Label' },
  { key: 'e', label: 'Label', alignment: 'right' },
  { key: 'f', label: 'Action', showLabel: false, narrow: true },
];
const defaultRows: OdsTableRow[] = [
  {
    id: '1',
    cells: { a: { type: 'label' }, b: { type: 'tags' }, c: { type: 'link', label: 'Link' }, d: { type: 'progress' }, e: { type: 'label', label: '0', alignment: 'right' }, f: { type: 'action' } },
    details: 'Row details',
  },
];

export function OdsTable({
  checkbox = true, dropdown = true, columns = defaultColumns, rows = defaultRows, footer, selected, defaultSelected = [], onSelectedChange,
  caption, className, ...rest
}: OdsTableProps) {
  const [innerSel, setInnerSel] = useState<string[]>(defaultSelected);
  const sel = selected ?? innerSel;
  const setSel = (ids: string[]) => { if (selected === undefined) setInnerSel(ids); onSelectedChange?.(ids); };
  const [open, setOpen] = useState<string[]>([]);
  const all = rows.length > 0 && rows.every((r) => sel.includes(r.id));
  const some = !all && rows.some((r) => sel.includes(r.id));
  const colCount = columns.length + (checkbox ? 1 : 0) + (dropdown ? 1 : 0);

  return (
    <div className={['ods-table', className].filter(Boolean).join(' ')} {...rest}>
      <div className="ods-table__scroll">
        <table className="ods-table__table">
          {caption ? <caption className="ods-table__caption">{caption}</caption> : null}
          <thead>
            <tr className="ods-table__head">
              {checkbox ? (
                <th className="ods-table__check ods-table__check--head" scope="col">
                  <OdsCheckboxIcon size="small" aria-label="Select all rows" selected={all ? 'selected' : some ? 'indeterminate' : 'unselected'} onSelectedChange={(v) => setSel(v === 'selected' ? rows.map((r) => r.id) : [])} />
                </th>
              ) : null}
              {columns.map(({ key, narrow, ...c }) => <OdsTableHeadCell key={key} className={narrow ? 'ods-table__narrow' : undefined} {...c} />)}
              {dropdown ? <OdsTableHeadCell className="ods-table__narrow" showLabel={false} label="Details" aria-label="Details" /> : null}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const isOpen = open.includes(r.id);
              return (
                <Fragment key={r.id}>
                  <tr className="ods-table__row" aria-selected={checkbox ? sel.includes(r.id) : undefined}>
                    {checkbox ? (
                      <td className="ods-table__check">
                        <OdsCheckboxIcon size="small" aria-label={`Select row ${r.id}`} selected={sel.includes(r.id) ? 'selected' : 'unselected'} onSelectedChange={(v) => setSel(v === 'selected' ? [...sel, r.id] : sel.filter((x) => x !== r.id))} />
                      </td>
                    ) : null}
                    {columns.map((c) => <OdsTableRowCell key={c.key} alignment={c.alignment} className={c.narrow ? 'ods-table__narrow' : undefined} {...r.cells[c.key]} />)}
                    {dropdown ? (
                      <td className="ods-table__narrow ods-table__dropdown">
                        <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon={isOpen ? 'collapse-up' : 'collapse-down'} aria-label="Row details" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? open.filter((x) => x !== r.id) : [...open, r.id])} />
                      </td>
                    ) : null}
                  </tr>
                  {dropdown && isOpen ? (
                    <tr className="ods-table__row ods-table__details"><td colSpan={colCount}>{r.details}</td></tr>
                  ) : null}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
      {footer === undefined ? <div className="ods-table__footer"><OdsPaginationTable pageCount={100} /></div> : footer !== null ? <div className="ods-table__footer">{footer}</div> : null}
    </div>
  );
}

/** Figma set name alias */
export const OdsTableDetachTemplate = OdsTable;
export type OdsTableDetachTemplateProps = OdsTableProps;
