import type { ReactNode } from 'react';
import { OdsSupportMessage } from '../support-message';

/** Internal: the nested "ODS Support Message" instance (../support-message) used by the input components. */
export function SupportMessage({ mode, disabled, children }: { mode: 'error' | 'informative' | 'success'; disabled?: boolean; children: ReactNode }) {
  return <OdsSupportMessage mode={mode} disabled={disabled} helperText={children} role={mode === 'error' ? 'alert' : undefined} />;
}
