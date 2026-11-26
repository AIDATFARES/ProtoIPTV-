import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import ComparisonTable from '@/components/ComparisonTable';
import FaqAccordion from '@/components/FaqAccordion';
import { CtaBand, JsonLd, Notice, PageHero, SectionHead } from '@/components/ui';
import { pricingConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { formatMoney, hasAnyPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const fromPrice = formatMoney(lowestPlanPrice(1));
const title = `ProtoIPTV | IPTV Subscription Plans${fromPrice ? ` from ${fromPrice}` : ''} – 1 to 3 Devices`;
const description =
  'ProtoIPTV plans for 1, 2 or 3 devices: 3, 6 or 12 months, with 10% off on 2 devices. 50,000+ channels in 4K, a free trial and a 5-day refund window.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd())} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Plans & pricing"
        title="ProtoIPTV pricing: IPTV subscription plans"
        lead="Every ProtoIPTV subscription includes [live channels](/channels/) in up to 4K, the [EPG](/blog/what-is-epg/), [setup guides](/installation/) and 24/7 WhatsApp support. Choose 1, 2 or 3 screens, pick 3, 6 or 12 months, and pay less per month the longer you subscribe."
      />

      <section className="section" aria-label="IPTV subscription plans">
        <div className="container">
          {!hasAnyPrice() && (
            <div style={{ maxWidth: 760, margin: '0 auto 32px' }}>
              <Notice variant="info">
                Current prices are shared on request. Choose a plan to start an order, or ask about a plan on WhatsApp and ProtoIPTV will reply with the price.
              </Notice>
            </div>
          )}
          <Pricing syncUrl planHeading="h2" />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="compare-title">
        <div className="container">
          <SectionHead eyebrow="Compare" title="Compare IPTV plans side by side" id="compare-title">
            See exactly what each ProtoIPTV plan includes, for one, two or three [simultaneous connections](/blog/choose-iptv-subscription-plan/).
          </SectionHead>
          {pricingConfig.deviceOptions.map((n) => (
            <div key={n} style={{ marginBottom: 40 }}>
              <h3>
                Plans for {n} device{n > 1 ? 's' : ''}
              </h3>
              <ComparisonTable devices={n} />
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="next-title">
        <div className="container">
          <SectionHead eyebrow="Before you order" title="Make sure ProtoIPTV works on your setup" id="next-title" />
          <div className="grid grid--3">
            <Link href="/devices/" className="card card--hover">
              <div className="icon-badge"><Icon name="devices" /></div>
              <h3>Supported devices</h3>
              <p>Confirm your Smart TV, streaming stick, phone or computer can run ProtoIPTV.</p>
            </Link>
            <Link href="/installation/" className="card card--hover">
              <div className="icon-badge"><Icon name="guide" /></div>
              <h3>Installation guides</h3>
              <p>See exactly how IPTV setup works on your device before you buy.</p>
            </Link>
            <Link href="/contact/" className="card card--hover">
              <div className="icon-badge"><Icon name="chat" /></div>
              <h3>Ask a question</h3>
              <p>Check channels, payment or compatibility with ProtoIPTV directly.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="pfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="FAQ" title="IPTV subscription & billing questions" center id="pfaq-title" />
          <FaqAccordion items={pricingFaq} />
          <p className="center" style={{ marginTop: 24 }}>
            <Link href="/faq/" className="text-link">All FAQs <Icon name="arrow" /></Link>
          </p>
        </div>
      </section>

      <CtaBand
        title="Not sure which plan to choose?"
        text="Tell us how many people watch and on which devices, and [ProtoIPTV support](/support/) will recommend the right subscription — or set up a free trial first."
        primary={{ href: '/order/', label: 'Start an order' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
