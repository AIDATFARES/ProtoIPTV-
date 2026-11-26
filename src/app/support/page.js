import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { faqCategories } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'ProtoIPTV | 24/7 IPTV Support on WhatsApp';
const description =
  'ProtoIPTV support is available 24/7 on WhatsApp for setup, buffering, login and TV guide issues, with step-by-step guides for every supported device.';
const path = '/support/';

export const metadata = buildMetadata({ title, description, path });

const tips = [
  { icon: 'clock', title: 'Restart everything', text: 'Turn off the streaming device and router for 30 seconds, then switch them back on. This clears most temporary playback problems — check the [FAQ](/faq/) if it returns.' },
  { icon: 'wifi', title: 'Improve the connection', text: 'Use an Ethernet cable or the 5 GHz Wi-Fi band, and pause big downloads while you watch. See our [home network tips](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'Refresh the playlist', text: 'In your player’s settings, refresh or reload the playlist and the [EPG](/blog/what-is-epg/) to pull the latest channels and listings.' },
  { icon: 'play', title: 'Change the decoder', text: 'If a channel stutters or shows a black screen, switch the player’s decoder between hardware (HW) and software (SW), as shown in your [device guide](/installation/).' },
];

export default function SupportPage() {
  const crumbs = [{ name: 'Support', path }];
  const troubleshooting = faqCategories.find((c) => c.id === 'troubleshooting')?.items || [];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow={facts.supportHours ? `${facts.supportHours} support` : 'Support'}
        title="ProtoIPTV support: 24/7 help for your IPTV service"
        lead={`Need a hand? Message ProtoIPTV on WhatsApp${facts.supportHours === '24/7' ? ' any time, day or night' : ''}, or use the [setup guides](/installation/) and quick fixes below.`}
      >
        <div className="btn-row">
          <WhatsAppButton message={whatsappMessages.support} size="lg">Chat on WhatsApp</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="help-title">
        <div className="container">
          <SectionHead eyebrow="Self-service" title="Find answers fast" id="help-title" />
          <div className="grid grid--3">
            <Link href="/installation/" className="card card--hover">
              <div className="icon-badge"><Icon name="guide" /></div>
              <h3>Setup guides</h3>
              <p>Step-by-step instructions for every supported device.</p>
            </Link>
            <Link href="/faq/" className="card card--hover">
              <div className="icon-badge"><Icon name="info" /></div>
              <h3>FAQ</h3>
              <p>Answers about plans, devices, payments and more.</p>
            </Link>
            <Link href="/contact/" className="card card--hover">
              <div className="icon-badge"><Icon name="chat" /></div>
              <h3>Contact form</h3>
              <p>Describe your issue and send it to us through WhatsApp.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="tips-title">
        <div className="container">
          <SectionHead eyebrow="Quick fixes" title="Fix common IPTV problems in four steps" id="tips-title">
            Try these in order before contacting support — they solve most playback problems. Our [buffering guide](/blog/fix-iptv-buffering/) goes into more detail.
          </SectionHead>
          <ol className="grid grid--4" style={{ listStyle: 'none', padding: 0 }}>
            {tips.map((t, i) => (
              <li key={t.title} className="card">
                <div className="icon-badge"><Icon name={t.icon} /></div>
                <h3><span className="muted">{i + 1}.</span> {t.title}</h3>
                <p><RichText text={t.text} /></p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="ts-faq">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="FAQ" title="Common IPTV problems and fixes" center id="ts-faq" />
          <FaqAccordion items={troubleshooting} defaultOpen={-1} />
        </div>
      </section>

      <CtaBand
        title="Still stuck?"
        text="Send your device model and a photo of any error message through the [contact page](/contact/) — support will take it from there."
        primary={{ href: '/installation/', label: 'Browse setup guides' }}
        whatsappMessage={whatsappMessages.support}
        whatsappLabel="Get help on WhatsApp"
      />
    </>
  );
}
