import type { OdsDemoPage } from '../../demo';
import { OdsCardWidget } from './OdsCardWidget';

const types = ['bottom-image', 'top-image', 'no-image'] as const;
const label = { 'bottom-image': 'Bottom Image', 'top-image': 'Top Image', 'no-image': 'No Image' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' } as const;

export default {
  page: 'Card - Widget',
  group: 'Cards',
  status: 'in-progress',
  figmaPageId: '25973:43088',
  demos: [false, true].map((subtle) => ({
    title: `Type × Subtle=${subtle ? 'True' : 'False'} (State via :hover / :focus-visible)`,
    render: () => (
      <div style={row}>
        {types.map((type) => (
          <div key={type} style={{ width: 154 }} data-variant={`Type=${label[type]}, Subtle=${subtle ? 'True' : 'False'}, State=Standard`}>
            <OdsCardWidget type={type} subtle={subtle} tabIndex={0} />
          </div>
        ))}
        <div style={{ width: 154 }}><OdsCardWidget type="top-image" subtle={subtle} showLogo={false} /></div>
      </div>
    ),
  })),
} satisfies OdsDemoPage;
