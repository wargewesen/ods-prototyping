import { ResultList, type OdsSearchResultListLXxlProps } from './OdsSearchResultListLXxl';

/**
 * @sub [Sub] ODS Search Result List S-M – Figma: "✅ Search" › 60635:6340
 * Listbox wrapper for ODS Result Item Small rows.
 */
export type OdsSearchResultListSMProps = OdsSearchResultListLXxlProps;

export function OdsSearchResultListSM(props: OdsSearchResultListSMProps) {
  return <ResultList {...props} breakpoint="s-m" />;
}
