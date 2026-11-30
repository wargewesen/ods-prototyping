import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { OdsLogo } from '../logo';
import { OdsGlobalHeaderNavigationLink } from './OdsGlobalHeaderNavigationLink';
import { OdsGlobalHeaderLanguageSelect } from './OdsGlobalHeaderLanguageSelect';
import { OdsGlobalHeaderMenu } from './OdsGlobalHeaderMenu';
import { OdsGlobalHeaderSecondaryMenu, defaultTools, type OdsGlobalHeaderTool } from './OdsGlobalHeaderSecondaryMenu';
import { OdsGlobalHeaderFlyoutMenu } from './OdsGlobalHeaderFlyoutMenu';
import { OdsMegaMenu } from './OdsMegaMenu';
import { OdsProfileMenu, type OdsProfileMenuSubComponentProps } from './OdsProfileMenu';
import { OdsGlobalHeaderTabletMobileMenu, defaultHeaderLinks, defaultLanguages } from './OdsGlobalHeaderTabletMobileMenu';
import type { OdsGlobalHeaderBreakpoint, OdsGlobalHeaderCategory, OdsGlobalHeaderLanguage, OdsGlobalHeaderLink, OdsGlobalHeaderTopic } from './types';
import './OdsGlobalHeader.css';

export type OdsGlobalHeaderViewport =
  | 'xxl-large-desktop' | 'xxl-large-desktop-scrolled' | 'xl-desktop' | 'xl-desktop-scrolled'
  | 'l-laptop' | 'l-laptop-scrolled' | 'm-tablet' | 's-mobile';

/** Props shared by ODS Standard / Slim / Subtle Global Header */
export interface OdsGlobalHeaderBaseProps extends HTMLAttributes<HTMLElement> {
  /** Figma "Viewport". Omit to follow the header's own width (sets data-ods-breakpoint) and window scroll. */
  viewport?: OdsGlobalHeaderViewport;
  /** Figma "Show Main Icon Menu" – the tool buttons (search, cart, profile, menu) */
  showMainIconMenu?: boolean;
  /** Figma "Show Application Name" */
  showApplicationName?: boolean;
  /** Figma "Application Name" */
  applicationName?: ReactNode;
  /** Figma "Profile Menu" – profile panel open (initial) */
  profileMenu?: boolean;
  /** Figma "Mega Menu" – mega menu of the first topic open (initial) */
  megaMenu?: boolean;
  /** Figma "Flyout Menu" – flyout of the first topic open (initial) */
  flyoutMenu?: boolean;
  /** Primary topics (Global Header Menu) */
  topics?: OdsGlobalHeaderTopic[];
  selectedTopic?: number;
  /** Secondary navigation: links next to the application name */
  secondaryLinks?: OdsGlobalHeaderLink[];
  /** Tools: links on the right of the secondary navigation */
  toolLinks?: OdsGlobalHeaderLink[];
  languages?: OdsGlobalHeaderLanguage[];
  onLanguageChange?: (index: number) => void;
  /** Override the tool buttons */
  tools?: OdsGlobalHeaderTool[];
  loggedIn?: boolean;
  /** Content of the profile panel */
  profile?: OdsProfileMenuSubComponentProps;
  logoHref?: string;
  /** Categories of the tablet/mobile drill-down menu (defaults to the topics' flyouts) */
  mobileCategories?: OdsGlobalHeaderCategory[];
}

interface Variant {
  type: 'standard' | 'slim' | 'subtle';
  showTools: boolean;
  showSecondaryLinks: boolean;
  showPrimaryLinks: boolean;
  showLanguageSelection: boolean;
}

const bpOf = (w: number): OdsGlobalHeaderBreakpoint => (w >= 1680 ? 'xxl-large-desktop' : w >= 1440 ? 'xl-desktop' : w >= 1040 ? 'l-laptop' : w >= 768 ? 'm-tablet' : 's-mobile');
const short: Record<OdsGlobalHeaderBreakpoint, string> = { 'xxl-large-desktop': 'xxl', 'xl-desktop': 'xl', 'l-laptop': 'l', 'm-tablet': 'm', 's-mobile': 's' };

