// url=https://www.figma.com/design/hinkwFraRf86GtTjoYkGJc/--ODS-OneID-Web-Components?node-id=96712-2463
// source=src/components/data-viz/donut-chart/OdsDonutChart.tsx
// component=OdsDonutChart
// HAND-WRITTEN override (scripts/code-connect-overrides) – the chart is data-driven:
//   Figma "Sections" = number of `data` items, "Content Slot n" = data[n-1].content.
// not mapped: "Text Slot " – the centre text is the title/description props (Figma-only text slot)
import figma from 'figma'
const instance = figma.selectedInstance

const sections = instance.getEnum('Sections', { '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7 })
const showSlots = instance.getBoolean('Show Slices Slots#327:0')
const showTextSlot = instance.getBoolean('Show Text Slot#12168:0')
const thickness = instance.getEnum('Thickness', { 'Thick': 'thick', 'Thin': 'thin' })
const slot1 = showSlots ? instance.getSlot('Content Slot 1#12251:319') : undefined
const slot2 = showSlots ? instance.getSlot('Content Slot 2#12251:348') : undefined
const slot3 = showSlots ? instance.getSlot('Content Slot 3#12251:377') : undefined
const slot4 = showSlots ? instance.getSlot('Content Slot 4#12251:406') : undefined
const slot5 = showSlots ? instance.getSlot('Content Slot 5#12251:435') : undefined
const slot6 = showSlots ? instance.getSlot('Content Slot 6#12251:464') : undefined
const slot7 = showSlots ? instance.getSlot('Content Slot 7#12251:493') : undefined
const item = (n: number, slot: ReturnType<typeof instance.getSlot>) => n <= (sections ?? 0) ? figma.code`{ label: "Section ${n}", value: 1${slot ? figma.code`, content: <>${slot}</>` : ''} }, ` : ''

export default {
  example: figma.code`<OdsDonutChart label="Donut chart" data={[${item(1, slot1)}${item(2, slot2)}${item(3, slot3)}${item(4, slot4)}${item(5, slot5)}${item(6, slot6)}${item(7, slot7)}]} thickness="${thickness}"${showTextSlot ? '' : ' showTextSlot={false}'}${showSlots ? '' : ' showSlicesSlots={false}'} />`,
  imports: ['import { OdsDonutChart } from "@ods/components"'],
  id: 'ods-donut-chart',
  metadata: { nestable: true },
}
