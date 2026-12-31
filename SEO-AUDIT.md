# SEO Content Audit
## https://www.tascalab.com/
### Date: 2026-12-31

Scope: the live site. All 113 sitemap URLs (53 English, 60 translated) were crawled and checked for titles, descriptions, canonicals, hreflang, headings, images, links and structured data. The 228 noindexed translations they link to and 374 external links were also requested. This follows the audit of 2026-12-04 (in git history) and draws on the two December research reports in `reports/`.

**Update, same day (the findings below describe the site before these changes):**
- Commit `2f2b1ed` adds the fulfilment result and case-study links to the homepage.
- Fixed in the code, not yet deployed: Tag Manager loads only after Accept, the privacy policy matches, and the homepage schema lists only the packages shown.

Not measured:
- **Field Core Web Vitals and mobile lab scores.** The PageSpeed Insights API returned "quota exceeded". Speed was measured in desktop Chrome on one fast connection.
- **Search Console data.** Rankings and clicks quoted here come from the December research report, not from new data.
- **Volumes and backlinks.** No keyword tool was available. Volume and competition labels are estimates.

---

## SEO Health Score: 89/100 (was 83)

| Area | Score | Was | Why |
|---|---|---|---|
| On-page | 24/25 | 24 | No title, description, canonical or heading faults on 113 URLs. Homepage schema lists offers the page doesn't show. |
| Technical | 24/25 | 21 | No empty or failed responses this time. HTML still isn't cached at the edge. |
| Content and E-E-A-T | 19/25 | 18 | About page, case studies, author boxes and a real privacy policy now exist. But 35 of 37 guides have no first-hand detail, off-site presence is thin, and the privacy policy says something the site doesn't do. |
| Architecture, keywords and linking | 22/25 | 20 | Service pages and in-text links are live. The strongest result is hard to find, and no page targets hiring someone for a migration. |

The scores are a judgement, not a measurement. **On-site SEO is no longer what holds this site back.** The remaining gains are showing the proof you already have, and getting listed where buyers look.

---

## Progress Since 2026-12-04

| Recommendation | Status |
|---|---|
| Empty `200`s and `502`s | **Not seen again.** 454 page requests, 6 at a time, had no failures; the slowest took 0.65 s. The uptime check passed 79 of 79 runs since Dec 6. |
| Rewrite the privacy policy | **Done** |
| Three service pages | **Done**, with `Service` and FAQ schema, in 7 languages |
| About page and linked bylines | **Done**, with `ProfilePage` schema |
| Link homepage cards and Recent work to guides | **Done** |
| n8n migration and lemlist guides | **Done** |
| Homepage FAQ answers and running costs in the HTML | **Done.** No marked-up FAQ answer is missing from any page. |
| Honest "Facts checked" dates | **Done** |
| Links inside paragraphs | **Done** |
| Question-form H2s | **Mostly done** |
| Broaden n8n/Make/Zapier and Attio/HubSpot guides to sales teams | **Done** |
| Case studies | **Done** (2), but see High Priority #1 |
| Edge-cache HTML | Not done (`cf-cache-status: DYNAMIC`) |
| Email obfuscation on the email guide | Not done |
| Per-article social images | Not done |

---

## On-Page SEO Checklist (homepage)

### Title Tag
- Status: **Pass**
- Current: "Lead, CRM & Support Automation for B2B Teams | TascaLab" (55 characters)
- Recommended: keep it.

### Meta Description
- Status: **Pass**
- Current: "Lead automation and CRM integration for small B2B teams: AI lead scoring, HubSpot and Attio, plus support automation. Fixed prices, free Health Check." (150 characters)
- Recommended: keep it.

### Heading Hierarchy
- Status: **Pass.** One H1, 10 H2s, no skipped levels. The same holds on all 113 URLs.

### Image Optimization
- Status: **Pass.** No image lacks alt text or dimensions.
- The case studies have no images at all. A dashboard screenshot with client data removed would be the best evidence on the site.

### Internal Linking
- Status: **Pass on structure, Needs Work on two points**
- **The best result is nearly hidden.** `/case-studies/fulfilment-center-dashboard` (order flow run by 1 person instead of 5) is linked from the body of only two pages: the case-study index and the other case study. The homepage and About page both say you work with "fulfilment operations", yet neither mentions this build.
- **Homepage "Recent work" links to guides, not to the case study.** Reply handling and platform migration are both told in `/case-studies/crm-call-meeting-reply-logging`, but the homepage links to `/lemlist-hubspot-attio-reply-sync` and `/migrate-zapier-make-to-n8n`.
- Three guides get no body links except from the blog index: `/intercom-automation`, `/sms-customer-support-automation`, `/viber-chatbot-for-customer-support`. Intercom is the one worth linking.

