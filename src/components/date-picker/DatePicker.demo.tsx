import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { formatDate } from './dateUtils';
import { OdsDatePicker } from './OdsDatePicker';
import { OdsDatePickerDayLarge } from './OdsDatePickerDayLarge';
import { OdsDatePickerDaySmall } from './OdsDatePickerDaySmall';
import { OdsDatePickerFlyoutLarge } from './OdsDatePickerFlyoutLarge';
import { OdsDatePickerFlyoutSmall } from './OdsDatePickerFlyoutSmall';
import { OdsDatePickerInputFieldLarge } from './OdsDatePickerInputFieldLarge';
import { OdsDatePickerInputFieldSmall } from './OdsDatePickerInputFieldSmall';
import { OdsPickerDropdownItem } from './OdsPickerDropdownItem';

const today = new Date(2024, 0, 18);
const grid = { display: 'grid', gridTemplateColumns: 'repeat(2, 480px)', gap: 24, alignItems: 'start' } as const;
const row = { display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' } as const;

function Controlled() {
  const [d, setD] = useState<Date | null>(new Date(2024, 0, 25));
  const [open, setOpen] = useState(false);
  return (
    <div style={{ ...grid, minHeight: 640 }}>
      <OdsDatePicker value={d} onValueChange={setD} expanded={open} onExpandedChange={setOpen} today={today} min={new Date(2023, 11, 10)} max={new Date(2025, 5, 30)} showAsterisk />
      <small>value: {formatDate(d) || 'null'} · expanded: {String(open)}</small>
    </div>
  );
}

export default {
  page: 'Date Picker',
  status: 'ready',
  figmaPageId: '52939:12559',
  demos: [
    {
      title: 'ODS Date Picker – Size × Status (click the calendar, type dd.mm.yyyy)',
      render: () => (
        <div style={grid}>
          {(['large', 'small'] as const).map((size) => (
            <div key={size} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <OdsDatePicker size={size} today={today} />
              <OdsDatePicker size={size} today={today} status="editing" />
              <OdsDatePicker size={size} today={today} defaultValue={new Date(2024, 0, 25)} />
            </div>
          ))}
        </div>
      ),
    },
    { title: 'Controlled (min 10.12.2023, max 30.06.2025)', render: () => <Controlled /> },
    {
      title: '[Sub] Input Field Large / Small – Mode × Disabled × Read Only',
      render: () => (
        <div style={grid}>
          {[OdsDatePickerInputFieldLarge, OdsDatePickerInputFieldSmall].flatMap((F, i) => [
            <F key={`${i}e`} mode="error" defaultValue="32.01.2024" supportText="Invalid date" />,
            <F key={`${i}i`} mode="informative" supportText="Format dd.mm.yyyy" />,
            <F key={`${i}d`} disabled />,
            <F key={`${i}r`} readOnly defaultValue="25.01.2024" />,
          ])}
        </div>
      ),
    },
    {
      title: '[Sub] Flyout Large / Small – Type Date / Month / Year / Loading',
      render: () => (
        <div style={grid}>
          <OdsDatePickerFlyoutLarge today={today} defaultValue={new Date(2024, 0, 25)} />
          <OdsDatePickerFlyoutSmall today={today} defaultValue={new Date(2024, 0, 25)} />
          <OdsDatePickerFlyoutLarge today={today} defaultType="month" />
          <OdsDatePickerFlyoutSmall today={today} defaultType="year" />
          <OdsDatePickerFlyoutLarge today={today} loading />
        </div>
      ),
    },
    {
      title: '[Sub] Day Large / Small × Selected × In Active Month × Show Today × Disabled; Picker Dropdown Item',
      render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[OdsDatePickerDayLarge, OdsDatePickerDaySmall].map((D, i) => (
            <div key={i} style={row}>
              <D /><D showToday /><D selected /><D selected showToday /><D inActiveMonth={false} /><D disabled /><D disabled showToday />
            </div>
          ))}
          <div style={{ ...row, width: 446, flexDirection: 'column', alignItems: 'stretch' }} role="listbox" aria-label="Items">
            <OdsPickerDropdownItem /><OdsPickerDropdownItem selected /><OdsPickerDropdownItem disabled /><OdsPickerDropdownItem selected disabled />
          </div>
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
