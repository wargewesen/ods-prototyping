import { useMemo, useState } from 'react';
import type { OdsFlow } from './flows/flow';

const flows = Object.values(import.meta.glob('./flows/*/index.ts', { eager: true, import: 'default' }) as Record<string, OdsFlow>)
  .sort((a, b) => a.name.localeCompare(b.name));

/** ?view=flows&flow=<slug>&screen=<id>&chrome=0 */
export function Flows() {
  const params = useMemo(() => new URLSearchParams(location.search), []);
  const chrome = params.get('chrome') !== '0';
  const [slug, setSlug] = useState(params.get('flow') ?? flows[0]?.slug);
  const flow = flows.find((f) => f.slug === slug) ?? flows[0];
  const [screenId, setScreenId] = useState(params.get('screen') ?? flow?.screens[0]?.id);
  if (!flow) return <p style={{ padding: 24 }}>No flows yet.</p>;
  const screen = flow.screens.find((s) => s.id === screenId) ?? flow.screens[0];
  const Screen = screen.component;
  const go = (f: OdsFlow, s = f.screens[0].id) => { setSlug(f.slug); setScreenId(s); history.replaceState(null, '', `?view=flows&flow=${f.slug}&screen=${s}`); };
  return (
    <>
      {chrome && (
        <nav className="flows-bar">
          <select value={flow.slug} onChange={(e) => go(flows.find((f) => f.slug === e.target.value)!)}>
            {flows.map((f) => <option key={f.slug} value={f.slug}>{f.name}</option>)}
          </select>
          {flow.screens.map((s) => <button key={s.id} aria-current={s.id === screen.id} onClick={() => go(flow, s.id)}>{s.name}</button>)}
          <a href={flow.figma} target="_blank" rel="noreferrer">Figma ↗</a>
        </nav>
      )}
      <Screen key={`${flow.slug}/${screen.id}`} />
    </>
  );
}
