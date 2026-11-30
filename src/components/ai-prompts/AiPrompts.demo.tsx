import type { OdsDemoPage } from '../demo';
import { OdsAiPrompt, type OdsAiPromptProps } from './OdsAiPrompt';

const types: [NonNullable<OdsAiPromptProps['type']>, string][] = [['top-icon-text', 'Top Icon + Text'], ['left-icon-text', 'Left Icon + Text'], ['text-only', 'Text Only']];
const variants = ['filled', 'outline', 'ghost'] as const;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const grid = { display: 'grid', gridTemplateColumns: 'repeat(3, 295px)', gap: 24, alignItems: 'start' } as const;

export default {
  page: 'AI Prompts',
  status: 'ready',
  figmaPageId: '70153:108',
  demos: [
    ...(['fill', 'hug'] as const).map((customWidth) => ({
      title: `Type × Variant (Custom Width=${cap(customWidth)})`,
      render: () => (
        <div style={grid}>
          {types.flatMap(([type, label]) => variants.map((variant) => (
            <div key={type + variant} data-variant={`Type=${label}, Variant=${cap(variant)}, Custom Width=${cap(customWidth)}`}>
              <OdsAiPrompt type={type} variant={variant} customWidth={customWidth} />
            </div>
          )))}
        </div>
      ),
    })),
    {
      title: 'Booleans: no description / no right icon',
      render: () => (
        <div style={grid}>
          <OdsAiPrompt title="Summarise my bill" showDescription={false} />
          <OdsAiPrompt type="left-icon-text" title="Find a tariff" description="Compare plans" showRightIcon={false} variant="outline" />
          <OdsAiPrompt type="text-only" title="Track my order" showDescription={false} variant="ghost" />
        </div>
      ),
    },
  ],
} satisfies OdsDemoPage;
