import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsTimePicker } from './OdsTimePicker';
import { OdsTimePickerFlyoutLarge } from './OdsTimePickerFlyoutLarge';
import { OdsTimePickerFlyoutSmall } from './OdsTimePickerFlyoutSmall';
import { OdsTimePickerInputFieldLarge } from './OdsTimePickerInputFieldLarge';
import { OdsTimePickerInputFieldSmall } from './OdsTimePickerInputFieldSmall';

const grid = { display: 'grid', gridTemplateColumns: 'repeat(2, 480px)', gap: 24, alignItems: 'start' } as const;

function Controlled() {
  const [t, setT] = useState<string | null>('09:30');
  const [open, setOpen] = useState(false);
  return (
    <div style={{ ...grid, minHeight: 500 }}>
      <OdsTimePicker value={t} onValueChange={setT} expanded={open} onExpandedChange={setOpen} minuteStep={5} showAsterisk />
      <small>value: {t ?? 'null'} · expanded: {String(open)}</small>
    </div>
  );
}

export default {
  page: 'Time Picker',
  status: 'ready',
  figmaPageId: '60470:11557',
  demos: [
    {
      title: 'ODS Time Picker – Size × Status',
      render: () => (
        <div style={grid}>
          {(['large', 'small'] as const).map((size) => (
            <div key={size} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <OdsTimePicker size={size} />
              <OdsTimePicker size={size} status="editing" />
              <OdsTimePicker size={size} defaultValue="14:45" />
            </div>
          ))}
        </div>
      ),
    },
    { title: 'Controlled (5-minute steps)', render: () => <Controlled /> },
    {
      title: '[Sub] Input Field Large / Small – Mode × Disabled × Read Only',
      render: () => (
        <div style={grid}>
          {[OdsTimePickerInputFieldLarge, OdsTimePickerInputFieldSmall].flatMap((F, i) => [
            <F key={`${i}e`} mode="error" defaultValue="25:00" supportText="Invalid time" />,
            <F key={`${i}i`} mode="informative" supportText="24-hour format" />,
            <F key={`${i}d`} disabled />,
            <F key={`${i}r`} readOnly defaultValue="08:00" />,
          ])}
        </div>
      ),
    },
    {
      title: '[Sub] Flyout Large / Small × Show Hour/Minute Scrollbar',
      render: () => (
        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
          <OdsTimePickerFlyoutLarge defaultValue="10:15" />
          <OdsTimePickerFlyoutLarge defaultValue="10:15" showHourScrollbar showMinuteScrollbar />
          <OdsTimePickerFlyoutSmall defaultValue="22:05" />
          <OdsTimePickerFlyoutSmall showHourScrollbar showMinuteScrollbar />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
