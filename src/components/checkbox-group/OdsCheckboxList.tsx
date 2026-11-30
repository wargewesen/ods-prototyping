import { Children, type HTMLAttributes, type ReactNode } from 'react';
import { OdsCheckbox } from '../checkbox';
import './OdsCheckboxList.css';

interface ListBaseProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "List Items" – number of placeholder rows rendered when no children are given */
  listItems?: '2' | '3' | '4' | '5';
  /** The ODS Checkbox rows */
  children?: ReactNode;
}

function List({ size, listItems = '2', children, className, ...rest }: ListBaseProps & { size: 'large' | 'small' }) {
  const rows = Children.count(children) ? children : Array.from({ length: Number(listItems) }, (_, i) => <OdsCheckbox key={i} size={size} />);
  return (
    <div className={['ods-checkbox-list', `ods-checkbox-list--${size}`, className].filter(Boolean).join(' ')} {...rest}>
      {rows}
    </div>
  );
}

/**
 * @sub [Sub] ODS Checkbox List Large – Figma: "✅ Checkbox Group" (47890:11205)
 * Vertical list of large ODS Checkbox rows.
 */
export type OdsCheckboxListLargeProps = ListBaseProps;
export function OdsCheckboxListLarge(props: OdsCheckboxListLargeProps) {
  return <List size="large" {...props} />;
}

/**
 * @sub [Sub] ODS Checkbox List Small – Figma: "✅ Checkbox Group" (47890:11234)
 * Vertical list of small ODS Checkbox rows.
 */
export type OdsCheckboxListSmallProps = ListBaseProps;
export function OdsCheckboxListSmall(props: OdsCheckboxListSmallProps) {
  return <List size="small" {...props} />;
}
