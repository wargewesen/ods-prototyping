import { OdsButton as OdsButtonV1, type OdsButtonProps as OdsButtonV1Props } from '../OdsButton';
import './OdsButton.css';

/**
 * ODS Button v2 – Figma: "✅ Button" › ODS Button (83657:1289), v2 shape (square corners).
 *
 * Versioning: v2 has the same name and the same props as v1, so consumers switch versions by
 * import path only:
 *   v1 – import { OdsButton } from '@ods/components'
 *   v2 – import { OdsButton } from '@ods/components/v2'
 * v2 renders v1 with the `ods-button--v2` modifier; ./OdsButton.css only overrides the corner
 * radius (--ods-radius-full → --ods-radius-zero). Everything else (variants, sizes, states,
 * loading, a11y) is v1's implementation.
 */
export type OdsButtonProps = OdsButtonV1Props;

export function OdsButton({ className, ...props }: OdsButtonProps) {
  return <OdsButtonV1 {...props} className={['ods-button--v2', className].filter(Boolean).join(' ')} />;
}
