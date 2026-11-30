import type { OdsGlobalHeaderLanguage, OdsGlobalHeaderLink, OdsGlobalHeaderTopic, OdsIconName } from '@ods/components';
import offerImage from './assets/offer-music.png';

export const header = {
  topics: [{ label: 'Mobile' }, { label: 'Landline & Internet' }, { label: 'TV' }, { label: 'Magenta1' }] satisfies OdsGlobalHeaderTopic[],
  secondaryLinks: [{ label: 'Private', active: true, showIcon: false }, { label: 'Business', showIcon: false }, { label: 'Metanavigation', showIcon: true, icon: 'external-link' }] satisfies OdsGlobalHeaderLink[],
  languages: [{ label: 'DE', selected: true }] satisfies OdsGlobalHeaderLanguage[],
  toolLinks: [{ label: 'Telekom Shops' }, { label: 'Kontakt' }] satisfies OdsGlobalHeaderLink[],
};

export const order = { number: '#34552328', email: 'jürgen.klinsmann@gmail.com' };

export const hero = {
  title: ['You’re all set.', 'Welcome to Telekom!'],
  orderLabel: 'Your order number:',
  appPromo: {
    title: 'Stay up to date with the MeinMagenta App',
    details: 'Access all your order documents, set up connections, and more. Scan the QR code to download the app.',
    extra: 'You’ll find a link to the app in your confirmation email.',
  },
};

export interface NextStep { icon: OdsIconName; title: string; text: string; details?: [label: string, value: string][]; link?: string }

export const nextSteps: { title: string; steps: NextStep[] } = {
  title: 'What is coming next?',
  steps: [
    {
      icon: 'mail-opened', title: 'Confirmation Email',
      text: 'You will receive emails from us with all important information about the contract and an order confirmation. Please also check your spam folder.',
      details: [['Email address:', order.email]],
    },
    { icon: 'todo-list', title: 'Processing', text: 'We will start executing your order immediately.' },
    {
      icon: 'delivery', title: 'Delivery',
      text: 'You will receive the hardware you ordered a few days before the order is due to be executed. You will receive a notification shortly beforehand. Please make sure to return you currently rented router as described.',
      details: [['Delivery type:', 'Delivery to customer address'], ['Address:', 'Carl-Philipp-Emanuel-Bach Straße 34, 15230 Frankfurt'], ['Delivery cost:', 'Free']],
      link: 'Instructions for returning',
    },
  ],
};

export const help = {
  heading: 'Do you have questions? We are here to help!',
  content: `When contacting, please have your order number ready:  ${order.number}`,
  action: 'Customer Center',
};

export interface Offer { label: string; heading: string; content: string; action: string; imageSrc: string }

const offer: Offer = {
  label: 'Future deal',
  heading: '7 GB extra mobile data in October',
  content: 'Summer is over, but your good mood can stay! We gift you an extra 7GB to stream all the music you want.',
  action: 'Details',
  imageSrc: offerImage,
};

export const offers = { title: 'Check our offers', one: [offer], multiple: [offer, offer, offer] };
