import type { HTMLAttributes, ReactNode } from 'react';
import type { OdsIconName } from '../../icons';
import { ListRowLead, ListRowText } from './listRowParts';
import './OdsListRowStandard.css';

/**
 * ODS List Row Standard – Figma: "✅ List Row" › ODS List Row Standard (26710:6020)
 * Static (non-interactive) row with label and description columns.
 */
export interface OdsListRowStandardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma "Variant" */
  variant?: 'standard' | 'image' | 'icon';
  /** Figma "Label Title" */
  labelTitle?: ReactNode;
  /** Figma "Show Label Text" */
  showLabelText?: boolean;
  /** Figma "Label Text" */
  labelText?: ReactNode;
  /** Figma "Show Description Title" – shows the right-hand description column */
  showDescriptionTitle?: boolean;
  /** Figma "Description Title" */
  descriptionTitle?: ReactNode;
  /** Figma "Show Description Text" */
  showDescriptionText?: boolean;
  /** Figma "Description Text" */
  descriptionText?: ReactNode;
  /** Figma "Icon" (Variant=Icon) */
  icon?: OdsIconName;
  /** Image source (Variant=Image) */
  image?: string;
  /** Alt text for `image` */
  imageAlt?: string;
}

export function OdsListRowStandard({
  variant = 'standard',
  labelTitle = 'Label',
  showLabelText = true,
  labelText = 'Label Body',
  showDescriptionTitle = true,
  descriptionTitle = 'Description',
  showDescriptionText = true,
  descriptionText = 'Description Body',
  icon = 'phone',
  image,
  imageAlt,
  className,
  ...rest
}: OdsListRowStandardProps) {
  return (
    <div className={['ods-list-row', 'ods-list-row-standard', `ods-list-row-standard--${variant}`, className].filter(Boolean).join(' ')} {...rest}>
      <ListRowLead variant={variant} icon={icon} image={image} imageAlt={imageAlt} />
      <span className="ods-list-row__texts">
        <ListRowText title={labelTitle} body={labelText} showBody={showLabelText} />
        {showDescriptionTitle ? <ListRowText title={descriptionTitle} body={descriptionText} showBody={showDescriptionText} end /> : null}
      </span>
    </div>
  );
}
