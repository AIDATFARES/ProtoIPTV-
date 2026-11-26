import Link from 'next/link';
import Icon from '@/components/Icon';
import ContactForm from '@/components/ContactForm';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'ProtoIPTV | Contact Us on WhatsApp 24/7';
const description =
  'ProtoIPTV is on WhatsApp 24/7 for plan questions, free trial requests, channel checks and installation help. Message us and start watching sooner.';
const path = '/contact/';

export const metadata = buildMetadata({ title, description, path });

export default function ContactPage() {
  const crumbs = [{ name: 'Contact', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'ContactPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Contact"
        title="Contact ProtoIPTV"
        lead="The fastest way to reach ProtoIPTV support is WhatsApp — available 24/7 for [plan questions](/pricing/), channel checks, free trial requests, [setup help](/installation/) and troubleshooting."
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="grid" style={{ gap: 20 }}>
            <div className="card contact-card">
              <div className="icon-badge"><Icon name="whatsapp" /></div>
              <h2 style={{ fontSize: '1.3rem', marginBottom: 4 }}>WhatsApp support</h2>
              <p>{facts.supportHours ? `Support hours: ${facts.supportHours}.` : 'Message any time and support will reply as soon as possible.'}</p>
              <WhatsAppButton message={whatsappMessages.general} block>Start a WhatsApp chat</WhatsAppButton>
            </div>
            {site.contact.email && (
              <div className="card contact-card">
                <div className="icon-badge"><Icon name="mail" /></div>
                <h2 style={{ fontSize: '1.3rem' }}>Email</h2>
                <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
              </div>
            )}
            <div className="card contact-card">
              <p className="heading-style contact-card__title" style={{ fontSize: '1.15rem' }}>Useful links</p>
              <ul className="req-list" style={{ margin: 0 }}>
                <li><Icon name="arrow" /> <Link href="/pricing/">Plans &amp; pricing</Link></li>
                <li><Icon name="arrow" /> <Link href="/installation/">Installation guides</Link></li>
                <li><Icon name="arrow" /> <Link href="/faq/">Frequently asked questions</Link></li>
                <li><Icon name="arrow" /> <Link href="/channels/">Channel catalog</Link></li>
              </ul>
            </div>
          </div>

          <div className="card contact-card">
            <h2 style={{ fontSize: '1.4rem' }}>Send a message to ProtoIPTV support</h2>
            <p className="muted" style={{ marginBottom: 24 }}>
              Fill in the form and we will prepare a WhatsApp message for you to send. To help us answer faster, include your device model if your question is about setup — or check the <Link href="/faq/">FAQ</Link> first.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
