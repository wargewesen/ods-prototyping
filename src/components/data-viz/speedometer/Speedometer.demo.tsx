import type { OdsDemoPage } from '../../demo';
import { OdsSpeedometer, OdsSpeedometerCycleLineIndicator, OdsSpeedometerContentSlot } from '.';

const row = { display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center' } as const;

export default {
  page: 'Speedometer',
  group: 'Data Viz',
  status: 'ready',
  figmaPageId: '96963:33772',
  demos: [
    {
      title: 'ODS Speedometer – default (value 7 on the Figma metric scale)',
      render: () => <OdsSpeedometer label="Download speed" value={7} />,
    },
    {
      title: 'ODS Speedometer – values, Colour=Secondary, Show Metrics / Show Content off',
      render: () => (
        <div style={row}>
          <OdsSpeedometer size={300} label="Download speed" value={134} />
          <OdsSpeedometer size={300} label="Upload speed" value={42} colour="secondary" />
          <OdsSpeedometer size={300} label="Latency" value={30} metrics={[0, 20, 40, 60, 80, 100]} unit="ms" showMetrics={false} />
          <OdsSpeedometer size={300} label="Signal" value={60} metrics={[0, 25, 50, 75, 100]} showContent={false} />
        </div>
      ),
    },
    {
      title: '[Sub] ODS Speedometer Cycle Line Indicator – Percentage × Colour',
      render: () => (['neutral', 'secondary'] as const).map((c) => (
        <div key={c} style={row}>
          {[0, 25, 50, 75, 100].map((p) => <OdsSpeedometerCycleLineIndicator key={p} percentage={p} colour={c} data-variant={`Percentage=${p}, Colour=${c}`} />)}
          {[0, 25, 50, 75, 100].map((p) => <OdsSpeedometerCycleLineIndicator key={`l${p}`} percentage={p} colour={c} size={120} />)}
        </div>
      )),
    },
    {
      title: '[Sub] ODS Speedometer Content Slot – Show Helper Text',
      render: () => <div style={row}><OdsSpeedometerContentSlot /><OdsSpeedometerContentSlot title="98" showHelperText={false} /></div>,
    },
  ],
} satisfies OdsDemoPage;
