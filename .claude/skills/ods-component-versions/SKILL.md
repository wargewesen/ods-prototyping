---
name: ods-component-versions
description: Pick the right ODS component version (v1 or v2) when building UI with the Figma MCP. Use whenever the user names a product or design-system version ("v2", "version 2", "the v2 checkout", "use button v1") while writing code onto the Figma canvas (use_figma, generate_figma_design, code layers), generating code from a Figma design (get_design_context, get_code_connect_map), or building flows in this repo. Also use when asked which version of a component (e.g. the ODS Button) to use.
---

# ODS component versions

This repo ships several versions of the ODS library. **Every version decision comes from one manifest: `src/components/versions.json`.** Read it first; never hardcode versions.

| | v1 (default) | v2 |
|---|---|---|
| Import | `@ods/components` | `@ods/components/v2` |
| Code Connect label | `React` | `React v2` |
| Differs | – | only the components under `versions.v2.overrides` (today: `OdsButton`, corner radius `radius/full` → `radius/zero`) |

v2 re-exports all of v1, so in v2 code **every** component is imported from `@ods/components/v2`. The overridden ones resolve to their v2 implementation.

## 1. Determine the version
- The user names it: "v2", "version 2", "product v2", "the new button" → `v2`; "v1", "current", "legacy" → `v1`.
- The user names a product version that isn't a key in `versions.json`: ask once which ODS version it maps to. Don't guess.
- No version mentioned: use `versions.json` → `default`, and say so in one line ("Using ODS v1 (default)").
- State the chosen version before you build.

## 2. Writing code (Figma → code, flows, prototypes)
1. Import from the version's `import` path: `import { OdsButton, OdsCardBasic } from '@ods/components/v2'`. Don't mix `@ods/components` and `@ods/components/v2` in one screen.
2. When you read Code Connect from Figma, ask for the version's label:
   - `get_code_connect_map({ fileKey, nodeId, codeConnectLabel: 'React v2' })` returns the v2 snippet and import.
   - Components without a v2 override have no `React v2` mapping. For those, fall back to `codeConnectLabel: 'React'`, but keep the v2 import path, because v2 re-exports them.
3. Props are identical across versions (same Figma properties, same React API). Only the visual change listed under `overrides.<Component>.change` differs.

## 3. Building on the Figma canvas (code → Figma, use_figma)
Load the `figma:figma-use` skill first (mandatory before `use_figma`).

1. Insert the **ODS library component** (Web Components file `hinkwFraRf86GtTjoYkGJc`). The component keys are in `figma/inventory.json`; ODS Button is `06215826a0786293db77ae82b31b595c92d7ab0e`.
2. **v1**: use the instance as is.
3. **v2**: no separate v2 component is published in Figma yet. Apply the override from `versions.v2.overrides.<Component>.figmaInstanceOverride` to every instance. For the Button, bind the corner radius of its `Button BG` layer to the foundation variable `radius/zero`. Then rename the instance to `<name> (v2)` so the version is visible in the layers panel. Script: `place-versioned-component.js` in this folder. Paste it into `use_figma` and set `VERSION`, `PARENT_ID`, `COMPONENT_KEY` and `VARIANT`.
4. Verify by reading back the instance: `cornerRadius` of `Button BG` should be bound to `radius/zero` for v2 and `radius/full` for v1. Then run `get_code_connect_map` with the version's label on the new instance and check that the snippet imports from the version's path.

## 4. Adding or changing a version
- Add the component to `versions.<ver>.overrides` in `src/components/versions.json` (`figmaNodeId`, `source`, `change`, `figmaInstanceOverride`).
- Build it in `src/components/<page>/<ver>/`, reusing the v1 implementation (see `src/components/button/v2/`), and export it from `src/components/<ver>.ts`.
- Run `npm run code-connect`. The generator derives the `<ver>` template from v1's, and the validator type-checks it against `@ods/components/<ver>`.
- Publish: `FIGMA_ACCESS_TOKEN=… npx figma connect publish --config figma.config.<ver>.json`. The token needs File content: Read and Code Connect: Write.
