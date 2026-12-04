# SEO Content Audit
## https://www.tascalab.com/
### Date: 2026-12-04

Scope: the live site, as deployed from `origin/main` at `6f8f136` (Nov 15). This is a follow-up to the audit of 2026-11-12. The homepage got a full on-page review. All 338 sitemap URLs (44 English, 294 translated) were crawled for status, titles, descriptions, canonicals, hreflang, headings, images, links and structured data. Robots.txt, the sitemap, redirects, headers, caching and JavaScript weight were measured, and the source code was read where it explains a finding.

What could not be measured, and why:
- **Lab and field Core Web Vitals.** The PageSpeed Insights API quota was used up again, and running Lighthouse locally was blocked. The speed section is based on measured JavaScript and HTML weight.
- **Absolute response times.** From the network this audit ran on, even files Cloudflare serves from its cache took 0.7–1.8 s to the first byte. Absolute TTFB numbers from here say more about that network than about the site, so they aren't scored. Failed and empty responses are a different matter, because the network can't produce those (see Technical SEO).
- **Search volumes and backlinks.** No keyword or backlink tool was available. Volume and competition labels are estimates to check in Search Console.

---

## SEO Health Score: 83/100 (was 78)

| Area | Score | Change | Notes |
|---|---|---|---|
| On-page (titles, meta, headings, canonicals, hreflang) | 24/25 | = | Clean on all 338 URLs. The homepage FAQ answers aren't in the HTML. |
| Technical (crawl, domain, speed, caching) | 21/25 | +6 | Bare domain, JavaScript weight, hydration and caching are all fixed. New: some page requests return an empty page or a 502. |
| Content quality and E-E-A-T | 18/25 | −2 | Articles are still strong. The privacy policy is a generic template that misspells the brand 23 times. There's still no About page, and the portrait was removed. |
| Architecture, keywords and linking | 20/25 | +1 | Two lead articles and a lead scoring calculator are new, and every article has "Read next" links. Still no service pages, and the homepage body links to no articles. |

The 2026-11-12 score was mostly held back by technical debt, and that debt is now paid. The remaining points are lost in three places: one new reliability problem to investigate, trust pages that undercut the site's own GDPR pitch, and the commercial and authority layer (service pages, About page, case studies) that still doesn't exist.

---

## Progress Since the 2026-11-12 Audit

