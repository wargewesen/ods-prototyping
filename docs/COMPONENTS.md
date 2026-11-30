# ODS Web Components – conventions

Source: Figma **--ODS OneID Web Components** (`hinkwFraRf86GtTjoYkGJc`). Every Figma page maps to one folder; each main component set on it becomes one React component.
The reference implementation is `src/components/divider/`. Copy its patterns.

## Hard rules

1. **Use only the existing ODS variables.** Every colour, spacing, size, radius, stroke, typography and elevation value must be a `var(--ods-…)` from `src/tokens/tokens.css`.
   - **Do not add new variables:** no `--anything: …` declarations, and no custom properties set via `style`.
   - **No hardcoded colours.**
   - If Figma has an unbound raw value, use the existing token with the same value. A literal is acceptable only for geometry that has no token; keep those rare.
   - `npm run lint:tokens` enforces this and must pass.
2. Only build **`ODS …`** sets and their **`[Sub] ODS …`** parts. Skip `[Deprecated] …`, `[Figma only] …`, the Documentation Header and anything in `Deprecated*` sections.
3. Only write inside your own page folders. Don't edit shared files (`src/tokens`, `src/Gallery.tsx`, `src/components/demo.ts`, `scripts/`, `docs/`, `package.json`). You may *add* icon SVGs to `src/icons/svg/`.
4. Don't commit; the coordinator commits page by page. Don't run `npm install` or add dependencies.

## Structure and naming

| Figma | Code |
|---|---|
| Page `✅ Button` | folder `src/components/button/` |
| Page `└ ✅ Card - Action 🎁` (in 📁 Cards) | folder `src/components/cards/card-action/` |
| Page `└ ✅ Data Viz - Bar Chart` | folder `src/components/data-viz/bar-chart/` |
| Set `ODS Tag Static` | `OdsTagStatic.tsx` + `OdsTagStatic.css`, export `OdsTagStatic`, `OdsTagStaticProps` |
| Set `[Sub] ODS Text Field Icon Large` | `OdsTextFieldIconLarge.tsx` in the same folder (exported, JSDoc `@sub`) |
| CSS classes | BEM: `ods-tag-static`, `ods-tag-static--basic`, `ods-tag-static__label` |
| Page demo | one `<Page>.demo.tsx` per folder (default export `OdsDemoPage`, see `src/components/demo.ts`) |
| Folder barrel | `index.ts` re-exporting every component and props type |

Folder slug: drop the emoji, status, `└` and `🎁`; kebab-case the rest; for grouped pages, drop the group prefix (`Card - Action` → `card-action`).

### Props are derived mechanically from Figma component properties

This makes any component's API predictable, so you can import another page's component before it exists.

| Figma property | React prop |
|---|---|
| `VARIANT` with options `False\|True` | `boolean`, camelCase name (`Disabled` → `disabled`, `Read Only` → `readOnly`, `Text Wrap` → `textWrap`) |
| any other `VARIANT` | string union of kebab-cased options (`Variant: Primary\|Ghost` → `variant?: 'primary' \| 'ghost'`, `Button Type: Icon Only` → `buttonType: 'icon-only'`) |
| `State` (Standard/Hovered/Pressed/Focused/Visited) | **not a prop**: implement with `:hover`, `:active`, `:focus-visible`, `:visited` |
| `TEXT` | `ReactNode` prop, camelCase (`Label` → `label`, `Header Text` → `headerText`) |
| `BOOLEAN` | `boolean`, camelCase (`Show Left Icon` → `showLeftIcon`, `Left Icon` → `leftIcon`) |
| `INSTANCE_SWAP` that is an icon | `OdsIconName` string (`Button Icon` → `buttonIcon`) |
| `INSTANCE_SWAP` that is content, or `SLOT` | `ReactNode` (`Content Slot` → `contentSlot`; also accept `children`) |

