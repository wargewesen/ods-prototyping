# Flows

Clickable prototypes built **only from ODS components** (`@ods/components`). They render full-bleed, so they can be used as Figma code layers.

## Rules
1. **Each flow has its own folder**: `src/flows/<flow-slug>/`. Nothing outside that folder belongs to the flow.
2. **Compose, don't create.** Use existing ODS components (`import { … } from '@ods/components'`). Don't build new UI that the library already has.
   - When the design has something with no ODS component (a page layout, a non-ODS asset such as a store badge or QR code), keep it flow-local and minimal: layout wrappers, images, data.
3. **Tokens only.** Styling is limited to layout (grid, flex, gaps, widths) using existing `--ods-*` variables. `npm run lint:tokens` covers `src/flows`.
4. **Responsive.** Every Figma breakpoint frame (S 360, M 768, L 1040, XL 1440, XXL 1680) is one responsive screen. Use CSS media/container queries; don't build separate components per size. Set `data-ods-breakpoint` from the viewport, so breakpoint tokens resolve.
5. **Interactive states are real.** Sheets, dialogs, error cases and other branches are reachable by clicking through the flow. They aren't static copies.
6. **Data is separate.** Copy lives in `data.ts`; components stay presentational.

## Structure
```
src/flows/<flow-slug>/
  index.ts           default export: OdsFlow (slug, name, figma url, screens)
  <Screen>.tsx       one file per screen/step
  <Screen>.css       layout only, tokens only
  data.ts            content of the flow
  assets/            images exported from Figma (if any)
```

## Run
`npm run dev` → `?view=flows&flow=<slug>`. Add `&screen=<id>` to open a specific screen. Add `&chrome=0` to hide the flow toolbar (clean full-bleed output for Figma code layers).
