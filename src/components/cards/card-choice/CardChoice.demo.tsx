import type { OdsDemoPage } from '../../demo';
import {
  OdsCardChoiceRadio, OdsCardChoiceCheckbox, OdsCardChoiceSwitch, OdsCardCheckmark,
  OdsCardChoiceImageRadio, OdsCardChoiceImageCheckbox, OdsCardChoiceImageSwitch, OdsCardCheckmarkImage,
} from './index';

// The Figma sets are shown in scheme=secondary / secondary=iguana (explicit modes on the component sets).
const scheme = { 'data-ods-scheme': 'secondary', 'data-ods-secondary': 'iguana' } as const;
const row = { display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start', padding: 24 } as const;
const tf = (b: boolean) => (b ? 'True' : 'False');

const plain = [
  ['ODS Card Choice Radio', OdsCardChoiceRadio],
  ['ODS Card Choice Checkbox', OdsCardChoiceCheckbox],
  ['ODS Card Choice Switch', OdsCardChoiceSwitch],
] as const;
const images = [
  ['ODS Card Choice Image Radio', OdsCardChoiceImageRadio],
  ['ODS Card Choice Image Checkbox', OdsCardChoiceImageCheckbox],
  ['ODS Card Choice Image Switch', OdsCardChoiceImageSwitch],
  ['ODS Card Checkmark Image', OdsCardCheckmarkImage],
] as const;

export default {
  page: 'Card - Choice',
  group: 'Cards',
  status: 'in-progress',
  figmaPageId: '13422:92094',
  demos: [
    ...plain.map(([title, C]) => ({
      title: `${title} – Selected × Filled/Subtle · Position · Alignment · Disabled · Read Only`,
      render: () => (
        <div {...scheme} style={row}>
          {[false, true].map((sel) => (
            <C key={`s${sel}`} name={title} size="small" defaultSelected={sel} data-variant={`Size=Small, Selected=${tf(sel)}`} />
          ))}
          <C name={`${title}-b`} size="small" filled={false} />
          <C name={`${title}-c`} size="small" subtle selectorPosition="right" selectorAlignment="middle" />
          <C name={`${title}-d`} size="small" disabled />
          <C name={`${title}-e`} size="small" disabled defaultSelected />
          <C name={`${title}-f`} size="small" readOnly defaultSelected />
          <C name={`${title}-g`} size="medium" />
        </div>
      ),
    })),
    {
      title: 'ODS Card Checkmark – Selected · Filled · Disabled · Read Only',
      render: () => (
        <div {...scheme} style={row}>
          <OdsCardCheckmark size="small" />
          <OdsCardCheckmark size="small" defaultSelected />
          <OdsCardCheckmark size="small" filled={false} defaultSelected selectorAlignment="middle" />
          <OdsCardCheckmark size="small" disabled />
          <OdsCardCheckmark size="small" readOnly defaultSelected />
          <OdsCardCheckmark size="medium" subtle />
        </div>
      ),
    },
    ...images.map(([title, C]) => ({
      title: `${title} – Size × Selected · Filled=False · Disabled`,
      render: () => (
        <div {...scheme} style={row}>
          <C name={title} size="medium" />
          <C name={title} size="small" defaultSelected />
          <C name={`${title}-b`} size="small" filled={false} />
          <C name={`${title}-c`} size="small" disabled />
        </div>
      ),
    })),
    {
      title: 'Custom Height (cards stretch to the tallest in the row)',
      render: () => (
        <div {...scheme} style={{ ...row, alignItems: 'stretch', height: 520 }}>
          <OdsCardChoiceRadio name="ch" size="small" customHeight defaultSelected />
          <OdsCardChoiceRadio name="ch" size="small" customHeight contentSlot={<span>Short</span>} />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
