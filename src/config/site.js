/**
 * Epix IPTV: central business configuration.
 * Every claim on the website is read from this file (or ./pricing.js).
 * `null` means "not confirmed": the UI hides it instead of guessing.
 */

export const site = {
  name: 'Epix IPTV',
  shortName: 'Epix IPTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['EpixIPTV', 'Epix TV', 'Epix IPTV subscription', 'Epix IPTV service', 'epixiptv.xyz'],
  contentUpdated: '2026-12-08',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.epixiptv.xyz',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live sport, movies and series on every screen you own.',
  description:
    'Epix IPTV is a 4K IPTV subscription for the USA, Canada and Europe with 50,000+ live channels, 200,000+ VOD movies and series, a TV guide, up to 3 screens and 24/7 WhatsApp help.',
  ogImage: '/og/epix-iptv-share.png',
  themeColor: '#1a1f26',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null,
  },

  social: [],
};

/** Confirmed business facts. `null` = unconfirmed, hidden on the site. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

const B = 'Epix IPTV';

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: `Hi ${B}, which plan would suit my household best?`,
  header: `Hi ${B}, I have a quick question before I order.`,
  support: `Hi ${B}, I am stuck on the setup and could use some help.`,
  help: (topic) => `Hi ${B}, the help article "${topic}" did not solve my problem.`,
  installation: (device) => `Hi ${B}, I am installing the service on my ${device}. Which player do you recommend?`,
  plan: (planLabel, devices) =>
    `Hi ${B}, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What happens next?`,
  planPrice: (planLabel, devices, price) =>
    `Hi ${B}, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What happens next?`,
  channels: `Hi ${B}, is my favourite channel in your line-up?`,
  category: (name) => `Hi ${B}, what is included in your ${name} section?`,
  freeTrial: `Hi ${B}, I would like a free trial before I subscribe.`,
  reseller: (credits, price) =>
    credits
      ? `Hi ${B}, I am interested in the ${credits}-credit reseller pack (${price}).`
      : `Hi ${B}, how does your reseller programme work?`,
  resellerDemo: `Hi ${B}, can you show me the reseller panel before I buy credits?`,
  footer: `Hi ${B}, I have a question for the team.`,
};
