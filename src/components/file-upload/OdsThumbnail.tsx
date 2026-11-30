import type { HTMLAttributes } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import './OdsFileUpload.css';

/**
 * @sub [Sub] ODS Thumbnail – Figma: "✅ File Upload" (74825:10296)
 * 40px file preview: an image (Type=Image) or a file-type icon (Type=Icon).
 */
export interface OdsThumbnailProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma "Type" */
  type?: 'image' | 'icon';
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Image source for Type=Image */
  src?: string;
  alt?: string;
}

export function OdsThumbnail({ type = 'image', icon = 'draft-file', src, alt = '', className, ...rest }: OdsThumbnailProps) {
  return (
    <span className={['ods-thumbnail', `ods-thumbnail--${type}`, className].filter(Boolean).join(' ')} {...rest}>
      {type === 'image'
        ? src ? <img className="ods-thumbnail__image" src={src} alt={alt} /> : <span className="ods-thumbnail__placeholder" aria-hidden="true" />
        : <OdsIcon name={icon} label={alt || undefined} />}
    </span>
  );
}
