import type { HTMLAttributes } from 'react';
import './OdsLoadingBar.css';

/**
 * ODS Loading Bar – Figma: "✅ Loading Bar" › ODS Loading Bar (65780:10032)
 * Indeterminate 2px bar. The Figma "Status" variants Start → Second → Third → End are the
 * frames of a smart-animate loop (0.6s, 0.3s, 0.2s linear) – implemented as a CSS animation.
 */
export interface OdsLoadingBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Status" – pins the bar to one animation frame; omit for the running animation */
  status?: 'start' | 'second' | 'third' | 'end';
  /** Accessible label */
  label?: string;
}

export function OdsLoadingBar({ status, label = 'Loading', className, ...rest }: OdsLoadingBarProps) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-busy="true"
      className={['ods-loading-bar', status ? `ods-loading-bar--${status}` : 'ods-loading-bar--animated', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-loading-bar__stroke" />
    </div>
  );
}
