import type { OdsDemoPage } from '../demo';
import { OdsTimeline } from './OdsTimeline';
import { OdsTimelineIndicator } from './OdsTimelineIndicator';
import { OdsTimelineContent } from './OdsTimelineContent';

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const types = ['current', 'next', 'pending', 'success', 'error'] as const;

export default {
  page: 'Timeline',
  status: 'ready',
  figmaPageId: '118775:18829',
  demos: [
    { title: 'Variant=Horizontal', render: () => <div style={{ width: 846 }} data-variant="Variant=Horizontal"><OdsTimeline /></div> },
    { title: 'Variant=Vertical', render: () => <div style={{ width: 846 }} data-variant="Variant=Vertical"><OdsTimeline variant="vertical" /></div> },
    {
      title: 'Stacked vertical steps (success → current → next → pending)',
      render: () => (
        <ol style={{ width: 600, listStyle: 'none', margin: 0, padding: 0 }}>
          {(['success', 'current', 'next', 'pending'] as const).map((t, i, a) => (
            <li key={t}><OdsTimeline variant="vertical" indicatorType={t} status={cap(t)} showActionSlot={t === 'current'} showDivider={i < a.length - 1} /></li>
          ))}
        </ol>
      ),
    },
    {
      title: 'Horizontal steps',
      render: () => (
        <ol style={{ width: 846, display: 'flex', listStyle: 'none', margin: 0, padding: 0 }}>
          {(['success', 'current', 'next'] as const).map((t, i, a) => (
            <li key={t} style={{ flex: 1 }}><OdsTimeline indicatorType={t} status={cap(t)} showActionSlot={false} showDivider={i < a.length - 1} contentSlot={<OdsTimelineContent showMainRightText={false} />} /></li>
          ))}
        </ol>
      ),
    },
    {
      title: '[Sub] ODS Timeline Indicator – Type × Size',
      render: () => (['standard', 'small'] as const).map((s) => (
        <div key={s} style={{ display: 'flex', gap: 16 }}>
          {types.map((t) => <OdsTimelineIndicator key={t} type={t} size={s} data-variant={`Type=${cap(t)}, Size=${cap(s)}`} />)}
        </div>
      )),
    },
    { title: '[Sub] ODS Timeline Content', render: () => <div style={{ width: 378 }}><OdsTimelineContent /></div> },
  ],
} satisfies OdsDemoPage;
