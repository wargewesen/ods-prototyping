import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './tokens/tokens.css';
import './app.css';
import { App } from './App';
import { Gallery } from './Gallery';
import { Flows } from './Flows';

const params = new URLSearchParams(location.search);
const view = (['components', 'flows'] as const).find((v) => v === params.get('view')) ?? 'tokens';
const chrome = !(view === 'flows' && params.get('chrome') === '0');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {chrome && <nav className="topnav">
      <a href="?view=tokens" aria-current={view === 'tokens'}>Tokens</a>
      <a href="?view=components" aria-current={view === 'components'}>Components</a>
      <a href="?view=flows" aria-current={view === 'flows'}>Flows</a>
    </nav>}
    {view === 'components' ? <Gallery /> : view === 'flows' ? <Flows /> : <App />}
  </StrictMode>,
);
