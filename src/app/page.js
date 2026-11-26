import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CardGrid, DeviceGrid, Steps } from '@/components/Sections';
import PlayerShowcase from '@/components/PlayerShowcase';
import { CtaBand, JsonLd, SectionHead } from '@/components/ui';
import Reviews from '@/components/Reviews';
import { facts, whatsappMessages } from '@/config/site';
import { features, reasons } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'ProtoIPTV | Premier IPTV Provider for USA, Canada & Europe';
const description =
  `ProtoIPTV brings you 50,000+ live channels and 200,000+ movies & series in 4K with 99.9% uptime. Free trial, 24/7 support${homeFrom ? ` and plans from ${homeFrom}` : ''}.`;

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const durations = activeDurations();
  const fromPrice = durations
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = fromPrice.length ? formatMoney(Math.min(...fromPrice)) : null;
  const monthlyPrice = formatMoney(lowestPlanPrice(1));

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd())} />

      {/* 1. Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero-enter">
            <div className="hero__pill">
              <b>{facts.maxQuality ? '4K' : 'NEW'}</b> {monthlyPrice ? `Plans from ${monthlyPrice}` : 'The official ProtoIPTV website'}
            </div>
            <h1 id="hero-title">
              <span className="gradient-text">ProtoIPTV</span> – The Premier IPTV Provider for the USA, Canada, and Europe
            </h1>
            <p className="lead">
              Watch 50,000+ <Link href="/channels/">live TV channels</Link> and 200,000+ movies and series in up to 4K Ultra HD on the Smart TV, <Link href="/installation/firestick/">Fire TV Stick</Link>, phone or computer you already own, streamed from servers with 99.9% uptime. Choose one, two or three screens, follow a simple <Link href="/installation/">setup guide</Link>, and get real help on WhatsApp 24/7.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                Explore subscription plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial ? (
                <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline" size="lg">Get a free trial</WhatsAppButton>
              ) : (
                <WhatsAppButton message={whatsappMessages.hero} variant="outline" size="lg">Contact ProtoIPTV</WhatsAppButton>
              )}
            </div>
            <ul className="hero__points">
              <li><Icon name="play" /> Up to 4K Ultra HD</li>
              <li><Icon name="devices" /> 1, 2 or 3 screens at once</li>
              <li><Icon name="chat" /> 24/7 WhatsApp support</li>
            </ul>
          </div>
          <div className="hero__visual">
            <Image
              src="/images/hero/hero-devices.webp"
              alt="Smart TV, tablet, set-top box and remote showing live TV and streaming apps"
              width={504}
              height={428}
              priority
              sizes="(max-width: 900px) 100vw, 560px"
            />
            <div className="hero__float hero__float--a" aria-hidden="true">
              <Icon name="screens" /> {lowestMonthly ? `From ${lowestMonthly}/mo` : '1 to 3 devices'}
            </div>
            <div className="hero__float hero__float--b" aria-hidden="true">
              <Icon name="play" /> {facts.channelCount ? `${facts.channelCount.toLocaleString('en-US')}+ channels` : '24/7 support'}
            </div>
          </div>
        </div>
      </section>

      {/* 2. How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Start watching ProtoIPTV in three simple steps" center id="how-title" />
          <Steps />
        </div>
      </section>

      {/* 3. Plans + trust cards */}
      <section className="section section--glow" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV plans" title="Choose your IPTV subscription" center id="plans-title">
            Every ProtoIPTV plan includes the [live channel line-up](/channels/), up to 4K quality, the [EPG](/blog/what-is-epg/) and [24/7 support](/support/). Choose how many screens you want to watch on at once, then pick 3, 6 or 12 months.
          </SectionHead>
          <Pricing />
          <div style={{ marginTop: 48 }}>
            <CardGrid items={reasons} cols={4} />
          </div>
          <p className="plans-footnote">
            Compare every detail on the <Link href="/pricing/">pricing page</Link> or read the <Link href="/legal/refund/">refund policy</Link>.
          </p>
        </div>
      </section>

      {/* 4. Sports, movies & live TV showcase */}
      <section className="section section--alt" aria-labelledby="sports-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="IPTV sports, movies and live TV in one place" id="sports-title" center>
            See the real ProtoIPTV player: live sports, 4K series and 24-hour news, all organised by category with a built-in TV guide. Everything you see here comes with one [ProtoIPTV subscription](/pricing/), and you can [browse the channel list](/channels/) or [ask support](/contact/) about a specific event.
          </SectionHead>
          <PlayerShowcase />
          <div className="showcase-cta">
            <div className="showcase-cta__text">
              <p className="showcase-cta__title">Ready to watch these channels on your own screen?</p>
              <p>
                Works on Firestick, Android TV, Smart TVs and Apple TV — see the <Link href="/devices/">supported devices</Link> and step-by-step <Link href="/installation/">IPTV setup guides</Link>.
              </p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Explore IPTV plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask on WhatsApp</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Features */}
      <section className="section" aria-labelledby="features-title">
        <div className="container">
          <SectionHead eyebrow="Features" title="Everything included with your IPTV subscription" id="features-title" />
          <CardGrid items={features} cols={4} />
          <p style={{ marginTop: 28 }}>
            <Link href="/features/" className="text-link">Explore all features and compare ProtoIPTV with cable <Icon name="arrow" /></Link>
          </p>
        </div>
      </section>

      {/* 6. Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Compatibility" title="IPTV on every screen you own" id="devices-title">
            ProtoIPTV works on [Fire TV Stick](/installation/firestick/), [Android TV](/installation/android-tv/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, Apple TV, MAG boxes, phones and computers — and every supported device has its own step-by-step setup guide.
          </SectionHead>
          <DeviceGrid limit={8} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">IPTV setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reviews (only when genuine reviews exist) */}
      <Reviews />

      {/* 7. FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="FAQ" title="Your ProtoIPTV questions, answered" center id="faq-title" />
          <FaqAccordion items={homeFaq} />
          <p className="center" style={{ marginTop: 28 }}>
            <Link href="/faq/" className="text-link">See all questions <Icon name="arrow" /></Link>
          </p>
        </div>
      </section>

      {/* 8. Final CTA */}
      <CtaBand
        title="Ready to switch to ProtoIPTV?"
        text="Choose your IPTV plan today — or [request a free trial](/contact/) on WhatsApp and see the picture quality on your own TV first."
        primary={{ href: '/pricing/', label: 'View ProtoIPTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Request a free trial"
      />
    </>
  );
}