### URL Structure
- Status: **Pass.** Short, lowercase and keyword-led. Bare domain, `http` and trailing-slash variants redirect once. Unknown URLs return a real 404.

---

## Content Quality (E-E-A-T)

| Dimension | Score | Evidence |
|---|---|---|
| Experience | **Present, but concentrated** | The CRM case study has details only a practitioner has: a Fireflies webhook that delivered nothing, 15-minute polling with a 5-minute overlap, 30 hours estimated and 35 spent. The fulfilment case study is thin (317 words including page furniture), and a phrase search found first-hand build detail in only 2 of 37 guides: the n8n migration guide and the lemlist guide. Five others say outright that their example "isn't a TascaLab case study". |
| Expertise | **Strong** | 37 guides of about 1,400–2,800 words, each with sources, a fact-check date and an author box. |
| Authoritativeness | **Weak** | `sameAs` for the person holds only Upwork. A web search for the brand plus your name returned nothing about you or the site (one search tool, not Google itself). |
| Trustworthiness | **Strong, with one gap** | Public prices, verifiable reviews, disclosed AI drafting and translation. The gap is analytics consent (below). |

**Analytics runs before consent, and the privacy policy says it doesn't.** The policy says "Analytics and Ads measurement only with your consent". In a browser where the cookie bar hadn't been answered, the homepage still sent a `page_view` to `google-analytics.com`. It carried a client ID parameter and the "consent denied" flag (`gcs=G100`). No cookies readable by the page were set, so this is Google's cookieless mode, but data does leave before the visitor chooses. For a service that sells GDPR care, this is worth fixing whatever its SEO effect. Two options:
- **Match the site to the policy (recommended):** load Tag Manager only after Accept, or require consent on the Analytics and Ads tags in Tag Manager. You lose the cookieless pings.
- **Match the policy to the site:** describe the cookieless pings and their legal basis. Get this checked by someone qualified.

**Repetition between guides is low.** 7–18% of each guide's text also appears in another guide, mostly the author box and call to action. The closest pair overlaps by 15%. That isn't a duplicate-content pattern.

**Readability:** sentences average 17–27 words. The densest are `/chatbot-to-human-handoff` (27), `/ticket-deflection` (25) and `/website-chatbot-for-support` (25).

**Accuracy spot check:** the lemlist guide's account of both native Attio integrations matches the current Attio and lemlist help pages.

**Source links:** of 374 external links, none was a confirmed 404. 26 blocked the automated check (EUR-Lex, Meta and others), so they are unconfirmed. One now needs a login: `support.freshdesk.com/.../37600-customizing-your-ticket-statuses`. Replace it with a public source.

---

## Keyword Analysis

- **Primary keyword (homepage):** lead, CRM and support automation. It appears in the title, H1, first 100 words, an H2 and the description.
- **Search intent:** commercial. The page matches it.
- **Secondary keywords:** AI lead scoring, HubSpot automation, Attio automation, CRM integration, lemlist HubSpot integration, Zapier to n8n migration, customer support automation, ticket routing.

| Page | Target | Intent match |
|---|---|---|
| `/lead-automation` | AI lead scoring setup, HubSpot / Attio | Yes |
| `/crm-automation` | HubSpot and Attio CRM automation | Yes |
| `/support-automation` | Customer support automation services | Yes |
| `/migrate-zapier-make-to-n8n` | How to migrate | Yes for "how to". **No page targets people who want to hire someone for it.** |

**What the results pages show.** These were single searches with a US-based tool, so treat them as a direction:
- "migrate Zapier to n8n consultant fixed price" returned almost only Upwork, Fiverr and Contra listings, plus an n8n forum "For Hire" post.
- "Attio automation consultant" returned almost only Attio's own partner directory.

- "lemlist Attio integration log replies" returned Attio, lemlist and Zapier pages.
- "SLA calculator business hours holidays" returned **no calculator at all**, only vendor documentation and forum threads.
- "ChannelDock API n8n" returned **no n8n guide**, only ChannelDock's own pages and Zapier.
- "Lead scoring calculator" returned HubSpot, Jotform and Common Ninja.

tascalab.com appeared in none of the ten relevant searches run for this audit, including one for the domain itself. The tool isn't Google, so check indexing with `site:tascalab.com` and Search Console.

**Against competing pages**

