import type { OdsDemoPage } from '../demo';
import { OdsVideoPlayer } from './OdsVideoPlayer';
import poster from './placeholder-poster.jpg';

export default {
  page: 'Video Player',
  status: 'ready',
  figmaPageId: '70144:8585',
  demos: [
    { title: 'Default (poster, close button, control panel)', render: () => <div style={{ width: 1000 }}><OdsVideoPlayer poster={poster} /></div> },
    {
      title: 'Show Close Button=False · Show Control Panel=False',
      render: () => (
        <>
          <div style={{ width: 480 }}><OdsVideoPlayer poster={poster} showCloseButton={false} /></div>
          <div style={{ width: 480 }}><OdsVideoPlayer poster={poster} showControlPanel={false} /></div>
        </>
      ),
    },
  ],
} satisfies OdsDemoPage;
