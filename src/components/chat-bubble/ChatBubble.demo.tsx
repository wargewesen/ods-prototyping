import type { OdsDemoPage } from '../demo';
import { OdsButton } from '../button';
import { OdsLink } from '../link';
import { OdsChatBubble } from './OdsChatBubble';
import { OdsTypingAnimation } from './OdsTypingAnimation';

const box = { width: 360 } as const;
const Reactions = () => (
  <>
    <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="thumbs-up" label="Helpful" />
    <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="thumbs-down" label="Not helpful" />
    <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="copy-paste" label="Copy" />
  </>
);

export default {
  page: 'Chat Bubble',
  status: 'ready',
  figmaPageId: '74811:4167',
  demos: [
    {
      title: 'Variant=Incoming | Outgoing',
      render: () => (
        <div style={{ ...box, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div data-variant="Variant=Incoming"><OdsChatBubble actionSlot={<Reactions />} /></div>
          <div data-variant="Variant=Outgoing"><OdsChatBubble variant="outgoing" actionSlot={<OdsLink label="Resend" type="secondary" href="#" />} /></div>
        </div>
      ),
    },
    {
      title: 'Message groups, typing and booleans',
      render: () => (
        <div style={{ ...box, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <OdsChatBubble messages={['Hi! How can I help you today?', 'You can ask me about your contract, bills or devices.']} showActions={false} />
          <OdsChatBubble variant="outgoing" messages={['When is my next bill due?']} showHelperText={false} showFooter={false} />
          <OdsChatBubble typing messages={[]} showFooter={false} />
          <OdsChatBubble showAvatar={false} showFooter={false} />
        </div>
      ),
    },
    {
      title: '[Sub] ODS Typing Animation – Position (and animated)',
      render: () => (['three', 'two', 'one'] as const).map((p) => (
        <span key={p} data-variant={`Position=${p[0].toUpperCase()}${p.slice(1)}`}><OdsTypingAnimation position={p} /></span>
      )).concat([<span key="a"><OdsTypingAnimation /></span>]),
    },
  ],
} satisfies OdsDemoPage;