| | Yours | Competitors |
|---|---|---|
| n8n migration guide | 2,866 words, 1 table, FAQ, **no images beyond the logo** | 767–3,593 words, 2–60 images |
| Lead scoring calculator | 1,146 words, **no table** | Common Ninja: 3,105 words, 3 tables on score ranges and terms |
| Hiring an Attio specialist | Fixed prices, 2 reviews | Craftt in Attio's directory: 21 reviews, a free audit and a 7-day promise |

Length isn't the gap. Screenshots, worked examples and review count are.

For hire-intent searches, a marketplace or directory listing can show up sooner than a page on your own domain.

---

## Technical SEO

| Check | Result |
|---|---|
| robots.txt, sitemap | Pass. 113 URLs, all `200`, none noindexed. |
| Canonicals, hreflang | Pass. Self-referencing and reciprocal. |
| Noindexed translations | Pass. All 228 return `noindex, follow` and can be crawled, so Google can see the tag. |
| JavaScript | Pass. 156–176 KB compressed per page. |
| Caching | Assets cached for a year. HTML not cached at the edge. |
| Response time | Pass. Median 0.13 s, 95th percentile 0.16 s across two passes of the live pages. |
| Uptime check | **Needs Work.** Scheduled every 30 minutes, but GitHub ran it 79 times in 25 days, about 3 a day, with gaps of up to 20 hours. A short outage would be missed. |
| `lastmod` | Minor. Missing on the homepage, About and service pages. Add it only if it follows real changes. |
| Email obfuscation | **Needs Work.** `/customer-support-email-automation` still shows "[email protected]" where example addresses should be. |

---

## Content Gap Analysis

There are now 8 lead/CRM guides to 29 support guides. More general guides aren't the priority: the December research found the site averaging about position 47 on broad terms, where even good pages get almost no clicks.

| Missing topic | Volume | Competition | Content type | Priority |
|---|---|---|---|---|
| Zapier / Make / Relay.app to n8n migration, done for you | Low–Med | Med | Service page | 1 |
| Fuller fulfilment case study | Low | Low | Case study | 1 |
| ChannelDock API and n8n: what can be automated (no such guide found) | Low | Low | Guide from your build | 2 |
| SLA calculator: worked examples for weekends, holidays and out-of-hours tickets | Low–Med | Low | Expand the existing tool (464 words) | 2 |
| Aircall and Fireflies logging to HubSpot or Attio deals | Low | Low | Guide from your build | 2 |
| Moving automations from Attio to HubSpot | Low | Low | Guide from your build | 3 |
| Website visitor scoring | Low | Low | Case study | 3 |

Each of these rests on work you have done, so competitors can't copy it from vendor documentation.

---

## Featured Snippet Opportunities

Most earlier suggestions are live. Two small ones remain:

| Page | Change |
|---|---|
| `/sla-policies-explained` | H2 "What an SLA policy is" → "What is an SLA policy?", followed by a 40–60-word answer |
| `/chatbot-to-human-handoff` | H2 "What a chatbot-to-human handoff is" → "What is a chatbot-to-human handoff?" |

FAQ rich results are limited to government and health sites, so don't expect them.

---

## Schema Markup

| Type | Status |
|---|---|
| Organization / ProfessionalService, WebSite, Person | Present |
| **OfferCatalog (homepage)** | **Needs Work** |
| Service, FAQPage, BreadcrumbList | Present |
| ProfilePage, Article, WebApplication, CollectionPage | Present |
| Review / AggregateRating | Correctly absent |

**The homepage schema advertises five packages the page doesn't show:** Starter Chat Bot ($400), Voice Bot ($1,350), Standard Chat Bot ($575), Ticket Routing & Categorization ($775) and Automated Reports ($700). The page now sells one "Support Automation" package from $400.

Google asks that structured data describe visible content, and AI assistants may quote a $1,350 voice bot that the page never mentions.

The cause is `src/entry-server.tsx:142`, which maps every entry in `PACKAGES`. The old packages must stay in that list because guides use their prices. **Fix:** filter the schema to the packages the homepage shows: `leadScoring`, `crmIntegration`, `supportAutomation` and `custom`. Filter after reading the index, because `t.pricing.plans[i]` depends on position.

---

## Internal Linking Opportunities

1. Homepage: add the fulfilment build to Recent work, with "1 person instead of 5" as the result, linking to its case study.
2. Homepage: point the reply-handling and migration items at the CRM case study. The guides stay linked from the service cards.
3. About: add the fulfilment build under Recent work.
4. `/automated-support-reporting` → fulfilment case study, as an example of reporting from APIs.
5. `/n8n-vs-make-vs-zapier` → CRM case study, where it covers moving platforms.
6. `/website-chatbot-for-support` and `/chatbot-to-human-handoff` → `/intercom-automation`.

