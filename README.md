# ODS Prototyping

Prototyping playground and demo design system for **ODS OneID**. The first layer is in: **all 8,764 Figma variables**, generated 1:1 from the
[ODS OneID Foundation](https://www.figma.com/design/eNkwoFzUqkz5Rphy5jSIlW/---ODS-OneID-Foundation) file and verified against the live file.

```bash
npm install
npm run dev        # token explorer with live mode switching
npm run verify     # quality loop: Figma ⇄ JSON ⇄ CSS ⇄ TS ⇄ browser  → reports/parity-report.md
```

## What's in here

| Path | What it is |
|---|---|
| `tokens/figma-variables.json` | **Source of truth.** Every collection, mode, variable, scope and alias, exported from Figma |
| `src/tokens/tokens.css` | Generated CSS custom properties for all 8,764 variables, with mode switching |
| `src/tokens/tokens.ts` | Generated typed map of the 396 public tokens (`foundation`, `layout`), the mode definitions and a `modeAttrs()` helper |
| `scripts/` | Build, verify and Figma sync tooling (see below) |
| `src/App.tsx` | Token explorer (colours, type, spacing, radius, elevation, layout) |
| `reports/` | Output of the last `npm run verify` |

### Collections

| Collection | Vars | Modes | Role |
|---|---:|---|---|
| `foundation` | 382 | – | **Public API**: colours, spacing, sizing, radius, typography, elevation, grid |
| `layout` | 14 | – | Public: column widths |
| `.scheme` | 181 | neutral · inverted · white · black · magenta · secondary | colour scheme |
| `.mode` | 724 | light · dark | light / dark |
| `.section` | 1086 | normal · subtle | section background |
| `.card` | 2172 | not-a-card · neutral-card · magenta-card · secondary-card · secondary-card-subtle | card surfaces |
| `_restricted` | 1332 | unrestricted · to-neutral · to-neutral-and-magenta · to-neutral-and-secondary | palette restrictions |
| `.secondary` | 724 | 15 secondary palettes (aperitif … orchid) | secondary colour |
| `.breakpoint` | 192 | S Mobile · M Tablet · L Laptop · XL Desktop · XXL Large Desktop | responsive values |
| `.core`, `.black`, `.white`, `.magenta-light`, `.magenta-dark` | 509 + 4×362 | – | primitives and colour sets |

Alias chain: `foundation → .scheme → .mode → .section → .card → _restricted → colour sets → .core`.

## Using the tokens

```css
.button {
  background: var(--ods-colours-basic-accent);
  color: var(--ods-colours-basic-text-on-accent);
  padding: var(--ods-spacing-component-2) var(--ods-spacing-component-4);
  border-radius: var(--ods-radius-small);
}
```

```tsx
import { tokens, modeAttrs } from './tokens/tokens';

<div style={{ background: tokens['colours/basic/background'] }} />

// Modes work like Figma: set them on any element, nest and override freely.
<main {...modeAttrs({ mode: 'dark' })}>
  <section {...modeAttrs({ card: 'magenta-card' })}>…</section>
</main>
```

Mode attributes are `data-ods-scheme`, `data-ods-mode`, `data-ods-section`, `data-ods-card`, `data-ods-restricted`, `data-ods-secondary`, `data-ods-breakpoint`.
The values are the mode names in kebab case.

Naming: `--ods-` plus the Figma variable path, with `/` turned into `-` and lowercased (`colours/basic/background` → `--ods-colours-basic-background`).
FLOATs get `px`, except font weights (unitless) and `.core/line-heights/*` (`%`). Numbers are written exactly as Figma stores them (float32, shortest form, e.g. `22.87`).

### How nested modes work in CSS

Aliases normally resolve once, at the element that declares them, so a plain `:root { --a: var(--b) }` wouldn't follow a mode switch further down the tree.
Instead, every non-default mode has an inherited "space toggle" (`--ods--<collection>-<mode>`).
Every mode-dependent variable is declared on `:root` **and** on every `[data-ods-*]` element:

```css
--ods-scheme-basic-background__inverted: var(--ods--scheme-inverted) var(--ods-mode-inverted-basic-background);
--ods-scheme-basic-background: var(--ods-scheme-basic-background__inverted, var(…, <neutral value>));
```

This means aliases re-resolve wherever a mode changes, which gives the same result as Figma's per-collection modes.
Check D of the quality loop confirms it in Chrome.
The CSS is large (≈5.6 MB raw, ≈240 KB gzipped), which is fine for prototyping.

## Quality loop (`npm run verify`)

| Check | Proves |
|---|---|
| **A** Live Figma fingerprint ⇄ `figma-variables.json` | The exported JSON is identical to the Figma file. `scripts/figma/fingerprint.js` runs in Figma and hashes a canonical form of every variable in blocks of 200. Its code is independent of the export path. |
| **B** `figma-variables.json` ⇄ `tokens.css` | The CSS is parsed back and every variable × mode is checked: alias target or raw value, units, mode selectors and toggles. Nothing is missing and nothing is extra. |
| **C** `figma-variables.json` ⇄ `tokens.ts` | All public tokens, the full key map and every mode collection are present. |
| **D** Chrome ⇄ Figma semantics | Headless Chrome computes all 8,764 variables in 70 scenarios: default, every single mode, and seeded random nested trees with overrides. The results are compared with a resolver that implements Figma's mode resolution. |

`npm run verify:dist` repeats D against the minified production CSS.
Each check was mutation-tested: corrupted values, aliases, toggles and selectors are all caught.

## Re-syncing from Figma

No Figma REST token is needed. The sync uses the Figma MCP `use_figma` tool, which returns at most 48 KB per call.

1. Run `scripts/figma/export-variables.js` in the file via `use_figma`, once per chunk (`CHUNK = 0 … chunks-1`). Save each result to `.figma-snapshot/chunks/<n>.json`.
2. Run `npm run tokens:assemble && npm run tokens:normalize && npm run tokens`.
3. Run `scripts/figma/fingerprint.js` via `use_figma`. Save the result to `.figma-snapshot/figma-fingerprint.json`.
4. Run `npm run verify`.

## Next

Components and prototypes, built on `foundation` tokens only.
