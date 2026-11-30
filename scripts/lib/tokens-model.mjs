// Shared model helpers for the ODS token pipeline.
// Source of truth: tokens/figma-variables.json (exported 1:1 from Figma).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const loadVariables = () =>
  JSON.parse(fs.readFileSync(path.join(ROOT, 'tokens/figma-variables.json'), 'utf8'));

/** "spacing/component/0" -> "spacing-component-0" (keeps "-" so "shadows/-1" -> "shadows--1"). */
export const slug = (s) => s.trim().toLowerCase().replace(/[\s/,]+/g, '-').replace(/[^a-z0-9-]/g, '');

/** ".scheme" -> "scheme", "_restricted" -> "restricted" */
export const collectionSlug = (name) => slug(name.replace(/^[._]+/, ''));

export const PREFIX = 'ods';
export const cssVar = (name) => `--${PREFIX}-${slug(name)}`;
export const modeAttr = (collection) => `data-${PREFIX}-${collectionSlug(collection)}`;
// Token slugs always start with [a-z0-9], so the "--ods--" prefix can never collide with a token.
export const toggleVar = (collection, mode) => `--${PREFIX}--${collectionSlug(collection)}-${slug(mode)}`;
export const helperVar = (name, mode) => `${cssVar(name)}__${slug(mode)}`;

/** CSS unit for a raw FLOAT, decided by the variable's own name. */
export function floatUnit(varName) {
  if (/font-?weights?/i.test(varName)) return '';
  if (/^line-heights\//.test(varName)) return '%';
  return 'px';
}

/**
 * Figma stores numbers as float32 (22.87 comes back as 22.8700008392334).
 * Emit the shortest decimal that maps to the *identical* float32 – i.e. the
 * value shown in Figma's UI. Lossless: Math.fround(f32Short(x)) === Math.fround(x).
 */
export function f32Short(x) {
  const t = Math.fround(x);
  for (let p = 1; p <= 17; p++) { const s = Number(x.toPrecision(p)); if (Math.fround(s) === t) return s; }
  return x;
}
export const sameF32 = (a, b) => Math.fround(a) === Math.fround(b);

/** Raw Figma value -> CSS literal. */
export function cssLiteral(v, type, varName) {
  if (type === 'COLOR') return v; // already #rrggbb / #rrggbbaa
  if (type === 'FLOAT') { const u = floatUnit(varName); return `${f32Short(v)}${u}`; }
  if (type === 'STRING') return JSON.stringify(v);
  if (type === 'BOOLEAN') return v ? '1' : '0';
  throw new Error(`unknown type ${type}`);
}

/** Build lookup structures over the canonical model. */
export function indexModel(model) {
  const byKey = new Map(); // "collection/name" -> {collection, variable}
  for (const c of model.collections) for (const v of c.variables) byKey.set(`${c.name}/${v.name}`, { collection: c, variable: v });
  return { byKey, collections: model.collections };
}

/**
 * Figma resolution semantics: a variable in collection C takes the value of the
 * mode selected for C (or C's default mode); aliases resolve with the same
 * per-collection mode selection.
 */
export function makeResolver(model) {
  const { byKey } = indexModel(model);
  const resolve = (key, selection = {}, depth = 0) => {
    if (depth > 64) throw new Error(`alias cycle at ${key}`);
    const e = byKey.get(key); if (!e) throw new Error(`unknown variable ${key}`);
    const mode = selection[e.collection.name] ?? e.collection.defaultMode;
    const val = e.variable.values[mode];
    if (val && typeof val === 'object' && 'alias' in val) return resolve(val.alias, selection, depth + 1);
    return { value: val, type: e.variable.type, source: key };
  };
  return { resolve, byKey };
}
