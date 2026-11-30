import type { OdsDemoPage } from '../demo';
import { OdsSupportMessage, type OdsSupportMessageProps } from './OdsSupportMessage';

const modes: NonNullable<OdsSupportMessageProps['mode']>[] = ['informative', 'error', 'success'];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export default {
  page: 'Support Message',
  status: 'ready',
  figmaPageId: '4746:18626',
  demos: [false, true].map((disabled) => ({
    title: `Mode × Disabled=${disabled ? 'True' : 'False'}`,
    render: () => modes.map((mode) => (
      <div key={mode} style={{ width: 160 }} data-variant={`Mode=${cap(mode)}, Disabled=${disabled ? 'True' : 'False'}`}>
        <OdsSupportMessage mode={mode} disabled={disabled} />
      </div>
    )),
  })).concat([{
    title: 'Long text wraps',
    render: () => [<div key="l" style={{ width: 260 }}><OdsSupportMessage mode="error" helperText="Please enter a valid e-mail address so we can reach you." /></div>],
  }]),
} satisfies OdsDemoPage;
