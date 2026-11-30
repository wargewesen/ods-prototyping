import { createElement } from 'react';
import type { OdsFlow } from '../flow';
import { VoucherCheckout } from './VoucherCheckout';
import { applySheet, validCode } from './data';

export default {
  slug: 'voucher-promo-code',
  name: 'Voucher / Promo / Coupon code',
  figma: 'https://www.figma.com/design/JUfFdlRPSrhmfDVskCcJJO/Demo-assets?node-id=1-26964',
  screens: [
    { id: 'checkout', name: 'Checkout', component: () => createElement(VoucherCheckout) },
    { id: 'apply-coupon', name: 'Apply coupon sheet', component: () => createElement(VoucherCheckout, { overlay: 'apply' }) },
    { id: 'coupon-error', name: 'Invalid coupon', component: () => createElement(VoucherCheckout, { overlay: 'apply', draft: applySheet.invalidExample }) },
    { id: 'coupon-applied', name: 'Coupon applied', component: () => createElement(VoucherCheckout, { code: validCode }) },
    { id: 'order-details', name: 'Order details sheet', component: () => createElement(VoucherCheckout, { code: validCode, overlay: 'order' }) },
    { id: 'remove-coupon', name: 'Remove coupon dialog', component: () => createElement(VoucherCheckout, { code: validCode, overlay: 'remove' }) },
  ],
} satisfies OdsFlow;
