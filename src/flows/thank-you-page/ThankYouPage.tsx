import { OdsButton, OdsCardBasic, OdsCardContentBasic, OdsCardImage, OdsCardsPreferredActions, OdsIcon, OdsLink, OdsStandardGlobalHeader } from '@ods/components';
import { useOdsBreakpoint, type OdsBreakpoint } from '../shared/useOdsBreakpoint';
import { header, help, hero, nextSteps, order, type Offer } from './data';
import heroIllustration from './assets/hero-illustration.png';
import appQrCode from './assets/app-qr-code.svg';
import appStoreBadge from './assets/app-store-badge.svg';
import './ThankYouPage.css';

const isCompact = (bp: OdsBreakpoint) => bp === 's-mobile' || bp === 'm-tablet';

/** Figma: "Thank you page" (Demo assets 1:26629) – one responsive page for all breakpoint frames. */
export function ThankYouPage({ offers, offersTitle }: { offers: Offer[]; offersTitle: string }) {
  const bp = useOdsBreakpoint();
  const single = offers.length === 1;
  return (
    <div className="ty" data-ods-breakpoint={bp}>
      <OdsStandardGlobalHeader showApplicationName={false} {...header} />
      <main>
        <section className="ty-hero" data-ods-scheme="magenta">
          <div className="ty-container ty-hero__inner">
            <div className="ty-hero__info">
              <div className="ty-hero__text">
                <h1 className="ty-title">{hero.title.map((line) => <span key={line}>{line}</span>)}</h1>
                <p className="ty-order">{hero.orderLabel} <span>{order.number}</span></p>
              </div>
              {bp === 's-mobile' && <img className="ty-hero__illustration" src={heroIllustration} alt="" />}
              <div className="ty-app-promo" data-ods-scheme="neutral">
                <div className="ty-app-promo__content">
                  <h2 className="ty-app-promo__title">{hero.appPromo.title}</h2>
                  <p className="ty-body">{hero.appPromo.details}</p>
                  {!isCompact(bp) && <p className="ty-body ty-recessive">{hero.appPromo.extra}</p>}
                </div>
                {isCompact(bp)
                  ? <a href="#app-store"><img src={appStoreBadge} alt="Download on the App Store" width={156} height={48} /></a>
                  : <img className="ty-app-promo__qr" src={appQrCode} alt="QR code to download the MeinMagenta App" width={150} height={150} />}
              </div>
            </div>
            {bp !== 's-mobile' && <img className="ty-hero__art" src={heroIllustration} alt="" />}
          </div>
        </section>

        <div className="ty-container ty-content">
          <section className="ty-next">
            <div className="ty-next__steps">
              <h2 className="ty-section-title">{nextSteps.title}</h2>
              <ol className="ty-steps">
                {nextSteps.steps.map((s) => (
                  <li key={s.title} className="ty-step">
                    <OdsIcon name={s.icon} />
                    <div className="ty-step__body">
                      <h3 className="ty-step__title">{s.title}</h3>
                      <p className="ty-body ty-recessive">{s.text}</p>
                      {s.details && (
                        <dl className="ty-details">
                          {s.details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                        </dl>
                      )}
                      {s.link && <OdsLink href="#returning" label={s.link} />}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <OdsCardBasic
              className="ty-help"
              size={bp === 'xxl-large-desktop' ? 'large' : bp === 's-mobile' ? 'small' : 'medium'}
              contentSlot={<OdsCardContentBasic size="small" showLabel={false} showSubtitle={false} heading={help.heading} content={help.content} />}
              actionSlot={<OdsButton size="small" label={help.action} />}
            />
          </section>

          <section className="ty-offers">
            <h2 className="ty-section-title">{offersTitle}</h2>
            <div className={single ? 'ty-offers__list' : 'ty-offers__list ty-offers__list--grid'}>
              {offers.map((o, i) => (
                <OdsCardImage
                  key={i}
                  className="ty-offer"
                  size={!single ? 'medium' : bp === 's-mobile' ? 'small' : bp === 'l-laptop' ? 'large' : 'hero'}
                  imagePosition={single && bp !== 's-mobile' ? 'right' : 'top'}
                  imageSrc={o.imageSrc}
                  contentSlot={<OdsCardContentBasic showSubtitle={false} label={o.label} heading={o.heading} content={o.content} />}
                  actionSlot={<OdsCardsPreferredActions mainAction={{ label: o.action }} />}
                />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
