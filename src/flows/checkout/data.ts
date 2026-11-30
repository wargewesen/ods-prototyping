import wow from './assets/wow.jpg';
import addonPlaceholder from './assets/addon-placeholder.jpg';

export interface PriceRow { label: string; value: string; note?: string; sub?: { label: string; value: string }[] }
export interface Product { name: string; loyalty: string; image: string; rows: PriceRow[]; detailRows: PriceRow[] }
export interface Consent { id: string; label: string; required?: boolean; breakdown?: { id: string; label: string }[] }

export const page = {
  back: 'Back',
  title: 'Checkout',
  secureCheckout: 'Secure checkout',
  secure: 'Secure',
  yourOrder: 'Your order',
  orderDetails: 'Order Details',
  sheetTitle: 'Order details',
  vat: 'All prices include VAT',
};

export const steps = {
  personal: 'Personal data',
  payment: 'Payment',
  consents: 'Consents',
  confirmation: 'Confirmation',
};

export const personal = {
  rows: [
    { label: 'Your name', value: 'Mrs. Stefanie Mustermann' },
    { label: 'Email', value: 'stefanie.mustermann@gmail.com' },
  ],
  note: 'Telekom will send you similar offers via email/SMS. You may object to this at any time with each contact.',
};

export const payment = {
  rows: [
    { label: 'Total monthly', value: '9,95 €' },
    { label: 'Payment method', value: 'SEPA' },
    { label: 'IBAN', value: 'DE00 1234 0056 7890 4*** **' },
  ],
  note: 'This data can’t be changed here.',
  notification: 'Your existing payment method will be used to pay for this add-on.',
};

export const order = {
  itemsTitle: 'Your items',
  tariff: 'FIXEDLINE ADD-ON',
  addressLabel: 'Activation Address',
  address: 'Am Kölner Brett 2, 50825 Köln',
  products: [
    {
      name: 'WOW Filme & Serien Standard',
      loyalty: '24-month contract loyalty',
      image: wow,
      rows: [
        { label: 'Monthly', value: '9,95 €' },
        { label: 'From 7th month', value: '12,95 €' },
        { label: 'With first bill only', value: '16,95 €' },
      ],
      detailRows: [{ label: 'Monthly', value: '9,95 €', sub: [{ label: 'From 7th month', value: '12,95 €' }, { label: 'From 13th month', value: '16,95 €' }] }],
    },
    {
      name: 'Another addon',
      loyalty: '24-month contract loyalty',
      image: addonPlaceholder,
      rows: [{ label: 'Upfront', value: '0,00 €' }, { label: 'Monthly', value: '0,00 €' }],
      detailRows: [{ label: 'Upfront', value: '0,00 €' }, { label: 'Monthly', value: '0,00 €' }],
    },
  ] satisfies Product[],
};

export const totals = {
  title: 'Your total',
  rows: [
    { label: 'Monthly', value: '9,95 €' },
    { label: 'From 7th month', value: '12,95 €' },
    { label: 'From 13th month', value: '16,95 €' },
  ] satisfies PriceRow[],
};

export const summary = {
  sidebar: [
    { label: 'Upfront', value: '134,95 €', note: 'incl. Delivery cost: 3,95 €' },
    { label: 'Monthly', value: '98,85 €' },
    { label: 'From 7th month', value: '111,80 €' },
  ] satisfies PriceRow[],
  details: [{ label: 'Monthly', value: '9,95 €', sub: [{ label: 'From 7th month', value: '12,95 €' }, { label: 'From 13th month', value: '16,95 €' }] }] satisfies PriceRow[],
};

const breakdown = (group: string) => [
  { id: `${group}-a`, label: 'Second level consent' },
  { id: `${group}-b`, label: 'Third level consent' },
  { id: `${group}-c`, label: 'Third level consent' },
  { id: `${group}-d`, label: 'Second level consent' },
];

export const consents = {
  title: 'Consents',
  hint: 'Fields marked with * are mandatory and must be completed.',
  description: 'Some description related to this consent. Some description related to this consent. Some description related to this consent.',
  link: 'Link',
  and: 'and',
  breakdownTitle: 'Consent breakdown',
  requiredError: 'Please accept this consent to place your order.',
  items: [
    { id: 'mandatory-1', label: 'Mandatory consent*', required: true },
    { id: 'mandatory-2', label: 'Mandatory consent*', required: true },
    { id: 'marketing-1', label: 'Accept all marketing consents', breakdown: breakdown('marketing-1') },
    { id: 'marketing-2', label: 'Accept all marketing consents', breakdown: breakdown('marketing-2') },
  ] satisfies Consent[],
  contractTitle: 'Pre-contractual information and contract summary',
  contractText: 'Here you will find the pre-contractual information and contract summary. These documents are available to you for documentation, future reference, and unmodified reproduction only if you download them.',
  download: 'Download PDF',
  placeOrder: 'Place order',
};

export const confirmation = {
  title: 'Thank you for your order',
  text: 'We have sent the order confirmation to stefanie.mustermann@gmail.com.',
};

export const footerLinks = ['Imprint', 'Data protection', 'General terms and conditions', 'Product information sheet', 'Consumer information', 'Cancel contracts'].map((label) => ({ label, href: '#' }));
