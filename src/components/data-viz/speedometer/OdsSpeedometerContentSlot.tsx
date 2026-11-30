import type { HTMLAttributes, ReactNode } from 'react';
import './OdsSpeedometer.css';

/**
 * @sub [Sub] ODS Speedometer Content Slot – Figma: "✅ Data Viz - Speedometer" › (96963:33946)
 * Value (Title S) + helper text (Body S Regular, recessive) in the centre of the speedometer.
 */
export interface OdsSpeedometerContentSlotProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma "Title" */
  title?: ReactNode;
  /** Figma "Helper Text" */
  helperText?: ReactNode;
  /** Figma "Show Helper Text" */
  showHelperText?: boolean;
}

export function OdsSpeedometerContentSlot({ title = '134', helperText = 'mb/s', showHelperText = true, className, ...rest }: OdsSpeedometerContentSlotProps) {
  return (
    <div className={['ods-speedometer-content', className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-speedometer-content__title">{title}</span>
      {showHelperText ? <span className="ods-speedometer-content__helper">{helperText}</span> : null}
    </div>
  );
}
