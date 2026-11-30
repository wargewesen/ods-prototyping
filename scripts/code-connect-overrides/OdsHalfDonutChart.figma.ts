// url=https://www.figma.com/design/hinkwFraRf86GtTjoYkGJc/--ODS-OneID-Web-Components?node-id=96712-2778
// source=src/components/data-viz/donut-chart/OdsHalfDonutChart.tsx
// component=OdsHalfDonutChart
// HAND-WRITTEN override (scripts/code-connect-overrides) – the chart is data-driven:
//   Figma "Sections" = number of `data` items, "Content Slot n" = data[n-1].content.
// not mapped: "Text Slot" – the centre text is the title/description props (Figma-only text slot)
import figma from 'figma'
const instance = figma.selectedInstance

const sections = instance.getEnum('Sections', { '1': 1, '2': 2, '3': 3 })
const showSlots = instance.getBoolean('Show Slices Slot#12253:0')
const showTextSlot = instance.getBoolean('Show Text Slot#12723:0')
const thickness = instance.getEnum('Thickness', { 'Thick': 'thick', 'Thin': 'thin' })
const slot1 = showSlots ? instance.getSlot('Content Slot 1#12251:522') : undefined
const slot2 = showSlots ? instance.getSlot('Content Slot 2#12251:535') : undefined
const slot3 = showSlots ? instance.getSlot('Content Slot 3#12251:548') : undefined
const item = (n: number, slot: ReturnType<typeof instance.getSlot>) => n <= (sections ?? 0) ? figma.code`{ label: "Section ${n}", value: 1${slot ? figma.code`, content: <>${slot}</>` : ''} }, ` : ''

export default {
  example: figma.code`<OdsHalfDonutChart label="Half donut chart" data={[${item(1, slot1)}${item(2, slot2)}${item(3, slot3)}]} thickness="${thickness}"${showTextSlot ? '' : ' showTextSlot={false}'}${showSlots ? '' : ' showSlicesSlot={false}'} />`,
  imports: ['import { OdsHalfDonutChart } from "@ods/components"'],
  id: 'ods-half-donut-chart',
  metadata: { nestable: true },
}
