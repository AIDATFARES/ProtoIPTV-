/** Marketing content blocks. Keep every statement true for ProtoIPTV. */

export const sports = [
  { id: 'football', title: 'Football', image: '/images/sports/football.webp', text: 'Catch league weekends, cup nights and international fixtures on the football channels in the [ProtoIPTV channel line-up](/channels/).' },
  { id: 'basketball', title: 'Basketball', image: '/images/sports/basketball.webp', text: 'Follow every fast break on the big screen in Full HD or 4K where available — [a wired connection](/blog/fix-iptv-buffering/) keeps the action smooth.' },
  { id: 'motorsport', title: 'Motorsport', image: '/images/sports/motorsport.webp', text: 'Qualifying sessions, race days and highlights from the motorsport channels included in [every plan](/pricing/).' },
  { id: 'tennis', title: 'Tennis', image: '/images/sports/tennis.webp', text: 'Tournament coverage through the tennis season, from early rounds to finals — use the [TV guide](/blog/what-is-epg/) to find each match.' },
  { id: 'combat', title: 'Combat sports', image: '/images/sports/combat.webp', text: 'Fight nights, boxing and mixed martial arts programming from the combat-sports channels, on [any supported device](/devices/).' },
  { id: 'more', title: 'More sports', image: '/images/sports/more.webp', text: 'Cricket, rugby, cycling and more — what is available depends on the current channel line-up, so [ask support](/contact/) about a specific sport.' },
];

