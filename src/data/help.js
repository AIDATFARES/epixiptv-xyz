/**
 * Support centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Epix IPTV Setup Help: From Plan to First Channel',
    metaDescription: 'Epix IPTV getting started: choose a plan, get your Xtream, M3U or MAG login, add a player and open 50,000+ channels in 4K. Help on WhatsApp 24/7.',
    intro: 'Your first day with the service, from choosing a plan to seeing the first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'What happens after you order',
        body: [
          'Pick your screens and plan length on the [pricing page](/pricing/) or in the [order form](/order/). Either way WhatsApp opens with your choice already written, and you only press send.',
          'A team member replies, agrees the price and payment method with you, and turns your line on. Nothing is paid on this website.',
        ],
      },
      {
        slug: 'login-details',
        title: 'The three kinds of login',
        body: [
          'Your details come in one of three forms: **Xtream Codes** (a server address, a username and a password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes suits most modern players, because groups, the guide and the VOD shelves all load from it. An M3U link works in almost any player, VLC included. A MAG portal is only for MAG boxes and is tied to the MAC address on the box.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'Epix IPTV plays inside player apps made by other companies, and the best one depends on your screen. When you order, the team names a good player for your exact model.',
          'Install it, then follow the [guide for your device](/installation/). One player can go on several devices; your plan only limits how many play at the same time.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Enter the details exactly as they were sent. Logins are case-sensitive, and a space left after the password is enough to cause an error. The first sync downloads the channel list and the guide, so allow a minute or two.',
          'When it ends, star the channels you open every day so they stay at the top of the list.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and a few channels you care about. WhatsApp opens with those answers ready to send.',
          'Test access arrives in the same chat at no cost. Choose a plan only if the picture convinces you. The [plan guide](/blog/pick-the-right-iptv-plan/) lists what to check during the trial.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Epix IPTV Fixes: Buffering, Login and TV Guide Help',
    metaDescription: 'Epix IPTV troubleshooting: fast fixes for buffering, a refused login, an empty TV guide, a dead channel or a crashing app, with 24/7 WhatsApp help.',
    intro: 'The fixes we give most often. If one does not work, the team is on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'The picture freezes or buffers',
        body: [
          'Restart the screen and the router, and swap Wi-Fi for a network cable when you can. Pause game downloads, cloud backups and other streams in the house.',
          'Remember your screen count too: a phone or spare TV left playing uses one of them. The [buffering guide](/blog/stop-iptv-buffering/) walks through each check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player refuses the login',
        body: [
          'Type the details again by hand rather than pasting. Look for capital letters, a zero where a letter O belongs, and a server address that lacks its “http://” or port number.',
          'Still refused? Photograph the error and send it through the [contact page](/contact/). The team checks your line and resends the details if needed.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Open the player settings and run “Refresh EPG” or “Update guide” once.',
          'Some players only fill the guide with an Xtream Codes login. If you use an M3U link, ask the team whether another login type suits your app better.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Only one channel fails',
        body: [
          'Try two or three other channels first. If they play, the fault is limited to that channel, so send us its exact name and group.',
          'If nothing plays, restart the player and the router, then follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player closes on its own',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Fire TV Stick a nearly full drive is the most frequent cause.',
          'If it keeps closing, reinstall the player or ask the team for another app that suits your hardware.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Epix IPTV Renewals, Extra Screens and Refund Help',
    metaDescription: 'Epix IPTV billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens, never renewed automatically.',
    intro: 'Renewing, adding screens, asking for a refund and keeping your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'A plan never renews by itself, because this website holds no card details. Message the team before your plan ends, then choose the next length in that chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'If you need one more screen, send your current plan details through the [contact page](/contact/). The team explains how it is added to your existing line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Requesting a refund',
        body: [
          'If a technical fault stops you watching and support cannot fix it within 5 days of purchase, you may ask for a refund. The full conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'A login is for your own household. Never post it online or give it to people outside your home: shared lines can be stopped, and each extra viewer uses up one of your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
