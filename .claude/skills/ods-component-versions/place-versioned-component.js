// use_figma script (load the figma-use skill first). Places an ODS library component instance and
// applies the version override from src/components/versions.json. Returns the created node id.
//   VERSION        'v1' | 'v2'
//   PARENT_ID      frame/section to append to ('' = current page, placed right of existing content)
//   COMPONENT_KEY  component SET key from figma/inventory.json (ODS Button: 06215826a0786293db77ae82b31b595c92d7ab0e)
//   VARIANT        variant to pick, e.g. 'Variant=Primary, Size=Large, Text Wrap=False, Button Type=Standard, Loading=False, Disabled=False, State=Standard'
//   PROPS          component properties to set after insertion, by property NAME (e.g. { 'Label': 'Pay now' })
//   OVERRIDE       versions.json → versions[VERSION].overrides[<Component>].figmaInstanceOverride (null for v1)
const VERSION = 'v2', PARENT_ID = '', COMPONENT_KEY = '06215826a0786293db77ae82b31b595c92d7ab0e';
const VARIANT = 'Variant=Primary, Size=Large, Text Wrap=False, Button Type=Standard, Loading=False, Disabled=False, State=Standard';
const PROPS = { Label: 'Button label' };
const OVERRIDE = VERSION === 'v2' ? { property: 'cornerRadius', variable: 'radius/zero', layer: 'Button BG' } : null;

const set = await figma.importComponentSetByKeyAsync(COMPONENT_KEY);
const variant = set.children.find((c) => c.name === VARIANT) ?? set.defaultVariant;
const inst = variant.createInstance();
const parent = PARENT_ID ? await figma.getNodeByIdAsync(PARENT_ID) : figma.currentPage;
parent.appendChild(inst);
if (!PARENT_ID) { const right = Math.max(0, ...figma.currentPage.children.filter((n) => n !== inst).map((n) => n.x + n.width)); inst.x = right + 80; inst.y = 0; }

// properties are addressed by NAME; resolve them to the instance's keyed property ids
const defs = inst.componentProperties;
const byName = Object.fromEntries(Object.keys(defs).map((k) => [k.replace(/#[^#]*$/, ''), k]));
const set_ = {}; for (const [name, value] of Object.entries(PROPS)) if (byName[name]) set_[byName[name]] = value;
if (Object.keys(set_).length) inst.setProperties(set_);

let bound = [];
if (OVERRIDE) {
  // find the foundation variable (ODS OneID Foundation library) and bind it to the override layer
  const cols = await figma.teamLibrary.getAvailableLibraryVariableCollectionsAsync();
  const col = cols.find((c) => c.name === 'foundation');
  if (!col) throw new Error('foundation variable collection (ODS OneID Foundation) is not enabled in this file');
  const lv = (await figma.teamLibrary.getVariablesInLibraryCollectionAsync(col.key)).find((v) => v.name === OVERRIDE.variable);
  if (!lv) throw new Error(`variable ${OVERRIDE.variable} not found in foundation`);
  const v = await figma.variables.importVariableByKeyAsync(lv.key);
  const targets = inst.findAll((n) => n.name === OVERRIDE.layer && 'cornerRadius' in n);
  for (const t of targets) for (const corner of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']) t.setBoundVariable(corner, v);
  bound = targets.map((t) => t.id);
  inst.name = `${inst.name} (${VERSION})`;
}
return { createdNodeIds: [inst.id], version: VERSION, variant: variant.name, overrideLayers: bound };
