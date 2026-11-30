import type { OdsDemoPage } from '../demo';
import { OdsSegmentedButton } from './OdsSegmentedButton';
import { OdsSegmentsLarge } from './OdsSegmentsLarge';
import { OdsSegmentsLargeSecondary } from './OdsSegmentsLargeSecondary';
import { OdsSegmentsSmall } from './OdsSegmentsSmall';
import { OdsSegmentsSmallSecondary } from './OdsSegmentsSmallSecondary';

const col = { display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-start' } as const;
const row = { display: 'flex', gap: 16, alignItems: 'center' } as const;
const types = ['primary', 'secondary'] as const;
const sizes = ['large', 'small'] as const;

export default {
  page: 'Segmented Button',
  status: 'ready',
  figmaPageId: '26834:128151',
  demos: [
    {
      title: 'Type × Size × Segments (Variant=Hug)',
      render: () => (
        <div style={col}>
          {types.flatMap((t) => sizes.map((s) => (
            <div key={t + s} style={row} data-variant={`Type=${t}, Variant=Hug, Size=${s}`}>
              <OdsSegmentedButton type={t} size={s} segments="5" />
              <OdsSegmentedButton type={t} size={s} segments="2" />
            </div>
          )))}
        </div>
      ),
    },
    {
      title: 'Variant=Fill (400px)',
      render: () => (
        <div style={{ ...col, width: 400, alignItems: 'stretch' }}>
          {types.flatMap((t) => sizes.map((s) => <OdsSegmentedButton key={t + s} type={t} size={s} variant="fill" segments="3" />))}
        </div>
      ),
    },
    {
      title: 'With icons / icon only / disabled segment',
      render: () => (
        <div style={col}>
          <OdsSegmentedButton items={[{ label: 'Day', icon: 'happy-person' }, { label: 'Week', icon: 'happy-person' }, { label: 'Month', disabled: true }]} />
          <OdsSegmentedButton size="small" type="secondary" items={[{ label: 'A', icon: 'happy-person', showLabel: false }, { label: 'B', icon: 'happy-person', showLabel: false }, { label: 'C', icon: 'happy-person', showLabel: false }]} />
        </div>
      ),
    },
    {
      title: '[Sub] ODS Segments – Selected × Disabled',
      render: () => (
        <div style={col}>
          {[OdsSegmentsLarge, OdsSegmentsLargeSecondary, OdsSegmentsSmall, OdsSegmentsSmallSecondary].map((S, i) => (
            <div key={i} style={row}>
              <S /><S selected /><S disabled /><S selected disabled /><S showIcon /><S showIcon showLabel={false} selected />
            </div>
          ))}
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
