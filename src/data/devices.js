/**
 * Device compatibility.
 * ProtoIPTV is delivered as login details for IPTV player apps, so support
 * depends on a compatible player being available for the platform.
 * Set `supported: false` to hide a device everywhere (cards, guides, sitemap).
 */
export const devices = [
  {
    slug: 'firestick',
    name: 'Amazon Fire TV & Fire TV Stick',
    short: 'Fire TV Stick',
    seoName: 'Firestick & Fire TV',
    group: 'tv',
    icon: 'stick',
    store: 'Amazon Appstore',
    summary: 'Install a compatible IPTV player from the Amazon Appstore and sign in with your [ProtoIPTV login details](/blog/m3u-vs-xtream-codes/).',
    supported: true,
  },
  {
    slug: 'android-tv',
    name: 'Android TV & Google TV',
    short: 'Android TV',
    group: 'tv',
    icon: 'tv',
    store: 'Google Play Store',
    summary: 'Covers Android TV boxes, Google TV devices and TVs running Android TV — with the same app store as [Android phones](/installation/android/).',
    supported: true,
  },
  {
    slug: 'samsung-tv',
    name: 'Samsung Smart TV',
    short: 'Samsung TV',
    group: 'tv',
    icon: 'tv',
    store: 'Samsung Smart Hub (Apps)',
    summary: 'Use a compatible player from the Samsung Apps store on Tizen-based TVs — setup is similar on [LG Smart TVs](/installation/lg-tv/).',
    supported: true,
  },
  {
    slug: 'lg-tv',
    name: 'LG Smart TV',
    short: 'LG TV',
    group: 'tv',
    icon: 'tv',
    store: 'LG Content Store (Apps)',
    summary: 'Use a compatible player from the LG apps store on webOS TVs — the same approach as on [Samsung](/installation/samsung-tv/).',
    supported: true,
  },
  {
    slug: 'apple-tv',
    name: 'Apple TV',
    short: 'Apple TV',
    group: 'tv',
    icon: 'box',
    store: 'App Store',
    summary: 'Install a compatible IPTV player from the App Store on Apple TV (tvOS), with [iPhone and iPad](/installation/iphone/) support too.',
    supported: true,
  },
  {
    slug: 'mag',
    name: 'MAG set-top boxes',
    short: 'MAG box',
    seoName: 'MAG Box',
    group: 'tv',
    icon: 'box',
    store: null,
    summary: 'Portal-based setup using the [portal address](/blog/m3u-vs-xtream-codes/) and your box’s MAC address.',
    supported: true,
  },
  {
    slug: 'iphone',
    name: 'iPhone & iPad',
    short: 'iPhone & iPad',
    group: 'mobile',
    icon: 'phone',
    store: 'App Store',
    summary: 'Watch on iOS and iPadOS with a compatible player from the App Store — a natural partner for [Apple TV](/installation/apple-tv/).',
    supported: true,
  },
  {
    slug: 'android',
    name: 'Android phones & tablets',
    short: 'Android mobile',
    seoName: 'Android Phone & Tablet',
    group: 'mobile',
    icon: 'tablet',
    store: 'Google Play Store',
    summary: 'Watch on Android phones and tablets with a compatible player from Google Play, plus [Android TV](/installation/android-tv/) for the big screen.',
    supported: true,
  },
  {
    slug: 'windows',
    name: 'Windows PC',
    short: 'Windows',
    group: 'computer',
    icon: 'laptop',
    store: 'Microsoft Store',
    summary: 'Use a desktop IPTV player or a media player that opens [M3U network playlists](/blog/m3u-vs-xtream-codes/).',
    supported: true,
  },
  {
    slug: 'mac',
    name: 'Mac',
    short: 'Mac',
    group: 'computer',
    icon: 'laptop',
    store: 'Mac App Store',
    summary: 'Use a macOS IPTV player or a media player that opens network playlists — the same options as on [Windows](/installation/windows/).',
    supported: true,
  },
];

export const deviceGroups = [
  { id: 'tv', label: 'TVs & streaming devices' },
  { id: 'mobile', label: 'Phones & tablets' },
  { id: 'computer', label: 'Computers' },
];

export const supportedDevices = () => devices.filter((d) => d.supported);
