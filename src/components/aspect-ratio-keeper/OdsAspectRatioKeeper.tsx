import type { HTMLAttributes, ReactNode } from 'react';
import './OdsAspectRatioKeeper.css';

/**
 * ODS Aspect Ratio Keeper – Figma: "✅ Aspect Ratio Keeper" › ODS Aspect Ratio Keeper (6271:61164)
 * Invisible box that fills the available width and keeps the given aspect ratio (width:height).
 * Children (image, video, card media …) are stretched to cover the box.
 */
export interface OdsAspectRatioKeeperProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Aspect Ratio" (width-height) */
  aspectRatio?: '9-16' | '1-2' | '2-3' | '4-5' | '1-1' | '5-4' | '4-3' | '3-2' | '16-9' | '2-1' | '3-1';
  children?: ReactNode;
}

export function OdsAspectRatioKeeper({ aspectRatio = '9-16', className, children, ...rest }: OdsAspectRatioKeeperProps) {
  return (
    <div className={['ods-aspect-ratio-keeper', `ods-aspect-ratio-keeper--${aspectRatio}`, className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </div>
  );
}
