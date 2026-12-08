import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Epix IPTV Features: 4K, TV Guide, VOD and 3 Logins';
const description =
  'Epix IPTV features of the best IPTV subscription: 50,000+ channels, 200,000+ VOD movies and series, 4K and Full HD, a TV guide, three login types and 24/7 help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV laid out like a proper programme guide',
    text: 'Every channel shows its logo and what is airing now, and groups follow type and country. Move from sport to news to entertainment with the remote, and pin the channels you love.',
    points: ['50,000+ live channels', 'Now and next on every channel', 'Favourites and recent channels in most players'],
    image: '/images/player/ep-07.webp',
    alt: 'Epix IPTV player with a numbered sports channel group on the left and a studio discussion playing on the right',
    w: 1920,
    h: 946,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: '200,000+ VOD movies and series for nights without a live match',
    text: 'Films and shows have their own shelves, each title with a poster and a score. Episodes follow their seasons, and most players resume at the minute you stopped.',
    points: ['Films and complete series', 'Posters, scores and synopses', 'Resume where you left off in most players'],
    image: '/images/player/ep-01.webp',
    alt: 'Epix IPTV series shelf with rows of poster covers and the category list on the left',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One subscription for all the screens at home',
    text: 'Install the player on every device you own. The plan sets how many stream together, so a match, a drama and a cartoon can all run at once.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG boxes, phones and computers', 'One setup guide per device'],
    image: '/images/sections/ex-device-lineup.webp',
    alt: 'Illustration of a TV, laptop, phone and streaming stick all playing Epix IPTV',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What is inside every Epix IPTV plan"
        lead="Epix IPTV combines live TV, a VOD library, a programme guide and three login types in one subscription. This page shows what each part means in daily use, before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features in every plan" id="all-features-title">
            None of these is an add-on: each one comes with every [plan](/pricing/), whatever the length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Which login will you get?" id="login-title">
            The team sends the type that suits your device. The [getting started help](/support/getting-started/#login-details) explains each one in more depth.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. Groups, the guide and the VOD shelves all load from it, so most current players favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U link</h3><p>One web address that almost any player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>For MAG set-top boxes only, bound to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Check every feature on your own TV"
        text="Ask for a [free trial](/free-trial/), or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
