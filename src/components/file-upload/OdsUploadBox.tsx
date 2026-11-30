import { useId, useRef, useState, type DragEvent, type HTMLAttributes, type ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import { OdsButton } from '../button';
import './OdsFileUpload.css';

/**
 * ODS Upload Box – Figma: "✅ File Upload" › ODS Upload Box (74825:10254)
 * Drop zone + "Click to upload" button that opens the native file browser.
 * Hover/drag-over shows the dashed outline; focus ring follows the button's keyboard focus.
 */
export interface OdsUploadBoxProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Figma "Show Icon" */
  showIcon?: boolean;
  /** Figma "Title" */
  title?: ReactNode;
  /** Figma "Description" */
  description?: ReactNode;
  /** Figma "Info Text" */
  infoText?: ReactNode;
  /** Figma "Show Info Text" */
  showInfoText?: boolean;
  /** Figma "Show Description" */
  showDescription?: boolean;
  /** Button label (nested ODS Button) */
  buttonLabel?: string;
  /** Native file input options */
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  /** Called with files picked in the browser or dropped on the box */
  onFilesSelected?: (files: File[]) => void;
}

export function OdsUploadBox({
  icon = 'upload', showIcon = true, title = 'Choose a file or drag & drop it here', description = 'JPEG, PNG, PDF, and MP4 formats, up to 50MB',
  infoText = 'Opens file browser', showInfoText = true, showDescription = true, buttonLabel = 'Click to upload',
  accept, multiple, disabled, onFilesSelected, className, ...rest
}: OdsUploadBoxProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (!disabled && e.dataTransfer.files.length) onFilesSelected?.(Array.from(e.dataTransfer.files));
  };
  return (
    <div
      className={['ods-upload-box', dragging && 'ods-upload-box--dragging', className].filter(Boolean).join(' ')}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      {...rest}
    >
      <div className="ods-upload-box__icon-text">
        {showIcon && <OdsIcon className="ods-upload-box__icon" name={icon} />}
        <div className="ods-upload-box__text">
          <span className="ods-upload-box__title" id={`${id}-title`}>{title}</span>
          {showDescription && <span className="ods-upload-box__description" id={`${id}-desc`}>{description}</span>}
        </div>
      </div>
      <div className="ods-upload-box__button-text">
        <OdsButton
          variant="secondary"
          size="small"
          label={buttonLabel}
          disabled={disabled}
          aria-describedby={[`${id}-title`, showDescription && `${id}-desc`, showInfoText && `${id}-info`].filter(Boolean).join(' ')}
          onClick={() => input.current?.click()}
        />
        {showInfoText && <span className="ods-upload-box__info" id={`${id}-info`}>{infoText}</span>}
      </div>
      <input
        ref={input}
        type="file"
        className="ods-upload-box__input"
        tabIndex={-1}
        aria-hidden="true"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(e) => { if (e.target.files?.length) onFilesSelected?.(Array.from(e.target.files)); e.target.value = ''; }}
      />
    </div>
  );
}
