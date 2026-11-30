# ODS token parity report

Generated 2026-11-30T12:41:52.181Z by `npm run verify`.

| | Check | Result | Coverage |
|---|---|---|---|
| A | Live Figma fingerprint ⇄ `tokens/figma-variables.json` | ✅ | 8764 variables, 14 collections, per-200-variable FNV hashes |
| B | `figma-variables.json` ⇄ `src/tokens/tokens.css` (parsed back) | ✅ | 8764 CSS variables, 35067 variable×mode values (alias target or raw value) |
| C | `figma-variables.json` ⇄ `src/tokens/tokens.ts` | ✅ | 396 public tokens, 8764-entry key map, all mode collections |
| D | Chrome computed CSS ⇄ Figma mode resolution | ✅ | 70 mode scenarios (incl. nested overrides) × 8764 variables = 613480 values, 0 mismatches |


