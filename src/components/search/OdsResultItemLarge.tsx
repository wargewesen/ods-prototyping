import type { HTMLAttributes, ReactNode } from 'react';
import { OdsIcon, type OdsIconName } from '../../icons';
import './OdsResultItem.css';

/**
 * @sub [Sub] ODS Result Item Large – Figma: "✅ Search" › 60635:6365
 * One search result row (L-XXL): 24px icon container, optional recessive prefix + primary label.
 * Rendered as `role="option"`; hover/pressed/focus are CSS states (`active` = keyboard highlight).
 */
export interface OdsResultItemLargeProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Icon" */
  icon?: OdsIconName;
  /** Figma "Show Recessive Text" */
  showRecessiveText?: boolean;
  /** Figma "Recessive Label" */
  recessiveLabel?: ReactNode;
  /** Figma "Show Icon" */
  showIcon?: boolean;
  /** Figma "FragMagenta Prompt" – AI prompt text */
  fragMagentaPrompt?: ReactNode;
  /** Figma "FragMagenta" – AI prompt row */
  fragMagenta?: boolean;
  /** Keyboard highlight (aria-activedescendant target) */
  active?: boolean;
}

export function OdsResultItemLarge(props: OdsResultItemLargeProps) {
  return <ResultItem {...props} size="large" />;
}

export function ResultItem({
  label = 'Result', icon = 'search', showRecessiveText = false, recessiveLabel = 'Result', showIcon = true,
  fragMagentaPrompt = 'Ask a question about ', fragMagenta = false, active = false, size, className, ...rest
}: OdsResultItemLargeProps & { size: 'large' | 'small' }) {
  return (
    <div
      role="option"
      aria-selected={active}
      className={['ods-result-item', `ods-result-item--${size}`, fragMagenta && 'ods-result-item--frag-magenta', active && 'ods-result-item--active', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {showIcon ? (
        <span className="ods-result-item__icon">
          {/* TODO: FragMagenta uses the Figma-only "ODS AI Icon"; the regular icon is shown instead */}
          <OdsIcon name={icon} />
        </span>
      ) : null}
      <span className="ods-result-item__label">
        {fragMagenta ? <span className="ods-result-item__prompt">{fragMagentaPrompt}</span> : (
          <>
            {showRecessiveText ? <span className="ods-result-item__recessive">{recessiveLabel}</span> : null}
            <span>{label}</span>
          </>
        )}
      </span>
    </div>
  );
}
