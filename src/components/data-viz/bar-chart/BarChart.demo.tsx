import type { OdsDemoPage } from '../../demo';
import { OdsBarItemVertical, OdsBarItemHorizontal, OdsBarChart } from '.';

const shapes = ['squared', 'pilled'] as const;
const combos = [
  { selected: false, recessive: true, name: 'Selected=False, Recessive=True' },
  { selected: false, recessive: false, name: 'Selected=False, Recessive=False' },
  { selected: true, recessive: false, name: 'Selected=True, Recessive=False' },
];
const row = { display: 'flex', gap: 24, alignItems: 'flex-end', paddingTop: 40 } as const;
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
const usage = [42, 55, 38, 71, 64, 23, 49].map((value, i) => ({ label: months[i], value }));

export default {
  page: 'Bar Chart',
  group: 'Data Viz',
  status: 'ready',
  figmaPageId: '83687:2224',
  demos: [
    {
      title: 'ODS Bar Item Vertical – Shape × Selected × Recessive (hover / press / focus the bars)',
      render: () => shapes.map((shape) => (
        <div key={shape} style={row}>
          {combos.map((c) => (
            <div key={c.name} style={{ width: 48, height: 130 }} data-variant={`Shape=${shape}, ${c.name}`}>
              <OdsBarItemVertical shape={shape} selected={c.selected} recessive={c.recessive} tooltip="Tooltip label" onClick={() => {}} aria-label={c.name} />
            </div>
          ))}
        </div>
      )),
    },
    {
      title: 'ODS Bar Item Horizontal – Shape × Selected × Recessive',
      render: () => shapes.map((shape) => (
        <div key={shape} style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 260 }}>
          {combos.map((c) => (
            <div key={c.name} style={{ width: 131, height: 48 }} data-variant={`Shape=${shape}, ${c.name}`}>
              <OdsBarItemHorizontal shape={shape} selected={c.selected} recessive={c.recessive} tooltip="Tooltip label" onClick={() => {}} aria-label={c.name} />
            </div>
          ))}
        </div>
      )),
    },
    {
      title: 'OdsBarChart – vertical, data-driven (click a bar to select)',
      render: () => (
        <div style={{ width: 520, height: 340 }}>
          <OdsBarChart label="Monthly data usage in GB" data={usage} defaultSelectedIndex={3} formatValue={(v) => `${v} GB`} />
        </div>
      ),
    },
    {
      title: 'OdsBarChart – vertical, pilled, recessive',
      render: () => (
        <div style={{ width: 520, height: 300 }}>
          <OdsBarChart label="Monthly data usage in GB" data={usage} shape="pilled" recessive defaultSelectedIndex={1} />
        </div>
      ),
    },
    {
      title: 'OdsBarChart – horizontal',
      render: () => (
        <div style={{ width: 520, height: 320 }}>
          <OdsBarChart label="Data usage per device" orientation="horizontal" defaultSelectedIndex={0} formatValue={(v) => `${v} GB`}
            data={[{ label: 'Phone', value: 34 }, { label: 'Tablet', value: 18 }, { label: 'Laptop', value: 52 }, { label: 'TV', value: 27 }]} />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
