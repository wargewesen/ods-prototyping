import { createElement } from 'react';
import type { OdsFlow } from '../flow';
import { CheckoutPage } from './CheckoutPage';

export default {
  slug: 'checkout',
  name: 'Checkout',
  figma: 'https://www.figma.com/design/JUfFdlRPSrhmfDVskCcJJO/Demo-assets?node-id=1-26069',
  screens: [
    { id: 'consents', name: 'Consents', component: () => createElement(CheckoutPage) },
    { id: 'consents-error', name: 'Consents – missing consent', component: () => createElement(CheckoutPage, { showErrors: true }) },
    { id: 'order-details', name: 'Order details sheet', component: () => createElement(CheckoutPage, { sheetOpen: true }) },
    { id: 'confirmation', name: 'Confirmation', component: () => createElement(CheckoutPage, { placed: true }) },
  ],
} satisfies OdsFlow;
