import { posts } from '@/data/blog';
import { guides } from '@/data/guides';
import { legalPages, legalUpdated } from '@/data/legal';
import { absoluteUrl } from '@/lib/seo';
import { site } from '@/config/site';

/** Only canonical, indexable URLs (all with trailing slash). */
export default function sitemap() {
  const now = new Date(site.contentUpdated);
  const staticPages = [
    ['/', 1.0, 'weekly'],
    ['/pricing/', 0.9, 'weekly'],
    ['/features/', 0.8, 'monthly'],
    ['/reseller/', 0.8, 'monthly'],
    ['/support/', 0.7, 'monthly'],
    ['/channels/', 0.8, 'weekly'],
    ['/devices/', 0.8, 'monthly'],
    ['/installation/', 0.8, 'monthly'],
    ['/order/', 0.7, 'monthly'],
    ['/faq/', 0.7, 'monthly'],
    ['/about/', 0.6, 'monthly'],
    ['/contact/', 0.6, 'monthly'],
    ['/blog/', 0.6, 'weekly'],
  ].map(([path, priority, changeFrequency]) => ({ url: absoluteUrl(path), lastModified: now, changeFrequency, priority }));

  return [
    ...staticPages,
    ...guides.map((g) => ({ url: absoluteUrl(`/installation/${g.slug}/`), lastModified: now, changeFrequency: 'monthly', priority: 0.7 })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}/`), lastModified: new Date(p.updated || p.date), changeFrequency: 'yearly', priority: 0.5 })),
    ...Object.values(legalPages).map((l) => ({ url: absoluteUrl(`/legal/${l.slug}/`), lastModified: new Date(legalUpdated), changeFrequency: 'yearly', priority: 0.3 })),
  ];
}
