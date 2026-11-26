import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups } from '@/data/devices';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'ProtoIPTV | IPTV Setup Guides for Every Device';
const description =
  'ProtoIPTV setup guides for Firestick, Smart TVs, Apple TV, MAG, iPhone, Android, Windows and Mac — step by step, with 24/7 WhatsApp help if you get stuck.';
const path = '/installation/';

export const metadata = buildMetadata({ title, description, path });

export default function InstallationIndex() {
  const crumbs = [{ name: 'Installation', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Installation"
        title="ProtoIPTV setup guides: install IPTV on any device"
        lead="Choose your device for a clear, step-by-step IPTV installation guide — from downloading a player app to watching your first live channel. Stuck at any point? The ProtoIPTV team can walk you through it on WhatsApp — [support](/support/) is available 24/7."
      />

      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = guides.filter((gd) => gd.device.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((gd, i) => (
                    <Reveal key={gd.slug} delay={(i % 4) * 0.05}>
                      <Link href={`/installation/${gd.slug}/`} className="device-card">
                        <div className="icon-badge"><Icon name={gd.device.icon} /></div>
                        <h3>{gd.device.name}</h3>
                        <p>{gd.steps.length} steps · {gd.device.store ? `Apps from ${gd.device.store}` : 'Portal setup'}</p>
                        <span className="text-link">Open guide <Icon name="arrow" /></span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Before you start" title="What you need before installing ProtoIPTV" />
          <div className="grid grid--3">
            <div className="card">
              <div className="icon-badge"><Icon name="doc" /></div>
              <h3>Your login details</h3>
              <p>Sent by ProtoIPTV once your subscription is active — an <Link href="/blog/m3u-vs-xtream-codes/">Xtream Codes login, an M3U link</Link> or a MAG portal address.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="wifi" /></div>
              <h3>A stable connection</h3>
              <p>
                At least 15 Mbps for Full HD or 30 Mbps for 4K; wired is best for TVs. Read our <Link href="/blog/fix-iptv-buffering/">home network tips</Link>.
              </p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="play" /></div>
              <h3>A compatible player</h3>
              <p>Support recommends a current player for your device when you <Link href="/order/">order</Link>.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Prefer a guided setup?"
        text="Send ProtoIPTV your device model through the [contact page](/contact/) and get step-by-step installation help."
        primary={{ href: '/pricing/', label: 'View plans' }}
        whatsappMessage={whatsappMessages.support}
        whatsappLabel="Get setup help"
      />
    </>
  );
}
