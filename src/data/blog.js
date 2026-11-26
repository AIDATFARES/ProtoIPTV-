import { countWords, readingMinutes } from '@/lib/article';
import chooseIptvSubscriptionPlan from './posts/choose-iptv-subscription-plan';
import fixIptvBuffering from './posts/fix-iptv-buffering';
import whatIsEpg from './posts/what-is-epg';
import m3uVsXtreamCodes from './posts/m3u-vs-xtream-codes';

/**
 * Blog articles. Each article lives in ./posts/<slug>.js and is written in the
 * light Markdown-style format parsed by lib/article.js.
 * Old slugs are permanently redirected via ./blog-redirects.mjs.
 */
export const posts = [chooseIptvSubscriptionPlan, fixIptvBuffering, whatIsEpg, m3uVsXtreamCodes].map((p) => ({
  ...p,
  wordCount: countWords(p.body),
  readMinutes: readingMinutes(p.body),
}));

export const getPost = (slug) => posts.find((p) => p.slug === slug);
