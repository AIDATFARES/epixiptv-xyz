export const faqCategories = [
  {
    id: 'basics',
    title: 'About Epix IPTV',
    items: [
      { q: 'What is Epix IPTV?', a: 'Epix IPTV is a subscription for live TV plus on-demand films and series, delivered over your home internet instead of a dish or a cable box. You install a player app on a TV, stick, phone or laptop, enter one login and the channels load. Each common screen has its own [setup guide](/installation/).' },
      { q: 'Is it written Epix IPTV, EpixIPTV or Epix TV?', a: 'All three mean this service. We write it Epix IPTV, the way most IPTV reviewers do, and viewers also type EpixIPTV, Epix TV, Epix IPTV subscription or the web address epixiptv.xyz. A search for any of them leads to this website. We are an independent IPTV service and have no link with the US pay-TV channel of a similar name.' },
      { q: 'What does a subscription include?', a: 'Every plan opens 50,000+ live channels and 200,000+ VOD movies and series, grouped by country and category, in 4K and Full HD with a TV guide. The [channels page](/channels/) shows how the line-up is arranged.' },
      { q: 'Do I still need a dish, an aerial or a cable box?', a: 'No. Everything travels over your internet line. You only need a [supported screen](/devices/), a player app and the login we send you.' },
      { q: 'Can I get a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can check the picture at home before paying.' },
      { q: 'Which countries is it meant for?', a: 'It is made for homes in the USA, Canada and Europe, and the line-up carries channels from all over the world. Living elsewhere? [Ask the team](/contact/) first and you get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can I subscribe for?', a: 'Plans run for 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) lists every total together with its monthly equivalent.' },
      { q: 'What does “screen” mean?', a: 'A screen is one device playing at a given moment. You can install the player on as many devices as you like; the plan limits how many play at the same time.' },
      { q: 'Is a 2-screen plan cheaper than two 1-screen plans?', a: 'Yes. It costs 10% less than two single-screen plans of the same length, which suits a shared household.' },
      { q: 'Can I add a screen or renew later?', a: 'Usually yes. [Message the team](/contact/) with your plan details and they explain how to add a screen or renew.' },
      { q: 'Will my card be billed again without notice?', a: 'No. This website stores no card details, so nothing renews on its own. You decide when to renew, on WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I use?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) lists them all.' },
      { q: 'Which player app should I install?', a: 'It depends on your screen. When you order, the team names a player that fits your exact model, and the [login help](/support/getting-started/#login-details) explains what each app type needs.' },
      { q: 'Can I watch when I am away from home?', a: 'Yes. The login works on any internet connection, as long as you stay within the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How will I receive my login?', a: 'After the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address on WhatsApp. [This help article](/support/getting-started/#login-details) compares the three.' },
      { q: 'Is setup difficult?', a: 'No. Install a player, type in your details and wait for the first load. Each [setup guide](/installation/) takes a few minutes, and the team can walk you through it live.' },
      { q: 'Is there a TV guide?', a: 'Yes. The EPG is included and shows in players that support it. If it looks empty, the [blank guide fix](/support/troubleshooting/#blank-guide) will help.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms payment options and switches your line on in the WhatsApp chat. Nothing is charged on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot fix it within 5 days of purchase, you can ask for a refund. The terms are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast should my internet be?', a: 'Allow about 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable beats Wi-Fi. The [buffering guide](/blog/stop-iptv-buffering/) walks through each check.' },
      { q: 'One channel will not start. What now?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More fixes are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I contact support?', a: 'Any hour. Real people answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial cost anything?', a: 'No. The free trial needs no card, and the team sends your test access on WhatsApp.' },
  { q: 'What should I test?', a: 'The live channels you actually watch, the TV guide, and the picture on your own device and connection. List your must-have channels in the form, and see the [plan guide](/blog/pick-the-right-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial is over?', a: 'Nothing is charged. If you like it, choose a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I try it on a MAG box?', a: 'Yes. Pick “MAG portal” in the form, then send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'How much is one credit?', a: 'One credit equals one month of service for one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets my clients’ prices?', a: 'You do. The [profit calculator](/reseller/#calculator) gives a quick estimate of your margin.' },
  { q: 'How do I get panel access?', a: 'Pick a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who supports my clients?', a: 'You are their first contact. The Epix IPTV team backs you up 24/7 on WhatsApp, and your clients can read the free public [setup guides](/installation/).' },
];
