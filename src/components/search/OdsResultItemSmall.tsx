import { ResultItem, type OdsResultItemLargeProps } from './OdsResultItemLarge';

/**
 * @sub [Sub] ODS Result Item Small – Figma: "✅ Search" › 60635:6460
 * Same as the Large item with a 48px icon container (S-M breakpoint).
 */
export type OdsResultItemSmallProps = OdsResultItemLargeProps;

export function OdsResultItemSmall(props: OdsResultItemSmallProps) {
  return <ResultItem {...props} size="small" />;
}
