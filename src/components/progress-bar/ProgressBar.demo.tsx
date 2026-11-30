import type { OdsDemoPage } from '../demo';
import { OdsProgressBar } from './OdsProgressBar';
import { OdsDataProgressTrack } from './OdsDataProgressTrack';

const sizes = ['small', 'medium', 'large'] as const;
const modes = ['standard', 'highlight', 'error', 'success'] as const;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const col = { width: 584, display: 'grid', gap: 40 } as const;

export default {
  page: 'Progress Bar',
  status: 'ready',
  figmaPageId: '1162:6647',
  demos: [
    ...modes.map((mode) => ({
      title: `Mode=${cap(mode)} × Size`,
      render: () => (
        <div style={col}>
          {sizes.map((size) => (
            <div key={size} data-variant={`Size=${cap(size)}, Mode=${cap(mode)}, Disabled=False`}><OdsProgressBar size={size} mode={mode} /></div>
          ))}
        </div>
      ),
    })),
    {
      title: 'Disabled=True × Size',
      render: () => (
        <div style={col}>
          {sizes.map((size) => (
            <div key={size} data-variant={`Size=${cap(size)}, Mode=Standard, Disabled=True`}><OdsProgressBar size={size} disabled /></div>
          ))}
        </div>
      ),
    },
    {
      title: 'Booleans off (no extra data, no helper, no counter)',
      render: () => (
        <div style={col}><OdsProgressBar size="medium" mode="highlight" value={72} showExtraData={false} showHelperText={false} showCounterText={false} /></div>
      ),
    },
    {
      title: '[Sub] ODS Data Progress Track – Mode × Progress (Size=Medium)',
      render: () => (
        <div style={{ width: 600, display: 'grid', gap: 16 }}>
          {(['standard', 'highlight', 'error', 'success', 'disabled'] as const).flatMap((mode) => [0, 25, 50, 75, 100].map((p) => (
            <div key={`${mode}${p}`} data-variant={`Size=Medium, Mode=${cap(mode)}, Progress*=${p} %`}><OdsDataProgressTrack size="medium" mode={mode} progress={p} /></div>
          )))}
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
