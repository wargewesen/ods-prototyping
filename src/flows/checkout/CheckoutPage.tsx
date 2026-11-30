import { useEffect, useState, type ReactNode } from 'react';
import {
  OdsButton, OdsFooter, OdsInlineNotification, OdsLink, OdsProgressStepperItem, OdsSheet, OdsSlimGlobalHeader, type OdsProgressStepperType,
} from '@ods/components';
import { useOdsBreakpoint } from '../shared/useOdsBreakpoint';
import security from './assets/security.svg';
import { ConsentsForm, type Checked } from './ConsentsForm';
import { DataCard, OrderItems, OrderSummary, Vat } from './OrderParts';
import { confirmation, consents, footerLinks, order, page, payment, personal, steps, summary, totals } from './data';
import './Checkout.css';

export interface CheckoutPageProps {
  /** Order details sheet open on entry */
  sheetOpen?: boolean;
  /** Show the mandatory-consent validation errors on entry */
  showErrors?: boolean;
  /** Order placed: consents done, confirmation step active */
  placed?: boolean;
}

function Step({ number, type, title, secure, children }: { number: number; type: OdsProgressStepperType; title: string; secure?: boolean; children?: ReactNode }) {
  return (
    <section className="checkout-step" aria-current={type === 'current' ? 'step' : undefined}>
      <div className="checkout-step__header">
        <OdsProgressStepperItem number={String(number)} type={type} />
        <h2 className={['checkout-step__title', type === 'next' && 'checkout-step__title--next'].filter(Boolean).join(' ')}>{title}</h2>
        {secure && <span className="checkout-step__secure"><img src={security} alt="" width={16} height={16} />{page.secure}</span>}
      </div>
      {children && <div className="checkout-step__content">{children}</div>}
    </section>
  );
}

export function CheckoutPage({ sheetOpen = false, showErrors: initialErrors = false, placed: initialPlaced = false }: CheckoutPageProps) {
  const bp = useOdsBreakpoint();
  const wide = bp !== 's-mobile' && bp !== 'm-tablet';
  const [sheet, setSheet] = useState(sheetOpen);
  const [checked, setChecked] = useState<Checked>({});
  const [showErrors, setShowErrors] = useState(initialErrors);
  const [status, setStatus] = useState<'open' | 'placing' | 'placed'>(initialPlaced ? 'placed' : 'open');
  const placed = status === 'placed';

  useEffect(() => {
    if (status !== 'placing') return;
    const t = setTimeout(() => { setStatus('placed'); window.scrollTo({ top: 0 }); }, 1200);
    return () => clearTimeout(t);
  }, [status]);

  const placeOrder = () => {
    const missing = consents.items.find((c) => c.required && !checked[c.id])?.id;
    if (missing) { setShowErrors(true); document.getElementById(missing)?.focus(); return; }
    setStatus('placing');
  };

  const openSheet = () => setSheet(true);
  return (
    <div className="checkout" data-ods-breakpoint={bp}>
      <OdsSlimGlobalHeader
        applicationName={page.secureCheckout} topics={[]} showMainIconMenu={!wide}
        tools={[{ key: 'order', icon: 'shopping-cart', label: page.yourOrder, onClick: openSheet }]}
      />
      <main className="checkout__page">
        <div className="checkout__title">
          <OdsLink showLeftIcon label={page.back} href="#" />
          <h1 className="checkout__heading">{page.title}</h1>
        </div>
        <div className="checkout__modules">
          <div className="checkout__steps">
            <Step number={1} type="success" title={steps.personal}>
              <DataCard rows={personal.rows} note={personal.note} />
            </Step>
            <Step number={2} type="success" title={steps.payment}>
              <DataCard rows={payment.rows} note={payment.note} />
              <OdsInlineNotification mode="informative" showTitle={false} showCloseButton={false} showLinks={false} text={payment.notification} />
            </Step>
            <Step number={3} type={placed ? 'success' : 'current'} title={steps.consents} secure={!placed}>
              {!placed && (
                <>
                  <section className="checkout-your-items">
                    <h3 className="checkout-section-title">{order.itemsTitle}</h3>
                    <OrderItems />
                  </section>
                  <OrderSummary title={totals.title} rows={totals.rows} />
                  <ConsentsForm
                    checked={checked} onCheckedChange={setChecked} showErrors={showErrors}
                    placing={status === 'placing'} onPlaceOrder={placeOrder}
                  />
                </>
              )}
            </Step>
            <Step number={4} type={placed ? 'current' : 'next'} title={steps.confirmation}>
              {placed && <OdsInlineNotification mode="success" showCloseButton={false} showLinks={false} title={confirmation.title} text={confirmation.text} />}
            </Step>
          </div>
          {wide && (
            <aside className="checkout__sidebar">
              <OrderSummary
                title={page.yourOrder} rows={summary.sidebar}
                action={<OdsButton variant="outline" label={page.orderDetails} textWrap onClick={openSheet} />}
              />
              <Vat />
            </aside>
          )}
        </div>
      </main>
      <OdsFooter variant="minimal" menuItems={footerLinks} />
      <OdsSheet open={sheet} onOpenChange={setSheet} headerText={page.sheetTitle} showActionSlot={false}>
        <div className="checkout-sheet">
          <OrderItems details />
          <div>
            <OrderSummary title={page.yourOrder} rows={summary.details} />
            <Vat />
          </div>
        </div>
      </OdsSheet>
    </div>
  );
}
