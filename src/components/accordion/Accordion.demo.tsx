import type { OdsDemoPage } from '../demo';
import { OdsAccordion } from './OdsAccordion';

const box = { width: 481 } as const;
const text = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.';
const bool = (b: boolean) => (b ? 'True' : 'False');

export default {
  page: 'Accordion',
  status: 'ready',
  figmaPageId: '47890:13177',
  demos: (['large', 'small'] as const).map((size) => ({
    title: `Size=${size === 'large' ? 'Large' : 'Small'} × Expanded × Disabled`,
    render: () =>
      [
        [false, false],
        [true, false],
        [false, true],
      ].map(([expanded, disabled]) => (
        <div key={`${expanded}${disabled}`} style={box} data-variant={`Size=${size}, Expanded=${bool(expanded)}, Disabled=${bool(disabled)}`}>
          <OdsAccordion size={size} headerText="Header" defaultExpanded={expanded} disabled={disabled}>{text}</OdsAccordion>
        </div>
      )),
  })),
} satisfies OdsDemoPage;
