import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'ProtoIPTV | About Us – Premium IPTV for USA, Canada & Europe';
const description =
  'ProtoIPTV is a premium IPTV service for the USA, Canada and Europe: 50,000+ live channels, 4K streams, simple setup and real 24/7 WhatsApp support.';
const path = '/about/';

export const metadata = buildMetadata({ title, description, path });

const principles = [
  { icon: 'doc', title: 'Clear information', text: 'Plans, guides and [policies](/legal/terms/) are published openly so you can decide with the facts in front of you.' },
  { icon: 'devices', title: 'Device flexibility', text: 'ProtoIPTV works with the [devices people already own](/devices/), from streaming sticks to laptops.' },
  { icon: 'guide', title: 'Setup that makes sense', text: '[Guides](/installation/) are written in plain language and kept device-specific, so you only read what applies to you.' },
  { icon: 'chat', title: 'Personal support', text: 'Questions go to a person on WhatsApp who can look at your exact setup — start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About"
        title="About ProtoIPTV"
        lead="ProtoIPTV (also written Proto IPTV) is a [premium IPTV service](/features/) built on a simple idea: watching live TV over the internet should be easy to understand, easy to set up and easy to get help with — at any hour."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <Image src="/images/sections/experience.webp" alt="Illustration of ProtoIPTV on a television and a phone" width={1200} height={900} sizes="(max-width: 900px) 100vw, 560px" />
          </div>
          <div className="prose">
            <h2>What is ProtoIPTV?</h2>
            <p>
              ProtoIPTV is an IPTV subscription that delivers live TV channels — sports, movies, news and more — over your internet connection, in up to 4K Ultra HD. Instead of a satellite dish or cable box, you use a compatible IPTV player app on a <Link href="/devices/">device you already own</Link> and sign in with the details we send you.
            </p>
            <h2>Why we built ProtoIPTV</h2>
            <p>
              Many people want live TV on their own terms — on the TV in the living room, a tablet in the kitchen or a laptop while travelling. ProtoIPTV makes that straightforward, with <Link href="/pricing/">plans that are simple to compare</Link>, a free trial so you can test first, and setup help that does not assume technical knowledge.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="What you can expect from ProtoIPTV" />
          <CardGrid items={principles} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>The ProtoIPTV viewing experience</h2>
          <p>
            Once your subscription is active, channels appear in your player organised by category, in up to 4K Ultra HD or Full HD, and the built-in programme guide shows what is on now and next. Learn more in our explainer on the <Link href="/blog/what-is-epg/">electronic programme guide</Link>.
          </p>
          <h2>IPTV on the devices you already own</h2>
          <p>
            ProtoIPTV supports Fire TV, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the full list on the <Link href="/devices/">devices page</Link>.
          </p>
          <h2>Help with installation</h2>
          <p>
            Every supported device has a step-by-step <Link href="/installation/">installation guide</Link>. If something does not go to plan, support can walk you through the setup on WhatsApp.
          </p>
          <h2>24/7 support on WhatsApp</h2>
          <p>
            ProtoIPTV support works where most people already are — WhatsApp — around the clock. Ask questions before you buy, get help during setup and raise problems afterwards, all in one conversation. Visit the <Link href="/contact/">contact page</Link> to get in touch.
          </p>
          <h2>Respecting rights holders</h2>
          <p>
            ProtoIPTV maintains a <Link href="/legal/dmca/">copyright policy</Link> and responds to valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Have a question for ProtoIPTV?" text="Message us on WhatsApp — we are happy to help before you subscribe. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
