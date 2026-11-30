import type { HTMLAttributes, ReactNode } from 'react';
import { OdsButton } from '../button';
import { OdsProgressBar } from '../progress-bar';
import { OdsLoadingSpinner } from '../loading-spinner';
import { OdsThumbnail, type OdsThumbnailProps } from './OdsThumbnail';
import './OdsFileUpload.css';

/**
 * ODS File Upload – Figma: "✅ File Upload" › ODS File Upload (74825:10304)
 * One uploaded / uploading file: thumbnail, filename (Simple) or progress bar (Extended), and a remove button.
 */
export interface OdsFileUploadProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Show Thumbnail" */
  showThumbnail?: boolean;
  /** Figma "Label" – file name */
  label?: ReactNode;
  /** Figma "Loading" – spinner next to the file name (Type=Simple) */
  loading?: boolean;
  /** Figma "Type" */
  type?: 'extended' | 'simple';
  /** Figma "Subtle" – card-subtle background for use on subtle surfaces */
  subtle?: boolean;
  /** Thumbnail props (Type=Image with `src`, or Type=Icon) */
  thumbnail?: OdsThumbnailProps;
  /** Upload progress 0–100 (Type=Extended) */
  progress?: number;
  /** Progress helper text, e.g. "60 KB of 120 KB" (Type=Extended) */
  helperText?: ReactNode;
  /** Progress counter text (defaults to "<progress>%") */
  counterText?: ReactNode;
  /** Remove/cancel handler for the close button */
  onRemove?: () => void;
  /** Accessible label of the close button */
  removeLabel?: string;
}

export function OdsFileUpload({
  showThumbnail = true, label = 'Filename', loading = true, type = 'extended', subtle = false, thumbnail, progress = 50,
  helperText = '60 KB of 120 KB', counterText, onRemove, removeLabel = 'Remove file', className, ...rest
}: OdsFileUploadProps) {
  return (
    <div className={['ods-file-upload', `ods-file-upload--${type}`, subtle && 'ods-file-upload--subtle', className].filter(Boolean).join(' ')} {...rest}>
      <div className="ods-file-upload__content">
        <div className="ods-file-upload__main">
          {showThumbnail && <OdsThumbnail {...thumbnail} />}
          {type === 'extended' ? (
            <OdsProgressBar
              className="ods-file-upload__progress"
              size="small"
              labelText={label}
              value={progress}
              counterText={counterText ?? `${Math.round(progress)}%`}
              helperText={helperText}
              showExtraData={false}
            />
          ) : (
            <div className="ods-file-upload__text">
              <span className="ods-file-upload__name">{label}</span>
              {loading && <OdsLoadingSpinner size="small" variant="standard" labelText="Uploading" />}
            </div>
          )}
        </div>
        <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="close" label={removeLabel} aria-label={removeLabel} onClick={onRemove} />
      </div>
    </div>
  );
}
