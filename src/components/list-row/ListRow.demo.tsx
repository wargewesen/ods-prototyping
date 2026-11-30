import type { OdsDemoPage } from '../demo';
import { OdsListRowNavigation } from './OdsListRowNavigation';
import { OdsListRowStandard } from './OdsListRowStandard';
import { OdsListRowControls } from './OdsListRowControls';
import { OdsControls } from './OdsControls';
import avatar from './placeholder-avatar.png';

const variants = ['standard', 'icon', 'image'] as const;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const col = { width: 328, display: 'grid', gap: 16 } as const;

export default {
  page: 'List Row',
  status: 'ready',
  figmaPageId: '26710:5188',
  demos: [
    {
      title: 'ODS List Row Navigation – Variant (hover / press / Tab to focus)',
      render: () => variants.map((v) => (
        <div key={v} style={col} data-variant={`Variant=${cap(v)}, State=Standard`}>
          <OdsListRowNavigation variant={v} image={avatar} />
          <OdsListRowNavigation variant={v} image={avatar} href="#list-row" showDescriptionTitle={false} labelTitle="Link row" />
        </div>
      )),
    },
    {
      title: 'ODS List Row Standard – Variant',
      render: () => (['standard', 'image', 'icon'] as const).map((v) => (
        <div key={v} style={{ width: 400 }} data-variant={`Variant=${cap(v)}`}><OdsListRowStandard variant={v} image={avatar} /></div>
      )),
    },
    {
      title: 'ODS List Row Controls – Variant × Disabled × Read Only (switch)',
      render: () => (['standard', 'image', 'icon'] as const).map((v) => (
        <div key={v} style={col}>
          <OdsListRowControls variant={v} image={avatar} data-variant={`Variant=${cap(v)}, Disabled=False, Read Only=False`} />
          <OdsListRowControls variant={v} image={avatar} disabled data-variant={`Variant=${cap(v)}, Disabled=True, Read Only=False`} />
          <OdsListRowControls variant={v} image={avatar} readOnly defaultSelected data-variant={`Variant=${cap(v)}, Disabled=False, Read Only=True`} />
        </div>
      )),
    },
    {
      title: 'ODS List Row Controls – controlType checkbox / radio',
      render: () => (
        <>
          <div style={col}>
            <OdsListRowControls controlType="checkbox-icon" labelTitle="Checkbox" defaultSelected />
            <OdsListRowControls controlType="checkbox-icon" labelTitle="Checkbox" variant="icon" />
          </div>
          <div style={col}>
            <OdsListRowControls controlType="radio-icon" name="lr-radio" labelTitle="Radio A" defaultSelected />
            <OdsListRowControls controlType="radio-icon" name="lr-radio" labelTitle="Radio B" />
          </div>
        </>
      ),
    },
    {
      title: '[Sub] ODS Controls – Type',
      render: () => (['switch-icon', 'checkbox-icon', 'radio-icon'] as const).map((t) => (
        <span key={t} data-variant={`Type=${t.split('-').map(cap).join(' ')}`}><OdsControls type={t} /></span>
      )),
    },
  ],
} satisfies OdsDemoPage;
