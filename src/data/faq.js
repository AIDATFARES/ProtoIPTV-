export const faqCategories = [
  {
    id: 'general',
    title: 'General questions',
    items: [
      { q: 'What is ProtoIPTV?', a: 'ProtoIPTV is an IPTV service that streams live TV channels over your internet connection in up to 4K. After you subscribe, you receive login details to enter into a compatible IPTV player app — see the [installation guides](/installation/) — on your Smart TV, Fire TV Stick, phone, tablet or computer — no dish or cable box needed.' },
      { q: 'Do I need a satellite dish or cable box?', a: 'No. IPTV streams over your existing internet connection, so all you need is a [supported device](/devices/), a compatible player app and your ProtoIPTV login details.' },
      { q: 'Is there a free trial?', a: 'Yes. [Request a free trial on WhatsApp](/contact/) and test ProtoIPTV on your own device and internet connection before you subscribe.' },
      { q: 'How do I contact ProtoIPTV?', a: 'The quickest way is WhatsApp, available 24/7. You can also use the form on the [contact page](/contact/), which prepares a WhatsApp message for you.' },
    ],
  },
  {
    id: 'subscription',
    title: 'IPTV subscription questions',
    items: [
      { q: 'Which subscription lengths are available?', a: 'Plans are available for 3, 6 and 12 months, for 1, 2 or 3 simultaneous devices. Current prices are on the [pricing page](/pricing/).' },
      { q: 'What does “simultaneous connections” mean?', a: 'It is the number of devices that can stream ProtoIPTV at the same time — 1, 2 or 3 depending on [your plan](/pricing/). You can install the player on more devices, but only that number can watch at once.' },
      { q: 'Can I upgrade to more devices later?', a: '[Ask support](/support/) on WhatsApp. They will explain the options available for your current subscription.' },
      { q: 'Does the subscription renew automatically?', a: 'Orders are arranged directly with ProtoIPTV on WhatsApp. Ask support how renewal works for your plan when you [place your order](/order/).' },
    ],
  },
  {
    id: 'devices',
    title: 'Device compatibility',
    items: [
      { q: 'Which devices are supported?', a: 'ProtoIPTV works on Fire TV devices, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. Each has its own setup guide on the [devices page](/devices/).' },
      { q: 'My device is not listed. Can I still use ProtoIPTV?', a: 'Possibly. If your device can run an IPTV player that accepts [M3U or Xtream Codes logins](/blog/m3u-vs-xtream-codes/), it may work. Ask support before ordering.' },
    ],
  },
  {
    id: 'installation',
    title: 'IPTV installation',
    items: [
      { q: 'Is installation difficult?', a: 'No. Most IPTV setups take a few steps: install a player app, enter your ProtoIPTV login details and wait for the channel list to load. Every supported device has a [step-by-step guide](/installation/), and support can help on WhatsApp if you get stuck.' },
      { q: 'Which player app should I use?', a: 'Player apps change often, so [support](/support/) recommends a current, compatible player for your device when you order.' },
      { q: 'Can someone help me install it?', a: 'Yes. [Message ProtoIPTV on WhatsApp](/contact/) with your device model and support will guide you through the setup.' },
    ],
  },
  {
    id: 'channels',
    title: 'Channels & picture quality',
    items: [
      { q: 'Can I check whether a specific channel is included?', a: 'Yes. Browse the [channel catalog](/channels/), then send the channel name to support on WhatsApp before you order, and they will confirm whether it is in the current line-up.' },
      { q: 'Is there an electronic programme guide (EPG)?', a: 'Yes. ProtoIPTV includes an EPG, which your player app loads automatically so you can see what is on now and next. Learn [how the EPG works](/blog/what-is-epg/).' },
      { q: 'What picture quality can I expect?', a: 'Channels are available in up to 4K Ultra HD and Full HD. The quality you see also depends on the channel, your device and [your internet speed](/blog/fix-iptv-buffering/).' },
      { q: 'Does the line-up change?', a: 'Channel line-ups can change over time. [Support](/support/) can tell you what is currently available.' },
    ],
  },
  {
    id: 'payments',
    title: 'Payments',
    items: [
      { q: 'How do I pay?', a: 'Payment is arranged directly with ProtoIPTV on WhatsApp when you confirm your [order](/order/). The website itself does not take card payments.' },
      { q: 'Is there a refund policy?', a: 'Yes. If a technical problem stops you watching and support cannot fix it within 5 days of purchase, you can request a refund. See the [refund policy](/legal/refund/) for details.' },
    ],
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    items: [
      { q: 'Channels are buffering. What can I do?', a: 'Restart your device and router, use a wired connection where possible, close other apps that use bandwidth and make sure you are not exceeding your connection limit. Our [buffering guide](/blog/fix-iptv-buffering/) covers every fix; if the problem continues, contact support.' },
      { q: 'What internet speed do I need?', a: 'We recommend at least 15 Mbps for Full HD and 30 Mbps or more for 4K, per stream. A wired or 5 GHz Wi-Fi connection gives the most stable picture. See the [plan guide](/blog/choose-iptv-subscription-plan/) for multi-screen households.' },
      { q: 'My login is not accepted', a: 'Re-enter the details carefully — they are case-sensitive — and include the full server address. If it still fails, send support a screenshot of the error. Our [login guide](/blog/m3u-vs-xtream-codes/) lists common causes.' },
    ],
  },
  {
    id: 'support',
    title: 'Customer support',
    items: [
      { q: 'When is support available?', a: 'ProtoIPTV support is available 24/7 on WhatsApp — see the [contact page](/contact/).' },
      { q: 'What can support help with?', a: 'Everything related to your IPTV service — see the [support center](/support/): choosing a plan, ordering, installation on your device, login problems and playback issues.' },
      { q: 'What should I include when I ask for help?', a: 'Your device model, the player app you use, what you were trying to do and a photo or screenshot of any error message. The [contact form](/contact/) prompts you for these.' },
    ],
  },
];

/** Short selection for the homepage. */
export const homeFaq = [
  faqCategories[0].items[0], // what is ProtoIPTV
  faqCategories[0].items[2], // free trial
  faqCategories[1].items[1], // simultaneous connections
  faqCategories[2].items[0], // devices
  faqCategories[3].items[0], // installation
  faqCategories[6].items[1], // internet speed
  faqCategories[7].items[0], // support hours
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[5].items[0],
  faqCategories[5].items[1],
];
