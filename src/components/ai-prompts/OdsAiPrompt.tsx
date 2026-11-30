import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import './OdsAiPrompt.css';

/**
 * ODS AI Prompt – Figma: "✅ AI Prompts" › ODS AI Prompt (70153:119)
 * A suggested prompt rendered as a button. Hover / pressed / focus are CSS states.
 */
export interface OdsAiPromptProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title' | 'type'> {
  /** Figma "Title" */
  title?: ReactNode;
  /** Figma "Show Description" */
  showDescription?: boolean;
  /** Figma "Description" */
  description?: ReactNode;
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Figma "Show Right Icon" */
  showRightIcon?: boolean;
  /** Figma "Right Icon" */
  rightIcon?: OdsIconName;
  /** Figma "Type" */
  type?: 'top-icon-text' | 'left-icon-text' | 'text-only';
  /** Figma "Variant" */
  variant?: 'filled' | 'outline' | 'ghost';
  /** Figma "Custom Width" */
  customWidth?: 'hug' | 'fill';
  /** HTML button type */
  buttonType?: 'button' | 'submit' | 'reset';
}

export function OdsAiPrompt({
  title = 'Title ', showDescription = true, description = 'Description text', icon = 'happy-person', showRightIcon = true,
  rightIcon = 'right-condensed', type = 'top-icon-text', variant = 'filled', customWidth = 'fill', buttonType = 'button',
  className, ...rest
}: OdsAiPromptProps) {
  const texts = (
    <span className="ods-ai-prompt__texts">
      <span className="ods-ai-prompt__title">{title}</span>
      {showDescription && <span className="ods-ai-prompt__description">{description}</span>}
    </span>
  );
  return (
    <button
      type={buttonType}
      className={['ods-ai-prompt', `ods-ai-prompt--${type}`, `ods-ai-prompt--${variant}`, `ods-ai-prompt--${customWidth}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className="ods-ai-prompt__bg" aria-hidden="true" />
      {type === 'text-only' ? texts : (
        <span className="ods-ai-prompt__container">
          <OdsIcon name={icon} size="small" className="ods-ai-prompt__icon" />
          {texts}
        </span>
      )}
      {showRightIcon && <OdsIcon name={rightIcon} size="small" className="ods-ai-prompt__icon ods-ai-prompt__right-icon" />}
    </button>
  );
}
