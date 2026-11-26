import Link from 'next/link';
import Icon from '@/components/Icon';
import PlayerShowcase from '@/components/PlayerShowcase';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'ProtoIPTV | 50,000+ Live TV Channels & 4K Movies';
const description =
  'ProtoIPTV line-up: 50,000+ live channels and 200,000+ movies & series in 4K — sports, news, entertainment and more, shown in real player screenshots.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channel catalog', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channel catalog"
        title="IPTV channels: explore the ProtoIPTV line-up"
        lead="ProtoIPTV brings you 50,000+ live channels and 200,000+ movies and series — sports, news, entertainment, kids and international — organised by category in one player. Looking for a specific channel? [Ask support](/contact/) to confirm it is in the current line-up before you subscribe."
      >
        <div className="btn-row">
          <WhatsAppButton message={whatsappMessages.channels}>Check a specific channel</WhatsAppButton>
          <Link href="/pricing/" className="btn btn--secondary">View plans</Link>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="lineup-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="Live sports, 4K movies and TV channels in the ProtoIPTV player" id="lineup-title" center>
            These are real screenshots of the ProtoIPTV player: live sports packages, 4K series, 24-hour news and entertainment channels, each organised by category with a built-in [TV guide](/blog/what-is-epg/). Filter by type, or tap any screenshot to see it full size.
          </SectionHead>
          <PlayerShowcase />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="related-title">
        <div className="container">
          <h2 id="related-title">Plans, FAQ and TV guide information</h2>
          <div className="grid grid--3">
            <Link href="/pricing/" className="card card--hover">
              <div className="icon-badge"><Icon name="plans" /></div>
              <h3>Plans &amp; pricing</h3>
              <p>Compare plans for one, two or three devices.</p>
            </Link>
            <Link href="/faq/" className="card card--hover">
              <div className="icon-badge"><Icon name="info" /></div>
              <h3>Channel FAQ</h3>
              <p>How the line-up works and how to check a channel.</p>
            </Link>
            <Link href="/blog/what-is-epg/" className="card card--hover">
              <div className="icon-badge"><Icon name="epg" /></div>
              <h3>What is an EPG?</h3>
              <p>How the on-screen programme guide works on IPTV.</p>
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Found what you want to watch?"
        text="Choose your [ProtoIPTV plan](/pricing/), or message us to confirm specific channels before you subscribe."
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about channels"
      />
    </>
  );
}
