import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd, Notice, PageHero, RichText } from '@/components/ui';
import { legalPages, legalReviewed, legalUpdated } from '@/data/legal';
import { formatDate } from '@/components/Sections';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(legalPages).map((page) => ({ page }));
}

export async function generateMetadata({ params }) {
  const { page } = await params;
  const p = legalPages[page];
  if (!p) return {};
  return buildMetadata({ title: p.seoTitle, description: p.metaDescription || p.description, path: `/legal/${p.slug}/` });
}

export default async function LegalPage({ params }) {
  const { page } = await params;
  const p = legalPages[page];
  if (!p) notFound();
  const path = `/legal/${p.slug}/`;
  const crumbs = [{ name: p.title, path }];

  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: p.seoTitle, description: p.metaDescription || p.description }), breadcrumbLd(crumbs))} />
      <PageHero breadcrumbs={crumbs} eyebrow="Legal" title={p.title} lead={p.description}>
        <div className="legal-meta">
          <span>Last updated: <time dateTime={legalUpdated}>{formatDate(legalUpdated)}</time></span>
        </div>
      </PageHero>
      <section className="section">
        <div className="container">
          <nav className="legal-nav" aria-label="Legal pages">
            {Object.values(legalPages).map((lp) => (
              <Link key={lp.slug} href={`/legal/${lp.slug}/`} className={`chip${lp.slug === p.slug ? ' chip--active' : ''}`} aria-current={lp.slug === p.slug ? 'page' : undefined}>
                {lp.title}
              </Link>
            ))}
          </nav>
          <div className="prose">
            {!legalReviewed && (
              <div style={{ marginBottom: 32 }}>
                <Notice>This policy is pending final review and may be updated. <Link href="/contact/">Contact ProtoIPTV</Link> if you have questions about it.</Notice>
              </div>
            )}
            {p.sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((t) => (
                  <p key={t}><RichText text={t} /></p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((li) => <li key={li}>{li}</li>)}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
