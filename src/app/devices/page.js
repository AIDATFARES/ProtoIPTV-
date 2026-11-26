import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'ProtoIPTV | IPTV for Smart TV, Firestick, Android & iPhone';
const description =
  'ProtoIPTV works on Firestick, Android TV, Samsung & LG Smart TVs, Apple TV, MAG, iPhone, Android, Windows and Mac. One subscription for every screen.';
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
        eyebrow="Compatibility"
        title="Watch IPTV on all your devices with ProtoIPTV"
        lead="ProtoIPTV works with IPTV player apps on Smart TVs, streaming sticks, set-top boxes, phones, tablets and computers. Pick your device below to see where to get the app and open its step-by-step [installation guide](/installation/)."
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
            Device not listed? Many devices that run an IPTV player supporting M3U or Xtream Codes logins can work. <Link href="/contact/">Ask support</Link> before ordering, or read{' '}
            <Link href="/blog/m3u-vs-xtream-codes/">M3U vs Xtream Codes explained</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Need help choosing a device?"
        text="Tell [ProtoIPTV support](/support/) what you have at home and get a recommendation for the best IPTV setup."
        primary={{ href: '/installation/', label: 'Browse installation guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
