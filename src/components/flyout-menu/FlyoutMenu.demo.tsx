import type { OdsDemoPage } from '../demo';
import { OdsFlyoutListContainerLarge, OdsFlyoutListContainerSmall } from './OdsFlyoutListContainer';
import { OdsFlyoutListItemLarge, OdsFlyoutListItemSmall, type OdsFlyoutListItemProps } from './OdsFlyoutListItem';
import { OdsFlyoutMenu } from './OdsFlyoutMenu';

const variants: NonNullable<OdsFlyoutListItemProps['variant']>[] = ['standard', 'checked', 'cascade', 'buttons'];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const col = (w: number) => ({ display: 'flex', flexDirection: 'column', gap: 8, width: w }) as const;

const level1 = (Item: typeof OdsFlyoutListItemLarge) => (
  <>
    <Item label="Account" showIconBefore iconBefore="user" />
    <Item label="Language" variant="cascade" />
    <Item label="Notifications" variant="checked" />
  </>
);
const level2 = (Item: typeof OdsFlyoutListItemLarge) => (<><Item label="English" variant="checked" /><Item label="Deutsch" /></>);

export default {
  page: 'Flyout Menu',
  status: 'ready',
  figmaPageId: '47943:9609',
  demos: [
    ...(['large', 'small'] as const).map((size) => ({
      title: `ODS Flyout Menu – Menu Size=${cap(size)} × Expanded`,
      render: () => {
        const Item = size === 'large' ? OdsFlyoutListItemLarge : OdsFlyoutListItemSmall;
        return (
          <div style={{ display: 'flex', gap: 16, minHeight: size === 'large' ? 330 : 220, width: '100%' }}>
            <div data-variant={`Menu Size=${cap(size)}, Expanded=Closed`}><OdsFlyoutMenu menuSize={size}>{level1(Item)}</OdsFlyoutMenu></div>
            <div data-variant={`Menu Size=${cap(size)}, Disabled=True`}><OdsFlyoutMenu menuSize={size} disabled /></div>
            <div data-variant={`Menu Size=${cap(size)}, Expanded=1st Level`} style={{ width: size === 'large' ? 340 : 260 }}>
              <OdsFlyoutMenu menuSize={size} defaultExpanded="1st-level" secondLevel={level2(Item)}>{level1(Item)}</OdsFlyoutMenu>
            </div>
            <div data-variant={`Menu Size=${cap(size)}, Expanded=2nd Level`}>
              <OdsFlyoutMenu menuSize={size} defaultExpanded="2nd-level" secondLevel={level2(Item)}>{level1(Item)}</OdsFlyoutMenu>
            </div>
          </div>
        );
      },
    })),
    ...(['large', 'small'] as const).map((size) => ({
      title: `[Sub] ODS Flyout List Item ${cap(size)} – Variant × Disabled`,
      render: () => {
        const Item = size === 'large' ? OdsFlyoutListItemLarge : OdsFlyoutListItemSmall;
        return [false, true].map((disabled) => (
          <div key={String(disabled)} style={col(size === 'large' ? 320 : 240)} role="menu" aria-label="Demo">
            {variants.map((v) => (
              <div key={v} data-variant={`Variant=${cap(v)}, Disabled=${disabled ? 'True' : 'False'}`}>
                <Item variant={v} disabled={disabled} showHelperText={v === 'standard'} showIconBefore={v !== 'buttons'} showIconAfter={v === 'standard'} />
              </div>
            ))}
          </div>
        ));
      },
    })),
    {
      title: '[Sub] ODS Flyout List Container – Items × Loading',
      render: () => [
        <OdsFlyoutListContainerLarge key="l2" items="2">{[1, 2].map((i) => <OdsFlyoutListItemLarge key={i} />)}</OdsFlyoutListContainerLarge>,
        <OdsFlyoutListContainerLarge key="ls" items="scroll">{[1, 2, 3, 4, 5, 6].map((i) => <OdsFlyoutListItemLarge key={i} label={`Option ${i}`} />)}</OdsFlyoutListContainerLarge>,
        <OdsFlyoutListContainerLarge key="ll" loading />,
        <OdsFlyoutListContainerSmall key="s3" items="3">{[1, 2, 3].map((i) => <OdsFlyoutListItemSmall key={i} />)}</OdsFlyoutListContainerSmall>,
        <OdsFlyoutListContainerSmall key="ss" items="scroll">{[1, 2, 3, 4, 5, 6].map((i) => <OdsFlyoutListItemSmall key={i} label={`Option ${i}`} />)}</OdsFlyoutListContainerSmall>,
        <OdsFlyoutListContainerSmall key="sl" loading />,
      ],
    },
  ],
} satisfies OdsDemoPage;