const defaultTopics: OdsGlobalHeaderTopic[] = Array.from({ length: 6 }, () => ({ label: 'Topic' }));
const defaultSecondary: OdsGlobalHeaderLink[] = [{ label: 'Label' }, { label: 'Label' }];
const defaultToolLinks: OdsGlobalHeaderLink[] = [{ label: 'Label', showIcon: false }, { label: 'Label', showIcon: false }];

export function GlobalHeaderBase({
  variant: v, viewport, showMainIconMenu = true, showApplicationName = true, applicationName = 'Application name',
  profileMenu = false, megaMenu = false, flyoutMenu = false, topics = defaultTopics, selectedTopic = 0,
  secondaryLinks = defaultSecondary, toolLinks = defaultToolLinks, languages = defaultLanguages, onLanguageChange,
  tools, loggedIn = true, profile, logoHref = '/', mobileCategories, className, ...rest
}: OdsGlobalHeaderBaseProps & { variant: Variant }) {
  const ref = useRef<HTMLElement>(null);
  const [autoBp, setAutoBp] = useState<OdsGlobalHeaderBreakpoint>('xl-desktop');
  const [autoScrolled, setAutoScrolled] = useState(false);
  useLayoutEffect(() => {
    if (viewport || !ref.current) return;
    const el = ref.current;
    const ro = new ResizeObserver(() => setAutoBp(bpOf(el.getBoundingClientRect().width)));
    ro.observe(el); setAutoBp(bpOf(el.getBoundingClientRect().width));
    return () => ro.disconnect();
  }, [viewport]);
  useEffect(() => {
    if (viewport || v.type === 'subtle') return;
    const on = () => setAutoScrolled(window.scrollY > 0);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [viewport, v.type]);

  const bp: OdsGlobalHeaderBreakpoint = viewport ? (viewport.replace('-scrolled', '') as OdsGlobalHeaderBreakpoint) : autoBp;
  const mobile = bp === 'm-tablet' || bp === 's-mobile';
  const scrolled = !mobile && v.type !== 'subtle' && (viewport ? viewport.endsWith('-scrolled') : autoScrolled);
  const singleRow = v.type === 'slim' || scrolled;

  const [openTopic, setOpenTopic] = useState<number | undefined>(megaMenu || flyoutMenu ? 0 : undefined);
  const [panel, setPanel] = useState<'mega' | 'flyout' | undefined>(megaMenu ? 'mega' : flyoutMenu ? 'flyout' : undefined);
  const [profileOpen, setProfileOpen] = useState(profileMenu);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpenTopic(undefined); setProfileOpen(false); setMobileOpen(false); } };
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) { setOpenTopic(undefined); setProfileOpen(false); } };
    document.addEventListener('keydown', onKey); document.addEventListener('mousedown', onDoc);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDoc); };
  }, []);

  const topic = openTopic !== undefined ? topics[openTopic] : undefined;
  const flyoutItems = topic?.flyout;
  const megaItems = topic?.megaMenu;
  // Figma "Flyout Menu"/"Mega Menu" variants without data show the sample content on the first topic
  const showFlyout = !!topic && (!!flyoutItems || (openTopic === 0 && !megaItems && panel === 'flyout'));
  const showMega = !!topic && !showFlyout && (!!megaItems || (openTopic === 0 && panel === 'mega'));

  const toolList = (tools ?? defaultTools(loggedIn)).map((t) =>
    t.key === 'profile' ? { ...t, selected: profileOpen, 'aria-expanded': profileOpen, onClick: () => { setProfileOpen(!profileOpen); setOpenTopic(undefined); t.onClick?.(); } }
      : t.key === 'menu' ? { ...t, 'aria-expanded': mobileOpen, onClick: () => { setMobileOpen(!mobileOpen); t.onClick?.(); } } : t);

  const appName = showApplicationName && <span className="ods-gh__app-name">{applicationName}</span>;
  const secondaryNav = (
    <div className="ods-gh__secondary-nav">
      <div className="ods-gh__secondary-left">
        {!singleRow && appName}
        {v.showSecondaryLinks && (
          <ul className="ods-gh__links">{secondaryLinks.map((l, i) => <li key={i}><OdsGlobalHeaderNavigationLink linkText={l.label} href={l.href} active={l.active} icon={l.icon} showIcon={l.showIcon} onClick={l.onClick} /></li>)}</ul>
        )}
      </div>
      {v.showTools && (
        <div className="ods-gh__tools">
          <ul className="ods-gh__tool-links">{toolLinks.map((l, i) => <li key={i}><OdsGlobalHeaderNavigationLink linkText={l.label} href={l.href} active={l.active} icon={l.icon} showIcon={l.showIcon ?? false} onClick={l.onClick} /></li>)}</ul>
          {v.showLanguageSelection && (
            <div className="ods-gh__languages" role="group" aria-label="Language">
              {languages.map((l, i) => <OdsGlobalHeaderLanguageSelect key={i} label={l.label} selected={l.selected} lang={l.lang} onClick={() => onLanguageChange?.(i)} />)}
            </div>
          )}
        </div>
      )}
    </div>
  );
  const menu = v.showPrimaryLinks && (
    <OdsGlobalHeaderMenu
      size={bp === 'xxl-large-desktop' ? 'standard' : 'small'} topics={topics} selectedIndex={selectedTopic} openIndex={openTopic}
      onTopicClick={(i) => {
        const t = topics[i]; const has = t.flyout || t.megaMenu || (i === 0 && panel);
        if (has) { setOpenTopic(openTopic === i ? undefined : i); setProfileOpen(false); }
      }}
    />
  );
  const secondaryMenu = showMainIconMenu && <OdsGlobalHeaderSecondaryMenu size={mobile ? 'small' : 'large'} tools={toolList} />;

  return (
    <header
      ref={ref}
      data-ods-breakpoint={bp}
      className={['ods-gh', `ods-gh--${v.type}`, `ods-gh--bp-${short[bp]}`, mobile && 'ods-gh--mobile', scrolled && 'ods-gh--scrolled', singleRow && 'ods-gh--single-row', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className="ods-gh__wrapper">
        <div className="ods-gh__logo"><OdsLogo href={logoHref} /></div>
        {mobile ? (
          <div className="ods-gh__icon-menu">{secondaryMenu}</div>
        ) : singleRow ? (
          <div className="ods-gh__menu-frame ods-gh__menu-frame--row">
            {showApplicationName && <div className="ods-gh__app-name-container">{appName}</div>}
            <div className="ods-gh__menu-items">{menu || <span />}{secondaryMenu}</div>
          </div>
        ) : (
          <div className="ods-gh__menu-frame">
            {secondaryNav}
            <div className="ods-gh__menu-items">{menu || <span />}{secondaryMenu}</div>
          </div>
        )}
      </div>
      {showFlyout && !mobile && <OdsGlobalHeaderFlyoutMenu className="ods-gh__flyout" items={flyoutItems} level="1" />}
      {showMega && !mobile && <div className="ods-gh__mega"><OdsMegaMenu categories={megaItems} columns="5" /></div>}
      {profileOpen && <OdsProfileMenu className="ods-gh__profile" viewport={bp === 's-mobile' ? 'mobile' : bp === 'm-tablet' ? 'tablet' : 'desktop'} loggedIn={loggedIn} applicationName={applicationName} onClose={() => setProfileOpen(false)} {...profile} />}
      {mobile && mobileOpen && (
        <OdsGlobalHeaderTabletMobileMenu className="ods-gh__mobile-menu" applicationName={applicationName} showApplicationName={showApplicationName}
          categories={mobileCategories ?? (topics.some((t) => t.flyout || t.megaMenu) ? topics.map((t) => ({ label: t.label, href: t.href, children: t.flyout ?? t.megaMenu })) : undefined)}
          links={secondaryLinks.length + toolLinks.length ? [...secondaryLinks, ...toolLinks.map((l) => ({ ...l, active: l.active ?? true }))] : defaultHeaderLinks}
          languages={languages} onLanguageChange={onLanguageChange} onClose={() => setMobileOpen(false)} />
      )}
    </header>
  );
}
