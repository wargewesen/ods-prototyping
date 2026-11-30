import type { OdsDemoPage } from '../demo';
import { OdsDivider } from './OdsDivider';

const box = { width: 332 } as const;
const vbox = { height: 79, display: 'flex' } as const;

export default {
  page: 'Divider',
  status: 'ready',
  figmaPageId: '901:5914',
  demos: [
    {
      title: 'Variant=Horizontal × Inset × Spacing',
      render: () =>
        [false, true].flatMap((spacing) => [false, true].map((inset) => (
          <div key={`${inset}${spacing}`} style={box} data-variant={`Variant=Horizontal, Inset=${inset ? 'True' : 'False'}, Spacing=${spacing ? 'True' : 'False'}`}>
            <OdsDivider inset={inset} spacing={spacing} />
          </div>
        ))),
    },
    {
      title: 'Variant=Vertical × Inset × Spacing',
      render: () =>
        [false, true].flatMap((spacing) => [false, true].map((inset) => (
          <div key={`${inset}${spacing}`} style={vbox} data-variant={`Variant=Vertical, Inset=${inset ? 'True' : 'False'}, Spacing=${spacing ? 'True' : 'False'}`}>
            <OdsDivider variant="vertical" inset={inset} spacing={spacing} />
          </div>
        ))),
    },
  ],
} satisfies OdsDemoPage;
