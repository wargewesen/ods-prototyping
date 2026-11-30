import type { OdsDemoPage } from '../../demo';
import { OdsLineChart } from '.';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const up = [14, 13, 35, 23, 26, 63, 47, 48, 60, 67, 59, 72];
const down = [70, 66, 58, 61, 44, 40, 47, 30, 34, 22, 25, 12];
const box = { width: 764 } as const;

export default {
  page: 'Line Chart',
  group: 'Data Viz',
  status: 'ready',
  figmaPageId: '83685:141',
  demos: [
    {
      title: 'Selected=False (hover a point, or Tab + arrow keys for focus)',
      render: () => <div style={box} data-variant="Selected=False, State=Default"><OdsLineChart label="Data usage per month" series={[{ label: 'Usage', values: up }]} labels={months} formatValue={(v) => `${v} GB`} /></div>,
    },
    {
      title: 'Selected=True (click a point to toggle)',
      render: () => <div style={box} data-variant="Selected=True, State=Default"><OdsLineChart label="Data usage per month" series={[{ label: 'Usage', values: up }]} labels={months} defaultSelectedIndex={5} formatValue={(v) => `${v} GB`} /></div>,
    },
    {
      title: 'Show Graph 1 + Show Graph 2, dashed + outline points, x labels',
      render: () => (
        <div style={box}>
          <OdsLineChart label="Upload vs download" showGraph2 showLabels labels={months} defaultSelectedIndex={8} height={320}
            series={[{ label: 'Download', values: up }, { label: 'Upload', values: down, dashed: true, pointType: 'outline' }]} />
        </div>
      ),
    },
    {
      title: 'Series colours from the secondary palette',
      render: () => (
        <div style={box}>
          <OdsLineChart label="Two households" showGraph2 showLabels labels={months} height={300}
            series={[{ label: 'Home', values: up, colour: 'lagoon' }, { label: 'Office', values: down, colour: 'basketball' }]} />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
