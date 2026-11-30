import type { OdsDemoPage } from '../demo';
import { OdsStandardGlobalHeader } from './OdsStandardGlobalHeader';
import { OdsSlimGlobalHeader } from './OdsSlimGlobalHeader';
import { OdsSubtleGlobalHeader } from './OdsSubtleGlobalHeader';
import type { OdsGlobalHeaderViewport } from './GlobalHeaderBase';
import { OdsGlobalHeaderMenuButton } from './OdsGlobalHeaderMenuButton';
import { OdsGlobalHeaderMenuLabel } from './OdsGlobalHeaderMenuLabel';
import { OdsGlobalHeaderNavigationLink } from './OdsGlobalHeaderNavigationLink';
import { OdsGlobalHeaderLanguageSelect } from './OdsGlobalHeaderLanguageSelect';
import { OdsGlobalHeaderFlyoutMenu } from './OdsGlobalHeaderFlyoutMenu';
import { OdsMegaMenu } from './OdsMegaMenu';
import { OdsProfileMenu } from './OdsProfileMenu';
import { OdsGlobalHeaderTabletMobileMenu } from './OdsGlobalHeaderTabletMobileMenu';
import type { OdsGlobalHeaderTopic } from './types';

const widths: Record<string, number> = { 'xxl-large-desktop': 1680, 'xl-desktop': 1440, 'l-laptop': 1040, 'm-tablet': 768, 's-mobile': 360 };
const w = (v: OdsGlobalHeaderViewport) => widths[v.replace('-scrolled', '')];
// Figma frames are up to 1680px wide – scaled down for the gallery
const frame = (v: OdsGlobalHeaderViewport) => ({ width: w(v), zoom: 0.68 }) as const;
const row = { display: 'flex', gap: 24, alignItems: 'flex-end', flexWrap: 'wrap' } as const;

const topics: OdsGlobalHeaderTopic[] = [
  { label: 'Products', megaMenu: undefined },
  { label: 'Services', flyout: [{ label: 'Option' }, { label: 'Option', children: [{ label: 'Option' }, { label: 'Option', children: [{ label: 'Option' }] }] }, { label: 'Option' }] },
  { label: 'Topic' }, { label: 'Topic' }, { label: 'Topic' }, { label: 'Topic' },
];

const stdViewports: OdsGlobalHeaderViewport[] = ['xxl-large-desktop', 'xxl-large-desktop-scrolled', 'xl-desktop', 'xl-desktop-scrolled', 'l-laptop', 'l-laptop-scrolled', 'm-tablet', 's-mobile'];

export default {
  page: 'Global Header',
  status: 'ready',
  figmaPageId: '1472:28266',
  demos: [
    {
      title: 'ODS Standard Global Header – Viewport',
      render: () => stdViewports.map((v) => <div key={v} style={frame(v)} data-variant={`Viewport=${v}`}><OdsStandardGlobalHeader viewport={v} /></div>),
    },
    {
      title: 'ODS Slim Global Header – Viewport',
      render: () => (['xxl-large-desktop', 'xl-desktop', 'l-laptop', 'm-tablet', 's-mobile'] as const).map((v) => <div key={v} style={frame(v)} data-variant={`Viewport=${v}`}><OdsSlimGlobalHeader viewport={v} /></div>),
    },
    {
      title: 'ODS Subtle Global Header – Viewport',
      render: () => (['xxl-large-desktop', 'xl-desktop', 'l-laptop', 'm-tablet', 's-mobile'] as const).map((v) => <div key={v} style={frame(v)} data-variant={`Viewport=${v}`}><OdsSubtleGlobalHeader viewport={v} /></div>),
    },
    {
      title: 'Interactive (responsive to its own width) – Mega Menu=True / Profile Menu=True',
      render: () => (
        <>
          <div style={{ width: '100%', paddingBottom: 420 }} data-variant="Mega Menu=True"><OdsStandardGlobalHeader topics={topics} megaMenu /></div>
          <div style={{ width: 360, paddingBottom: 560 }} data-variant="Viewport=S Mobile, Profile Menu=True"><OdsStandardGlobalHeader viewport="s-mobile" profileMenu /></div>
        </>
      ),
    },
    {
      title: '[Sub] Menu Button / Menu Label / Navigation Link / Language Select',
      render: () => (
        <div style={row}>
          <OdsGlobalHeaderMenuButton /><OdsGlobalHeaderMenuButton selected /><OdsGlobalHeaderMenuButton disabled showBadge={false} />
          <OdsGlobalHeaderMenuButton size="small" icon="shopping-cart" /><OdsGlobalHeaderMenuButton size="small" icon="menu" showBadge={false} selected />
          <OdsGlobalHeaderMenuLabel /><OdsGlobalHeaderMenuLabel selected /><OdsGlobalHeaderMenuLabel size="small" /><OdsGlobalHeaderMenuLabel size="small" selected />
          <OdsGlobalHeaderNavigationLink /><OdsGlobalHeaderNavigationLink active showIcon={false} />
          <OdsGlobalHeaderLanguageSelect selected /><OdsGlobalHeaderLanguageSelect label="DE" />
        </div>
      ),
    },
    { title: '[Sub] Global Header Flyout Menu – Level=3', render: () => <OdsGlobalHeaderFlyoutMenu level="3" /> },
    { title: '[Sub] Mega Menu – Columns=4', render: () => <div style={{ width: '100%' }}><OdsMegaMenu columns="4" /></div> },
    {
      title: '[Sub] Profile Menu – Viewport × Logged In',
      render: () => (
        <div style={row}>
          <OdsProfileMenu viewport="desktop" /><OdsProfileMenu viewport="desktop" loggedIn={false} />
          <div style={{ width: 360 }}><OdsProfileMenu viewport="mobile" loggedIn={false} /></div>
        </div>
      ),
    },
    {
      title: '[Sub] Global Header Tablet + Mobile Menu – Level',
      render: () => (['1', '2', '3'] as const).map((l) => <div key={l} style={{ width: 360 }}><OdsGlobalHeaderTabletMobileMenu level={l} /></div>),
    },
  ],
} satisfies OdsDemoPage;
