import type { OdsDemoPage } from '../demo';
import { OdsAspectRatioKeeper, type OdsAspectRatioKeeperProps } from './OdsAspectRatioKeeper';

const ratios: NonNullable<OdsAspectRatioKeeperProps['aspectRatio']>[] = ['9-16', '1-2', '2-3', '4-5', '1-1', '5-4', '4-3', '3-2', '16-9', '2-1', '3-1'];
const fill = {
  background: 'var(--ods-colours-basic-background-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center',
  font: '600 12px sans-serif', color: 'var(--ods-colours-basic-text)',
} as const;

export default {
  page: 'Aspect Ratio Keeper',
  status: 'ready',
  figmaPageId: '41279:866',
  demos: [
    {
      title: 'Aspect Ratio (width 80px, filled for visibility)',
      render: () => (
        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {ratios.map((r) => (
            <div key={r} style={{ width: 80 }} data-variant={`Aspect Ratio=${r.replace('-', ':')}`}>
              <OdsAspectRatioKeeper aspectRatio={r}><span style={fill}>{r.replace('-', ':')}</span></OdsAspectRatioKeeper>
            </div>
          ))}
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
