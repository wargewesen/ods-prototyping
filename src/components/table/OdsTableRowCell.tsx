import type { ReactNode, TdHTMLAttributes } from 'react';
import type { OdsIconName } from '../../icons';
import { OdsButton } from '../button';
import { OdsLink } from '../link';
import { OdsProgressBar } from '../progress-bar';
import { OdsTagStatic } from '../tags';
import './OdsTableRowCell.css';

/**
 * @sub
 * ODS Table Row Cell – Figma: "✅ Table" › [Sub] ODS Table Row Cell (65727:3673)
 * `<td>` rendering one of the Figma cell types.
 */
export interface OdsTableRowCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  /** Figma "Type" */
  type?: 'link' | 'label' | 'slot' | 'tags' | 'action' | 'menu' | 'progress';
  /** Figma "Alignment" */
  alignment?: 'right' | 'left';
  /** Figma "Label" (label, link, tag and progress label text) */
  label?: ReactNode;
  /** Figma "Filled Cell" – false renders an empty cell */
  filledCell?: boolean;
  /** Figma "Show 2nd Tag" */
  show2ndTag?: boolean;
  /** Figma "Show 3rd Tag" */
  show3rdTag?: boolean;
  /** Figma "Show 4th Tag" */
  show4thTag?: boolean;
  /** Type=Link target */
  href?: string;
  /** Type=Progress value 0–100 */
  progress?: number;
  /** Type=Action icon */
  actionIcon?: OdsIconName;
  /** Type=Action / Menu button press */
  onAction?: () => void;
  /** Accessible name of the action / menu button */
  actionLabel?: string;
  /** Type=Slot content */
  children?: ReactNode;
}


export function OdsTableRowCell({
  type = 'label', alignment = 'left', label = 'Label', filledCell = true, show2ndTag = false, show3rdTag = false, show4thTag = false,
  href = '#', progress = 50, actionIcon = 'happy-person', onAction, actionLabel, className, children, ...rest
}: OdsTableRowCellProps) {
  let content: ReactNode = null;
  if (filledCell || type === 'slot' || type === 'action' || type === 'menu') {
    switch (type) {
      case 'label': content = <span className="ods-table-row-cell__label">{label}</span>; break;
      case 'slot': content = children; break;
      case 'tags': content = [true, show2ndTag, show3rdTag, show4thTag].map((s, i) => s && <OdsTagStatic key={i} type="subtle" size="standard" showIcon={alignment === 'left'} icon="checkmark" label={label} />); break;
      case 'link': content = <OdsLink type="secondary" label={label} href={href} alignment={alignment} />; break;
      case 'progress': content = <OdsProgressBar size="small" labelText={label} value={progress} showCounterText={false} showHelperText={false} showExtraData={false} />; break;
      case 'action': content = <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon={actionIcon} aria-label={actionLabel ?? 'Action'} onClick={onAction} />; break;
      case 'menu': content = <OdsButton variant="ghost" size="small" buttonType="icon-only" buttonIcon="more-small" aria-label={actionLabel ?? 'More actions'} aria-haspopup="menu" onClick={onAction} />; break;
    }
  }
  return (
    <td className={['ods-table-row-cell', `ods-table-row-cell--${type}`, `ods-table-row-cell--${alignment}`, className].filter(Boolean).join(' ')} {...rest}>
      <div className="ods-table-row-cell__inner">{content}</div>
    </td>
  );
}
