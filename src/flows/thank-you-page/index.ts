import { createElement } from 'react';
import type { OdsFlow } from '../flow';
import { offers } from './data';
import { ThankYouPage } from './ThankYouPage';

export default {
  slug: 'thank-you-page',
  name: 'Thank you page',
  figma: 'https://www.figma.com/design/JUfFdlRPSrhmfDVskCcJJO/Demo-assets?node-id=1-26629',
  screens: [
    { id: 'one-offer', name: 'One offer', component: () => createElement(ThankYouPage, { offers: offers.one, offersTitle: offers.title }) },
    { id: 'multiple-offers', name: 'Multiple offers', component: () => createElement(ThankYouPage, { offers: offers.multiple, offersTitle: offers.title }) },
  ],
} satisfies OdsFlow;
