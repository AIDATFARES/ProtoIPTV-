/**
 * ProtoIPTV — central business configuration.
 *
 * Every commercial claim the website displays is read from this file (or from
 * ./pricing.js). Values set to `null` are UNCONFIRMED: the UI hides them or
 * shows a neutral "confirm with support" message instead of inventing a value.
 * Fill them in only with information that is true for ProtoIPTV.
 */

export const site = {
  name: 'ProtoIPTV',
  /** Other ways people search for the brand — used in structured data (Google site name / knowledge panel). */
  alternateNames: ['Proto IPTV', 'ProtoIPTV.net'],
  /** Date the site content was last meaningfully updated — used as sitemap lastmod. */
  contentUpdated: '2026-11-26',
  /**
   * Search engine ownership verification. Paste ONLY the code (content="…" value)
   * from each tool, then rebuild and deploy:
   *  - google: Google Search Console → Add property → URL prefix → HTML tag
   *  - bing:   Bing Webmaster Tools → Add site → HTML Meta Tag (msvalidate.01)
   *  - yandex: Yandex Webmaster → Meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // e.g. registered company name — leave null until confirmed
  url: 'https://protoiptv.net',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Streaming, organised.',
  description:
    'ProtoIPTV is a premium IPTV subscription service with live TV in up to 4K, an EPG, a free trial, support for popular streaming devices and 24/7 setup help over WhatsApp.',
  ogImage: '/og/protoiptv-og.png',
  themeColor: '#070b1a',

  contact: {
    whatsappDisplay: '+213 552 069 874',
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // e.g. { name: 'Instagram', url: 'https://…' } — only real profiles
};

/**
 * Business facts. `null` = not confirmed → not shown on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000, // live TV channels — confirmed by owner 2026-11-26
  vodCount: 200000, // VOD movies & series — confirmed by owner 2026-11-26
  serverUptime: '99.9%', // infrastructure server uptime — confirmed by owner 2026-11-26
  maxQuality: '4K Ultra HD & Full HD', // confirmed by owner 2026-11-26
  epgAvailable: true, // confirmed by owner 2026-11-26
  catchUpAvailable: null,
  activationTime: null, // e.g. 'usually within 1 hour' — only if guaranteed operationally
  supportHours: '24/7', // confirmed by owner 2026-11-26
  paymentMethods: [], // e.g. ['PayPal', 'Bank card'] — only methods you accept
  refundWindowDays: 5, // technical-issue refund window, changed from 24 hours to 5 days by owner 2026-11-26
  freeTrial: true, // confirmed by owner 2026-11-26 — requested over WhatsApp
  jurisdiction: null, // governing law for the Terms, e.g. 'Algeria'
  servingRegions: ['USA', 'Canada', 'Europe'], // markets served — confirmed by owner 2026-11-26
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hello ProtoIPTV, I would like more information about your subscription plans.',
  header: 'Hello ProtoIPTV, I have a question about your service.',
  hero: 'Hello ProtoIPTV, I would like to learn more about your subscription plans.',
  support: 'Hello ProtoIPTV, I need help with my setup.',
  installation: (device) => `Hello ProtoIPTV, I need help installing the service on my ${device}.`,
  plan: (planLabel, devices) =>
    `Hello ProtoIPTV, I am interested in the ${planLabel} plan for ${devices} device${devices > 1 ? 's' : ''}. Could you share the price and next steps?`,
  channels: 'Hello ProtoIPTV, I would like to check whether specific channels are available.',
  freeTrial: 'Hello ProtoIPTV, I would like to request a free trial before subscribing.',
  reseller: (credits, price) =>
    credits
      ? `Hello ProtoIPTV, I would like to order the ${credits}-credit reseller package (${price}).`
      : 'Hello ProtoIPTV, I am interested in your reseller program. Could you tell me more?',
  resellerDemo: 'Hello ProtoIPTV, I would like a demo of the reseller panel.',
  footer: 'Hello ProtoIPTV, I would like more information.',
};
