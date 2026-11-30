import type { ReactNode } from 'react';

/** Figma "[Figma only] ODS Donut Description" – Title + Description in the centre of the chart. */
export function DonutText({ title, description, showTitle, showSmallDescription }: { title?: ReactNode; description?: ReactNode; showTitle: boolean; showSmallDescription: boolean }) {
  if (!(showTitle && title != null) && !(showSmallDescription && description != null)) return null;
  return (
    <div className="ods-donut-chart__text" aria-hidden="true">
      {showTitle && title != null ? <span className="ods-donut-chart__title">{title}</span> : null}
      {showSmallDescription && description != null ? <span className="ods-donut-chart__description">{description}</span> : null}
    </div>
  );
}