export const features = [
  { icon: 'play', title: '4K IPTV streaming', text: 'Watch supported channels in up to 4K Ultra HD or Full HD. The picture you get depends on the channel, your device and [your internet speed](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'Built-in TV guide (EPG)', text: 'See what is on now and next across your channels. The [electronic programme guide](/blog/what-is-epg/) loads automatically in your IPTV player.' },
  { icon: 'devices', title: 'IPTV for Smart TV, Firestick & more', text: 'Use one subscription on all [supported devices](/devices/): Fire TV, Android TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, phones, tablets and computers.' },
  { icon: 'doc', title: 'Xtream Codes & M3U logins', text: 'Sign in with a short [Xtream Codes login or a single M3U playlist link](/blog/m3u-vs-xtream-codes/) — whichever your player app supports best.' },
  { icon: 'grid', title: 'Channels organised by category', text: 'Sports, news, movies, kids and international channels are grouped together in the [channel catalog](/channels/), so you can jump straight to what you want to watch.' },
  { icon: 'guide', title: 'Simple IPTV setup', text: 'Plain-language [installation guides](/installation/) for every supported device take you from the first download to your first live channel.' },
  { icon: 'chat', title: '24/7 WhatsApp support', text: 'Real people on the [ProtoIPTV support team](/support/) answer setup, account and playback questions on WhatsApp — any time of day or night.' },
  { icon: 'clock', title: 'Free IPTV trial', text: 'Not ready to commit? [Request a free trial](/contact/) on WhatsApp and test ProtoIPTV on your own device and connection first.' },
];

/** Trust cards shown under the pricing grid. */
export const reasons = [
  { icon: 'play', title: 'Try ProtoIPTV free first', text: 'Request a free trial through our [contact page](/contact/) and check the service on your own device and network before you pay anything.' },
  { icon: 'plans', title: 'Clear, fixed-length plans', text: 'Subscribe for [3, 6 or 12 months](/pricing/). Price, length and screen count are shown up front on every plan.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical problem stops you watching and support cannot fix it within 5 days of purchase, you can request a refund under our [refund policy](/legal/refund/).' },
  { icon: 'screens', title: 'One, two or three screens', text: 'Watch on up to three devices at the same time — choose the connection count that fits your household with our [plan-buying guide](/blog/choose-iptv-subscription-plan/).' },
];

export const steps = [
  { n: 1, title: 'Choose your IPTV plan', text: 'Pick a subscription length of 3, 6 or 12 months and the number of screens you want to watch on at the same time — our [plan guide](/blog/choose-iptv-subscription-plan/) helps you decide.', href: '/pricing/', cta: 'Compare IPTV plans' },
  { n: 2, title: 'Receive your login details', text: 'Confirm your order on WhatsApp. Once your subscription is active, ProtoIPTV sends your [Xtream Codes or M3U login details](/blog/m3u-vs-xtream-codes/).', href: '/order/', cta: 'Start an order' },
  { n: 3, title: 'Install and start watching', text: 'Open the setup guide for your device, enter your details and start streaming live TV. Stuck at any point? [Support is on WhatsApp 24/7](/support/).', href: '/installation/', cta: 'View setup guides' },
];

/** Factual trust points shown in place of testimonials. */
export const trustPoints = [
  { icon: 'chat', title: 'Direct WhatsApp contact', text: 'Talk to ProtoIPTV on one published WhatsApp number, listed on our [contact page](/contact/) — before you subscribe and long after.' },
  { icon: 'doc', title: 'Published policies', text: 'Read our [terms](/legal/terms/), [privacy](/legal/privacy/), [refund](/legal/refund/) and [copyright](/legal/dmca/) policies before you buy — nothing is hidden behind a checkout.' },
  { icon: 'guide', title: 'Open setup guides', text: 'Every [IPTV installation guide](/installation/) is public, so you can confirm your device is supported before subscribing.' },
];

/** Real customer reviews only. Leave empty until you have genuine, consented reviews. */
export const reviews = [];

/**
 * Player screenshots for the homepage showcase (real ProtoIPTV player captures, 2026-10-06).
 * Captions describe only what is visible in each screenshot.
 */
export const showcaseFilters = [
  { id: 'all', label: 'All screenshots' },
  { id: 'sports', label: 'Live sports' },
  { id: 'vod', label: '4K movies & series' },
  { id: 'tv', label: 'Live TV & news' },
];

export const showcase = [
  { id: 'us-sports-live', cat: 'sports', tag: 'Live sports', image: '/images/showcase/us-sports-live.webp', title: 'Live American sports channels', text: 'A live college football broadcast playing beside the US sports channel list, with the programme guide showing what is on now and next.' },
  { id: 'series-4k', cat: 'vod', tag: '4K series', image: '/images/showcase/series-4k.webp', title: '4K series library', text: 'On-demand series sorted into categories, with posters, ratings and a dedicated 4K section so you can browse before you press play.' },
  { id: 'football-replays', cat: 'sports', tag: 'Football', image: '/images/showcase/football-replays.webp', title: 'European football replays', text: 'Full match replays in their own category, alongside league, cup and world football sections in the live TV menu.' },
  { id: 'uk-news-live', cat: 'tv', tag: 'Live news', image: '/images/showcase/uk-news-live.webp', title: 'Live UK news channels', text: '24-hour news channels in SD and FHD, with the guide bar showing the current programme and how long is left.' },
  { id: 'formula-1-motogp', cat: 'sports', tag: 'Motorsport', image: '/images/showcase/formula-1-motogp.webp', title: 'Formula 1 & MotoGP', text: 'A motorsport category with Formula 1 and MotoGP channels, including pit-lane interviews and race-weekend coverage.' },
  { id: 'anime-series', cat: 'vod', tag: 'Series', image: '/images/showcase/anime-series.webp', title: 'Anime & animation', text: 'Hundreds of anime titles in their own category, each with its poster, year and rating, ready to stream on demand.' },
  { id: 'basketball-package', cat: 'sports', tag: 'Basketball', image: '/images/showcase/basketball-package.webp', title: 'Basketball game channels', text: 'A basketball package listing individual game channels, so each live match has its own entry in the player.' },
  { id: 'uk-general-tv', cat: 'tv', tag: 'Live TV', image: '/images/showcase/uk-general-tv.webp', title: 'UK general entertainment', text: 'Main UK entertainment channels in HD and HEVC versions, with now-playing information and progress for each programme.' },
  { id: 'uk-sports-channels', cat: 'sports', tag: 'Live sports', image: '/images/showcase/uk-sports-channels.webp', title: 'UK sports channels', text: 'A full UK sports category with numbered sports channels, studio coverage and live events in one list.' },
  { id: 'family-series', cat: 'vod', tag: 'Series', image: '/images/showcase/family-series.webp', title: 'Family series', text: 'Family and adventure series grouped together, with new episodes sorted by date added so the latest titles appear first.' },
  { id: 'baseball-package', cat: 'sports', tag: 'Baseball', image: '/images/showcase/baseball-package.webp', title: 'Baseball game channels', text: 'A baseball package with a channel for each game, showing start times so you can join a match from the first pitch.' },
  { id: 'uk-news-channels', cat: 'tv', tag: 'Live news', image: '/images/showcase/uk-news-channels.webp', title: 'News from around the clock', text: 'Live news with on-screen headlines, plus regional and world news channels just a click away in the same list.' },
  { id: 'champions-football-replay', cat: 'sports', tag: 'Football', image: '/images/showcase/champions-football-replay.webp', title: 'Big-match football in HD', text: 'Top European club football in sharp HD, with the score and match clock clearly visible on the big screen.' },
];
