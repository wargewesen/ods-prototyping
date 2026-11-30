import type { HTMLAttributes, ReactNode } from 'react';
import { OdsSparkline } from '../sparkline';
import './OdsPreferredContent.css';

/**
 * [Pref Cont] ODS Card Anchored Image Preferred Content – Figma: "✅ Preferred Content" (52946:8031)
 * Usage data for anchored-image cards: progress sparkline + data label and/or usage bars + label.
 * Sparklines are ODS Sparkline (../sparkline).
 */
export interface OdsCardAnchoredImagePreferredContentProps extends Omit<HTMLAttributes<HTMLDivElement>, 'content'> {
  /** Figma "Data Label" */
  dataLabel?: ReactNode;
  /** Figma "Usage Label" */
  usageLabel?: ReactNode;
  /** Figma "Content" */
  content?: 'overview' | 'progress-bar' | 'bars';
  /** Progress sparkline percentage (0–100) */
  percentage?: number;
}

const SparkProgress = ({ pct }: { pct: number }) => <OdsSparkline type="progress-bar" size="large" percentage={pct} label={`${pct}%`} />;
const SparkBars = ({ on }: { on: number }) => <OdsSparkline type="bars" size="large" percentage={(on / 8) * 100} aria-hidden="true" />;

export function OdsCardAnchoredImagePreferredContent({ dataLabel = '4 GB left for 5 days', usageLabel = '1.2GB/day on average', content = 'overview', percentage = 25, className, ...rest }: OdsCardAnchoredImagePreferredContentProps) {
  const cls = ['ods-card-anchored-image-preferred-content', `ods-card-anchored-image-preferred-content--${content}`, className].filter(Boolean).join(' ');
  if (content === 'progress-bar') return <div className={cls} {...rest}><SparkProgress pct={percentage} /></div>;
  return (
    <div className={cls} {...rest}>
      {content === 'overview' && (
        <div className="ods-card-anchored-image-preferred-content__col ods-card-anchored-image-preferred-content__col--data">
          <SparkProgress pct={percentage} />
          <p className="ods-pc-text ods-pc-text--body-l">{dataLabel}</p>
        </div>
      )}
      <div className="ods-card-anchored-image-preferred-content__col">
        <SparkBars on={content === 'bars' ? 4 : 2} />
        <p className="ods-pc-text ods-pc-text--body-l">{usageLabel}</p>
      </div>
    </div>
  );
}
