import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'ProtoIPTV | IPTV Reseller Program & Panel Credits';
const description =
  'ProtoIPTV reseller program: start your own IPTV business with credit packages from 120 to 600 credits, an easy reseller panel and 24/7 WhatsApp support.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const advantages = [
  { icon: 'grid', title: 'Reseller panel', text: 'Create, renew and manage your client lines from one panel — [request a demo](/contact/) first.' },
  { icon: 'plans', title: 'Credit-based pricing', text: 'Buy credits in advance and spend them as you sell [subscriptions](/pricing/).' },
  { icon: 'devices', title: 'Same device support', text: 'Your clients get the same [device compatibility](/devices/) and [setup guides](/installation/) as ProtoIPTV customers.' },
  { icon: 'chat', title: '24/7 WhatsApp support', text: 'Reach [ProtoIPTV support](/support/) at any time with questions about the panel or your clients.' },
];

const resellerFaq = [
  { q: 'How do credits work?', a: `${resellerConfig.creditMeaning}. For example, a 12-month line for one connection uses 12 credits — the same lengths as our [retail plans](/pricing/).` },
  { q: 'How do I buy a package?', a: 'Choose a package and send the order [on WhatsApp](/contact/). ProtoIPTV confirms payment and sets up your reseller panel access.' },
  { q: 'Can I try the panel first?', a: 'Yes. Ask for a panel demo on WhatsApp before you buy — [ProtoIPTV support](/support/) is available 24/7.' },
  { q: 'Can I sell under my own brand?', a: 'Ask support about branding options for your clients before ordering. Many common questions are answered in the [FAQ](/faq/).' },
];

export default function ResellerPage() {
  if (!resellerConfig.enabled) notFound();
  const crumbs = [{ name: 'Reseller', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="ProtoIPTV reseller program: start your own IPTV business"
        lead="Join the ProtoIPTV reseller program: buy IPTV credits in advance, create and renew client lines from your reseller panel, and get [24/7 support](/support/) from our team."
      >
        <div className="btn-row">
          <a href="#packages" className="btn btn--primary">See packages</a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" id="packages" aria-labelledby="pkg-title">
        <div className="container">
          <SectionHead eyebrow="Packages" title="IPTV reseller credit packages" center id="pkg-title">
            {`${resellerConfig.creditMeaning}. Credits are bought once, in advance — compare with our [retail IPTV plans](/pricing/).`}
          </SectionHead>
          <div className="plans-grid" style={{ '--plans': resellerConfig.packages.length }}>
            {resellerConfig.packages.map((p) => {
              const price = formatMoney(p.price);
              return (
                <article key={p.credits} className="plan-card" aria-label={`${p.credits} credits, ${price}`}>
                  {p.badge && <span className="plan-card__badge">{p.badge}</span>}
                  <div className="plan-card__label">Reseller</div>
                  <h3>{p.credits} credits</h3>
                  <div className="plan-card__devices"><Icon name="plans" /> {p.credits} client-months</div>
                  <div className="plan-price">
                    <span className="plan-price__amount">{price}</span>
                    <div className="plan-price__note">≈ {formatMoney(p.price / p.credits)} per credit</div>
                  </div>
                  <ul className="plan-features">
                    <li><Icon name="check" /> Reseller panel access</li>
                    <li><Icon name="check" /> Create and renew client lines</li>
                    <li><Icon name="check" /> Xtream Codes & M3U client logins</li>
                    <li><Icon name="check" /> 24/7 WhatsApp support</li>
                  </ul>
                  <div className="plan-card__actions">
                    <a className="btn btn--wa btn--block" href={whatsappUrl(whatsappMessages.reseller(p.credits, price))} target="_blank" rel="noopener noreferrer">
                      <Icon name="whatsapp" /> Order {p.credits} credits
                      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="adv-title">
        <div className="container">
          <SectionHead eyebrow="Advantages" title="Why become a ProtoIPTV reseller?" id="adv-title" />
          <CardGrid items={advantages} cols={4} />
        </div>
      </section>

      <section className="section" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="FAQ" title="IPTV reseller questions" center id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Ready to become a ProtoIPTV reseller?"
        text="Ask for a demo or order your first credit package on WhatsApp, or read the [FAQ](/faq/) first."
        primary={null}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Talk to ProtoIPTV"
      />
    </>
  );
}