- Defaults = Figma defaults.
- Spread `...rest` onto the root element and merge `className`.
- Use semantic elements: `<button>`, `<a>`, `<input>`, `role`/`aria-*`.
- Components with interaction (accordion, tabs, dialog, switch …) work both controlled and uncontrolled (`expanded` + `defaultExpanded` + `onExpandedChange`, etc.). Add these props beyond the Figma ones only where needed.

### Shared primitives

- `import { OdsIcon } from '../../icons'` (adjust the depth): `<OdsIcon name="happy-person" size="standard|small" type="standard|bold" />`. It is 24/16px, coloured by `currentColor`.
- To add an icon: export the Figma icon instance with `exportAsync({ format: 'SVG_STRING' })`, replace fills/strokes with `currentColor`, and save it as `src/icons/svg/<kebab-name>[-bold][-small].svg`. Reuse an icon if it already exists.
- Other components: `import { OdsButton } from '../button'`. The API follows the derivation table above.

## Reading Figma

1. `scripts/figma/component-spec.js`: paste into `use_figma` with `PAGE_ID`/`SET_ID`. It returns layout, sizing, fills, strokes, radius, effects and text per variant, with bound values printed as the exact `var(--ods-…)` to use. Use `VARIANT_FILTER`/`MAX_VARIANTS` to stay under the 48 KB cap.
2. `get_screenshot` of the component set or variant is the visual reference.
3. Variable naming: Figma `foundation/colours/basic/accent` → `var(--ods-colours-basic-accent)`.

## Verify before you report

- `npm run lint:tokens` → 0 errors.
- `npx tsc --noEmit -p .` → no errors in your files.
- Run Vite on your own port (`npx vite --port <yours> --strictPort`). Then run `node scripts/screenshot.mjs <port> "<Page>" /tmp/<page>.png` and compare with the Figma screenshot. Fix visible differences in spacing, colour, type and radius.
- The demo renders the main variant matrix (at least every `Variant`/`Size`/`Mode` × key booleans) plus Disabled/Loading where they exist.

## Versioning (Button v2)

A new version of a component keeps the **same name and the same props** and lives in a `v2/` subfolder of its page folder (`src/components/button/v2/`). Consumers switch versions by import path only:

```ts
import { OdsButton } from '@ods/components';    // v1 (src/components/index.ts)
import { OdsButton } from '@ods/components/v2'; // v2 (src/components/v2.ts)
```

- `src/components/v2.ts` is `export * from './index'` plus an explicit re-export of every component that has a v2 (`export { OdsButton, type OdsButtonProps } from './button/v2'`). The explicit export shadows the star export, so everything else in the library is still available from `/v2`.
- Both aliases are registered in `tsconfig.json` (`compilerOptions.paths`) and `vite.config.ts` (`resolve.alias`, exact-match regexes so `@ods/components` doesn't swallow `@ods/components/v2`).
- v2 reuses v1: `button/v2/OdsButton.tsx` renders v1's `OdsButton` with the modifier class `ods-button--v2`, and `button/v2/OdsButton.css` only overrides the corner radius (`--ods-radius-full` → `--ods-radius-zero`, background and focus ring). v1's code, CSS and Code Connect template are unchanged.
- The gallery page is **Button v2** (`button/v2/ButtonV2.demo.tsx`); it includes a v1-vs-v2 comparison row.
- **Code Connect:** there is no v2 template yet, because the Figma v2 component doesn't exist and a template without a valid Figma URL breaks `npm run code-connect`. Once there is a Figma v2 (a separate component, or a `Version=v2` variant), add `button/v2/OdsButton.figma.ts` that points `figma.connect(...)` at that node's URL and imports from the v2 entry point (`import { OdsButton } from "@ods/components/v2"`). Its props mapping can be copied from v1's `OdsButton.figma.ts`. If v2 is a variant of the same set, scope each template with `variant: { Version: 'v1' | 'v2' }` so each Figma variant gets the correct import.
