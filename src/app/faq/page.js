import FaqAccordion from '@/components/FaqAccordion';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { faqCategories } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'ProtoIPTV | IPTV FAQ: Plans, Devices, Setup & Payments';
const description =
  'ProtoIPTV FAQ: clear answers about subscriptions, free trials, supported devices, installation, channels, payments, refunds and 24/7 WhatsApp support.';
const path = '/faq/';

export const metadata = buildMetadata({ title, description, path });

export default function FaqPage() {
  const crumbs = [{ name: 'FAQ', path }];
  const all = faqCategories.flatMap((c) => c.items);
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(all))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Help centre"
        title="ProtoIPTV FAQ: your IPTV questions answered"
        lead="Quick answers about ProtoIPTV subscriptions, supported devices, IPTV setup, channels, payments and support. Can’t find what you need? [Ask us on WhatsApp](/contact/) — we reply 24/7."
      >
        <nav aria-label="FAQ categories" className="chip-row" style={{ marginTop: 28 }}>
          {faqCategories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="chip">{c.title}</a>
          ))}
        </nav>
      </PageHero>

      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          {faqCategories.map((c) => (
            <div key={c.id} id={c.id} style={{ marginBottom: 48 }}>
              <h2 style={{ fontSize: '1.5rem' }}>{c.title}</h2>
              <FaqAccordion items={c.items} defaultOpen={-1} />
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="Still have a question?"
        text="ProtoIPTV support is one WhatsApp message away, any time of day — or visit the [support center](/support/)."
        primary={{ href: '/contact/', label: 'Contact page' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
