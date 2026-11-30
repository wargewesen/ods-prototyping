import couponIllustration from './assets/coupon-illustration.png';
import wowThumbnail from './assets/wow-thumbnail.png';

/** A price row of the COM Pricing Module: label + price, optional sub rows (discounts in text-dominant) */
export interface PriceRow {
  label: string;
  price: string;
  note?: string;
  info?: boolean;
  subrows?: { label: string; price: string; discount?: boolean }[];
}

/** The one code the prototype accepts – anything else shows the error state */
export const validCode = 'BIRTHDAY10';

export const header = { logo: 'Telekom', secure: 'Secure checkout', yourOrder: 'Your order' };

export const page = { back: 'Back', title: 'Checkout' };

export const coupon = {
  cta: 'Apply a coupon code',
  saved: '9,95 € saved',
  applied: (code: string) => `${code} code applied`,
  removeLabel: 'Remove coupon',
};

export const applySheet = {
  title: 'Apply coupon',
  image: couponIllustration,
  label: 'Coupon code',
  apply: 'Apply',
  invalid: 'Invalid coupon code',
  /** Prefilled value of the "error case" screen */
  invalidExample: 'XYZ',
};

export const removeDialog = {
  title: 'Remove coupon?',
  body: 'Are you sure to remove the applied coupon? Discount will be removed and prices will be updated.',
  cancel: 'Cancel',
  confirm: 'Remove',
};

export const steps = { payment: 'Payment', consents: 'Consents', confirmation: 'Confirmation', secure: 'Secure' };

export const payment = {
  rows: (applied: boolean) => [
    { label: 'Total monthly', value: applied ? '0 €' : '9,95 €' },
    { label: 'Payment method', value: 'SEPA' },
    { label: 'IBAN', value: 'DE00 1234 0056 7890 4*** **' },
  ],
  notice: 'Your existing payment method will be used to pay for this add-on.',
};

export const items = {
  title: 'Your items',
  addOn: 'FIXEDLINE ADD-ON',
  addressLabel: 'Activation Address',
  address: 'Am Kölner Brett 2, 50825 Köln',
  product: {
    name: 'MagentaMobil M',
    description: ['40 + 40 GB, 24-month contract loyalty,', 'Contract extension on +4917654223187'],
    rows: [
      { label: 'Once', price: '39,95 €', info: true },
      { label: 'Month 1–6', price: '19,95 €', subrows: [{ label: 'Rate', price: '29,95 €' }, { label: 'Discount', price: '-10,00 €', discount: true }] },
      { label: 'Month 7+', price: '29,95 €' },
    ] satisfies PriceRow[],
  },
};

export const summary = {
  title: 'Your order',
  vat: 'All prices include VAT',
  orderDetails: 'Order Details',
  /** Aside summary (L) – changes when a coupon is applied */
  aside: (applied: boolean): PriceRow[] => applied
    ? [{ label: '1st month', price: '0 €' }, { label: 'From 2nd month', price: '9,95 €' }]
    : [{ label: 'Monthly', price: '9,95 €' }],
  /** Summary inside the consents step */
  total: [
    { label: 'Once', price: '389,95 €', note: '(incl. delivery cost: 3,95 €)' },
    { label: 'Month 1–6', price: '84,80 €' },
    { label: 'Month 13+', price: '44,80 €' },
  ] satisfies PriceRow[],
};

export const orderDetails = {
  title: 'Order details',
  benefits: 'Your benefits',
  product: {
    name: 'WOW Filme & Serien Standard',
    description: '24-month contract loyalty',
    image: wowThumbnail,
    imageAlt: 'WOW Filme & Serien',
    rows: (applied: boolean): PriceRow[] => applied
      ? [
        { label: '1st month', price: '0,00 €', subrows: [{ label: 'Base price', price: '9,95 €' }, { label: 'Coupon discount', price: '-9,95 €', discount: true }] },
        { label: 'From 2nd month', price: '9,95 €' },
      ]
      : [{ label: 'Monthly', price: '9,95 €' }],
  },
};

const consentText = 'Some description related to this consent. Some description related to this consent. Some description related to this consent.';

export const consents = {
  title: 'Consents',
  description: 'Fields marked with * are mandatory and must be completed.',
  items: [
    { label: 'Mandatory consent*', text: consentText },
    { label: 'Mandatory consent*', text: consentText },
    { label: 'Accept all marketing consents', text: consentText, breakdown: 'Consent breakdown' },
    { label: 'Accept all marketing consents', text: consentText, breakdown: 'Consent breakdown' },
  ],
  contract: {
    title: 'Pre-contractual information and contract summary',
    text: 'Here you will find the pre-contractual information and contract summary. These documents are available to you for documentation, future reference, and unmodified reproduction only if you download them.',
    download: 'Download PDF',
  },
  placeOrder: 'Place order',
};

export const footer = {
  copyright: '© Deutsche Telekom AG',
  links: ['Imprint', 'Data protection', 'General terms and conditions', 'Product information sheet', 'Consumer information', 'Cancel contracts'].map((label) => ({ label, href: '#' })),
};
