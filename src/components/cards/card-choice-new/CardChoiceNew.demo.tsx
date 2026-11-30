import { useState } from 'react';
import type { OdsDemoPage } from '../../demo';
import { OdsChoiceCard } from './OdsChoiceCard';
import { OdsControlContainer } from './OdsControlContainer';

const col = { display: 'flex', flexDirection: 'column', gap: 16, width: 662 } as const;
const row = { display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' } as const;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const body = { fontFamily: 'var(--ods-typography-body-m-regular-font-family)', fontSize: 'var(--ods-typography-body-m-regular-size)', lineHeight: 'var(--ods-typography-body-m-regular-line-height)' } as const;

function RadioGroupDemo() {
  const [v, setV] = useState('a');
  return (
    <div style={col} role="radiogroup" aria-label="Plan">
      {['a', 'b', 'c'].map((k) => (
        <OdsChoiceCard key={k} name="demo-plan" value={k} selected={v === k} onSelectedChange={() => setV(k)}>
          <span className="ods-choice-card__heading">Plan {k.toUpperCase()}</span>
        </OdsChoiceCard>
      ))}
    </div>
  );
}

export default {
  page: 'Card - Choice New',
  group: 'Cards',
  status: 'ready',
  figmaPageId: '119028:4876',
  demos: [
    ...(['filled', 'outline'] as const).map((type) => ({
      title: `Type=${cap(type)} × Select Type × Control Position × Selected`,
      render: () => (
        <div style={col}>
          {(['control', 'checkmark'] as const).flatMap((selectType) => (['right', 'left'] as const).flatMap((pos) => [false, true].map((sel) => (
            <div key={`${selectType}${pos}${sel}`} data-variant={`Type=${cap(type)}, Select Type=${cap(selectType)}, Control Position=${cap(pos)}, Custom Height=False, Selected=${sel ? 'True' : 'False'}, Disabled=False, State=Standard`}>
              <OdsChoiceCard type={type} selectType={selectType} controlPosition={pos} selected={sel} onSelectedChange={() => {}} />
            </div>
          ))))}
        </div>
      ),
    })),
    {
      title: 'Disabled=True',
      render: () => (
        <div style={col}>
          {(['filled', 'outline'] as const).flatMap((type) => [false, true].map((sel) => (
            <OdsChoiceCard key={type + sel} type={type} selected={sel} disabled onSelectedChange={() => {}} />
          )))}
        </div>
      ),
    },
    {
      title: 'Custom Height=True · Anchored Image Slot · Bottom Content Slot',
      render: () => (
        <div style={col}>
          <div style={{ height: 200 }}><OdsChoiceCard customHeight defaultSelected /></div>
          <OdsChoiceCard controlType="checkbox" showAnchoredImageSlot defaultSelected />
          <OdsChoiceCard type="outline" controlType="switch" showBottomContentSlot bottomContentSlot={<span style={body}>Bottom content slot</span>} />
        </div>
      ),
    },
    { title: 'Radio group (controlled)', render: () => <RadioGroupDemo /> },
    {
      title: '[Sub] ODS Control Container – Type × Selected × Disabled × Size',
      render: () => (
        <div style={col}>
          {(['large', 'small'] as const).map((size) => (
            <div key={size} style={row}>
              {(['radio', 'checkbox', 'switch'] as const).flatMap((t) => [false, true].flatMap((sel) => [false, true].map((dis) => (
                <OdsControlContainer key={`${t}${sel}${dis}`} type={t} selected={sel} disabled={dis} size={size} data-variant={`Type=${cap(t)}, State=Standard, Selected=${sel}, Disabled=${dis}, Size=${cap(size)}`} />
              ))))}
            </div>
          ))}
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
