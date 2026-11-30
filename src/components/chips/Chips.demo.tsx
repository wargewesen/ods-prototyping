import type { OdsDemoPage } from '../demo';
import { OdsDismissibleChip } from './OdsDismissibleChip';
import { OdsFilterChip } from './OdsFilterChip';
import { OdsFilterChipDropdownItem } from './OdsFilterChipDropdownItem';
import { OdsToggleChip } from './OdsToggleChip';

const row = { display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' } as const;
const col = { display: 'flex', flexDirection: 'column', gap: 16 } as const;

export default {
  page: 'Chips',
  status: 'ready',
  figmaPageId: '823:7698',
  demos: [
    {
      title: 'ODS Dismissible Chip – Variant × Disabled',
      render: () => (
        <div style={col}>
          {[false, true].map((d) => (
            <div key={String(d)} style={row}>
              <OdsDismissibleChip variant="with-icon" disabled={d} />
              <OdsDismissibleChip variant="with-picture" disabled={d} />
              <OdsDismissibleChip variant="standard" disabled={d} />
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'ODS Filter Chip – Selected × Disabled × Expanded',
      render: () => (
        <div style={{ ...col, gap: 24 }}>
          <div style={row}>
            <OdsFilterChip />
            <OdsFilterChip selected />
            <OdsFilterChip disabled />
            <OdsFilterChip selected disabled />
          </div>
          <div style={{ ...row, alignItems: 'flex-start', minHeight: 190 }}>
            <OdsFilterChip defaultExpanded>
              <OdsFilterChipDropdownItem labelText="Option" />
              <OdsFilterChipDropdownItem labelText="Option" selected />
            </OdsFilterChip>
            <div style={{ marginLeft: 120 }}>
              <OdsFilterChip defaultExpanded selected />
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'ODS Toggle Chip – Selected × (Icon, Image, Loading, Disabled)',
      render: () => (
        <div style={col}>
          {[false, true].map((s) => (
            <div key={String(s)} style={row}>
              <OdsToggleChip selected={s} />
              <OdsToggleChip selected={s} showIcon={false} />
              <OdsToggleChip selected={s} showImage />
              <OdsToggleChip selected={s} loading />
              <OdsToggleChip selected={s} disabled />
            </div>
          ))}
        </div>
      ),
    },
    {
      title: '[Sub] ODS Filter Chip Dropdown Item – Selected × Disabled × Left Icon',
      render: () => (
        <div style={{ ...col, width: 200 }}>
          <OdsFilterChipDropdownItem />
          <OdsFilterChipDropdownItem selected />
          <OdsFilterChipDropdownItem showLeftIcon />
          <OdsFilterChipDropdownItem showLeftIcon selected />
          <OdsFilterChipDropdownItem disabled />
          <OdsFilterChipDropdownItem disabled selected />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
