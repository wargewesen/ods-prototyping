import { useState } from 'react';
import type { OdsDemoPage } from '../demo';
import { OdsFileUpload } from './OdsFileUpload';
import { OdsUploadBox } from './OdsUploadBox';
import { OdsThumbnail } from './OdsThumbnail';

const col = { display: 'flex', flexDirection: 'column', gap: 16, width: 653 } as const;

function Interactive() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <div style={col}>
      <OdsUploadBox multiple onFilesSelected={(f) => setFiles((prev) => [...prev, ...f])} />
      {files.map((f, i) => (
        <OdsFileUpload key={i} type="simple" loading={false} label={f.name} thumbnail={{ type: 'icon' }} onRemove={() => setFiles(files.filter((_, j) => j !== i))} />
      ))}
    </div>
  );
}

export default {
  page: 'File Upload',
  status: 'ready',
  figmaPageId: '74825:9783',
  demos: [
    {
      title: 'ODS File Upload – Type × Subtle',
      render: () => (
        <div style={col}>
          {(['extended', 'simple'] as const).flatMap((type) => [false, true].map((subtle) => (
            <OdsFileUpload key={type + subtle} type={type} subtle={subtle} label="Filename" thumbnail={{ type: subtle ? 'icon' : 'image' }} data-variant={`Type=${type}, Subtle=${subtle}`} />
          )))}
          <OdsFileUpload type="simple" loading={false} showThumbnail={false} label="contract-2024.pdf" />
        </div>
      ),
    },
    { title: 'ODS Upload Box – State (hover / press / focus the button)', render: () => <div style={col}><OdsUploadBox /><OdsUploadBox showIcon={false} showDescription={false} showInfoText={false} /></div> },
    { title: '[Sub] ODS Thumbnail – Type', render: () => <div style={{ display: 'flex', gap: 16 }}><OdsThumbnail type="image" /><OdsThumbnail type="icon" /></div> },
    { title: 'Interactive: pick or drop files', render: () => <Interactive /> },
  ],
} satisfies OdsDemoPage;
