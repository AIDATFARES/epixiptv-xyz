import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Epix IPTV About Us: the Team Behind the 4K Service';
const description =
  'Epix IPTV (also typed EpixIPTV or Epix TV) is an independent IPTV provider for the USA, Canada and Europe: 50,000+ channels, 200,000+ VOD, free trial.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Prices, setup guides and [policies](/terms-of-service/) are public, so you decide with all the facts in front of you.' },
  { icon: 'devices', title: 'No new hardware', text: 'The service runs on [devices you already own](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) covers a single device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'Real people reply', text: 'Your message reaches a team member who checks your actual setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Epix IPTV and how the service works"
        lead="Epix IPTV (also written EpixIPTV or Epix TV) is a [4K IPTV service](/features/) for viewers who want live TV, sport and films without a cable contract, a satellite dish or any technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/ex-world-reel.webp" alt="Illustration of a globe connecting the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What you get</h2>
            <p>
              Live channels and a VOD library arrive over your internet connection, in up to 4K. Add a player app to a <Link href="/devices/">device you already own</Link>, type in the login we send, and the line-up appears sorted by type and country.
            </p>
            <h2>How to write the name</h2>
            <p>
              We write it Epix IPTV, and viewers also type EpixIPTV or Epix TV; any of them brings you here. We are an independent IPTV service, not connected to the US pay-TV channel with a similar name. Our <Link href="/pricing/">plans are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> comes before any payment, and every step is explained in plain words.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Epix IPTV at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="Four things we stick to" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for three home regions</h2>
          <p>
            Most of our viewers live in the USA, Canada and Europe, so national and local channels from those regions sit beside packages from the rest of the world. Want something specific? See the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>Selling Epix IPTV yourself</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller programme</Link>, with a personal panel and credit packs that get cheaper per credit as they grow.
          </p>
          <h2>Respect for content owners</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Talk to the Epix IPTV team" text="Message us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
