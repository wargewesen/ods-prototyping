import type { OdsDemoPage } from '../../demo';
import { OdsCardProduct } from './OdsCardProduct';
import { OdsProductCardTag } from './OdsProductCardTag';
import { OdsProductCardColors } from './OdsProductCardColors';
import { OdsTopContentLarge } from './OdsTopContentLarge';
import { OdsTopContentSmall } from './OdsTopContentSmall';

const row = { display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start' } as const;
const names = { 'small-h': 'Small-H', 'small-v': 'Small-V', medium: 'Medium', large: 'Large' } as const;

export default {
  page: 'Card - Product',
  group: 'Cards',
  status: 'in-progress',
  figmaPageId: '65778:7269',
  demos: [
    {
      title: 'ODS Card Product – Size (State via :hover / :focus-visible)',
      render: () => (
        <div style={row}>
          {(Object.keys(names) as (keyof typeof names)[]).map((size) => (
            <div key={size} data-variant={`Size=${names[size]}, State=Standard`}><OdsCardProduct size={size} tabIndex={0} /></div>
          ))}
        </div>
      ),
    },
    {
      title: 'ODS Card Product – booleans off',
      render: () => (
        <div style={row}>
          <OdsCardProduct showFeatures={false} showColourSwatches={false} />
          <OdsCardProduct size="small-v" showTopContent={false} showEnergyLabel={false} showContent={false} />
        </div>
      ),
    },
    {
      title: '[Sub] ODS Product Card Tag · Colors · Top Content',
      render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 296, padding: 16, background: 'var(--ods-colours-basic-background-card)' }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <OdsProductCardTag /><OdsProductCardTag variant="discount" labelText="-20%" /><OdsProductCardTag variant="pre-order" labelText="Pre order" />
          </div>
          {(['1', '2', '3', '4', '5+'] as const).map((n) => <OdsProductCardColors key={n} numberOfColors={n} showOverflowCount={n === '5+'} />)}
          <OdsTopContentLarge />
          <OdsTopContentSmall />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