| Recommendation (Nov 12) | Status | Evidence |
|---|---|---|
| **Critical:** redirect `tascalab.com` to `www` | **Done** | `https://` and `http://tascalab.com/` both return a single 301 to `https://www.tascalab.com/` |
| **Critical:** shrink the JavaScript and hydrate | **Done** | 1.2 MB brotli on every page → **157–171 KB** (−86%). `main.tsx` calls `hydrateRoot` on prerendered HTML. |
| Three service pages | Not started | |
| About page, linked bylines, fuller Person schema | **Partly** | Person schema now has `jobTitle`, `knowsAbout` (14 topics) and `worksFor`. Still missing: an About page, linked bylines, and `url` (points to `/#why-me`). The portrait was removed on Nov 15. |
| In-body links in articles; "Getting this built" → pricing | **Partly** | Each article now has 4–9 internal links in its "Read next" list, plus a "See packages and prices" link. Paragraph text still has no links: the content model (`Block.text`) is plain text. |
| Start the lead and CRM cluster | **Partly** | New: `/ai-lead-scoring`, `/website-visitor-identification` and `/tools/lead-scoring-calculator`, in all 8 languages. No new article since Nov 13. |
| `datePublished` in Article schema | **Done** | Present on all articles (`src/entry-server.tsx:158`) |
| Replace `og-image.png` | **Done** | New light design, lead/CRM message, "Health Check". It still shows the portrait that was removed from the site (see Medium #6). |
| Cache hashed assets for a year | **Done** | `/assets/*` sends `max-age=31536000, immutable` |
| Homepage wording | **Mostly done** | "AI lead scoring" now appears in the body, and the three H2s no longer say "support". "Customer support automation" still appears 0 times. |
| Rename the blog | **Done** | "Support & CRM Automation Blog" |
| Case-study pages | Not started | |
| Question-form H2s on 5 pages | Not started | |
| Portrait as WebP with `srcset` | Moot | Portrait removed. The avatar is now one cached 3.6 KB file instead of two inline copies. |
| Trim fonts | **Done** | 9 weights → 8 (Outfit 300 dropped). Loads without blocking, with a `<noscript>` fallback. |
| Blog category pages | Not started | Breadcrumb level 2 is still `/blog#crm` and similar fragments |
| Terms title vs H1; privacy description voice | **Done** | Both read "Terms & Conditions". The description now says "who to contact about it". |
| Remove `x-powered-by` | **Done** | |
| Confirm Search Console | Unknown | |

---

## On-Page SEO Checklist (homepage)

### Title Tag
- **Status: Pass**
- Current: "Lead, CRM & Support Automation for B2B Teams | TascaLab" (55 characters)
- Recommended: keep it.

| Criterion | Result |
|---|---|
| Exists / unique | Pass (no duplicate titles among the 338 URLs) |
| Length 50–60 | Pass (55) |
| Primary keyword near the start | Pass |
| Brand at end | Pass |
| Compelling | Pass |

### Meta Description
- **Status: Pass**
- Current: "Lead automation and CRM integration for small B2B teams: AI lead scoring, HubSpot and Attio, plus support automation. Fixed prices, free Health Check." (150 characters)
- Recommended: keep it. Every promise in it ("AI lead scoring", "HubSpot and Attio", "Fixed prices", "free Health Check") now appears in the page body, which was the gap last time.

### Heading Hierarchy
- **Status: Pass**
- H1 (1): "Lead, CRM and support automation for small B2B teams"
- H2 (10), H3 (25). Package names are ARIA headings (`role="heading"`). No levels are skipped and no heading text repeats.
- Last audit's wording notes are fixed: "Who this automation is for", "Fixed-price automation packages", "Get a free Health Check".

### FAQ and Collapsed Content
- **Status: Needs Work (new finding)**
- The homepage FAQ uses a Radix accordion (`src/components/FAQSection.tsx`), which doesn't render a closed answer at all. **None of the 6 answers are in the HTML that Google receives.** The `FAQPage` schema still carries all 6 answers, so the markup describes text that isn't on the page. Google's structured-data guidelines ask for marked-up content to be visible.
- The "Show monthly running costs" panel works the same way. Vendor fees (e.g. "Retell AI from $0.07 per minute") and the Anthropic pricing note are missing from the HTML, though open running costs are a selling point.
- Articles and tools already do this correctly: they use `<details>` (`src/pages/SeoPage.tsx:144`, `src/pages/ToolPage.tsx:101`), which keeps the answers in the HTML.
- **Fix:** render the homepage FAQ with `<details>`/`<summary>` like the articles, or pass `forceMount` to `AccordionContent` and hide closed items with CSS. Do the same for the running-costs panel.

### Image Optimization
- **Status: Pass**

| Image | Finding |
|---|---|
| Logo `favicon.svg` | alt "TascaLab logo", 32×32 set. Pass. |
| Avatar `roman-avatar-*.jpg` (3.6 KB) | alt "Roman Zakharenko", 40×40, lazy-loaded. Pass. |
| Site-wide | 0 images without alt across all 338 URLs |

### Internal Linking
- **Status: Pass on structure, Needs Work on where authority flows**
- The footer links every article and tool, so no page is an orphan. Every article ends with a "Read next" list of 4–9 internal links.
- **The homepage body links to no articles.** Its 58 links are navigation, the footer, 2 calculator links, Upwork and Telegram. The three service cards and the three "Recent work" items, the most relevant content on the site, link nowhere.
- **The new lead pages get few contextual links.** In-body links from other English pages: `/ai-lead-scoring` gets 2, `/website-visitor-identification` gets 2. Compare `/zendesk-automation` (17) and `/ai-chatbot-for-customer-support` (15). Google reads link counts as a measure of importance, and today the link graph still says this is a support site.

### URL Structure
- **Status: Pass**
- Short, lowercase, hyphenated, keyword-led and translated per language (`/de/ki-lead-scoring`).
- `http` → `https`, apex → `www`, `/index.html` → `/` and `/blog/` → `/blog` are each a single 301. Unknown URLs return a real 404.

---

## Content Quality (E-E-A-T)

| Dimension | Score | Evidence |
|---|---|---|
| Experience | **Present** | Why Me now opens with "I've done the work by hand" (support background, reports built by hand). Three "Recent work" items, each with situation, change and result. Still no case-study pages, and the articles rarely say "when I built this, X happened". |
| Expertise | **Strong** | 35 articles of 1,180–1,920 body words with precise terminology. Each has a "Sources" list (the new lead scoring article cites 20 vendor docs), a `citation` array in its schema, and a "Facts checked" date. |
| Authoritativeness | **Weak** | No About page. Bylines ("By Roman Zakharenko") link nowhere. The portrait was removed on Nov 15, so the site now shows an "RZ" monogram. `Person.sameAs` holds only Upwork. Two reviews. |
| Trustworthiness | **Present, with one serious gap** | HTTPS with HSTS, published prices, sourced and dated vendor costs, a GDPR section offering a DPA, Upwork reviews quoted word for word with "Verify" links. **But the privacy policy undercuts all of that** (below). |

**The privacy policy is a generic template.** In `src/pages/Privacy.tsx`:
- It calls the business **"TaskaLab" 23 times** (8 times correctly).
- It describes things the site doesn't have: "our application, TaskaLab", logins, passwords, "purchase history", "Personnel … employed by TaskaLab".
- It names **none** of the services that actually handle visitor data:
  - Cloudflare and Railway (hosting)
  - Telegram (booking requests are sent there)
  - Calendly (scheduling)
  - Google Tag Manager and Analytics (behind the consent banner)
  - Zoom and Google Meet
- It has no legal basis for processing, no mention of the right to complain to a supervisory authority, and no "last updated" date.

**Why this matters:** the homepage pitches GDPR care ("Data processing agreement (Art. 28 GDPR) signed before any personal data is processed"). The privacy page is where an EU buyer checks whether that's true. A misspelled template there contradicts the pitch, at the moment the buyer is deciding whether to trust you with their customer data. Quality raters check the same page. This is a business problem before it's an SEO one. Have the rewrite checked by someone qualified; this audit isn't legal advice.

**"Facts checked" dates need to mean what they say.** 232 of the 280 article URLs (all languages) show "Facts checked November 12, 2026". The commit that set the date (`ffe829f`) describes a call-to-action rewrite and says that only the n8n vs Make vs Zapier prices were re-verified that day. The "Facts checked" stamp is one of the site's strongest trust signals. If a reader or a reviewer finds an outdated fact under a recent stamp, the stamp starts counting against you. The sitemap `lastmod` moved with it, and Google stops trusting `lastmod` on a site where it changes without real updates.

---

## Keyword Analysis

**Homepage**
- Primary keyword (as positioned): "lead, CRM and support automation". It has little search demand of its own, so the homepage mainly ranks for the brand and long-tail mixes.
- Effective commercial targets: "AI lead scoring", "HubSpot automation", "Attio automation", "CRM integration", "customer support automation".
- Search intent: **commercial** (hiring a specialist). The page type fits: services, prices, process, reviews, CTA.

| Placement | Result |
|---|---|
| In title | Yes |
| In H1 | Yes |
| In first 100 words | Yes (hero) |
| In an H2 | Yes ("Lead, CRM and support automation services") |
| In meta description | Yes |
| In URL | n/a (root) |
| Frequency (1,251 words incl. nav/footer) | "automation" 36×, "CRM" 17×, "lead" 12×, "support automation" 9×, "HubSpot" 7×, "Zendesk" 6×, "Attio" 5×, "chatbot" 5×, "lead scoring" 2×, "AI lead scoring" 1×, **"customer support automation" 0×** |

Density is natural, with no stuffing.

**Secondary keywords to work in naturally:** AI lead scoring, HubSpot lead scoring, CRM integration, HubSpot workflow automation, Attio automation, Lemlist HubSpot integration, website visitor identification, n8n automation expert, AI chatbot for customer support, ticket routing.

**Articles:** all 35 match **informational** intent, which is correct for a blog. The **commercial** layer between the articles and the booking form is still missing: no service pages target "HubSpot automation consultant", "AI lead scoring setup" or "customer support automation services".

**Positioning drift in two CRM-adjacent articles.** Both target queries that sales and RevOps buyers search, but frame them for support teams:
- `/n8n-vs-make-vs-zapier`: title "…for Support Automation". Its connector section covers only Zendesk, Freshdesk, Jira and Slack.
- `/attio-vs-hubspot-automation`: its closing comparison H2 is "Which fits a support team".

"n8n vs Make vs Zapier" is one of the highest-volume queries the site touches. The "for support automation" qualifier gives up the sales-team half of it.

---

## Technical SEO

| Check | Result |
|---|---|
| robots.txt | Pass. `Allow: /`, points to the sitemap. |
| XML sitemap | Pass. 338 URLs with hreflang alternates. `lastmod`: 2026-10-19 (8), 10-20 (8), 11-03 (24), 11-12 (232), 11-13 (56). See the "Facts checked" note above. |
| Search Console submission | Unknown. Check it. |
| Canonicals | Pass. Self-referencing on all 338 URLs. |
| hreflang | Pass. 8 languages + x-default on all 336 non-legal URLs, all reciprocal. `html lang` and `og:locale` match. |
| Titles / descriptions | Pass. Titles 25–60 characters, descriptions 130–160, no duplicates. |
| H1 | Pass. Exactly one on every page. |
| Structured data | Pass. 0 JSON-LD parse errors. |
| Prerendering | Pass. Full content in the HTML, except the homepage FAQ answers and running costs (see On-Page). |
| HTTPS, HSTS, redirects | Pass. HSTS for one year, including subdomains. Single-hop 301s. Real 404s. |
| **Bare domain** | **Pass (fixed)** |
| **JavaScript** | **Pass (fixed).** 157–171 KB brotli per page, split by route and language, with `hydrateRoot` |
| **Asset caching** | **Pass (fixed).** `/assets/*` immutable for one year, HTML `max-age=0` |
| Compression | Pass. zstd/brotli. Homepage HTML is 191 KB raw and about 14 KB over the wire (CSS inlined). |
| Mobile | Pass. Viewport set, mobile booking bar, responsive layout. |
| **Reliability under crawl load** | **Fail (new).** See below. |
| Cloudflare Email Obfuscation | **Needs Work (new).** See below. |
| HTML edge caching | **Needs Work.** HTML is `cf-cache-status: DYNAMIC`, so every page view goes to the Railway origin. |

**Intermittent empty and failed responses.** The crawl requested pages 6 at a time, between 18:47 and 18:53 UTC on Dec 4:
- **5 pages returned `200 OK` with an empty body** after 7.8–15.9 s:
  - `/fr/automatisation-sms-service-client`
  - `/fr/chatbot-viber-service-client`
  - `/fr/support-client-omnicanal`
  - `/fr/ai-act-chatbots-article-50`
  - `/nl/wat-is-klantenservice-automatisering`
- **1 page returned a Cloudflare `502`**: `/fr/rgpd-automatisation-support-client`. Cloudflare got a bad response from the origin.

All six loaded correctly when fetched again. Follow-up tests showed the same pattern at a lower rate:
- One `/blog` request got no response within 40 s.
- 2 of 30 one-at-a-time requests took 5.9 s and 11.8 s.
- 2 of 12 parallel requests took 11.5 s.

A slow network adds latency but can't produce an empty `200` or a `502`, so the cause is on the server side (Railway or the Cloudflare-to-Railway connection).

Why this is the top priority: **a `200` with an empty body is the worst failure for SEO.** Googlebot is told the page is fine and that it's blank. A page that gets this response can be dropped from the index as a soft 404 until Google recrawls it. A visitor who gets it sees a blank screen. The server itself is a plain `express.static` (`server/index.js`), so look at the platform first:
1. Railway: check service metrics and logs for 18:47–18:53 UTC on Dec 4 (memory, CPU, restarts; `railway.json` restarts on failure, so check for crash loops). Also check that the service has no sleep or serverless setting and isn't at a plan resource limit.
2. Search Console: check **Settings → Crawl stats → Host status**, and the "Server error (5xx)" and "Soft 404" rows under **Pages**.
3. Add an uptime monitor that checks the page *content* (e.g. that `</html>` is present), not just the status code. Run it every few minutes on a few URLs.

**Shield the origin with edge caching.** The pages are static prerendered files. A Cloudflare Cache Rule for HTML (hostname `www.tascalab.com`, not `/api/*`, Edge TTL e.g. 1 hour) would serve most requests without touching Railway. That cuts TTFB and keeps a stall on Railway from reaching visitors or Googlebot. **One condition:** purge the Cloudflare cache on every deploy, for example with a deploy-hook call to Cloudflare's purge API. Otherwise cached HTML points at `/assets/*` files that the new build has removed, and those pages break until the TTL runs out.

**Cloudflare Email Obfuscation rewrites example addresses in an article.** In `/customer-support-email-automation` and its 7 translations, example addresses such as the Zendesk system address show up in the HTML as "[email protected]". Each one links to `/cdn-cgi/l/email-protection` and loads Cloudflare's decode script. Crawlers that don't run JavaScript, including many AI search crawlers, read "[email protected]" in the middle of a how-to. Turn obfuscation off for article URLs with a Cloudflare Configuration Rule, and keep it on for `/privacy` and `/terms`, where the real contact address is.

---

## Content Gap Analysis

The homepage leads with lead and CRM work. The blog is now **30 support articles to 5 lead/CRM articles**: `attio-workflows-automation`, `attio-vs-hubspot-automation`, `hubspot-zendesk-integration`, `ai-lead-scoring` and `website-visitor-identification`. There's also 1 lead tool. That's progress from 3, but topical authority still sits on support. The cadence planned last time (2 lead/CRM articles a month) has slipped: nothing new since Nov 13.

*Volume and competition labels are estimates. Check them before committing.*

| Missing topic | Search volume potential | Competition | Content type | Priority |
|---|---|---|---|---|
| Service page: lead automation and AI lead scoring (HubSpot / Attio) | Med | High | Service page | 1 |
| Service page: HubSpot and Attio CRM automation | Med | Med | Service page | 1 |
| Service page: customer support automation | Med | High | Service page | 1 |
| About / author page | Low (brand) | Low | Page | 1 (for E-E-A-T, not traffic) |
| Zapier or Make → n8n migration guide (from the real 20+ workflow migration) | Med | Low–Med | Guide | 2 |
| Lemlist → HubSpot / Attio: native sync vs custom reply handling | Low | Low | Guide plus anonymized case | 2 |
| Case studies: the 3 "Recent work" items as full pages (real details only) | Low | Low | Case study | 2 |
| Lead routing and round-robin in HubSpot and Attio | Med | Med | Guide | 3 |
| HubSpot workflows: triggers, branches, webhooks (CRM pillar) | High | High | Pillar guide | 3 |
| Aircall → HubSpot / Attio call logging | Low | Low | Guide | 3 |
| "How much does CRM / support automation cost" | Low–Med | Med | Pricing page | 3 |

Covered since the last audit: AI lead scoring (guide and calculator) and website visitor identification.

---

## Featured Snippet Opportunities

The article format is already built for snippets: a 50–60-word direct answer up top, an "At a glance" list, comparison tables and an FAQ. What's still missing is **question-form H2s** in the body. None of the five changes recommended last time were made. Two new pages add candidates:

| Page | Target query | Change |
|---|---|---|
| `/customer-support-metrics` | "how to calculate first response time" | H2 "How is first response time calculated?", then a 40–60-word answer with the formula |
| `/ticket-deflection` | "what is ticket deflection" | H2 "What is ticket deflection?" with a 40–60-word definition |
| `/tools/sla-calculator` | "how to calculate SLA in business hours" | A 4–6 step numbered list under an H2 with that wording (the page has 284 words of text) |
| `/tools/whatsapp-business-cost-calculator` | "how much does WhatsApp Business API cost" | A dated paragraph answer plus a small table by message category (the page has no table) |
| `/n8n-vs-make-vs-zapier` | "n8n vs make vs zapier" | Make sure the comparison table is the first table, with criteria in column one |
| `/ai-lead-scoring` *(new)* | "what is AI lead scoring" | Rename H2 "What AI lead scoring means" → "What is AI lead scoring?" and open with a 40–60-word definition |
| `/website-visitor-identification` *(new)* | "how does website visitor identification work" | Rename H2 "How companies are identified" → "How does website visitor identification work?" |
| `/tools/lead-scoring-calculator` *(new)* | "how to calculate a lead score" | Promote "How the score is calculated" from H3 to H2, as a numbered list |

The H2 text lives in `src/content/pages/*.ts` (`heading`), so each change is a one-line edit plus translations. Since August 2023, FAQ rich results only show for well-known government and health sites, so don't expect FAQ dropdowns.

---

## Schema Markup

| Schema type | Where | Status |
|---|---|---|
| ProfessionalService (OfferCatalog, priced offers, logo, sameAs Upwork + Instagram) | Homepage | Present |
| Person (founder) | Homepage, Article `author` | **Improved:** `jobTitle`, `worksFor`, 14 `knowsAbout` topics. Still missing: `url` points to `/#why-me`, no `image`, no `description`, and `sameAs` holds only Upwork. |
| WebSite | Homepage | Present |
| FAQPage | Homepage, articles, tools | Present. **The homepage version marks up answers that aren't in the HTML** (see On-Page). |
| Article | All 35 articles × 8 languages | Present, with `datePublished`, `dateModified`, `citation`. `image` is the shared `og-image.png` on every article. |
| BreadcrumbList | Articles, tools | Present. Level 2 still points to fragments (`/blog#crm`). |
| WebApplication | 4 tools | Present (with a free `Offer`) |
| CollectionPage | Blog, tools hub | Present |
| Service (per service page) | Not applicable yet | Add with the service pages |
| Review / AggregateRating | n/a | Don't add. Self-hosted reviews of your own business aren't eligible for stars, and the reviews belong to Upwork. |

**Recommended changes:**
1. When the About page exists, set `author.url` and `Person.url` to `https://www.tascalab.com/about` (`src/entry-server.tsx:44`), and add a one-sentence `description`.
2. Add another public profile to `Person.sameAs` if you're comfortable with one (e.g. GitHub, the n8n community forum, a conference talk page). Each one strengthens the entity.
3. Once the homepage FAQ renders its answers in the HTML, the FAQPage markup is valid again. No schema change is needed.

---

## Internal Linking Opportunities

Current structure:
```
Homepage ── footer links to every article and tool; body links to 2 calculators only
  /blog ── category anchors (#crm, #helpdesks …), no category pages
    article ── "Read next" list (4–9 links) + "See packages and prices" → /#pricing
               no links inside paragraph text
```

Recommended structure:
```
Homepage
 ├─ /lead-automation      ◄── ai-lead-scoring, website-visitor-identification, lead scoring calculator
 ├─ /crm-automation       ◄── attio-*, hubspot-zendesk, n8n migration guide (new)
 ├─ /support-automation   ◄── 30 support articles, 3 support calculators
 │     each service page links down to its 5–8 best articles
 └─ /about                ◄── every byline
```

Specific changes, in order of effort:
1. **Link the homepage body to the guides** (about 30 minutes):
   - "Lead automation" card → `/ai-lead-scoring` ("how AI lead scoring works") and `/website-visitor-identification`
   - "CRM integration & automation" card → `/attio-vs-hubspot-automation`
   - "Support automation" card → `/what-is-customer-support-automation`
   - Recent work, "Website visitor scoring" → `/website-visitor-identification`
   - Recent work, "Automation platform migration" → `/n8n-vs-make-vs-zapier` (and the migration guide once it exists)

   The homepage is the strongest page on the site. Today its authority reaches the articles only through the footer.
2. **Point more "Read next" lists at the lead pages.** Add `ai-lead-scoring` to the `links` of related sections in `attio-workflows-automation`, `attio-vs-hubspot-automation`, `n8n-vs-make-vs-zapier` and `hubspot-service-hub-automation`. Each currently gets 2 in-body links from other pages.
3. **Allow links inside paragraph text.** Extend the `Block` type (`src/content/types.ts`) with a small inline-link syntax, e.g. `[anchor](/slug)` resolved to the translated slug at build time, the way `Section.links` already works. Then add 2–3 links per article where a topic comes up ("skills-based routing" → `/ticket-routing-automation`). This is the biggest remaining linking gain, and it's a one-time engineering change.
4. **Bylines → `/about`** once the page exists.
5. Optional: real category pages (`/blog/crm`, …), with breadcrumbs pointing at them instead of `#fragments`.

---

## Core Web Vitals

Field data and lab scores weren't available (see Scope). The JavaScript, which was the main risk last time, is now fixed:

| Page | Compressed JavaScript (Nov 12) | Compressed JavaScript (now) |
|---|---|---|
| Homepage | 1.2 MB | 158 KB |
| Article (`/ai-lead-scoring`) | 1.2 MB | 166 KB |
| Tool (`/tools/lead-scoring-calculator`) | 1.2 MB | 157 KB |
| German article (`/de/ki-lead-scoring`) | 1.2 MB | 171 KB |

| Signal | Assessment |
|---|---|
| LCP | **Probably good.** The H1 is text in prerendered HTML, CSS is inlined, fonts don't block, and there's no hero image. |
| CLS | **Probably good.** Images have dimensions. Font swap is the only risk. |
| INP / Total Blocking Time | **Much improved.** About 86% less JavaScript to parse, and React now hydrates the existing HTML instead of rebuilding it. The booking button becomes clickable much sooner on mid-range phones. |
| TTFB | **Not graded from here** (network caveat in Scope). Edge-caching the HTML would take the origin out of the critical path. |

The largest remaining piece is the shared chunk `index-*.js`: 124 KB brotli, 373 KB raw, loaded on every page. It's a reasonable candidate for a look with a bundle visualizer (`rollup-plugin-visualizer`), but it's not urgent.

**Next step:** run PageSpeed Insights (mobile) yourself on `/`, `/ai-lead-scoring` and `/tools/lead-scoring-calculator` to get the lab numbers this audit couldn't. Then check the Core Web Vitals report in Search Console once enough field data exists.

---

## Content Strategy Recommendations

1. **Cadence:** get back to 2 English lead/CRM articles a month until the cluster has about 10. It has 5 now. Translations use the existing pipeline.
2. **Order of work:**
   1. Service pages
   2. About page
   3. The n8n migration guide and the Lemlist → CRM guide (both rest on work you've already done)
   4. Case studies
3. **Broaden the two CRM-adjacent articles** instead of writing new ones. Rewrite `/n8n-vs-make-vs-zapier` for both buyers: title "n8n vs Make vs Zapier (2026): Pricing, Hosting and Connectors", plus a section on CRM connectors (HubSpot, Attio, Lemlist). Change the `/attio-vs-hubspot-automation` closing H2 from "Which fits a support team" to "Which fits your sales or support team".
4. **Keyword targeting:** long-tail first ("Lemlist HubSpot reply logging", "migrate Make to n8n", "Attio lead scoring"). Save head terms for the service pages.
5. **Keep "Facts checked" honest.** Only bump `updated` when facts were re-verified. If you want to show copy edits, use a separate "Updated" date. The next quarterly fact check is due mid-January 2027, starting with pages that quote vendor prices: WhatsApp pricing, the AI agent cost calculator, n8n/Make/Zapier, HubSpot lead scoring editions.
6. **Distribution:** answer real questions in the n8n forum, the Attio and HubSpot communities and Zendesk threads, and link the matching guide where it actually answers the question. Backlinks are still the weakest part of authority.

**Content prioritization matrix**

| Content idea | Search volume | Competition | Business value | Priority score |
|---|---|---|---|---|
| Lead automation service page | Med | High | High | 9 |
| CRM (HubSpot/Attio) automation service page | Med | Med | High | 9 |
| About / author page | Low | Low | High | 9 |
| Support automation service page | Med | High | High | 8 |
| Zapier/Make → n8n migration guide | Med | Low–Med | High | 8 |
| Broaden n8n vs Make vs Zapier to sales teams | High | High | Med | 7 |
| Lemlist → HubSpot/Attio reply handling | Low | Low | High | 7 |
| Case study: outreach reply handling | Low | Low | High | 7 |
| Lead routing / round-robin guide | Med | Med | Med | 6 |
| HubSpot workflows pillar | High | High | Med | 5 |

---

## Prioritized Recommendations

### Critical (Fix Immediately)
1. **Find out why some page requests return an empty page or a 502.**
   - 6 of 338 crawl requests failed: 5 empty `200`s and 1 Cloudflare `502`. Follow-up tests showed stalls of 6–40 s.
   - An empty `200` can get a page dropped from Google as a soft 404, and it shows a visitor a blank screen.
   - Check Railway metrics and logs for 18:47–18:53 UTC on Dec 4, and Search Console Crawl stats → Host status.
   - Add a content-checking uptime monitor.
   - Then cache HTML at the Cloudflare edge, with a cache purge on every deploy.
   - About an hour to investigate. The fix depends on the cause.

### High Priority (This Month)
1. **Rewrite the privacy policy** (`src/pages/Privacy.tsx`):
   - Correct "TaskaLab" (23×) and remove the template text about apps, logins and purchases.
   - Name the real processors: Cloudflare, Railway, Telegram, Calendly, Google Tag Manager/Analytics, Zoom/Google Meet.
   - Add the legal basis for each purpose, retention, the right to complain to a supervisory authority, and a "last updated" date.
   - EU buyers check this page before buying a GDPR-sensitive service. Have it reviewed by someone qualified.
2. **Build the three service pages:** lead automation, CRM automation, support automation. Each needs the package and price, process, fit, an FAQ, `Service` schema and the Health Check CTA. They're how the site can rank for commercial queries.
3. **Add an About page.** Link every byline to it and point `Person.url` at it. Without a portrait, this page is the main proof that a real, checkable person stands behind the site. Include concrete background, the tools you've shipped with, and links to public profiles you're comfortable listing.
4. **Link the homepage service cards and "Recent work" items to the matching guides**, and add `ai-lead-scoring` to the "Read next" lists of related CRM articles (see Internal Linking #1–2). About 30–60 minutes.
5. **Publish the next two lead/CRM articles:** the n8n migration guide and the Lemlist → CRM reply-handling guide.

### Medium Priority (This Quarter)
1. **Put the homepage FAQ answers and the running-costs panel into the HTML.** Use `<details>` as the articles do. This makes the FAQPage schema valid again and makes about 190 words of FAQ answers, plus the vendor-fee details, indexable.
2. **Make "Facts checked" mean re-verified.** Re-check the pages stamped Nov 12, or show their real verification dates. Keep `lastmod` tied to real changes.
3. **Allow inline links in article text** (extend `Block` in `src/content/types.ts`), then add 2–3 contextual links per article.
4. **Add question-form H2s** on the 8 pages in Featured Snippet Opportunities.
5. **Broaden `/n8n-vs-make-vs-zapier` and `/attio-vs-hubspot-automation` to sales teams** (title, CRM connector section, closing H2).
6. **Decide on the portrait in `og-image.png`.** The photo was removed from the site on Nov 15 "for now", but every social share and every Article schema `image` still shows it. Either remove it from the OG image too, or bring the photo back on the site. A visitor who clicks a shared link should see the same person-presentation as the preview. Per-article OG images (title plus category) would also lift click-through on LinkedIn and Slack shares.
7. **Turn the three "Recent work" items into case-study pages,** using real details only and with client consent where a client could be recognized.

### Low Priority (When Resources Allow)
1. Turn off Cloudflare Email Obfuscation for article URLs (Configuration Rule), keeping it on `/privacy` and `/terms`. It currently replaces example addresses in the email-automation article (8 languages) with "[email protected]".
2. Give the tools hub (`/tools/`, 78 words of body text) a 100–150-word intro on what each calculator answers and who it's for.
3. Real blog category pages, with breadcrumb level 2 pointing at them instead of `/blog#crm`.
4. Use "customer support automation" once in the homepage body (Support automation card), so the main support head term appears on the strongest page.
5. Make the H1 differ slightly from the title where they're identical (`/sla-policies-explained`, `/gdpr-customer-support-automation` and some translations). This is minor, because they match the query either way.
6. Run a bundle visualizer on the 124 KB shared chunk.
7. Confirm `/sitemap.xml` is submitted in Google Search Console. Use its Performance report to replace the volume estimates here with real impression data, and run PageSpeed Insights on the three pages listed under Core Web Vitals.
