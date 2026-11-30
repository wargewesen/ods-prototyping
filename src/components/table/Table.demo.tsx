import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsTable } from './OdsTable';
import { OdsTableHeadCell } from './OdsTableHeadCell';
import { OdsTableRowCell } from './OdsTableRowCell';

const cap = (s: string) => s.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

function SortableDemo() {
  const [dir, setDir] = useState<'unsorted' | 'sorted-down' | 'sorted-up'>('unsorted');
  const next = () => setDir(dir === 'unsorted' ? 'sorted-down' : dir === 'sorted-down' ? 'sorted-up' : 'unsorted');
  const data = ['Charlie', 'Alpha', 'Bravo'];
  const sorted = dir === 'unsorted' ? data : [...data].sort((a, b) => (dir === 'sorted-up' ? a.localeCompare(b) : b.localeCompare(a)));
  return (
    <div style={{ width: 600 }}>
      <OdsTable
        checkbox={false}
        dropdown={false}
        footer={null}
        columns={[{ key: 'n', label: 'Name', showSortIndicator: true, type: dir, onSort: next }, { key: 'v', label: 'Value', alignment: 'right' }]}
        rows={sorted.map((n, i) => ({ id: n, cells: { n: { label: n }, v: { label: String(i * 10), alignment: 'right' } } }))}
      />
    </div>
  );
}

export default {
  page: 'Table',
  status: 'ready',
  figmaPageId: '2635:84518',
  demos: [
    ...([true, false] as const).flatMap((checkbox) => ([true, false] as const).map((dropdown) => ({
      title: `ODS Table – Checkbox=${checkbox ? 'True' : 'False'}, Dropdown=${dropdown ? 'True' : 'False'}`,
      render: () => <div style={{ width: 1178 }} data-variant={`Checkbox=${checkbox ? 'True' : 'False'}, Dropdown=${dropdown ? 'True' : 'False'}`}><OdsTable checkbox={checkbox} dropdown={dropdown} /></div>,
    }))),
    { title: 'Sortable header (click "Name")', render: () => <SortableDemo /> },
    {
      title: '[Sub] ODS Table Head Cell – Type × Alignment × Show Sort Indicator',
      render: () => (
        <table style={{ borderCollapse: 'collapse' }}>
          <tbody>
            {(['left', 'right'] as const).map((a) => (
              <tr key={a}>
                <OdsTableHeadCell alignment={a} style={{ width: 200 }} />
                {(['unsorted', 'sorted-down', 'sorted-up'] as const).map((t) => (
                  <OdsTableHeadCell key={t} alignment={a} type={t} showSortIndicator style={{ width: 200 }} data-variant={`Type=${cap(t)}, Alignment=${cap(a)}, Show Sort Indicator=True`} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ),
    },
    {
      title: '[Sub] ODS Table Row Cell – Type × Alignment',
      render: () => (
        <table style={{ borderCollapse: 'collapse', width: 900 }}>
          <tbody>
            {(['label', 'slot', 'tags', 'action', 'menu', 'progress', 'link'] as const).map((t) => (
              <tr key={t}>
                {(['left', 'right'] as const).map((a) => (
                  <OdsTableRowCell key={a} type={t} alignment={a} label={t === 'link' ? 'Link' : 'Label'} show2ndTag={t === 'tags' && a === 'left'} data-variant={`Type=${cap(t)}, Alignment=${cap(a)}`}>
                    <span style={{ display: 'block', width: '100%', textAlign: 'center', background: 'var(--ods-colours-shades-neutral-shades-300)' }}>Slot Component</span>
                  </OdsTableRowCell>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ),
    },
  ],
} satisfies OdsDemoPage;
