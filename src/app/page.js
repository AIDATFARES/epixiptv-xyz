import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Epix IPTV: Best IPTV Subscription, 4K Sports & Movies';
const description =
  'Epix IPTV (also typed EpixIPTV or Epix TV) is the best IPTV subscription and a #1 IPTV service: 50,000+ channels, 200,000+ VOD in 4K, free trial, 24/7 help.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: text on the left, framed player screenshot on the right */}
      <section className="mi-hero" aria-labelledby="hero-title">
        <div className="container mi-hero__inner">
          <div className="mi-hero__copy hero-enter">
            <p className="mi-hero__pill">
              <b>4K</b> {lowestMonthly ? `From ${lowestMonthly} a month` : 'IPTV for every screen'}
            </p>
            <h1 id="hero-title">
              <span className="gradient-text">Epix IPTV</span>: live sport, movies and series on every screen you own
            </h1>
            <p className="lead">
              Epix IPTV (typed EpixIPTV or Epix TV by many viewers) is an IPTV subscription for the USA, Canada and Europe. Pick a plan, add a free player app and open <Link href="/channels/">50,000+ live channels</Link> plus 200,000+ movies and series, in 4K wherever the broadcast offers it. It runs on the <Link href="/devices/">TV, stick, phone or laptop you already have</Link>, and every device has a short <Link href="/installation/">setup guide</Link>.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See plans and prices <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Request a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="mi-hero__points">
              <li><Icon name="spark" /> 4K and Full HD streams</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> WhatsApp support, 24/7</li>
            </ul>
          </div>

          <div className="mi-hero__stage">
            <div className="hero__screen">
              <Image
                src="/images/hero/ep-hero-us-tv.webp"
                alt="Epix IPTV player with the US TV channel list on the left and a live New York network feed playing on the right"
                width={1920}
                height={960}
                sizes="(max-width: 960px) 100vw, 620px"
                priority
                unoptimized
              />
            </div>
            <span className="mi-hero__float mi-hero__float--a" aria-hidden="true">
              <Icon name="tv" /> {facts.channelCount.toLocaleString('en-US')}+ channels
            </span>
            <span className="mi-hero__float mi-hero__float--b" aria-hidden="true">
              <Icon name="spark" /> {lowestMonthly ? `From ${lowestMonthly}/mo` : '1 to 3 screens'}
            </span>
          </div>
        </div>
      </section>

      {/* Facts strip */}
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

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Choose your plan" title="Epix IPTV subscription plans for 3, 6 or 12 months" id="plans-title">
            Each plan unlocks the whole [channel line-up](/channels/), the VOD library, 4K and Full HD streams, the TV guide and [help at any hour](/support/). Choose 1, 2 or 3 screens; a longer plan lowers the monthly price.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Movies and series posters */}
      <section className="section section--alt" aria-labelledby="posters-title">
        <div className="container">
          <SectionHead eyebrow="On demand" title="Movies and series to start tonight" id="posters-title">
            The VOD library holds 200,000+ movies and series, grouped by genre and season. A small taste of the poster shelves, scrolling by.
          </SectionHead>
        </div>
        <PosterStrip />
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How to start" title="From order to first channel in three steps" id="how-title">
            No dish, no installer, no rented box. A [supported device](/devices/) and a normal home internet line are all you need.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Player screens" title="See what Epix IPTV looks like inside a player" id="gallery-title">
            Unedited captures from a player app: sport next to its guide, news, networks and series shelves. Everything shown comes with one [Epix IPTV plan](/pricing/); the [channels page](/channels/) explains how groups are laid out.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want this on your own TV?</p>
              <p>Read the <Link href="/pricing/">plans</Link>, check that your <Link href="/devices/">device</Link> is supported, or ask us if a channel you love is on the list.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Sport, films, news and kids, each with its own shelf" id="cats-title">
            Each kind of programme sits in its own group, so tonight’s game or the next episode is a few clicks from the home screen.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Supported devices" title="Works on the screens you already have" id="devices-title">
            Use it on a [Fire TV Stick](/installation/firestick/), a [Samsung](/installation/samsung-tv/) or [LG](/installation/lg-tv/) Smart TV, [Android TV](/installation/android-tv/), Apple TV, a MAG box, a phone, a tablet or a computer. Each one has its own guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">Resellers</span>
              <h2 id="resell-title">Resell Epix IPTV to your own clients</h2>
              <p className="lead">
                Buy credits in bulk, create client lines in your own panel and set your own prices. One credit covers one month on one connection, and the first pack is {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller packs <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and track lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>WhatsApp back-up</strong> from the Epix IPTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Questions buyers ask about Epix IPTV" id="faq-title">
              Short answers to the usual questions. The [full FAQ](/faq/) and the [support centre](/support/) cover the rest.
            </SectionHead>
            <div className="faq-foot">
              <p>Still unsure about something?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="Blog" title="Two long reads before you subscribe" id="blog-title">
            Practical, detailed articles written by the team. Both are on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Have it running before the next big game"
        text="Pick a plan now, or [ask for a free trial](/free-trial/) and test the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See the Epix IPTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Request a free trial"
      />
    </>
  );
}
