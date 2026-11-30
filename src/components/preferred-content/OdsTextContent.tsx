import type { HTMLAttributes, ReactNode } from 'react';
import { OdsTagStatic } from '../tags';
import './OdsPreferredContent.css';

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi condimentum, erat eget imperdiet tempus, risus massa mollis nunc, eu convallis dolor enim vitae nisl.';

/**
 * [Pref Cont] ODS Card Content Basic – Figma: "✅ Preferred Content" (48002:2617)
 * Label + heading + subtitle + body text, the preferred content for card slots.
 */
export interface OdsCardContentBasicProps extends Omit<HTMLAttributes<HTMLDivElement>, 'content'> {
  /** Figma "Show Label" */
  showLabel?: boolean;
  /** Figma "Label" */
  label?: ReactNode;
  /** Figma "Heading" */
  heading?: ReactNode;
  /** Figma "Subtitle" */
  subtitle?: ReactNode;
  /** Figma "Show Subtitle" */
  showSubtitle?: boolean;
  /** Figma "Content" */
  content?: ReactNode;
  /** Figma "Show Content" */
  showContent?: boolean;
  /** Figma "Size" – Large = Title L heading, Small = Title S heading */
  size?: 'large' | 'small';
}

export function OdsCardContentBasic({ showLabel = true, label = 'Label', heading = 'Heading', subtitle = 'Subtitle', showSubtitle = true, content = LOREM, showContent = true, size = 'large', className, ...rest }: OdsCardContentBasicProps) {
  return (
    <div className={['ods-card-content-basic', 'ods-pc-stack', 'ods-pc-gap-7', `ods-card-content-basic--${size}`, className].filter(Boolean).join(' ')} {...rest}>
      <div className="ods-pc-stack ods-pc-gap-3">
        {showLabel && <p className="ods-pc-text ods-pc-text--body-l">{label}</p>}
        <p className={`ods-pc-text ods-pc-text--${size === 'large' ? 'title-l' : 'title-s'}`}>{heading}</p>
      </div>
      {showContent && (
        <div className="ods-pc-stack ods-pc-gap-5">
          {showSubtitle && <p className="ods-pc-text ods-pc-text--subtitle">{subtitle}</p>}
          <p className="ods-pc-text ods-pc-text--body-m">{content}</p>
        </div>
      )}
    </div>
  );
}

/**
 * [Pref Cont] ODS Text Body – Figma: "✅ Preferred Content" (18322:9665)
 * A padded Body M paragraph for slot content.
 */
export interface OdsTextBodyProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Text" */
  text?: ReactNode;
}

export function OdsTextBody({ text = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur blandit tempus porttitor. Integer posuere erat a ante venenatis dapibus', className, ...rest }: OdsTextBodyProps) {
  return (
    <div className={['ods-text-body', className].filter(Boolean).join(' ')} {...rest}>
      <p className="ods-pc-text ods-pc-text--body-m">{text}</p>
    </div>
  );
}

/**
 * [Pref Cont] ODS Sheet Title Label – Figma: "✅ Preferred Content" (48021:2807)
 * Title L label for sheet title slots.
 */
export interface OdsSheetTitleLabelProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma "Title Label" */
  titleLabel?: ReactNode;
}

export function OdsSheetTitleLabel({ titleLabel = 'Title Label', className, ...rest }: OdsSheetTitleLabelProps) {
  return (
    <div className={['ods-sheet-title-label', className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-pc-text ods-pc-text--title-l">{titleLabel}</span>
    </div>
  );
}

/**
 * [Pref Cont] ODS Content Label – Figma: "✅ Preferred Content" (20439:1906)
 * Right-aligned Title S label (e.g. a price) for trailing slots.
 */
export interface OdsContentLabelProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma "Text" */
  text?: ReactNode;
}

export function OdsContentLabel({ text = 'Label', className, ...rest }: OdsContentLabelProps) {
  return (
    <span className={['ods-content-label', className].filter(Boolean).join(' ')} {...rest}>
      <span className="ods-pc-text ods-pc-text--title-s">{text}</span>
    </span>
  );
}

/**
 * [Pref Cont] ODS Group Of Tags – Figma: "✅ Preferred Content" (37767:8987)
 * Two subtle static tags (leading/trailing), indented by 48px. Pass `children` for other tags.
 */
export interface OdsGroupOfTagsProps extends HTMLAttributes<HTMLDivElement> {
  /** Labels of the default tags */
  tags?: ReactNode[];
  children?: ReactNode;
}

export function OdsGroupOfTags({ tags = ['Label', 'Label'], children, className, ...rest }: OdsGroupOfTagsProps) {
  return (
    <div className={['ods-group-of-tags', className].filter(Boolean).join(' ')} {...rest}>
      {children ?? tags.map((t, i) => <OdsTagStatic key={i} type="subtle" size="standard" label={t} showIcon={false} />)}
    </div>
  );
}
