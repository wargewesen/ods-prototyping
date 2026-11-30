import type { HTMLAttributes } from 'react';
import { OdsButton } from '../button';
import './OdsNavigationButton.css';

export interface OdsNavigationButtonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  /** Figma "Overflow Icon" – accent dot signalling more tabs in that direction */
  overflowIcon?: boolean;
  /** Figma "Overflow Direction" */
  overflowDirection?: 'left' | 'right';
  onClick?: () => void;
  /** Accessible label of the scroll button */
  buttonLabel?: string;
}

function make(size: 'large' | 'small', displayName: string) {
  function C({ overflowIcon = true, overflowDirection = 'left', onClick, buttonLabel, className, ...rest }: OdsNavigationButtonProps) {
    return (
      <div className={['ods-navigation-button', `ods-navigation-button--${size}`, className].filter(Boolean).join(' ')} {...rest}>
        <OdsButton
          variant="ghost"
          size={size}
          buttonType="icon-only"
          buttonIcon={overflowDirection === 'left' ? 'navigation-left' : 'navigation-right'}
          aria-label={buttonLabel ?? (overflowDirection === 'left' ? 'Scroll tabs left' : 'Scroll tabs right')}
          onClick={onClick}
        />
        {overflowIcon && <span className="ods-navigation-button__indicator" aria-hidden="true" />}
      </div>
    );
  }
  C.displayName = displayName;
  return C;
}

/** @sub [Sub] ODS Navigation Button Large – Figma 65778:11233 */
export const OdsNavigationButtonLarge = make('large', 'OdsNavigationButtonLarge');
export type OdsNavigationButtonLargeProps = OdsNavigationButtonProps;
/** @sub [Sub] ODS Navigation Button Small – Figma 65778:11240 */
export const OdsNavigationButtonSmall = make('small', 'OdsNavigationButtonSmall');
export type OdsNavigationButtonSmallProps = OdsNavigationButtonProps;
