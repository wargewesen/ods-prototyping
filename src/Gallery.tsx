import { useMemo, useState } from 'react';
import type { OdsDemoPage } from './components/demo';

const modules = import.meta.glob('./components/**/*.demo.tsx', { eager: true, import: 'default' }) as Record<string, OdsDemoPage>;

export function Gallery() {
  const pages = useMemo(() => Object.values(modules).sort((a, b) => `${a.group ?? ''}${a.page}`.localeCompare(`${b.group ?? ''}${b.page}`)), []);
  const [current, setCurrent] = useState(() => new URLSearchParams(location.search).get('page') ?? pages[0]?.page);
  const page = pages.find((p) => p.page === current) ?? pages[0];
  if (!page) return <p className="gallery-empty">No components yet.</p>;
  return (
    <div className="gallery">
      <aside className="gallery-nav">
        {pages.map((p) => (
          <button key={p.page} aria-current={p === page} onClick={() => { setCurrent(p.page); history.replaceState(null, '', `?view=components&page=${encodeURIComponent(p.page)}`); }}>
            {p.group ? <span className="gallery-group">{p.group} └ </span> : null}{p.page}{p.status === 'in-progress' ? ' ⏳' : ''}
          </button>
        ))}
      </aside>
      <main className="gallery-main" data-page={page.page}>
        <h1>{page.page}</h1>
        {page.demos.map((d) => (
          <section key={d.title} className="gallery-demo" data-demo={d.title}>
            <h2>{d.title}</h2>
            <div className="gallery-canvas">{d.render()}</div>
          </section>
        ))}
      </main>
    </div>
  );
}
