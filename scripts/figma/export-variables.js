// Run inside Figma via the Figma MCP `use_figma` tool (read-only).
// use_figma returns at most 48 KB, so the full export (~900 KB JSON) is
// lz-string-compressed and sliced: run once per CHUNK = 0..chunks-1 and save
// each returned object as .figma-snapshot/chunks/<n>.json, then
// `npm run tokens:assemble && npm run tokens:normalize`.
//
// Encoding per variable row: [name, typeLetter, scopeIndex, ...valuePerMode]
//   alias  -> [globalIndex]  (array, so it can never be confused with a FLOAT)
//   color  -> "rrggbb" | "rrggbbaa"
//   other  -> raw value
const CHUNK = 0, SIZE = 44000;
function lz(u){if(u==null)return'';const K='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';const bpc=6,gc=a=>K.charAt(a);
let i,D={},C={},w='',c,wc,ee=2,ds=3,nb=2,out=[],val=0,pos=0;
const put=(b)=>{val=(val<<1)|b;if(pos==bpc-1){pos=0;out.push(gc(val));val=0}else pos++};
const putN=(n,x)=>{for(let k=0;k<n;k++){put(x&1);x>>=1}};
const emitW=()=>{if(Object.prototype.hasOwnProperty.call(C,w)){const cc=w.charCodeAt(0);if(cc<256){putN(nb,0);putN(8,cc)}else{putN(nb,1);putN(16,cc)}ee--;if(ee==0){ee=Math.pow(2,nb);nb++}delete C[w]}else{putN(nb,D[w])}ee--;if(ee==0){ee=Math.pow(2,nb);nb++}};
for(i=0;i<u.length;i++){c=u.charAt(i);if(!Object.prototype.hasOwnProperty.call(D,c)){D[c]=ds++;C[c]=true}wc=w+c;if(Object.prototype.hasOwnProperty.call(D,wc))w=wc;else{emitW();D[wc]=ds++;w=String(c)}}
if(w!=='')emitW();putN(nb,2);while(true){val=(val<<1);if(pos==bpc-1){out.push(gc(val));break}else pos++}
let s=out.join('');switch(s.length%4){case 0:return s;case 1:return s+'===';case 2:return s+'==';case 3:return s+'='}}
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const all = await figma.variables.getLocalVariablesAsync();
const byId = new Map(all.map(v=>[v.id,v]));
const order=[]; for(const c of cols) for(const id of c.variableIds) order.push(id);
const idx=new Map(order.map((id,i)=>[id,i]));
const h=x=>Math.round(x*255).toString(16).padStart(2,'0');
const scopes=[], sIdx=new Map(), meta={};
const outCols=[];
for(const c of cols){ const rows=[];
 for(const id of c.variableIds){ const v=byId.get(id); const sk=v.scopes.join(',');
  if(!sIdx.has(sk)){sIdx.set(sk,scopes.length);scopes.push(v.scopes);}
  const r=[v.name,v.resolvedType[0],sIdx.get(sk)];
  for(const m of c.modes){ const x=v.valuesByMode[m.modeId];
   if(x&&x.type==='VARIABLE_ALIAS') r.push(idx.has(x.id)?[idx.get(x.id)]:{ext:x.id});
   else if(v.resolvedType==='COLOR') r.push(h(x.r)+h(x.g)+h(x.b)+(x.a===1?'':h(x.a)));
   else r.push(x); }
  const m={}; if(v.description)m.d=v.description; if(Object.keys(v.codeSyntax||{}).length)m.cs=v.codeSyntax; if(v.hiddenFromPublishing)m.h=1;
  if(Object.keys(m).length) meta[idx.get(id)]=m;
  rows.push(r);}
 outCols.push({id:c.id,name:c.name,hidden:c.hiddenFromPublishing,def:c.defaultModeId,modes:c.modes.map(m=>[m.modeId,m.name]),vars:rows}); }
const payload = lz(JSON.stringify({format:2,fileKey:figma.fileKey,ids:order,scopes,meta,collections:outCols}));
return {ODSCHUNK:CHUNK, chunks:Math.ceil(payload.length/SIZE), len:payload.length, data:payload.slice(CHUNK*SIZE,(CHUNK+1)*SIZE)};
