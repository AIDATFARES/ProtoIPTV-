import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import WhatsAppButton from '@/components/WhatsAppButton';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'ProtoIPTV | 4K IPTV Features: EPG, VOD & 24/7 Support';
const description =
  'ProtoIPTV features: 4K & FHD streams, 50,000+ channels, 200,000+ movies & series, a built-in TV guide, Xtream & M3U logins and 24/7 WhatsApp support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

/** ProtoIPTV vs traditional pay-TV. Every ProtoIPTV cell reflects confirmed config facts. */
const comparison = [
  { row: 'Picture quality', us: 'Up to 4K Ultra HD & Full HD', them: 'Depends on package and box' },
  { row: 'Equipment', us: 'The TV, stick, phone or computer you already own', them: 'Provider set-top box, often rented' },
  { row: 'Commitment', us: 'Fixed 3, 6 or 12-month plans', them: 'Often a 12–24 month contract' },
  { row: 'Setup', us: 'Install a player app and sign in, with a guide for your device', them: 'Installation appointment or dish fitting' },
  { row: 'Watching on the go', us: 'Phones, tablets and laptops included', them: 'Varies by provider' },
  { row: 'Support', us: '24/7 on WhatsApp', them: 'Phone lines and ticket queues' },
  { row: 'Try before you buy', us: 'Free trial on request', them: 'Rarely available' },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="ProtoIPTV features: premium IPTV, made simple"
        lead="Everything included with your ProtoIPTV subscription — 4K streaming, a [built-in programme guide](/blog/what-is-epg/), support for the [devices you already own](/devices/) and real help on WhatsApp around the clock."
      >
        <div className="btn-row">
          <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
          <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Request a free trial</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="feat-title">
        <div className="container">
          <SectionHead eyebrow="What you get" title="Included with every IPTV plan" id="feat-title" />
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="cmp-title">
        <div className="container">
          <SectionHead eyebrow="Compare" title="ProtoIPTV compared with traditional pay-TV" id="cmp-title">
            A general comparison with typical cable and satellite subscriptions. Individual providers vary — see [ProtoIPTV plans](/pricing/) for our current prices.
          </SectionHead>
          <p className="table-hint">Swipe sideways to see the full table →</p>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="ProtoIPTV compared with traditional pay-TV">
            <table className="compare-table">
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col" className="is-highlight">ProtoIPTV</th>
                  <th scope="col">Traditional cable / satellite</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((c) => (
                  <tr key={c.row}>
                    <th scope="row">{c.row}</th>
                    <td className="is-highlight">{c.us}</td>
                    <td className="cell-unknown">{c.them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="How ProtoIPTV reaches your screen" id="how-title" />
          <div className="grid grid--3">
            <div className="card">
              <div className="icon-badge"><Icon name="doc" /></div>
              <h3>Your login details</h3>
              <p>After your <Link href="/order/">order</Link>, support sends an Xtream Codes login or M3U link — or a portal address for MAG boxes.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="play" /></div>
              <h3>A compatible player</h3>
              <p>
                Install a player app on your device and sign in. Learn the difference in{' '}
                <Link href="/blog/m3u-vs-xtream-codes/">M3U vs Xtream Codes</Link>.
              </p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="wifi" /></div>
              <h3>Your internet connection</h3>
              <p>
                Streams arrive over your broadband. A wired or 5 GHz connection gives the best results — see our{' '}
                <Link href="/blog/fix-iptv-buffering/">network tips</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See ProtoIPTV on your own screen"
        text="Request a free trial on WhatsApp, or go straight to the [IPTV plans](/pricing/)."
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Request a free trial"
      />
    </>
  );
}
