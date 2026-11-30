import type { OdsDemoPage } from '../demo';
import { OdsRadioGroup } from './OdsRadioGroup';

const grid = { display: 'grid', gridTemplateColumns: 'repeat(2, 460px)', gap: 32 } as const;

export default {
  page: 'Radio Group',
  status: 'ready',
  figmaPageId: '47890:9384',
  demos: [
    ...(['large', 'small'] as const).map((size) => ({
      title: `ODS Radio Group – Size=${size === 'large' ? 'Large' : 'Small'} × List items`,
      render: () => (
        <div style={grid}>
          {(['2', '3', '4', '5'] as const).map((n) => (
            <div key={n} data-variant={`Size=${size}, List items=${n}`}>
              <OdsRadioGroup size={size} listItems={n} defaultValue="option-1" />
            </div>
          ))}
        </div>
      ),
    })),
    {
      title: 'Without title / message, error, disabled',
      render: () => (
        <div style={grid}>
          <OdsRadioGroup title={false} supportMessage={false} items={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]} />
          <OdsRadioGroup titleText="Delivery" messageMode="error" message="Please choose an option" items={[{ value: 'a', label: 'Standard' }, { value: 'b', label: 'Express' }]} />
          <OdsRadioGroup disabled defaultValue="a" items={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]} />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
