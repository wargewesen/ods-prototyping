import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { modes, modeAttrs, tokens, type ModeCollection, type ModeSelection, type TokenName } from './tokens/tokens';

const names = Object.keys(tokens) as TokenName[];
const group = (prefix: string) => names.filter((n) => n.startsWith(prefix));
const v = (n: TokenName) => tokens[n];

/** Reads the computed value of every public token inside `ref` (re-runs when modes change). */
function useComputed(ref: React.RefObject<HTMLElement | null>, deps: unknown[]) {
  const [values, setValues] = useState<Record<string, string>>({});
  useLayoutEffect(() => {
    if (!ref.current) return;
    const cs = getComputedStyle(ref.current);
    setValues(Object.fromEntries(names.map((n) => [n, cs.getPropertyValue(tokens[n].slice(4, -1)).trim()])));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return values;
}

const TYPE_STYLES = [...new Set(group('typography/').map((n) => n.split('/')[1]))];
const ELEVATIONS = [...new Set(group('elevation/').map((n) => n.split('/').slice(1, -1).join('/')))];

export function App() {
  const [sel, setSel] = useState<ModeSelection>({});
  const [query, setQuery] = useState('');
  const stage = useRef<HTMLDivElement>(null);
  const computed = useComputed(stage, [JSON.stringify(sel)]);
  const q = query.trim().toLowerCase();
  const match = (n: string) => !q || n.toLowerCase().includes(q);

  const colourGroups = useMemo(() => [...new Set(group('colours/').map((n) => n.split('/')[1]))], []);

  return (
    <div className="shell">
      <header className="bar">
        <div>
          <h1>ODS OneID · Foundation tokens</h1>
          <p>{names.length} public tokens · 8764 variables in total · generated 1:1 from Figma</p>
        </div>
        <input className="search" placeholder="Filter tokens…" value={query} onChange={(e) => setQuery(e.target.value)} />
      </header>

      <nav className="modes" aria-label="Modes">
        {(Object.keys(modes) as ModeCollection[]).map((k) => (
          <label key={k}>
            <span>{modes[k].collection}</span>
            <select value={sel[k] ?? modes[k].default} onChange={(e) => setSel({ ...sel, [k]: e.target.value })}>
              {modes[k].options.map((o, i) => (
                <option key={o} value={o}>{modes[k].labels[i]}</option>
              ))}
            </select>
          </label>
        ))}
        <button onClick={() => setSel({})}>Reset</button>
      </nav>

      <div ref={stage} className="stage" {...modeAttrs(sel)}>
        {colourGroups.map((g) => {
          const items = group(`colours/${g}/`).filter(match);
          if (!items.length) return null;
          return (
            <section key={g}>
              <h2>Colours · {g}</h2>
              <div className="swatches">
                {items.map((n) => (
                  <figure key={n} className="swatch">
                    <div className="chip" style={{ background: v(n) }} />
                    <figcaption><code>{n.replace(`colours/${g}/`, '')}</code><small>{computed[n]}</small></figcaption>
                  </figure>
                ))}
              </div>
            </section>
          );
        })}

        {TYPE_STYLES.some((s) => match(`typography/${s}`)) && (
          <section>
            <h2>Typography</h2>
            {TYPE_STYLES.filter((s) => match(`typography/${s}`)).map((s) => {
              const t = (p: string) => `var(--ods-typography-${s.toLowerCase()}-${p})`;
              return (
                <div key={s} className="type-row">
                  <code>{s}</code>
                  <span style={{ fontFamily: `${t('font-family')}, system-ui, sans-serif`, fontSize: t('size'), lineHeight: t('line-height'), fontWeight: t('weight'), letterSpacing: t('letter-spacing') }}>
                    The quick brown fox jumps over the lazy dog
                  </span>
                  <small>{computed[`typography/${s}/size` as TokenName]} / {computed[`typography/${s}/line-height` as TokenName]} · {computed[`typography/${s}/weight` as TokenName]}</small>
                </div>
              );
            })}
          </section>
        )}

        {(['spacing/', 'sizing/', 'radius/', 'strokes/', 'grid/'] as const).map((p) => {
          const items = group(p).filter(match);
          if (!items.length) return null;
          return (
            <section key={p}>
              <h2>{p.slice(0, -1)}</h2>
              <div className="scale">
                {items.map((n) => (
                  <div key={n} className="scale-row">
                    <code>{n}</code>
                    {p === 'radius/' ? <div className="radius" style={{ borderRadius: v(n) }} />
                      : p === 'strokes/' ? <div className="stroke" style={{ borderTopWidth: v(n) }} />
                      : <div className="bar-fill" style={{ width: `min(${v(n)}, 100%)` }} />}
                    <small>{computed[n]}</small>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        {ELEVATIONS.some((e) => match(`elevation/${e}`)) && (
          <section>
            <h2>Elevation</h2>
            <div className="elevations">
              {ELEVATIONS.filter((e) => match(`elevation/${e}`)).map((e) => {
                const b = `--ods-elevation-${e.toLowerCase().replace(/\//g, '-')}`;
                return (
                  <div key={e} className="elevation" style={{ boxShadow: `var(${b}-x) var(${b}-y) var(${b}-blur) var(${b}-spread) var(${b}-colour)` }}>
                    <code>{e}</code>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {group('columns/').some(match) && (
          <section>
            <h2>Layout · columns</h2>
            <div className="scale">
              {group('columns/').filter(match).map((n) => (
                <div key={n} className="scale-row"><code>{n}</code><div className="bar-fill" style={{ width: `min(${v(n)}, 100%)` }} /><small>{computed[n]}</small></div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
