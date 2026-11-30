import type { OdsDemoPage } from '../demo';
import { OdsTabs } from './OdsTabs';
import { OdsTabElementLarge, OdsTabElementSmall } from './OdsTabElement';
import { OdsNavigationButtonLarge, OdsNavigationButtonSmall } from './OdsNavigationButton';

const counts = ['5', '4', '3', '2'] as const;
const row = { display: 'flex', gap: 24, alignItems: 'flex-end', flexWrap: 'wrap' } as const;

export default {
  page: 'Tabs',
  status: 'ready',
  figmaPageId: '1058:1804',
  demos: [
    ...(['small', 'large'] as const).flatMap((size) => (['hug', 'fill'] as const).map((variant) => ({
      title: `Variant=${variant} × Size=${size} × Number Of Tabs`,
      render: () => counts.map((n) => (
        <div key={n} style={{ width: '100%' }} data-variant={`Variant=${variant}, Size=${size}, Number Of Tabs=${n}`}>
          <OdsTabs variant={variant} size={size} numberOfTabs={n} label="Demo tabs" />
        </div>
      )),
    }))),
    {
      title: 'Interactive – icons, badge, disabled, dividing line, panels',
      render: () => (
        <div style={{ width: '100%' }}>
          <OdsTabs
            size="large"
            showDividingLine
            label="Account"
            tabs={[
              { label: 'Overview', icon: 'home', panel: 'Overview panel' },
              { label: 'Messages', showBadge: true, panel: 'Messages panel' },
              { label: 'Disabled', disabled: true, panel: 'never shown' },
              { label: 'Settings', panel: 'Settings panel' },
            ]}
          />
        </div>
      ),
    },
    {
      title: 'Overflow – Show Left/Right Nav Button',
      render: () => (
        <div style={{ width: 360 }}>
          <OdsTabs size="small" showLeftNavButtonSmall showRightNavButtonSmall showDividingLine tabs={Array.from({ length: 10 }, (_, i) => ({ label: `Tab ${i + 1}` }))} />
        </div>
      ),
    },
    {
      title: '[Sub] ODS Tab Element Large / Small – Selected × Disabled',
      render: () => (
        <div style={row}>
          <OdsTabElementLarge selected /><OdsTabElementLarge /><OdsTabElementLarge disabled /><OdsTabElementLarge showIcon showBadge selected />
          <OdsTabElementSmall selected /><OdsTabElementSmall /><OdsTabElementSmall disabled /><OdsTabElementSmall showIcon showBadge />
        </div>
      ),
    },
    {
      title: '[Sub] ODS Navigation Button Large / Small – Overflow Direction',
      render: () => (
        <div style={row}>
          <OdsNavigationButtonLarge overflowDirection="left" /><OdsNavigationButtonLarge overflowDirection="right" />
          <OdsNavigationButtonSmall overflowDirection="left" /><OdsNavigationButtonSmall overflowDirection="right" overflowIcon={false} />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
