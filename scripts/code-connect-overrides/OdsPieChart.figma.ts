// url=https://www.figma.com/design/hinkwFraRf86GtTjoYkGJc/--ODS-OneID-Web-Components?node-id=96712-2855
// source=src/components/data-viz/donut-chart/OdsPieChart.tsx
// component=OdsPieChart
// HAND-WRITTEN override (scripts/code-connect-overrides) – the chart is data-driven:
//   Figma "Sections" = number of `data` items, "Content Slot n" = data[n-1].content.
import figma from 'figma'
const instance = figma.selectedInstance

const sections = instance.getEnum('Sections', { '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7 })
const showSlots = instance.getBoolean('Show Slices Slots#12414:0')
const slot1 = showSlots ? instance.getSlot('Content Slot 1#12413:0') : undefined
const slot2 = showSlots ? instance.getSlot('Content Slot 2#12413:8') : undefined
const slot3 = showSlots ? instance.getSlot('Content Slot 3#12413:16') : undefined
const slot4 = showSlots ? instance.getSlot('Content Slot 4#12413:24') : undefined
const slot5 = showSlots ? instance.getSlot('Content Slot 5#12413:32') : undefined
const slot6 = showSlots ? instance.getSlot('Content Slot 6#12413:40') : undefined
const slot7 = showSlots ? instance.getSlot('Content Slot 7#12413:48') : undefined
const item = (n: number, slot: ReturnType<typeof instance.getSlot>) => n <= (sections ?? 0) ? figma.code`{ label: "Section ${n}", value: 1${slot ? figma.code`, content: <>${slot}</>` : ''} }, ` : ''

export default {
  example: figma.code`<OdsPieChart label="Pie chart" data={[${item(1, slot1)}${item(2, slot2)}${item(3, slot3)}${item(4, slot4)}${item(5, slot5)}${item(6, slot6)}${item(7, slot7)}]}${showSlots ? '' : ' showSlicesSlots={false}'} />`,
  imports: ['import { OdsPieChart } from "@ods/components"'],
  id: 'ods-pie-chart',
  metadata: { nestable: true },
}
