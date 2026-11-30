// url=https://www.figma.com/design/hinkwFraRf86GtTjoYkGJc/--ODS-OneID-Web-Components?node-id=83685-1019
// source=src/components/data-viz/line-chart/OdsLineChart.tsx
// component=OdsLineChart
// HAND-WRITTEN override (scripts/code-connect-overrides) – the chart is data-driven:
//   "Show Graph 1/2" toggle the two example series, "Selected" = a selected data point (defaultSelectedIndex).
import figma from 'figma'
const instance = figma.selectedInstance

const showGraph1 = instance.getBoolean('Show Graph 1#7414:51')
const showGraph2 = instance.getBoolean('Show Graph 2#7414:54')
const selected = instance.getEnum('Selected', { 'False': false, 'True': true })

export default {
  example: figma.code`<OdsLineChart
  label="Line chart"
  labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']}
  series={[
    { label: 'Graph 1', values: [12, 18, 15, 24, 21, 30] },
    { label: 'Graph 2', values: [8, 10, 14, 12, 18, 16] },
  ]}${showGraph1 ? '' : ' showGraph1={false}'}${showGraph2 ? ' showGraph2' : ''}${selected ? ' defaultSelectedIndex={3}' : ''}
/>`,
  imports: ['import { OdsLineChart } from "@ods/components"'],
  id: 'ods-line-chart',
  metadata: { nestable: true },
}
