# ProtoIPTV website

Official website for **ProtoIPTV** — https://protoiptv.net/

- **Stack:** Next.js 16.3.0 (App Router, Turbopack) · React 19 · JavaScript/JSX only (no TypeScript)
- **Node:** ≥ 20.9

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run assets     # regenerate logo, favicon, OG image and section artwork
npm run images:nanobanana   # optional: replace artwork with Nano Banana renders (needs GEMINI_API_KEY)
```

> "Version 16.3.0" was interpreted as **Next.js 16.3.0**. React 16.3.0 also exists, but it predates hooks and can't support this build.

## Before launch: fill in the business facts

The site never invents commercial claims. Every value is read from configuration, and anything left as `null` is either hidden or shown as "Price on request" / "Confirm with support".

| File | What to set |
|---|---|
| `src/config/pricing.js` | `currency`, every `price`, which durations are `enabled`, optional `highlightedDuration` and `badges`, and `compareAtPrice` **only** for genuine previous prices |
| `src/config/site.js` → `facts` | `epgAvailable`, `maxQuality`, `catchUpAvailable`, `supportHours`, `paymentMethods`, `refundWindowDays`, `jurisdiction`, and so on |
| `src/config/site.js` → `site` | `legalName`, `contact.email`, `social` (real profiles only) |
| `src/data/channels.js` | Replace the sample listings with the channels ProtoIPTV is authorised to distribute, then set `isSample: false` |
| `src/data/devices.js` | Set `supported: false` on any device you don't support. Its card, guide and sitemap entry disappear automatically |
| `src/data/content.js` → `reviews` | Genuine, consented reviews only. While the list is empty, a factual "Check everything first" section is shown instead |
| `src/data/legal.js` | Have the policies reviewed, then set `legalReviewed = true` to remove the "pending review" notice |

## Structure

```
src/app/            routes (each page exports its own metadata + JSON-LD)
  page.js           /            pricing/  channels/  devices/  order/
  installation/     index + [device]/ (10 guides, generated from data)
  blog/             index + [slug]/ (4 articles)
  legal/[page]/     terms, privacy, refund, dmca
  faq/ about/ contact/ not-found.js sitemap.js robots.js manifest.js
src/components/     Header, Footer, Pricing (device selector + cards), ComparisonTable,
                    ChannelCatalog, FaqAccordion, ContactForm, OrderForm, Reviews, Sections, ui
src/config/         site.js (brand, contact, facts, WhatsApp messages), pricing.js
src/data/           navigation, devices, guides, channels, content, faq, blog, legal
src/lib/            seo.js (metadata), jsonld.js (schema.org), pricing.js, whatsapp.js
src/styles/         tokens.css, base.css, components.css, sections.css
scripts/            generate-assets.mjs, generate-nanobanana.mjs, nanobanana-prompts.json
```

## How ordering works

There is no payment integration. The order form (`/order/`) and contact form (`/contact/`) validate input, then open a prefilled WhatsApp message to **+213 552 069 874** for the customer to send. Nothing is stored and no payment is simulated. Plan cards link to `/order/?plan=…&devices=…`, which preselects the form.

## SEO

- Unique title, description, canonical (`https://protoiptv.net/…/` with trailing slash), Open Graph and Twitter tags on every page
- JSON-LD:
  - Organization and WebSite (site-wide)
  - WebPage, CollectionPage, AboutPage and ContactPage, by page type
  - BreadcrumbList
  - BlogPosting
  - HowTo and FAQPage on the guides
  - FAQPage on `/faq/`
- No ratings, offers, addresses or statistics are emitted
- `sitemap.xml` lists the 28 canonical pages; `robots.txt` points to it
