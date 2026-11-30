import type { OdsDemoPage } from '../demo';
import { OdsProgressStepper } from './OdsProgressStepper';
import { OdsProgressStepperItem, type OdsProgressStepperType } from './OdsProgressStepperItem';

const types: OdsProgressStepperType[] = ['success', 'error', 'current', 'next', 'pending'];
const row = { display: 'flex', width: '100%' } as const;
const col = { display: 'flex', flexDirection: 'column', width: 308 } as const;

export default {
  page: 'Progress Stepper',
  status: 'ready',
  figmaPageId: '52942:568',
  demos: [
    ...(['standard', 'small'] as const).map((size) => ({
      title: `Variant=Horizontal, Size=${size}`,
      render: () => (
        <div style={row} data-variant={`Variant=Horizontal, Size=${size}`}>
          {types.map((t, i) => <OdsProgressStepper key={t} size={size} type={t} number={String(i + 1)} label={`Step ${i + 1}`} text={t} showDivider={i < types.length - 1} />)}
        </div>
      ),
    })),
    ...(['standard', 'small'] as const).map((size) => ({
      title: `Variant=Vertical, Size=${size}`,
      render: () => (
        <div style={col} data-variant={`Variant=Vertical, Size=${size}`}>
          {types.slice(0, 3).map((t, i) => <OdsProgressStepper key={t} variant="vertical" size={size} type={t} number={String(i + 1)} label={`Step ${i + 1}`} text="Text" showDivider={i < 2} />)}
        </div>
      ),
    })),
    {
      title: '[Sub] ODS Progress Stepper Item – Type × Size (interactive)',
      render: () => (['standard', 'small'] as const).map((size) => (
        <div key={size} style={{ display: 'flex', gap: 8 }}>
          {types.map((t) => <OdsProgressStepperItem key={t} type={t} size={size} onClick={() => {}} />)}
        </div>
      )),
    },
  ],
} satisfies OdsDemoPage;
