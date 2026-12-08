/** Marketing content blocks. Every claim here must stay accurate for Epix IPTV. */

export const categoryTabs = [
  { id: 'all', label: 'All groups' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league after league', text: 'Club matches, cup nights and international windows from many countries, with kick-off times visible in the guide well ahead.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL', text: 'The league networks plus a separate channel for many individual games, so one fixture is easy to spot on a busy night.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Race weekends and fight nights', text: 'Motorsport sessions, boxing cards and MMA events collected in their own groups for the days they happen.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Films old and new', text: 'Recent releases and long-time favourites among 200,000+ VOD titles, each with a poster, a score and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series sorted by season', text: 'Shows are split into seasons and episodes, so you can start at episode one or pick up where you stopped.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A 4K corner', text: 'Ultra HD channels and titles have a group of their own, with Full HD versions beside them for slower lines and older TVs.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'Domestic and international news channels run all day, from the first bulletin to late breaking stories.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Major networks and local stations', text: 'US networks and their regional stations listed by city, each showing what is airing now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, food and music', text: 'Travel, cooking, reality and music channels for the evenings when there is no game to watch.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Kids’ channels', text: 'Cartoon and children’s networks sit in separate groups, and many player apps can hide the adult sections behind a PIN.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family movie night', text: 'Animated features and all-ages titles in the VOD shelves, ready for a Sunday afternoon on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from home countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy for households that speak more than one language.' },
];

export const steps = [
  { n: 1, title: 'Choose a plan', text: 'Select 3, 6 or 12 months and 1, 2 or 3 screens on the [pricing page](/pricing/). Prefer to test first? Request a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Confirm on WhatsApp', text: 'Your choice becomes a ready-made message. When payment is agreed, your [login details](/support/getting-started/#login-details) arrive in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install a player and watch', text: 'Follow the [guide for your device](/installation/), type in the login and the channel list loads. If a step fails, someone is on WhatsApp.', href: '/installation/', cta: 'Find your guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'ep-01': [1920, 952], 'ep-02': [1920, 951], 'ep-03': [1920, 951], 'ep-04': [1920, 946], 'ep-05': [1920, 947],
  'ep-06': [1920, 950], 'ep-07': [1920, 946], 'ep-08': [1920, 946], 'ep-09': [1920, 950], 'ep-10': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'series-shelf', tag: 'Series', image: S('ep-01'), title: 'A poster shelf of streaming series', text: 'Rows of series posters from a category list on the left, ready to open season by season.' },
  { id: 'movie-shelf', tag: 'Movies', image: S('ep-02'), title: 'On-demand posters in a grid', text: 'A second VOD group with film and series covers, the category menu always in view on the left.' },
  { id: 'college-football', tag: 'American football', image: S('ep-03'), title: 'A football game with the channel list', text: 'A live game playing next to a sports group where each fixture has its own entry.' },
  { id: 'baseball', tag: 'Baseball', image: S('ep-04'), title: 'Baseball with one channel per game', text: 'A baseball package listed game by game, with a batter on screen in the preview.' },
  { id: 'news-desk', tag: 'News', image: S('ep-05'), title: 'A live news report', text: 'A news channel on air, with the channel group and programme bar around it.' },
  { id: 'uk-news', tag: 'News', image: S('ep-06'), title: 'A news group with a bulletin on air', text: 'A category of round-the-clock news channels and a report playing in the preview window.' },
  { id: 'sports-studio', tag: 'Sports TV', image: S('ep-07'), title: 'Numbered sports channels', text: 'A premium sports package listed channel by channel, with a studio discussion on screen.' },
  { id: 'pitch-side', tag: 'Football', image: S('ep-08'), title: 'A pitch-side interview', text: 'A football broadcast with two people talking in the stadium, and the sports group beside it.' },
  { id: 'replay-match', tag: 'Football', image: S('ep-09'), title: 'A club match replay', text: 'A replay channel from a champions-league group showing a match in progress.' },
  { id: 'ice-hockey', tag: 'Hockey', image: S('ep-10'), title: 'Ice hockey with the timeline below', text: 'A live hockey game with the Canadian sports group on the left and the timeline under the picture.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: '4K where it is broadcast', text: 'Many channels and titles stream in 4K and the rest in Full HD. The result also depends on your TV and [your internet speed](/blog/stop-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide that loads', text: 'The [EPG](/support/troubleshooting/#blank-guide) appears in players that support it, so tonight’s schedule is one scroll away.' },
  { icon: 'devices', title: 'No extra hardware', text: 'Install a player on a [screen you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login types', text: 'Xtream Codes, an M3U link or a MAG portal. The [login help](/support/getting-started/#login-details) explains which one your app needs.' },
  { icon: 'grid', title: 'Tidy channel groups', text: 'Sport, news, films, kids and world TV are grouped by type and country, which keeps the [line-up](/channels/) easy to browse.' },
  { icon: 'screens', title: 'Screens you can count', text: 'Put the player on as many devices as you wish. Your [plan](/pricing/) decides how many can play at the same time.' },
  { icon: 'chat', title: 'Real people on WhatsApp', text: 'Message the [support team](/support/) any hour and a person checks your setup, instead of a canned reply.' },
  { icon: 'gift', title: 'Try before you buy', text: 'Request a [free trial](/free-trial/) and judge the picture on your own TV and connection.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial first', text: 'Test Epix IPTV on your own screen with a [free trial](/free-trial/) before paying anything.' },
  { icon: 'plans', title: 'Clear prices', text: 'Every [plan card](/pricing/) shows the total, the length and the screens. No contract and no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault blocks playback and support cannot fix it, the [refund policy](/refund-policy/) applies for 5 days.' },
  { icon: 'globe', title: 'For three home regions', text: 'Built for viewers in the USA, Canada and Europe, with channels from every part of the world.' },
];
