import type { OdsDemoPage } from '../demo';
import { OdsList } from './OdsList';
import { OdsListItem } from './OdsListItem';

const cap = (s: string) => s.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

export default {
  page: 'List',
  status: 'ready',
  figmaPageId: '1486:7394',
  demos: [
    {
      title: 'ODS List – Variant',
      render: () => (['numbered', 'bulleted', 'icon'] as const).map((v) => (
        <div key={v} style={{ width: 381 }} data-variant={`Variant=${cap(v)}`}><OdsList variant={v} /></div>
      )),
    },
    {
      title: 'ODS List – with links',
      render: () => <OdsList variant="bulleted" items={[{ text: 'Plain item' }, { text: 'Linked item', href: '#list' }]} />,
    },
    {
      title: '[Sub] ODS List Item – Variant × Link',
      render: () => [false, true].map((link) => (
        <ul key={String(link)} role="list" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', gap: 24 }}>
          {(['bulletpoint', 'outline-bullet', 'number', 'icon'] as const).map((v) => (
            <OdsListItem key={v} variant={v} link={link} href="#list" data-variant={`Variant=${cap(v)}, Link=${link ? 'True' : 'False'}`} />
          ))}
        </ul>
      )),
    },
  ],
} satisfies OdsDemoPage;
