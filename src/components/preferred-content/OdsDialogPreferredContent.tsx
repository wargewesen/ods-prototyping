import type { HTMLAttributes, ReactNode } from 'react';
import { OdsTextArea, type OdsTextAreaProps } from '../text-area';
import './OdsPreferredContent.css';

/**
 * [Pref Cont] ODS Dialog Preferred Content – Figma: "✅ Preferred Content" (48002:2632)
 * Dialog body: image + header + subtitle + body (General With Image) or body + ODS Text Area (Text Area Input).
 */
export interface OdsDialogPreferredContentProps extends Omit<HTMLAttributes<HTMLDivElement>, 'content'> {
  /** Figma "Heading" (the header text) */
  heading?: ReactNode;
  /** Figma "Subtitle" */
  subtitle?: ReactNode;
  /** Figma "Show Subtitle" */
  showSubtitle?: boolean;
  /** Figma "Content" */
  content?: ReactNode;
  /** Figma "Show Content" */
  showContent?: boolean;
  /** Figma "Show Image" */
  showImage?: boolean;
  /** Figma "Show header" */
  showHeader?: boolean;
  /** Figma "Type" */
  type?: 'general-with-image' | 'text-area-input';
  /** Image (ReactNode, e.g. <img>) or URL; a neutral placeholder is shown when omitted */
  image?: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  /** Props for the nested ODS Text Area (Type=Text Area Input) */
  textAreaProps?: OdsTextAreaProps;
}

export function OdsDialogPreferredContent({
  heading = 'Header', subtitle = 'Subtitle', showSubtitle = true,
  content = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi condimentum, erat eget imperdiet tempus, risus massa mollis nunc, eu convallis dolor enim vitae nisl.',
  showContent = true, showImage = true, showHeader = true, type = 'general-with-image', image, imageSrc, imageAlt = '', textAreaProps, className, ...rest
}: OdsDialogPreferredContentProps) {
  return (
    <div className={['ods-dialog-preferred-content', 'ods-pc-stack', 'ods-pc-gap-7', className].filter(Boolean).join(' ')} {...rest}>
      {type === 'general-with-image' ? (
        <>
          {showImage && (
            <div className="ods-dialog-preferred-content__image">
              {image ?? (imageSrc ? <img src={imageSrc} alt={imageAlt} /> : <span className="ods-dialog-preferred-content__placeholder" aria-hidden="true" />)}
            </div>
          )}
          {showHeader && <p className="ods-pc-text ods-pc-text--title-s">{heading}</p>}
          {showContent && (
            <div className="ods-pc-stack ods-pc-gap-5">
              {showSubtitle && <p className="ods-pc-text ods-pc-text--subtitle">{subtitle}</p>}
              <p className="ods-pc-text ods-pc-text--body-m">{content}</p>
            </div>
          )}
        </>
      ) : (
        <>
          {showContent && <p className="ods-pc-text ods-pc-text--body-m">{content}</p>}
          <OdsTextArea size="large" labelText="Label" showCounter={false} {...textAreaProps} />
        </>
      )}
    </div>
  );
}
