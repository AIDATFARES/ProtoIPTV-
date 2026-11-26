import { devices } from './devices';

/**
 * Installation guides — one per supported device.
 * Instructions are deliberately app-agnostic: ProtoIPTV support tells each
 * customer which login type (M3U playlist link, Xtream Codes login or MAG
 * portal) applies to their subscription and which player they recommend.
 */

const credentialStep = {
  title: 'Enter your ProtoIPTV login details',
  body: 'Open the player and choose the [login type](/blog/m3u-vs-xtream-codes/) that matches the details ProtoIPTV sent you — usually an Xtream Codes login (server URL, username and password) or an M3U playlist link. Type them exactly as received: they are case-sensitive and extra spaces will cause a login error.',
};

const loadStep = {
  title: 'Let the channel list load',
  body: 'The first sign-in can take a short while as the player downloads the channel list and the [programme guide](/blog/what-is-epg/) data. Once it finishes, browse the categories and add the channels you watch most to favourites.',
};

const commonRequirements = [
  'An active ProtoIPTV subscription and the login details sent by support',
  'A stable internet connection (a wired connection is best for TVs)',
  'Enough free storage on the device for one player app',
];

const commonTroubleshooting = [
  {
    q: 'The app says my login is invalid',
    a: 'Re-enter the details by hand and check capitals, numbers and the full server address including “http://” and any port number. If it still fails, send a screenshot of the error to ProtoIPTV through the [contact page](/contact/).',
  },
  {
    q: 'Channels buffer or freeze',
    a: 'Restart the device and your router, move to a wired connection if possible, and close other apps that use bandwidth. Make sure you are not using more simultaneous connections than [your plan](/pricing/) allows, and see our [buffering guide](/blog/fix-iptv-buffering/) for more fixes.',
  },
  {
    q: 'The programme guide is empty',
    a: 'Guide data can take a few minutes to download after the first sign-in. If it stays empty, look for a “refresh EPG” or “update guide” option in the player settings — our [EPG guide](/blog/what-is-epg/) covers every fix.',
  },
];

