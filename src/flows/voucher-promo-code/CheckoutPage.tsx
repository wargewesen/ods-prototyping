import { OdsButton, OdsCardQuickAction, OdsFooter, OdsLink } from '@ods/components';
import voucherIcon from './assets/voucher.svg';
import { CheckoutHeader } from './CheckoutHeader';
import { CheckoutStep } from './CheckoutStep';
import { ConsentsDetails } from './ConsentsDetails';
import { CouponTicket } from './CouponTicket';
import { OrderSummaryCard } from './OrderSummaryCard';
import { PaymentDetails } from './PaymentDetails';
import { coupon, footer, page, steps, summary } from './data';

interface CheckoutPageProps {
  /** L and up: two columns with the order summary aside; S/M: "Your order" in the header */
  wide: boolean;
  code: string | null;
  onApplyCoupon: () => void;
  onRemoveCoupon: () => void;
  onOrderDetails: () => void;
}

/** Figma: Checkout Page Template – 360 (1:26972, 1:27031) and 1040 (1:27090, 1:27152) */
export function CheckoutPage({ wide, code, onApplyCoupon, onRemoveCoupon, onOrderDetails }: CheckoutPageProps) {
  const applied = code !== null;
  return (
    <div className={['vpc-page', wide && 'vpc-page--wide'].filter(Boolean).join(' ')}>
      <CheckoutHeader onYourOrder={wide ? undefined : onOrderDetails} />
      <main className="vpc-content">
        <div className="vpc-title">
          <OdsLink showLeftIcon leftIcon="navigation-left" label={page.back} href="#" />
          <h1 className="vpc-text vpc-text--title-l">{page.title}</h1>
        </div>
        <div className="vpc-modules">
          <div className="vpc-steps">
            {/* The coupon module stays at the top and is never scrolled away (Figma note) */}
            <div className="vpc-coupon-module">
              {applied
                ? <CouponTicket code={code} onRemove={onRemoveCoupon} />
                : (
                  <>
                    <img className="vpc-coupon-module__icon" src={voucherIcon} alt="" width={24} height={24} />
                    <OdsCardQuickAction
                      size="small"
                      onClick={onApplyCoupon}
                      contentSlot={<span className="vpc-text vpc-text--body-l">{coupon.cta}</span>}
                    />
                  </>
                )}
            </div>
            <CheckoutStep number={1} title={steps.payment} status="done" wide={wide}>
              <PaymentDetails applied={applied} />
            </CheckoutStep>
            <CheckoutStep number={2} title={steps.consents} status="active" secure wide={wide}>
              <ConsentsDetails />
            </CheckoutStep>
            <CheckoutStep number={3} title={steps.confirmation} status="disabled" wide={wide} />
          </div>
          {wide && (
            <OrderSummaryCard
              className="vpc-aside"
              rows={summary.aside(applied)}
              action={<OdsButton variant="outline" size="large" textWrap label={summary.orderDetails} onClick={onOrderDetails} />}
            />
          )}
        </div>
      </main>
      <OdsFooter variant="minimal" copyrightText={footer.copyright} menuItems={footer.links} />
    </div>
  );
}
