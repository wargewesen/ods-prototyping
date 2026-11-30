// ODS Web Components – v2 entry point: `import { OdsButton } from '@ods/components/v2'`.
// Same library as './index' (`@ods/components`), but components that have a v2 are replaced by it.
// Local named re-exports take precedence over `export *`, so there is no ambiguity.
export * from './index';
export { OdsButton, type OdsButtonProps } from './button/v2';
