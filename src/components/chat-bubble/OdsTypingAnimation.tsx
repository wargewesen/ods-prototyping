import type { HTMLAttributes } from 'react';
import './OdsTypingAnimation.css';

/**
 * @sub ODS Typing Animation – Figma: "✅ Chat Bubble" › [Sub] ODS Typing Animation (108178:8491)
 * Three dots; `position` highlights one dot (static frame). Without `position` the highlight cycles (animated).
 */
export interface OdsTypingAnimationProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma "Position" – omit to animate */
  position?: 'one' | 'two' | 'three';
  /** Accessible label (announced as status) */
  label?: string;
}

export function OdsTypingAnimation({ position, label = 'Typing…', className, ...rest }: OdsTypingAnimationProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={['ods-typing-animation', position ? `ods-typing-animation--${position}` : 'ods-typing-animation--animated', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-typing-animation__dot" />
      <span className="ods-typing-animation__dot" />
      <span className="ods-typing-animation__dot" />
    </span>
  );
}
