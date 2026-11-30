import type { OdsDemoPage } from '../demo';
import { OdsSearch } from './OdsSearch';
import { OdsResultItemLarge } from './OdsResultItemLarge';
import { OdsResultItemSmall } from './OdsResultItemSmall';
import { OdsSearchResultListLXxl } from './OdsSearchResultListLXxl';
import { OdsSearchResultListSM } from './OdsSearchResultListSM';

const results = ['Result one', 'Result two', 'Results overview', 'Return policy', 'Roaming'];
const col = { display: 'flex', flexDirection: 'column', gap: 32, width: 485, paddingInline: 24 } as const;
const grid = { display: 'grid', gridTemplateColumns: 'repeat(2, 533px)', gap: 32, alignItems: 'start' } as const;
const types = ['unfilled', 'clear', 'typing', 'submitted'] as const;

export default {
  page: 'Search',
  status: 'ready',
  figmaPageId: '60635:5856',
  demos: [
    {
      title: 'Breakpoint × Type (forced) + Disabled',
      render: () => (
        <div style={grid}>
          {(['l-xxl', 's-m'] as const).map((bp) => (
            <div key={bp} style={col}>
              {types.map((t) => (
                <OdsSearch key={t} breakpoint={bp} type={t} defaultValue={t === 'typing' || t === 'submitted' ? 'Res' : undefined} results={results} />
              ))}
              <OdsSearch breakpoint={bp} disabled />
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Interactive – type “r”, ↑/↓, Enter, Esc',
      render: () => (
        <div style={grid}>
          <div style={col}><OdsSearch results={results} showSuggestionList suggestions={['Roaming', 'Invoice']} /></div>
          <div style={col}><OdsSearch breakpoint="s-m" results={results} /></div>
        </div>
      ),
    },
    {
      title: '[Sub] Result List L-XXL / S-M × Result Item Large / Small',
      render: () => (
        <div style={grid}>
          <div style={col} role="listbox" aria-label="Results L-XXL">
            <OdsSearchResultListLXxl showLabel>
              <OdsResultItemLarge showRecessiveText />
              <OdsResultItemLarge active />
              <OdsResultItemLarge fragMagenta />
            </OdsSearchResultListLXxl>
          </div>
          <div style={col} role="listbox" aria-label="Results S-M">
            <OdsSearchResultListSM showLabel>
              <OdsResultItemSmall showRecessiveText />
              <OdsResultItemSmall active />
              <OdsResultItemSmall fragMagenta />
            </OdsSearchResultListSM>
          </div>
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