---

## Core Web Vitals

Measured in desktop Chrome on a fast connection. Good values are LCP under 2.5 s, CLS under 0.1 and INP under 200 ms.

| Page | LCP | CLS | Longest blocking task |
|---|---|---|---|
| Homepage, first visit | 2.28 s | 0 | none |
| Homepage, three repeat loads | 0.21–0.24 s (first paint) | not measured | not measured |
| `/ai-lead-scoring` | 0.28 s | 0.002 | 94 ms |
| `/tools/lead-scoring-calculator` | 0.22 s | 0 | none |

- **Repeat visits are very fast.** The first homepage load was close to the 2.5 s limit. That is one sample with a cold connection, and it didn't repeat, so test it properly before acting on it.
- No resource blocked rendering on the homepage reload that was checked. The fonts come from Google. Hosting them yourself would remove two outside connections and stop sending visitor IP addresses to Google for fonts.
- **Mobile layout:** 12 pages tested at 360 px wide had no sideways scrolling. On the 8 pages also checked for text size, none was under 12 px.
- **Page length on a phone:** the homepage is about 19 screens long.
- INP needs real visitors to measure.

For mobile scores, run `/` and `/ai-lead-scoring` through pagespeed.web.dev.

---

## Content Strategy Recommendations

1. **Read the core update carefully.** Google's December core update ran from December 2 to 18, overlapping your December 4–8 releases and the noindex of the translations. Falling impressions can't be pinned on one cause. Google has also preannounced a January 2027 core update, with no start date yet. Compare English pages separately, and don't make large changes in reaction to a few weeks of data. ([Search Engine Roundtable](https://www.seroundtable.com/google-december-2026-core-update-done-42784.html), [Search Engine Journal](https://www.searchenginejournal.com/google-december-2026-core-update-complete/602140/))
2. **Cadence:** one or two pieces a month, each from a real build. No new general guides for now.
3. **Fact check due around January 19:** 27 guides carry the date October 19. Start with those quoting limits or prices. The homepage's Claude Haiku 5.5 price was checked for this audit and is correct.
4. **Review in April 2027:** decide which of the October guides to rewrite, merge or noindex.
5. **Distribution first.** Listings and forum answers can bring enquiries before rankings do.

| Content idea | Volume | Competition | Business value | Score |
|---|---|---|---|---|
| n8n migration service page | Low–Med | Med | High | 9 |
| Fuller fulfilment case study | Low | Low | High | 9 |
| Aircall / Fireflies CRM logging guide | Low | Low | High | 7 |
| ChannelDock and n8n guide | Low | Low | High | 7 |
| Attio to HubSpot automation move | Low | Low | Med | 5 |

---

## Prioritized Recommendations

### Critical (Fix Immediately)
No SEO blocker was found. One trust and privacy fix comes first:
1. **Stop Analytics sending data before consent, or correct the privacy policy.** See Content Quality.

### High Priority (This Month)
1. **Put the fulfilment result on the homepage and About page, and link Recent work to the case studies.** It's your clearest business result, and a homepage visitor doesn't see it.
2. **Remove the five unlisted packages from the homepage schema** (`src/entry-server.tsx:142`). A small code change.
3. **Get listed where hire-intent searches lead:** an Upwork Project Catalog offer for n8n migration, Attio's expert directory if you meet its terms, and Clutch. Add each live profile to `sameAs`.
4. **Build an n8n migration service page** around the 20+ workflow move, with scope, price basis and the case study.

### Medium Priority (This Quarter)
1. Expand the fulfilment case study: what the five people did, how orders sync, what broke, and a cleaned screenshot. Use real details only.
2. Do the January fact check, and replace the Freshdesk source that needs a login.
3. Move uptime monitoring to a service that runs every few minutes and checks page content.
4. Write the Aircall / Fireflies guide.
5. Add first-hand detail and one real screenshot to the guides closest to your services. Start with `/ai-lead-scoring`, `/website-visitor-identification` and `/attio-vs-hubspot-automation`. Use only what happened in your builds.
6. Expand `/tools/sla-calculator` with worked examples. It had the weakest competition of the searches run.

### Low Priority (When Resources Allow)
1. Turn off Cloudflare Email Obfuscation for `/customer-support-email-automation`.
2. Cache HTML at the Cloudflare edge, only with an automatic purge on deploy. Responses are already fast, so the benefit is resilience.
3. Make social images per guide.
4. Rename the two H2s under Featured Snippet Opportunities.
5. Link `/intercom-automation` from related guides.
6. Host the two font families yourself.
