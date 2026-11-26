import { site, facts } from '@/config/site';

/**
 * Legal pages. These are carefully worded starting drafts that describe how
 * this website actually works (no accounts, no cookies, no on-site payments,
 * forms hand off to WhatsApp). They MUST be reviewed by the business owner and
 * ideally a lawyer for the applicable jurisdiction. While `legalReviewed` is
 * false each page shows a small "pending review" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-11-26';

const operator = site.legalName ? `${site.legalName} (“ProtoIPTV”, “we”, “us”)` : 'ProtoIPTV (“ProtoIPTV”, “we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';

export const legalPages = {
  terms: {
    slug: 'terms',
    title: 'Terms of Service',
    seoTitle: 'ProtoIPTV | Terms of Service',
    metaDescription: 'ProtoIPTV terms of service: the rules for using the ProtoIPTV website and subscribing to a plan, including orders, payments, use of the service and support.',
    description: 'The terms that apply when you use the ProtoIPTV website and subscribe to a ProtoIPTV plan.',
    sections: [
      { h: '1. About these terms', p: [`These Terms of Service govern your use of ${site.url.replace('https://', '')} and any subscription you order from ${operator}. By ordering a subscription you agree to these terms.`] },
      { h: '2. The service', p: ['ProtoIPTV provides access to an IPTV service delivered over the internet. After your order is confirmed you receive login details for use in a compatible third-party player app. ProtoIPTV does not make or control those player apps.', 'The channel line-up may change over time. If a specific channel matters to you, confirm its availability with [support](/contact/) before ordering, or browse the [channel catalog](/channels/).'] },
      { h: '3. Orders and payment', p: ['Orders are placed by contacting ProtoIPTV on WhatsApp, either directly or through the [order form](/order/) on this website, which prepares a WhatsApp message for you. The website itself does not take payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'Accepted payment methods are confirmed by support when you order.'] },
      { h: '4. Your subscription and connection limit', p: ['Each [plan](/pricing/) allows a set number of simultaneous connections. You may install the player on more devices, but only that number may stream at the same time.', 'Your login details are for your household’s personal use. Do not share, resell or publish them. We may suspend access that is shared or resold.'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service unlawfully, attempt to interfere with its operation, record or redistribute streams, or circumvent technical limits.'] },
      { h: '6. Refunds', p: ['Refunds are handled under our [Refund Policy](/legal/refund/).'] },
      { h: '7. Service availability', p: ['We aim to keep the service available, but streaming depends on many factors outside our control, including your internet connection, your device and third-party apps. We do not promise uninterrupted service.'] },
      { h: '8. Copyright', p: ['We respect intellectual property rights. See our [DMCA & Copyright Policy](/legal/dmca/) for how to report concerns.'] },
      { h: '9. Liability', p: ['To the extent permitted by law, ProtoIPTV is not liable for indirect or consequential losses arising from use of the service. Nothing in these terms limits rights you have under applicable consumer law.'] },
      { h: '10. Changes to these terms', p: ['We may update these terms. The date at the top of this page shows the latest version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : 'The governing law for these terms will be stated here once confirmed.'] },
      { h: '12. Contact', p: [`Questions about these terms: [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy',
    seoTitle: 'ProtoIPTV | Privacy Policy',
    metaDescription: 'ProtoIPTV privacy policy: how the website and support team handle your personal information, cookies and WhatsApp conversations, and your rights.',
    description: 'How the ProtoIPTV website and support handle personal information, cookies and WhatsApp conversations.',
    sections: [
      { h: '1. Who we are', p: [`This policy explains how ${operator} handles personal information when you visit ${site.url.replace('https://', '')} or contact us.`] },
      { h: '2. Information this website collects', p: ['This website has no user accounts and does not store form submissions on our servers. The [contact](/contact/) and [order](/order/) forms run in your browser and prepare a WhatsApp message; nothing is sent until you press send inside WhatsApp.', 'Like most websites, our hosting provider may automatically process technical information such as IP address, browser type and the pages requested, to deliver the site and keep it secure.'] },
      { h: '3. Cookies', p: ['This website does not set advertising or analytics cookies. If that changes, we will update this policy and ask for consent where required.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we receive your phone number, your WhatsApp profile name and the content of your messages. We use this to answer you, process your order and provide support. WhatsApp is operated by WhatsApp LLC / Meta, and their own privacy policy applies to how they process messages.'] },
      { h: '5. Subscription information', p: ['To provide your subscription we keep the information needed to deliver and support it, such as your contact number, plan, start and end dates and — for MAG boxes — your device’s MAC address.'] },
      { h: '6. How long we keep information', p: ['We keep subscription and support information only as long as needed to provide the service and meet legal obligations, then delete it.'] },
      { h: '7. Sharing', p: ['We do not sell personal information. We share it only with service providers needed to operate the service, or where required by law.'] },
      { h: '8. Your rights', p: [`You can ask to access, correct or delete your personal information by contacting us on [WhatsApp](/contact/)${emailLine}. Depending on where you live you may have additional rights under local law.`] },
      { h: '9. Changes', p: ['We may update this policy. The date at the top shows the latest version.'] },
    ],
  },

  refund: {
    slug: 'refund',
    title: 'Refund Policy',
    seoTitle: 'ProtoIPTV | Refund Policy – 5-Day Window',
    metaDescription: 'ProtoIPTV refund policy: if a technical problem stops you watching and support cannot fix it within 5 days of purchase, you can request a refund.',
    description: 'When and how you can request a refund for a ProtoIPTV subscription.',
    sections: [
      { h: '1. Before you order', p: ['Read the [installation guide](/installation/) for your device and ask support any questions about compatibility or channels before paying. This avoids most problems.'] },
      { h: `2. ${facts.refundWindowDays ? `${facts.refundWindowDays}-day` : 'Technical'} resolution window`, p: [facts.refundWindowDays ? `If a technical problem prevents you from using the service after activation, report it to support within ${facts.refundWindowDays} days of purchase. If support cannot resolve it within that window, you can request a refund.` : 'The period during which you can request a refund is confirmed in writing by support when you order.', `To request a refund, message us on [WhatsApp](/contact/) with your order details and a description of the problem.`] },
      { h: '3. When a refund may not apply', p: ['Refunds are intended for technical problems on our side that support cannot fix. They may not apply where the problem is caused by an internet connection below the recommended speed, a device that cannot run a compatible player, or a plan that has already been used beyond the initial window.'] },
      { h: '4. Working with support first', p: ['Most issues — [login errors](/blog/m3u-vs-xtream-codes/), app choice, [buffering](/blog/fix-iptv-buffering/) — can be fixed quickly. We ask that you give support the chance to help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds are returned using the original payment method where possible. Timing depends on that payment method.'] },
      { h: '6. Your legal rights', p: ['This policy does not affect any rights you have under applicable consumer protection law.'] },
    ],
  },

  dmca: {
    slug: 'dmca',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'ProtoIPTV | DMCA & Copyright Policy',
    metaDescription: 'ProtoIPTV DMCA and copyright policy: how rights holders can report copyright concerns, what a notice must include and how counter-notices are handled.',
    description: 'How rights holders can report copyright concerns to ProtoIPTV and how counter-notices are handled.',
    sections: [
      { h: '1. Our approach', p: ['ProtoIPTV respects the rights of content owners and expects users to do the same. We review copyright notices and act on valid ones, including by removing or disabling access to material.'] },
      { h: '2. How to submit a notice', p: [`Send your notice to us on [WhatsApp](/contact/)${emailLine}. A notice should include:`], list: ['Your physical or electronic signature, as the rights holder or their authorised agent', 'Identification of the copyrighted work you believe is infringed', 'Identification of the material or channel concerned, with enough detail for us to locate it', 'Your contact details: name, address, phone number and email', 'A statement that you have a good-faith belief the use is not authorised by the rights holder, its agent or the law', 'A statement that the information in the notice is accurate and, under penalty of perjury, that you are authorised to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, you may send a counter-notice with your contact details, identification of the material, a statement under penalty of perjury that you believe it was removed in error, and your consent to the jurisdiction of the appropriate court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or terminate subscriptions of users who repeatedly infringe copyright.'] },
      { h: '5. Trademarks', p: ['Device and app names mentioned on this website belong to their respective owners and are used only to describe [compatibility](/devices/). Their use does not imply endorsement.'] },
    ],
  },
};
