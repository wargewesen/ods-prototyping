import { BarItem, type OdsBarItemBaseProps } from './barItem';

/**
 * ODS Bar Item Vertical – Figma: "✅ Data Viz - Bar Chart" › ODS Bar Item Vertical (83687:3042)
 * One bar of a column chart. Fills its container; `fill` sets the bar height (0–1).
 */
export type OdsBarItemVerticalProps = OdsBarItemBaseProps;

export function OdsBarItemVertical(props: OdsBarItemVerticalProps) {
  return <BarItem direction="vertical" {...props} />;
}
