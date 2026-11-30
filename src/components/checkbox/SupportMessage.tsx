import type { ReactNode } from 'react';
import { OdsSupportMessage } from '../support-message';

/** Internal: the nested "ODS Support Message" instance (Mode=Informative|Error) of the selection controls. */
export function SupportMessage({ id, mode, disabled, children }: { id?: string; mode: 'informative' | 'error'; disabled?: boolean; children: ReactNode }) {
  return <OdsSupportMessage id={id} mode={mode} disabled={disabled} helperText={children} />;
}
