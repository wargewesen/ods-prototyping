import type { ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import './OdsListRow.css';

/** Leading icon / image slot shared by the List Row sets. */
export function ListRowLead({ variant, icon, image, imageAlt = '' }: { variant: 'standard' | 'icon' | 'image'; icon: OdsIconName; image?: string; imageAlt?: string }) {
  if (variant === 'icon') return <span className="ods-list-row__lead ods-list-row__lead--icon"><OdsIcon name={icon} /></span>;
  if (variant === 'image')
    return (
      <span className="ods-list-row__lead ods-list-row__lead--image">
        {image ? <img className="ods-list-row__image" src={image} alt={imageAlt} /> : <span className="ods-list-row__image ods-list-row__image--empty" />}
      </span>
    );
  return null;
}

/** Title + optional body text column. */
export function ListRowText({ title, body, showBody, end = false }: { title: ReactNode; body: ReactNode; showBody: boolean; end?: boolean }) {
  return (
    <span className={['ods-list-row__col', end && 'ods-list-row__col--end'].filter(Boolean).join(' ')}>
      <span className="ods-list-row__title">{title}</span>
      {showBody ? <span className="ods-list-row__body">{body}</span> : null}
    </span>
  );
}
