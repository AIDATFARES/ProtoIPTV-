import { PostCard } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { posts } from '@/data/blog';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'ProtoIPTV | IPTV Blog: Guides, Tips & Explainers';
const description =
  'ProtoIPTV blog: practical IPTV guides on choosing a plan, fixing buffering, using the TV guide (EPG) and picking between M3U and Xtream Codes logins.';
const path = '/blog/';

export const metadata = buildMetadata({ title, description, path });

export default function BlogIndex() {
  const crumbs = [{ name: 'Blog', path }];
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageLd({ path, name: title, description, type: 'CollectionPage' }), hasPart: sorted.map((p) => ({ '@id': `${absoluteUrl(`/blog/${p.slug}/`)}#article` })) },
          breadcrumbLd(crumbs),
        )}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Blog"
        title="ProtoIPTV blog: IPTV guides, tips & explainers"
        lead="Practical articles from the ProtoIPTV team to help you choose an [IPTV plan](/pricing/), set it up on your device with our [installation guides](/installation/) and get the smoothest possible picture."
      />
      <section className="section">
        <div className="container">
          <div className="post-grid">
            {sorted.map((p) => (
              <PostCard key={p.slug} post={p} headingLevel="h2" />
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Have a topic you want covered?" text="Send your question to ProtoIPTV through the [contact page](/contact/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
