// Run inside Figma via `use_figma` (read-only). Set PAGE_ID + SET_ID (component set or component).
// Optional VARIANT_FILTER (substring of variant name) and MAX_VARIANTS to stay under the 48 KB return cap.
// Returns, per variant, a compact node tree where every value that is bound to a
// foundation variable is printed as the CSS token it maps to (var(--ods-…)),
// and unbound raw values are printed as-is (prefixed "RAW:") so you can map them.
const PAGE_ID = '__PAGE_ID__', SET_ID = '__SET_ID__', VARIANT_FILTER = '', MAX_VARIANTS = 6, MAX_DEPTH = 6;
const page = await figma.getNodeByIdAsync(PAGE_ID); await figma.setCurrentPageAsync(page);
const root = await figma.getNodeByIdAsync(SET_ID);
const slug = (s) => s.trim().toLowerCase().replace(/[\s/,]+/g, '-').replace(/[^a-z0-9-]/g, '');
const varCache = new Map();
const tok = async (alias) => {
  if (!alias || !alias.id) return null;
  if (!varCache.has(alias.id)) { const v = await figma.variables.getVariableByIdAsync(alias.id); varCache.set(alias.id, v ? `var(--ods-${slug(v.name)})` : `UNKNOWN_VAR(${alias.id})`); }
  return varCache.get(alias.id);
};
const hex = (c, o = 1) => '#' + [c.r, c.g, c.b].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('') + (o < 1 ? Math.round(o * 255).toString(16).padStart(2, '0') : '');
const val = async (node, key) => { const b = node.boundVariables?.[key]; const t = await tok(Array.isArray(b) ? b[0] : b); if (t) return t; const v = node[key]; return typeof v === 'number' ? (v ? `RAW:${+v.toFixed(2)}` : 0) : v; };
const paints = async (arr) => { if (!Array.isArray(arr)) return undefined; const out = []; for (const p of arr) { if (p.visible === false) continue; if (p.type === 'SOLID') out.push((await tok(p.boundVariables?.color)) || `RAW:${hex(p.color, p.opacity ?? 1)}`); else out.push(p.type); } return out.length ? out : undefined; };
async function walk(n, d) {
  const o = { n: n.name, t: n.type };
  if (n.visible === false) o.hidden = true;
  if (n.type === 'INSTANCE') { const m = await n.getMainComponentAsync(); o.of = m ? (m.parent?.type === 'COMPONENT_SET' ? `${m.parent.name} / ${m.name}` : m.name) : '?'; if (m?.remote) o.remote = true; }
  o.size = [Math.round(n.width), Math.round(n.height)];
  for (const k of ['width', 'height', 'minWidth', 'maxWidth', 'minHeight']) if (n.boundVariables?.[k]) o[k] = await tok(n.boundVariables[k]);
  if ('layoutMode' in n && n.layoutMode !== 'NONE') {
    o.layout = { dir: n.layoutMode, gap: await val(n, 'itemSpacing'), pad: [await val(n, 'paddingTop'), await val(n, 'paddingRight'), await val(n, 'paddingBottom'), await val(n, 'paddingLeft')], align: [n.primaryAxisAlignItems, n.counterAxisAlignItems], sizing: [n.layoutSizingHorizontal, n.layoutSizingVertical], wrap: n.layoutWrap === 'WRAP' || undefined };
  } else if ('layoutSizingHorizontal' in n) o.sizing = [n.layoutSizingHorizontal, n.layoutSizingVertical];
  const fills = await paints(n.fills); if (fills) o.fill = fills;
  const strokes = await paints(n.strokes); if (strokes) { o.stroke = strokes; o.strokeW = await val(n, 'strokeWeight') ?? n.strokeWeight; if (n.strokeAlign !== 'INSIDE') o.strokeAlign = n.strokeAlign; if (n.dashPattern?.length) o.dash = n.dashPattern; }
  if ('cornerRadius' in n) { const r = n.cornerRadius === figma.mixed ? [await val(n, 'topLeftRadius'), await val(n, 'topRightRadius'), await val(n, 'bottomRightRadius'), await val(n, 'bottomLeftRadius')] : await val(n, 'topLeftRadius') || await val(n, 'cornerRadius'); if (r) o.radius = r; }
  if (n.opacity !== undefined && n.opacity < 1) o.opacity = n.opacity;
  if (n.effects?.length) o.effects = await Promise.all(n.effects.filter((e) => e.visible).map(async (e) => ({ type: e.type, color: (await tok(e.boundVariables?.color)) || (e.color && `RAW:${hex(e.color, e.color.a)}`), x: await tok(e.boundVariables?.offsetX) || e.offset?.x, y: await tok(e.boundVariables?.offsetY) || e.offset?.y, blur: await tok(e.boundVariables?.radius) || e.radius, spread: await tok(e.boundVariables?.spread) || e.spread })));
  if (n.type === 'TEXT') {
    o.text = n.characters.slice(0, 60);
    const b = n.boundVariables || {};
    o.font = { family: await tok(b.fontFamily) || `RAW:${n.fontName?.family}`, size: await tok(b.fontSize) || `RAW:${n.fontSize}`, weight: await tok(b.fontWeight) || `RAW:${n.fontWeight}`, lh: await tok(b.lineHeight) || `RAW:${JSON.stringify(n.lineHeight)}`, ls: await tok(b.letterSpacing) || undefined, style: n.textStyleId && typeof n.textStyleId === 'string' ? (await figma.getStyleByIdAsync(n.textStyleId))?.name : undefined, align: n.textAlignHorizontal, case: n.textCase !== 'ORIGINAL' ? n.textCase : undefined, deco: n.textDecoration !== 'NONE' ? n.textDecoration : undefined };
  }
  if (n.componentPropertyReferences) o.props = n.componentPropertyReferences;
  if ('children' in n && d < MAX_DEPTH && n.type !== 'INSTANCE') o.c = []; // instances: show only their own box
  if (o.c) for (const ch of n.children) o.c.push(await walk(ch, d + 1));
  if (n.type === 'INSTANCE' && d < 2 && 'children' in n) { o.c = []; for (const ch of n.children) o.c.push(await walk(ch, MAX_DEPTH - 1)); }
  return o;
}
const variants = root.type === 'COMPONENT_SET' ? root.children : [root];
const picked = variants.filter((v) => !VARIANT_FILTER || v.name.includes(VARIANT_FILTER)).slice(0, MAX_VARIANTS);
const out = { set: root.name, description: root.description || undefined, totalVariants: variants.length, props: root.type === 'COMPONENT_SET' || root.parent?.type !== 'COMPONENT_SET' ? Object.fromEntries(Object.entries(root.componentPropertyDefinitions).map(([k, d]) => [k.replace(/#.*/, ''), d.variantOptions ? d.variantOptions.join('|') : `${d.type}=${d.type === 'INSTANCE_SWAP' ? '' : d.defaultValue}`])) : undefined, variants: [] };
for (const v of picked) out.variants.push({ name: v.name, spec: await walk(v, 0) });
const s = JSON.stringify(out);
return s.length > 46000 ? { truncated: true, hint: 'lower MAX_VARIANTS/MAX_DEPTH or set VARIANT_FILTER', size: s.length, set: out.set, variantNames: variants.map((v) => v.name) } : out;
