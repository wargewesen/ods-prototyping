import type { OdsDemoPage } from '../demo';
import { OdsInlineSearch } from './OdsInlineSearch';

const results = ['Result one', 'Result two', 'Results overview', 'Return policy', 'Roaming'];
const col = { display: 'flex', flexDirection: 'column', gap: 24, width: 413 } as const;
const grid = { display: 'grid', gridTemplateColumns: 'repeat(2, 413px)', gap: 32, alignItems: 'start' } as const;
const states = ['unfilled', 'cleared', 'typing', 'submitted'] as const;

export default {
  page: 'Inline Search',
  status: 'ready',
  figmaPageId: '1248:7116',
  demos: [
    {
      title: 'Usage State × Size (forced)',
      render: () => (
        <div style={grid}>
          {(['large', 'small'] as const).map((size) => (
            <div key={size} style={col}>
              {states.map((s) => (
                <OdsInlineSearch key={s} size={size} usageState={s} defaultValue={s === 'typing' || s === 'submitted' ? 'Res' : undefined} results={results} />
              ))}
              <OdsInlineSearch size={size} disabled />
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Interactive – type “r”, ↑/↓, Enter, Esc (suggestions + 2nd list)',
      render: () => (
        <div style={grid}>
          <OdsInlineSearch results={results} showSuggestionList suggestions={['Recent: roaming', 'Recent: invoice']} show2ndResultList secondResults={['Router setup', 'Rates']} />
          <OdsInlineSearch size="small" results={results} />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
