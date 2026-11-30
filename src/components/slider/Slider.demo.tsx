import type { OdsDemoPage } from '../demo';
import { OdsSlider } from './OdsSlider';
import { OdsSliderThumb } from './OdsSliderThumb';
import { OdsSliderInputField } from './OdsSliderInputField';
import { OdsSliderInputFieldGroup } from './OdsSliderInputFieldGroup';

const grid = { display: 'grid', gridTemplateColumns: 'repeat(2, 358px)', gap: 48 } as const;

export default {
  page: 'Slider',
  status: 'ready',
  figmaPageId: '1357:2234',
  demos: [
    {
      title: 'ODS Slider – Two Thumbs × Range',
      render: () => (
        <div style={grid}>
          {[false, true].flatMap((two) => (['max', 'selected'] as const).map((range) => (
            <div key={`${two}${range}`} data-variant={`Two Thumbs=${two ? 'True' : 'False'}, Range=${range}`}>
              <OdsSlider twoThumbs={two} range={range} min={0} max={1000} labelMin={two ? 'From' : 'Amount'} labelMax="To" />
            </div>
          )))}
        </div>
      ),
    },
    {
      title: 'Disabled / without inputs',
      render: () => (
        <div style={grid}>
          <OdsSlider disabled range="selected" />
          <OdsSlider showInputs={false} twoThumbs range="selected" thumbLabels={['Min price', 'Max price']} />
        </div>
      ),
    },
    {
      title: '[Sub] ODS Slider Thumb – State · [Sub] ODS Slider Input Field · Input Field Group – Variant',
      render: () => (
        <div style={{ display: 'grid', gap: 24 }}>
          <div style={{ display: 'flex', gap: 16 }}>
            {(['standard', 'hovered', 'pressed'] as const).map((s) => <OdsSliderThumb key={s} className={s === "standard" ? undefined : `ods-slider-thumb--${s}`} />)}
          </div>
          <div style={{ display: 'flex', gap: 16, width: 400 }}>
            <OdsSliderInputField aria-label="Value" defaultValue="0" />
            <OdsSliderInputField aria-label="Value" defaultValue="12" showPrefix={false} />
          </div>
          <div style={{ display: 'grid', gap: 24, width: 312 }}>
            {(['single', 'side-by-side', 'stacked'] as const).map((v) => (
              <OdsSliderInputFieldGroup key={v} variant={v} minField={{ defaultValue: '0' }} maxField={{ defaultValue: '0' }} />
            ))}
          </div>
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
