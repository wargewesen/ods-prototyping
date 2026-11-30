import type { HTMLAttributes, ReactNode } from 'react';
import { OdsIcon } from '../../icons';
import { OdsDataProgressTrack } from './OdsDataProgressTrack';
import './OdsProgressBar.css';

/**
 * ODS Progress Bar – Figma: "✅ Progress Bar" › ODS Progress Bar (7527:3604)
 * Shows the progress of a quantity (e.g. data used on a plan). To show extra data,
 * keep `showExtraData` on and pass `extraValue`.
 */
export interface OdsProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Size" */
  size?: 'small' | 'medium' | 'large';
  /** Figma "Mode" */
  mode?: 'standard' | 'highlight' | 'error' | 'success';
  /** Figma "Disabled" */
  disabled?: boolean;
  /** Figma "Show Label" */
  showLabel?: boolean;
  /** Figma "Label Text" */
  labelText?: ReactNode;
  /** Figma "Show Counter Text" (Standard/Highlight; Error/Success show an icon instead) */
  showCounterText?: boolean;
  /** Figma "Counter Text" */
  counterText?: ReactNode;
  /** Figma "Show Helper Text" */
  showHelperText?: boolean;
  /** Figma "Helper Text" */
  helperText?: ReactNode;
  /** Figma "Show Extra Data" */
  showExtraData?: boolean;
  /** Figma "Show Extra Data Label" */
  showExtraDataLabel?: boolean;
  /** Figma "Extra Data Text" */
  extraDataText?: ReactNode;
  /** Figma "Show Main Data Icon" (Error/Success) */
  showMainDataIcon?: boolean;
  /** Figma "Show Extra Data Icon" (Error/Success) */
  showExtraDataIcon?: boolean;
  /** Main track progress 0–100 (Figma uses 50 %, Success 100 %) */
  value?: number;
  /** Extra data track progress 0–100 (Figma 0 %, Success 100 %) */
  extraValue?: number;
}

export function OdsProgressBar({
  size = 'small',
  mode = 'standard',
  disabled = false,
  showLabel = true,
  labelText = 'Label',
  showCounterText = true,
  counterText = 'Counter text',
  showHelperText = true,
  helperText = 'Helper text',
  showExtraData = true,
  showExtraDataLabel = true,
  extraDataText = '+Extra data',
  showMainDataIcon = true,
  showExtraDataIcon = true,
  value = mode === 'success' ? 100 : 50,
  extraValue = mode === 'success' ? 100 : 0,
  className,
  ...rest
}: OdsProgressBarProps) {
  const iconMode = !disabled && (mode === 'error' || mode === 'success');
  const trackMode = disabled ? 'disabled' : mode;
  const icon = mode === 'error' ? 'warning' : 'success';
  return (
    <div
      className={['ods-progress-bar', `ods-progress-bar--${size}`, `ods-progress-bar--${mode}`, disabled && 'ods-progress-bar--disabled', className].filter(Boolean).join(' ')}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      <div className="ods-progress-bar__data">
        <div className="ods-progress-bar__main">
          <div className="ods-progress-bar__text">
            {showLabel ? <span className="ods-progress-bar__label">{labelText}</span> : <span className="ods-progress-bar__label" />}
            {iconMode
              ? showMainDataIcon && <OdsIcon className="ods-progress-bar__icon" name={icon} size="small" />
              : showCounterText && <span className="ods-progress-bar__counter">{counterText}</span>}
          </div>
          <OdsDataProgressTrack
            size={size}
            mode={trackMode}
            progress={disabled ? 0 : value}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={disabled ? 0 : value}
            aria-label={typeof labelText === 'string' ? labelText : undefined}
          />
        </div>
        {showExtraData ? (
          <div className="ods-progress-bar__extra">
            <div className="ods-progress-bar__extra-text">
              {iconMode
                ? showExtraDataIcon && <OdsIcon className="ods-progress-bar__icon" name={icon} size="small" />
                : showExtraDataLabel && <span className="ods-progress-bar__counter">{extraDataText}</span>}
            </div>
            <OdsDataProgressTrack size={size} mode={trackMode} progress={disabled ? 0 : extraValue} />
          </div>
        ) : null}
      </div>
      {showHelperText ? <span className="ods-progress-bar__helper">{helperText}</span> : null}
    </div>
  );
}
