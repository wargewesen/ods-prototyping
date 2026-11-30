import type { OdsDemoPage } from '../demo';
import { OdsButton } from '../button';
import { OdsSideNavigation } from './OdsSideNavigation';
import { OdsSideNavigationItem } from './OdsSideNavigationItem';
import { OdsSideNavigationSubitem } from './OdsSideNavigationSubitem';

import { OdsAvatar } from '../avatar';

const avatar = <OdsAvatar size="medium" showBadge />;

const items = (
  <>
    <OdsSideNavigationItem label="Home" active />
    <OdsSideNavigationItem label="Products" parent defaultExpanded>
      <OdsSideNavigationSubitem label="Phones" active />
      <OdsSideNavigationSubitem label="Tablets" showBadge />
      <OdsSideNavigationSubitem label="Archive" locked />
    </OdsSideNavigationItem>
    <OdsSideNavigationItem label="Messages" showBadge />
    <OdsSideNavigationItem label="Billing" locked />
    <OdsSideNavigationItem label="Settings" />
    <OdsSideNavigationItem label="Help" />
  </>
);

const frame = (w: number) => ({ width: w, height: 611, display: 'flex' }) as const;

export default {
  page: 'Side Navigation',
  status: 'ready',
  figmaPageId: '65780:2030',
  demos: [
    {
      title: 'Expanded=True | False (click the toggle)',
      render: () => (
        <>
          <div style={frame(401)} data-variant="Expanded=True">
            <OdsSideNavigation bottomLeftSlot={avatar} bottomActionSlot={<OdsButton variant="outline" size="small" label="Log out" rightIcon buttonIcon="logout" />}>{items}</OdsSideNavigation>
          </div>
          <div style={frame(401)} data-variant="Expanded=False">
            <OdsSideNavigation defaultExpanded={false} bottomLeftSlot={avatar}>{items}</OdsSideNavigation>
          </div>
        </>
      ),
    },
    {
      title: 'Scrollable × Show Bottom Bar=False',
      render: () => (
        <div style={{ ...frame(320), height: 360 }} data-variant="Scrollable=True, Show Bottom Bar=False">
          <OdsSideNavigation scrollable showBottomBar={false}>{items}{items}</OdsSideNavigation>
        </div>
      ),
    },
    {
      title: '[Sub] ODS Side Navigation Item / Subitem – states',
      render: () => (
        <ul style={{ width: 400, margin: 0, padding: 0 }}>
          <OdsSideNavigationItem navExpanded label="Standard" />
          <OdsSideNavigationItem navExpanded label="Active" active />
          <OdsSideNavigationItem navExpanded label="Locked" locked />
          <OdsSideNavigationItem navExpanded label="Badge" showBadge />
          <OdsSideNavigationItem navExpanded label="Parent (collapsed)" parent><OdsSideNavigationSubitem /></OdsSideNavigationItem>
          <OdsSideNavigationItem navExpanded label="Parent (expanded)" parent defaultExpanded>
            <OdsSideNavigationSubitem /><OdsSideNavigationSubitem active /><OdsSideNavigationSubitem locked /><OdsSideNavigationSubitem showBadge />
          </OdsSideNavigationItem>
          <OdsSideNavigationItem navExpanded={false} label="Collapsed active" active />
          <OdsSideNavigationItem navExpanded={false} label="Collapsed parent" parent active><OdsSideNavigationSubitem label="Sub" active /><OdsSideNavigationSubitem label="Sub 2" /></OdsSideNavigationItem>
        </ul>
      ),
    },
  ],
} satisfies OdsDemoPage;