const guideSpecifics = {
  firestick: {
    intro:
      'Fire TV is one of the easiest ways to watch ProtoIPTV on a television. Install an IPTV player from the Amazon Appstore, sign in once with your [login details](/blog/m3u-vs-xtream-codes/), and your live channels are ready on the big screen.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Smart TV signed in to an Amazon account'],
    steps: [
      { title: 'Open the Appstore search', body: 'From the Fire TV home screen go to Find → Search, or press the microphone button and say the name of the player app support recommended.' },
      { title: 'Install the player app', body: 'Select the app from the results, choose Get or Download and wait for the installation to finish. Choose Open. Not sure which app? [Ask support](/support/).' },
      credentialStep,
      loadStep,
    ],
    troubleshooting: [
      { q: 'The app is slow or crashes', a: 'Go to Settings → Applications → Manage Installed Applications, choose the player and select Clear cache, then Force stop and reopen it. Restart the Fire TV from Settings → My Fire TV → Restart. More fixes are in our [buffering guide](/blog/fix-iptv-buffering/).' },
    ],
  },
  'android-tv': {
    intro:
      '[Android TV and Google TV devices](/devices/) — including many TVs from Sony, TCL, Hisense and Philips, plus streaming boxes — install IPTV players straight from Google Play, so setting up ProtoIPTV takes just a few steps.',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'On Google TV open the Apps tab and select Search for apps. On Android TV open the Google Play Store from the apps row.' },
      { title: 'Install the player app', body: 'Search for the player app [support](/support/) recommended, select Install and then Open once it finishes.' },
      credentialStep,
      loadStep,
    ],
    troubleshooting: [
      { q: 'The app is slow or crashes', a: 'Open Settings → Apps, select the player and choose Clear cache. Then restart the device from Settings → System → Restart. See the [support center](/support/) for more quick fixes.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen, which has its own app store. Several IPTV players are available there: some let you sign in to ProtoIPTV directly, while others are activated through the player’s website — just like on [LG Smart TVs](/installation/lg-tv/).',
    requirements: ['A Samsung Smart TV (Tizen) connected to the internet and signed in to a Samsung account'],
    steps: [
      { title: 'Open the Apps store', body: 'Press the Home button, go to Apps and use the search icon to find the player app support recommended.' },
      { title: 'Install the player app', body: 'Select Install, then Open. Some players display a device ID or MAC address on first launch — note it down.' },
      { title: 'Add your playlist', body: 'If the player shows a sign-in screen, enter your ProtoIPTV login details there. If it shows a device ID instead, follow the player’s on-screen instructions to add your playlist on its website, or send the ID to [ProtoIPTV support](/contact/) for help.' },
      loadStep,
    ],
    troubleshooting: [
      { q: 'I cannot find the app', a: 'App availability varies by TV model year and region. Ask [ProtoIPTV support](/support/) for an alternative player that works on your model, or consider a [Fire TV Stick](/installation/firestick/).' },
    ],
  },
  'lg-tv': {
    intro:
      'LG Smart TVs run webOS and install apps from the LG apps store. Setting up ProtoIPTV follows the same pattern as [Samsung Smart TVs](/installation/samsung-tv/): install an IPTV player, add your details and start watching.',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG apps store', body: 'Press the Home button and open Apps (called LG Content Store on older models). Use search to find the player app support recommended.' },
      { title: 'Install the player app', body: 'Select Install, then Launch. If the player shows a device ID or MAC address, keep it for the next step.' },
      { title: 'Add your playlist', body: 'Enter your ProtoIPTV login details in the player, or — for device-ID based players — add your playlist through the player’s website as instructed on screen. [Support](/contact/) can help with either method.' },
      loadStep,
    ],
    troubleshooting: [
      { q: 'The picture is choppy', a: 'Turn off motion smoothing (TruMotion) in the picture settings and connect the TV with an Ethernet cable if possible — see our [home network tips](/blog/fix-iptv-buffering/).' },
    ],
  },
  'apple-tv': {
    intro: 'Apple TV runs IPTV player apps from the App Store, giving you a polished ProtoIPTV experience in the living room, controlled entirely with the Siri Remote. Other devices are covered in the [setup guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K running a current version of tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'From the Apple TV home screen open the App Store and select Search.' },
      { title: 'Install the player app', body: 'Find the player app [support](/support/) recommended and select Get. Open it when the download completes.' },
      credentialStep,
      loadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after an update', a: 'Hold the TV button and choose Restart (or go to Settings → System → Restart), then open the app again. If it keeps happening, [contact support](/contact/).' },
    ],
  },
  mag: {
    intro:
      'MAG boxes connect to IPTV through a portal rather than an app. Your box is linked to your ProtoIPTV subscription by its MAC address, then pointed to the [portal address](/blog/m3u-vs-xtream-codes/) support sends you.',
    requirements: ['A MAG set-top box connected to your TV and the internet', 'The MAC address printed on the label under the box (starts with 00:1A:79)'],
    steps: [
      { title: 'Send your MAC address to support', body: 'Before setup, send the MAC address on the box label to ProtoIPTV [on WhatsApp](/contact/) so it can be linked to your subscription. Support will reply with your portal address.' },
      { title: 'Open the portal settings', body: 'On the box go to Settings → System settings → Servers → Portals.' },
      { title: 'Enter the portal address', body: 'Type a name for Portal 1 (for example “ProtoIPTV”) and enter the portal URL exactly as supplied. Save with OK.' },
      { title: 'Restart the box', body: 'Go back and choose Restart portal, or unplug the box for ten seconds. The ProtoIPTV portal will load after the restart.' },
    ],
    troubleshooting: [
      { q: 'The box shows “Authentication failed”', a: 'Check that the MAC address you sent matches the label exactly and that the portal URL has no typos. Then restart the box. Our [login guide](/blog/m3u-vs-xtream-codes/) explains how MAG portals work.' },
    ],
  },
  iphone: {
    intro: 'Watch ProtoIPTV on iPhone and iPad with an IPTV player from the App Store — ideal for live TV around the home or on the move, and a natural partner for [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad running a recent version of iOS or iPadOS'],
    steps: [
      { title: 'Install a player from the App Store', body: 'Open the App Store, search for the player app [support](/support/) recommended and tap Get.' },
      credentialStep,
      loadStep,
      { title: 'Optional: cast to a TV', body: 'Many players support AirPlay. Open Control Center and choose Screen Mirroring, or use the AirPlay button inside the player.' },
    ],
    troubleshooting: [
      { q: 'Streams stop on mobile data', a: 'Check that the player is allowed to use mobile data in Settings → Mobile Data (or Cellular), and remember that live TV uses a lot of data — see the [speed guidance in our FAQ](/faq/).' },
    ],
  },
  android: {
    intro: 'Android phones and tablets can run a wide choice of IPTV players from Google Play, so you can take ProtoIPTV anywhere you have a [good connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Install a player from Google Play', body: 'Open Google Play, search for the player app [support](/support/) recommended and tap Install.' },
      credentialStep,
      loadStep,
      { title: 'Optional: cast to a TV', body: 'If your player supports Chromecast, tap the cast icon while a channel is playing to send it to a compatible TV or streaming device.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Open Settings → Apps → the player → Battery and allow unrestricted background use.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can watch ProtoIPTV with a dedicated IPTV player from the Microsoft Store, or with a media player that opens network playlists, such as VLC. The steps are almost identical on a [Mac](/installation/mac/).',
    requirements: ['A Windows 10 or Windows 11 PC'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player support recommended from the Microsoft Store, or install VLC media player from its official website.' },
      { title: 'Open your playlist', body: 'In an IPTV player, enter your ProtoIPTV login details as described below. In VLC, open Media → Open Network Stream, paste your [M3U playlist link](/blog/m3u-vs-xtream-codes/) and select Play.' },
      credentialStep,
      { title: 'Browse channels', body: 'In VLC open View → Playlist to see the full channel list. Dedicated IPTV players show categories and, where available, the programme guide.' },
    ],
    troubleshooting: [
      { q: 'VLC only plays one channel', a: 'Open View → Playlist (Ctrl + L) to see and switch between all channels in the playlist.' },
    ],
  },
  mac: {
    intro: 'On a Mac you can watch ProtoIPTV with a macOS IPTV player from the App Store, or with a media player that opens network playlists, such as VLC — the same approach as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac running a recent version of macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player support recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Open your playlist', body: 'In an IPTV player, enter your ProtoIPTV login details. In VLC, choose File → Open Network, paste your [M3U playlist link](/blog/m3u-vs-xtream-codes/) and click Open.' },
      credentialStep,
      { title: 'Browse channels', body: 'In VLC open Window → Playlist to see all channels. Dedicated players offer categories, favourites and a guide where available.' },
    ],
    troubleshooting: [
      { q: 'macOS will not open the app', a: 'Apps from outside the App Store may need approval in System Settings → Privacy & Security. Prefer the App Store or the developer’s official site, and [ask support](/support/) if unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && guideSpecifics[d.slug])
  .map((d) => {
    const g = guideSpecifics[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...commonRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...commonTroubleshooting],
      faq: [
        {
          q: `Which app should I use on ${d.short}?`,
          a: 'Player apps change often, so [ProtoIPTV support](/support/) recommends a current, compatible player for your exact device when you order. Ask on WhatsApp at any time.',
        },
        {
          q: `Can I use the same subscription on ${d.short} and another device?`,
          a: 'Yes, you can install the player on several devices. The number of devices that can watch at the same time is set by your [plan’s connection count](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => guideSpecifics[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
