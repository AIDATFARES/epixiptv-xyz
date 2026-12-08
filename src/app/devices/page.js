import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Epix IPTV Devices: Fire TV, Smart TV, Phone and PC';
const description =
  'Epix IPTV runs on Firestick, Samsung and LG TVs, Android TV, Apple TV, MAG, iPhone, Android, Windows and Mac: the best IPTV subscription for any screen.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="Devices that play Epix IPTV"
        lead="Epix IPTV plays in player apps, so nearly any recent TV, stick, set-top box, phone, tablet or computer can run it. Find your device, check its app store and open its [setup guide](/installation/). One plan covers all of them, and the screen count sets how many play at once."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Can’t see your device? Anything that runs a player with Xtream Codes or M3U support should work. <Link href="/contact/">Ask the team</Link> before ordering, or read how the <Link href="/support/getting-started/#login-details">login types</Link> differ.
          </p>
        </div>
      </section>
      <CtaBand
        title="Not sure which device to pick?"
        text="Tell the [Epix IPTV team](/contact/) what is plugged into your TV and they will suggest the easiest route. The [login help](/support/getting-started/#login-details) compares the options too."
        primary={{ href: '/installation/', label: 'Browse the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
