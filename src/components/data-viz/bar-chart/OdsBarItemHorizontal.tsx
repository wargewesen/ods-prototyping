import { BarItem, type OdsBarItemBaseProps } from './barItem';

/**
 * ODS Bar Item Horizontal – Figma: "✅ Data Viz - Bar Chart" › ODS Bar Item Horizontal (83687:3193)
 * One bar of a horizontal bar chart. Fills its container; `fill` sets the bar length (0–1).
 */
export type OdsBarItemHorizontalProps = OdsBarItemBaseProps;

export function OdsBarItemHorizontal(props: OdsBarItemHorizontalProps) {
  return <BarItem direction="horizontal" {...props} />;
}
