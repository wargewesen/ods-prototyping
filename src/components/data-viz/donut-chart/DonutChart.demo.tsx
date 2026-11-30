import type { OdsDemoPage } from '../../demo';
import { OdsIcon } from '../../../icons';
import { OdsDonutChart, OdsHalfDonutChart, OdsPieChart, type OdsSliceDatum } from '.';

const names = ['Fridge', 'Oven', 'Water', 'Light', 'TV', 'Laundry', 'Other'];
const make = (n: number): OdsSliceDatum[] => names.slice(0, n).map((label) => ({ label, value: 1, content: <OdsIcon name="happy-person" /> }));
const grid = { display: 'flex', flexWrap: 'wrap', gap: 32 } as const;

export default {
  page: 'Donut Chart',
  group: 'Data Viz',
  status: 'ready',
  figmaPageId: '96712:2258',
  demos: [
    {
      title: 'ODS Donut Chart – Thickness=Thick × Sections 1–7',
      render: () => <div style={grid}>{[1, 2, 3, 4, 5, 6, 7].map((n) => <OdsDonutChart key={n} size={220} label="Energy use" data={make(n)} data-variant={`Thickness=Thick, Sections=${n}`} />)}</div>,
    },
    {
      title: 'ODS Donut Chart – Thickness=Thin × Sections 1–7',
      render: () => <div style={grid}>{[1, 2, 3, 4, 5, 6, 7].map((n) => <OdsDonutChart key={n} size={220} thickness="thin" label="Energy use" data={make(n)} data-variant={`Thickness=Thin, Sections=${n}`} />)}</div>,
    },
    {
      title: 'ODS Donut Chart – data-driven values, without slots / without text',
      render: () => (
        <div style={grid}>
          <OdsDonutChart label="Energy use" title="412 kWh" description="This month" data={[{ label: 'Heating', value: 52 }, { label: 'Cooking', value: 18 }, { label: 'Light', value: 12 }, { label: 'Other', value: 30 }]} />
          <OdsDonutChart label="Energy use" showTextSlot={false} data={make(4)} />
          <OdsDonutChart label="Energy use" showSlicesSlots={false} showSmallDescription={false} data={make(3)} />
        </div>
      ),
    },
    {
      title: 'ODS Half Donut Chart – Thickness × Sections 1–3',
      render: () => (['thick', 'thin'] as const).map((t) => (
        <div key={t} style={grid}>{[1, 2, 3].map((n) => <OdsHalfDonutChart key={n} thickness={t} label="Budget" data={make(n)} data-variant={`Thickness=${t}, Sections=${n}`} />)}</div>
      )),
    },
    {
      title: 'ODS Pie Chart – Sections 1–7',
      render: () => <div style={grid}>{[1, 2, 3, 4, 5, 6, 7].map((n) => <OdsPieChart key={n} size={220} label="Energy use" data={make(n)} data-variant={`Sections=${n}`} />)}</div>,
    },
  ],
} satisfies OdsDemoPage;
