import type { ReactNode } from 'react';
import './shared.css';

/** Visually hidden data table – the accessible equivalent of a chart. */
export function ChartDataTable({ caption, columns, rows }: { caption?: ReactNode; columns: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <table className="ods-dataviz-sr-only">
      {caption ? <caption>{caption}</caption> : null}
      <thead><tr>{columns.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>)}</tbody>
    </table>
  );
}
