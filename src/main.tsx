import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './tokens/tokens.css';
import './app.css';
import { App } from './App';
import { Gallery } from './Gallery';

const view = new URLSearchParams(location.search).get('view') === 'components' ? 'components' : 'tokens';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <nav className="topnav">
      <a href="?view=tokens" aria-current={view === 'tokens'}>Tokens</a>
      <a href="?view=components" aria-current={view === 'components'}>Components</a>
    </nav>
    {view === 'components' ? <Gallery /> : <App />}
  </StrictMode>,
);
