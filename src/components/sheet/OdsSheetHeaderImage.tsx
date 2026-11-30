import type { HTMLAttributes, ReactNode } from 'react';
import './OdsSheetHeaderImage.css';

/**
 * @sub ODS Sheet Header Image – Figma: "✅ Sheet" › [Sub] ODS Sheet Header Image (108385:2644)
 * Title row of ODS Sheet Image (below the image). Scrolled = compact title with elevation.
 */
export interface OdsSheetHeaderImageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma "Scrolled" */
  scrolled?: boolean;
  /** Title text ("Title Text" of the nested Figma header title) */
  title?: ReactNode;
  /** id for aria-labelledby */
  titleId?: string;
}

export function OdsSheetHeaderImage({ scrolled = false, title = 'Title', titleId, className, ...rest }: OdsSheetHeaderImageProps) {
  return (
    <div className={['ods-sheet-header-image', scrolled && 'ods-sheet-header-image--scrolled', className].filter(Boolean).join(' ')} {...rest}>
      <h2 className="ods-sheet-header-image__title" id={titleId}>{title}</h2>
    </div>
  );
}
