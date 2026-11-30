import type { OdsDemoPage } from '../../demo';
import { OdsCardQuickAction } from './OdsCardQuickAction';

const row = { display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' } as const;
const cell = { width: 400 } as const;
const tf = (b: boolean) => (b ? 'True' : 'False');

export default {
  page: 'Card - Quick Action',
  group: 'Cards',
  status: 'in-progress',
  figmaPageId: '12653:9762',
  demos: [
    ...(['medium', 'small'] as const).map((size) => ({
      title: `Size=${size === 'medium' ? 'Medium' : 'Small'} × Filled × Subtle`,
      render: () => (
        <div style={row}>
          {[true, false].flatMap((filled) => [false, true].map((subtle) => (
            <div key={`${filled}${subtle}`} style={cell} data-variant={`Size=${size}, Filled=${tf(filled)}, Subtle=${tf(subtle)}, Custom Height=False, Disabled=False, State=Standard`}>
              <OdsCardQuickAction size={size} filled={filled} subtle={subtle} />
            </div>
          )))}
        </div>
      ),
    })),
    {
      title: 'Disabled · Custom Height',
      render: () => (
        <div style={row}>
          <div style={cell}><OdsCardQuickAction disabled /></div>
          <div style={cell}><OdsCardQuickAction filled={false} disabled /></div>
          <div style={{ ...cell, height: 260 }}><OdsCardQuickAction customHeight /></div>
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
