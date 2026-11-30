import type { OdsDemoPage } from '../demo';
import { OdsCheckboxGroup } from './OdsCheckboxGroup';
import { OdsCheckboxListLarge, OdsCheckboxListSmall } from './OdsCheckboxList';

const box = { width: 460 } as const;
const grid = { display: 'grid', gridTemplateColumns: 'repeat(2, 460px)', gap: 32 } as const;

export default {
  page: 'Checkbox Group',
  status: 'ready',
  figmaPageId: '47890:10655',
  demos: [
    {
      title: 'ODS Checkbox Group – Type × Size',
      render: () => (
        <div style={grid}>
          {(['large', 'small'] as const).flatMap((size) => (['standard', 'nested'] as const).map((type) => (
            <div key={size + type} data-variant={`Type=${type}, Size=${size}`}>
              <OdsCheckboxGroup type={type} size={size} defaultValue={type === 'nested' ? ['option-2'] : ['option-1']} />
            </div>
          )))}
        </div>
      ),
    },
    {
      title: 'Without title / support message, error message, disabled',
      render: () => (
        <div style={grid}>
          <OdsCheckboxGroup title={false} supportMessage={false} items={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]} />
          <OdsCheckboxGroup titleText="Pick at least one" messageMode="error" message="Please select an option" size="small" items={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]} />
          <OdsCheckboxGroup disabled defaultValue={['a']} items={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]} />
        </div>
      ),
    },
    {
      title: '[Sub] ODS Checkbox List Large / Small – List Items',
      render: () => (
        <div style={grid}>
          {(['2', '3', '4', '5'] as const).map((n) => <div key={'l' + n} style={box}><OdsCheckboxListLarge listItems={n} /></div>)}
          {(['2', '3', '4', '5'] as const).map((n) => <div key={'s' + n} style={box}><OdsCheckboxListSmall listItems={n} /></div>)}
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
