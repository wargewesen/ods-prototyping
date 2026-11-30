import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './OdsGlobalHeader.css';

/** @sub [Sub] ODS Global Header Language Select – Figma 68546:13694. A language toggle (aria-pressed). */
export interface OdsGlobalHeaderLanguageSelectProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Selected" */
  selected?: boolean;
}

export function OdsGlobalHeaderLanguageSelect({ label = 'EN', selected = false, className, ...rest }: OdsGlobalHeaderLanguageSelectProps) {
  return (
    <button type="button" aria-pressed={selected} className={['ods-gh-lang', selected && 'ods-gh-lang--selected', className].filter(Boolean).join(' ')} {...rest}>
      {label}
    </button>
  );
}
