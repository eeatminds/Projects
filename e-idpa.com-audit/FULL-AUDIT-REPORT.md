# e-idpa.com: Full SEO Audit and Implementation Report

**Website:** https://e-idpa.com/ (International Driving Permit Association, "IDPA")

**Scope:**

- Every English page: 330 URLs crawled.
- The 15 machine-translated language versions.
- Google Search Console data and URL Inspection.
- Keyword and SERP research for India and the UK, plus 12 more countries where people search for an IDP, and the searches Indian and UK drivers make about specific destinations.
- Lighthouse lab tests.
- Schema, robots.txt, sitemaps and llms.txt.

**Markets:** India and the United Kingdom first. Then worldwide in two waves: UAE, Malaysia, Pakistan, Singapore, the Philippines, Canada and Australia, then the USA, New Zealand, Ireland, South Africa, Saudi Arabia and Nigeria (section 2.5 and `implementation/15`).

**For:** the web developer, who will implement it, and the owner, who must approve the business decisions marked **[OWNER]**.

---

## How to use this report

**To act on it, send the three files, in this order:**

1. `1-OWNER-DECISIONS-AND-DETAILS.md` to the owner: decisions, wording to approve, business details to fill in.
2. `2-DEVELOPER-GUIDE.md` to the developer, with the owner's answers: every site change and all page content, step by step.
3. `3-SEO-SPECIALIST-TASKS.md` to the person doing SEO: fact checks, indexing, tracking, reputation and links.

This report explains the findings and the strategy behind them:

1. Read sections 1–3 of this file (about 10 minutes) to understand **why** each change is needed.
2. Work through **`ACTION-PLAN.md`** from top to bottom. Every task has an ID, says who does it, and links to a file in `implementation/` with exact, copy-paste instructions: titles, meta descriptions, page copy, code, settings and redirects.
3. Use the files in `data/` for bulk changes:

| File | Contents |
|---|---|
| `data/country-pages-rewrite.csv` | All 241 country pages: tier, new URL, new SEO title, meta description, H1 and page-specific bugs |
| `data/blog-posts-rewrite.csv` | All 44 posts: keep, merge or redirect, plus new title, meta and H1 |
| `data/redirects.csv` and `implementation/htaccess-redirects.txt` | 53 redirects, ready to import or paste (9 are switched on later) |
| `data/site-page-plan.csv` | **Every page in one sheet** (365 rows): wave, action (add, keep, revamp, merge, move, noindex, remove), final URL, keyword, title, meta, H1 |
| `data/keyword-to-url-map.csv` | Which page targets which keyword, by market |
| `data/keyword-research.tsv` | Search volume and difficulty for India, the UK and 12 more countries |

---

## 1. Executive summary

### SEO health score: 37 / 100

| Area | Weight | Score | Main reason |
|---|---|---|---|
| Content quality and trust (E-E-A-T) | 23% | 25 | The site's claims ("UN-approved", "official", "legally drive") contradict its own disclaimer; a copied testimonial; factual errors |
| Technical SEO (indexing, crawl, canonicals) | 22% | 45 | About 5,300 URLs submitted for about 330 real pages; key India and UK pages not indexed; broken shop canonical |
| On-page (titles, metas, headings) | 20% | 40 | 226 pages with no meta description; weak templated titles; 2 H1s on most pages; blog titles that miss the keyword |
| Schema | 10% | 45 | Good Yoast base, but an invalid Service schema, a duplicate breadcrumb, product prices that don't match the page, and the brand as Article author |
| Performance (Core Web Vitals) | 10% | 30 | Homepage mobile Lighthouse score 33, LCP 23.7 s, the LCP image is lazy-loaded, 3.7 MB page |
| AI search readiness | 10% | 40 | AI crawlers allowed, but llms.txt is broken and the brand is described inconsistently |
| Images | 5% | 35 | PNG only, 110 empty alt texts on the homepage, no dimensions |

### The 10 most important findings

1. **CRITICAL: misleading claims on almost every page.**
   - The country template says "Approved by the UN" (242 pages) and "backed by the United Nations" (241 pages). Other pages say "UN-approved", "official UN-regulated document", "World's #1 IDP Choice" and "Lowest price guarantee".
   - The footer and FAQ say the product is "a private translation… not issued by any government".
   - A testimonial on 242 pages says "I've been using **the IDA** since 2019", which names a different company and predates IDPA.
   - For a YMYL travel-document site this is the biggest ranking risk (Google quality guidelines). It is also a legal risk under UK CMA/ASA and India CCPA rules.
   - **Fix:** `implementation/01-trust-and-claims-copy.md`.
2. **CRITICAL: index bloat from 15 half-translated languages.**
   - About 4,000 of about 5,300 submitted URLs are machine translations with English titles and metas, duplicate hreflang codes and no x-default.
   - Google wastes crawl budget on them, while key pages sit in "Discovered / Crawled – currently not indexed".
   - **Fix:** `02`, section A.
3. **CRITICAL: the pages that should rank in India and the UK are not indexed or do not exist.**
   - `/apply-international-driving-license-online/` (India) is "Crawled – not indexed".
   - `/india-permit/` is "Discovered – not indexed".
   - `/japan-permit/` and the Hyderabad post are "unknown to Google".
   - There is no page for UK licence holders at all.
   - **Fix:** new hubs in `05` and `06`.
4. **HIGH: UK search intent mismatch.** UK searches for "international driving permit uk", "idp uk" and "international driving license" land on `/united-kingdom-permit/`, a page for foreigners **visiting** the UK, at positions 6–70 with 0 clicks. **Fix:** `06`.
5. **HIGH: 241 country pages are orphans with weak metadata.**
   - Each has a median of 1 internal link.
   - The /countries/ list is JavaScript tabs that Google cannot follow.
   - 200 have no meta description; 211 use the title "{Country} - International Driving Permit Association (IDPA)".
   - **Fix:** `07`, `11` and the CSV.
6. **HIGH: cannibalisation and wrong titles in the blog.**
   - 8 topic clusters compete with themselves (What is an IDP, USA, UAE, Philippines, Japan, UK, renting without an IDP, India price and renewal).
   - Many SEO titles were rewritten to vague travel phrases that drop the keyword.
   - **Fix:** `08` and the CSV.
7. **HIGH: very slow mobile pages.** Homepage LCP is 23.7 s because the hero image is lazy-loaded. GTM is 683 KB and Facebook 332 KB. The homepage bypasses the cache because of cookies. **Fix:** `10`.
8. **HIGH: broken canonicals and junk in the sitemap.**
   - `/shop/` canonicalises to `/?page_id=10`.
   - `/blog/` and `/travel-guides/` canonicalise to `/category/…`.
   - The sitemap contains noindexed and redirecting pages, a duplicate (`/eswatini-permit-2/`) and an author slug that exposes a login name.
   - **Fix:** `02` and `03`.
9. **HIGH: four old URLs return 404 but still get impressions,** and 2 URLs contain a year in the slug. **Fix:** `03`.
10. **MEDIUM: schema errors.** An invalid `Service` with `areaServed: "Worldwide"` as a country, a duplicate BreadcrumbList ("Unnamed item" in GSC), Product prices in EUR while the page shows "$69 / $49", and the brand used as a Person author. **Fix:** `09`.

### What a good result looks like

- Only real, useful English pages indexed: about 260 pages and 38 posts, all in the sitemap and all internally linked.
- `/international-driving-license-india/` and the India city guides ranking on page 1 in India for "international driving license india/online/fees/{city}".
- `/international-driving-permit-uk/` ranking in the UK for "international driving permit uk", "idp uk", "paypoint" and "post office".
- The destination pages (Japan, Thailand, Dubai, USA, Saint Vincent) winning clicks from both markets.
- A "how to get an IDP where I live" hub for each of 13 more countries, each ranking in its own country (UAE, Malaysia, Pakistan, Singapore, the Philippines, Canada and Australia first).
- A brand that Google, AI assistants and customers describe the same way: honest, specific and trusted.

---

## 2. Brand, business model and keyword goals

### 2.1 What the business really sells

- **The product:** the IDPA International Driving Document, a booklet and PDF that translates a national driving licence into 12 languages.
  - Price: from €44 (digital) or €59 (digital + printed).
  - Validity options: 1, 2, 3 or 5 years.
  - Urgent processing: +€10.
  - Shipping: €20 standard / €40 express.
- **What it is not:** the site's own disclaimer says it is not a government-issued International Driving Permit (IDP).
- **Where the official IDPs come from:**
  - **UK:** in person at PayPoint stores, £5.50.
  - **India:** from the RTO via Parivahan, about ₹1,000.

**[OWNER] The core decision.** The SEO strategy in this report keeps the keyword "International Driving Permit" (people search for it and the brand name contains it), but always describes the product truthfully. This is what allows the site to rank long term in a YMYL niche:

- Rank for the questions people ask about IDPs: how to get one, where it is needed, the rules by country.
- Become the most trusted explainer.
- Offer the translation document where it genuinely helps.

### 2.2 Who searches, and what they want

| Market | Main searcher | What they search | What they need from us |
|---|---|---|---|
| **India** | Indian licence holders travelling to Dubai, Thailand, Europe, the UK, the US, Japan, Nepal or Bhutan; students going abroad | "international driving license india", "…online", "…apply online", "…fees/price", "…{city}", "…dubai", "parivahan international driving license", "indian driving license valid in which countries" | Step-by-step RTO/Parivahan process, fees, documents, city-specific RTO help, country rules, an honest online option |
| **UK** | UK licence holders going to Japan, the USA, Thailand, Australia, Turkey or Dubai | "international driving permit uk", "idp uk", "international driving permit paypoint / post office / near me / cost", "international driving permit 1949", "international driving permit japan/thailand/usa" | Where to buy (PayPoint), which type, cost, validity, destination rules |
| **UK (inbound)** | Visitors and new residents, including Indians, driving in the UK | "can i drive in uk with indian license", "driving in uk with foreign licence" | How long a foreign licence is valid, rental rules, exchanging a licence |
| **Worldwide (people getting an IDP at home)** | Licence holders in the UAE, Malaysia, Pakistan, Singapore, the Philippines, Canada, Australia, the USA, NZ, Ireland, South Africa, Saudi Arabia and Nigeria | "international driving license dubai / malaysia / pakistan", "international driving permit singapore / canada / australia", "how to get an international driving permit" | Who issues the IDP in their country, the cost, documents, validity, and an honest note on online documents |
| **Global** | Travellers from any English-speaking country | "do i need an international driving permit", "{country} driving rules", "international driving permit online", "is online idp legit" | Clear country rules; honest answers about online documents |
| **Brand** | Prospects checking the company | "e-idpa", "idpa", "is e-idpa legit" | Proof of who runs IDPA, reviews, refund terms |

### 2.3 Priority keywords (full map: `data/keyword-to-url-map.csv`)

**India**

| Keyword | Monthly searches | Difficulty |
|---|---|---|
| international driving license india | 6,600 | 24 |
| international driving permit india | 1,900 | 27 |
| international driving license price | 1,300 | 17 |
| international driving license online | 1,000 | — |
| how to get international driving license in india | 1,000 | 15 |
| international driving license apply online | 880 | — |
| idp online | 880 | 32 |
| international driving license delhi | 590 | 28 |
| international driving license mumbai | 590 | 33 |
| international driving license bangalore | 590 | 35 |
| international driving license kerala | 590 | 24 |
| international driving license dubai | 480 | 23 |
| international driving license hyderabad | 390 | 23 |
| international driving license validity | 390 | 30 |
| parivahan international driving license | 260 | 21 |
| international driving license chennai | 260 | 24 |
| indian driving license valid in which countries | 260 | — |
| international driving license fees | 210 | 25 |
| international driving license renewal | 170 | — |
| international driving license pune | 140 | 16 |
| can i drive in uk with indian license | 140 | — |

Head terms "international driving license" and "international driving permit": 8,100 each.

**UK**

| Keyword | Monthly searches | Difficulty |
|---|---|---|
| international driving permit uk | 4,400 | 16 |
| idp uk | 1,300 | 52 |
| international driving permit 1949 | 1,000 | 56 |
| international driving permit paypoint | 880 | 27 |
| international driving permit japan | 880 | 12 |
| do i need an international driving permit | 720 | 31 |
| international driving permit thailand | 720 | 34 |
| international driving permit near me | 590 | 42 |
| international driving permit post office | 480 | 31 |
| international driving permit usa | 480 | 64 |
| international driving permit online | 390 | 52 |
| international drivers licence uk | 320 | 36 |
| international driving permit cost | 260 | 47 |
| international driving permit australia | 140 | 16 |
| international driving permit dubai | 110 | 11 |

Head terms: "international driving permit" 22,200 · "international driving license" 9,900 · "international driving licence" 2,900.

**Spelling:** Indian and UK searchers type "license" far more often than "licence" (for example 6,600 vs 320 in India). Use "license" in titles, and "licence" naturally in body text (correct British and Indian English).

### 2.4 Who ranks for these keywords (what Google rewards)

| Market | Who ranks | Example to learn from |
|---|---|---|
| **India** | parivahan.gov.in, state transport sites (Delhi, Telangana, Andhra Pradesh, Chandigarh), india.gov.in, wise.com, autocarindia, sbigeneral, and private sites (e-itca.org, internationaldrivingpermit.org, internationaldriversassociation.com, wiaaindia) | e-itca.org ranks with a dedicated `/international-driving-license-india/` page of about 1,800 words: documents, process, online vs RTO, countries, FAQs. IDPA's India page must beat that in depth and honesty (`05`). |
| **UK** | gov.uk, paypoint.com, postoffice.co.uk, theaa.com, rac.co.uk, avis.co.uk, europcar, and private sites (internationaldrivingpermit.org, idaoffice.org, idlp.org, fastidp.com) | For "can i drive in uk with indian licence": gov.uk, reddit, admiral, cranfield, confused.com. |

**What this tells us:** Google rewards official, factual, process-led pages for these queries. Pages that read like ads do not hold rankings.

### 2.5 Worldwide: the next markets (full plan: `implementation/15-site-architecture-and-page-plan.md`)

**How the site will rank worldwide.** People ask one of three questions, and each gets its own kind of page so that pages never compete:

| The searcher asks | Page that answers it | URL pattern |
|---|---|---|
| "How do I get an IDP where I live?" | **Source hub**, one per country of licence (new) | `/international-driving-permit-{country}/` or `/international-driving-license-{country}/` |
| "Do I need an IDP to drive in X?" | **Destination page** (the existing country pages) | `/{country}-permit/` |
| "Can I drive in X with my Indian or UK licence?" | A section on the destination page, or a **corridor post** when demand is big enough | `/blog/driving-in-{country}-with-{indian/uk}-license(-licence)/` |

**Where to grow after India and the UK** (monthly searches in each country):

| Wave | Market | Main search | Searches | Difficulty |
|---|---|---|---|---|
| 2 | Malaysia | international driving license malaysia | 8,100 | 30 |
| 2 | UAE | international driving license dubai | 5,400 | 19 |
| 2 | Pakistan | international driving license pakistan | 4,400 | 34 |
| 2 | Philippines | international driving permit philippines | 1,900 | 30 |
| 2 | Canada | international driving permit canada | 1,300 (head term 8,100) | 30 |
| 2 | Singapore | international driving permit singapore | 1,000 (head term 6,600) | 28 |
| 2 | Australia | international driving permit australia | 1,000 (head term 9,900) | 39 |
| 3 | USA | how to get an international driving permit | 6,600 (head term 60,500) | 49 |
| 3 | New Zealand | international driving permit nz | 480 | 22 |
| 3 | South Africa | international driving permit south africa | 480 | 24 |
| 3 | Ireland | international driving permit ireland | 390 | 35 |
| 3 | Saudi Arabia, Nigeria | international driving license | 880, 260 | — |

**Biggest destination searches from Indian and UK drivers:**

| From | Search | Searches |
|---|---|---|
| India | international driving license for usa | 390 |
| India | international driving license for uk | 320 |
| India | indian driving license valid in usa | 210 |
| India | can i drive in thailand with indian license | 210 |
| India | can i drive in dubai with indian license | 170 |
| UK | can i drive in usa with uk licence | 320 (difficulty 25) |
| UK | international driving permit 1968 | 260 |
| UK | how long does an international driving permit last | 210 |
| UK | do i need an IDP for Italy / Spain / France | 140 / 110 / 90 |

**The honest angle is the advantage in every new market.** Each hub names the only official issuer, links to it, and puts the official steps first. Every fact in file 15 carries a source link, mostly to the official issuer, and each hub brief lists what to confirm on the official site before publishing. The Saudi Arabia and Nigeria hubs wait until the issuer is confirmed.

---

## 3. Current performance (Google Search Console)

**Recent 3-month window**

| Metric | Value |
|---|---|
| Clicks | 62 |
| Impressions | 928 |
| CTR | 6.7% |
| Average position | 24.8 |
| Desktop | 33 clicks / 551 impressions |
| Mobile | 29 clicks / 371 impressions |

**By country, across all available data**

| Country | Impressions | Clicks | Notes |
|---|---|---|---|
| USA | 2,341 | — | Largest impression market, low intent match |
| United Kingdom | 1,249 | 17 | Recent window: 112 impressions, **0 clicks**, average position 65.7 |
| Singapore | 520 | — | Driven by the Singapore blog post |
| India | 517 | 32 | Recent window: 64 impressions, 14 clicks, position 3.9, almost all brand searches |
| Italy | 326 | 39 | Mostly brand |

**Top queries**

| Query | Result |
|---|---|
| e-idpa | 87 clicks, position 1.2 |
| e idpa | 42 clicks |
| international driving permit saint vincent | 292 impressions, position 9.6, **0 clicks** (quick win) |
| international driving license (UK) | 179 impressions, position 8.7, 0 clicks (wrong landing page) |
| international driving permit uk | 38 impressions, position 71.5 |
| idp meaning / what is an idp | **position 1** via `/why-do-i-need-an-idp/` |
| is e-idpa legit | 18 impressions, position 4.8 |

**Top pages by impressions**

| Page | Impressions | Clicks | Position |
|---|---|---|---|
| / | 2,631 | 250 | 12.3 |
| /united-kingdom-permit/ | 866 | — | 29 |
| /blog/best-countries-to-self-drive-as-a-tourist-in-2026/ | 770 | — | — |
| /fr/saint-vincent-and-the-grenadines-permit/ | 664 | — | — |
| /idp-faqs/ | 651 | — | — |
| /blog/international-driving-license-singapore/ | 645 | — | — |
| /blog/how-to-get-an-idp-in-canada/ | 550 | — | — |
| /about-us/ | 523 | — | — |

### What the data says

- **Almost all clicks are brand searches.** Non-brand visibility is very low in both target markets.
- **Daily impressions fell sharply part-way through the data:** from about 100–230 a day to about 5–20 a day. That pattern fits a **sitewide quality reassessment**. The trust fixes (01) and the index clean-up (02) are the direct response.
- **Pages show up for the wrong intent.** The UK queries go to the visitor page. "Saint Vincent" ranks through the **French** translation (`/fr/`) rather than the English page. The English page must be the strong one (it is Tier 1 in the CSV).
- **Old URLs still get impressions but return 404:**
  - `/idp-renewal-in-india/`
  - `/what-is-idp-license/`
  - `/international-driving-license-dubai-for-indians/`
  - `/international-driving-license-price-registration/`

  All four are redirected in `03`.

### URL Inspection results for the key pages

| URL | Google status |
|---|---|
| / · /pricing/ · /united-kingdom-permit/ · /thailand-permit/ · /why-do-i-need-an-idp/ · /albania-permit/ · Delhi post · Japan-with-UK-licence post | Indexed |
| /apply-international-driving-license-online/ · /blog/idp-renewal-in-india/ · /blog/international-driving-license-dubai-for-indians/ | **Crawled – currently not indexed** (judged not worth indexing) |
| /india-permit/ · UK travel guide · /blog/international-driving-license-kerala/ · /de/pricing/ | **Discovered – currently not indexed** (not crawled yet) |
| /blog/international-driving-permit-hyderabad/ · /japan-permit/ · /hi/pricing/ | **Unknown to Google** (no internal links lead there) |

---

## 4. Findings by area

Each finding below shows its severity, the evidence, and the file that contains the fix.

### 4.1 Trust, accuracy and compliance: CRITICAL → `implementation/01-trust-and-claims-copy.md`

| Finding | Evidence |
|---|---|
| Claims that the product is UN-approved, official, or gives a legal right to drive | "Approved by the UN" on 242 pages; "backed by the United Nations" on 241; "UN-regulated" or "UN-approved" on 9; "legally drive" on 70; "official" on 300+ |
| These claims contradict the site's own disclaimer | Footer on 325 pages: "a private translation… not issued by any government… does not grant legal driving rights" |
| Copied or unverifiable testimonials | "I've been using the IDA since 2019, and it's recognized everywhere!" on 242 pages |
| Unsubstantiated superlatives | "World's #1 IDP Choice", "India's #1 IDP Choice", "world's leading IDP issuer", "Lowest price guarantee" (the official IDP costs £5.50 / about ₹1,000) |
| Wrong facts | The FAQ says the IDP is not recognised in South Korea, Taiwan and Hong Kong. The Japan page sells an "IDP online", but Japan only accepts the official 1949 IDP from the licence-issuing country. |
| Template and content bugs | Algeria page has a copied Libya section; "Surin" instead of Suriname; Bahrain has no H1; About counters render as "0+"; price tabs all show "$69 / $49" |
| Weak identity signals | No company number shown; the virtual-office address is presented as the head office; no named people; the brand used as the author; an author slug exposing a username |

**What to do:** apply the naming rule, the 9 template replacements, the body-copy search and rewrite, the honest product paragraph, the comparison table, the FAQ corrections and the E-E-A-T additions.

**[OWNER]** Approve the copy (ideally with a lawyer) and decide whether the refund guarantee wording matches real practice.

### 4.2 Indexing, crawl and sitemaps: CRITICAL → `02`, `03`

**Current state**

- The sitemap index lists 5,296 page and post URLs (page-sitemap 4,304, post-sitemap 720) plus 2,512 images.
- The real English page count is about 330.

**Problems in the sitemap**

- Noindexed pages: /cart/, /checkout/, /my-account/.
- Redirecting pages: /checkout/ → /cart/ (302), /agent-dashboard/ → /agent-login/ (302).
- Utility pages:
  - agent-login
  - manage-profile
  - show-details
  - ts-shipment-tracking
  - download-digital-idp
  - lets-keep-in-touch
  - idp
  - checkouts
  - sitemap
- Thin archives: 6 tags, 2 authors, product category, 3D flipbook.
- A duplicate: `/eswatini-permit-2/`.

**Canonical and archive problems**

- `/shop/` → canonical `/?page_id=10`, which returns 200.
- `/blog/` and `/travel-guides/` → canonical `/category/…`.
- Three archives share the H1 "Travel Guides".

**robots.txt**

- It does not block cart, checkout or account pages.
- Its Sitemap line points to `/sitemap.xml`, which 301s to the index.
- **Fix:** replacement file in `implementation/robots.txt`.

**Redirects:** 53 rules in `data/redirects.csv` (9 are switched on later, when their new page is live).

**Not verified:** HTTP → HTTPS. The test proxy could not check plain HTTP. A verification command is in `03`.

### 4.3 International SEO and languages: CRITICAL → `02`, section A

**Current state**

- 16 languages through TranslatePress subfolders, about 269 URLs each.
- Titles, meta descriptions and Open Graph tags are left in English on every language version.
- Body text is a mix of English and machine translation.

**hreflang problems**

- Duplicate pairs: `en-US` + `en`, `bn-BD` + `bn`, and so on.
- No `x-default`.
- `og:locale` is `en_US`.

**Recommendation:** Option A, remove the unfinished languages and 301 them to English. Option B (keep them for visitors, noindexed) is documented as a fallback. Bring a language back only once it is fully translated, metadata included, and only for a market with demand.

**[OWNER]** Choose A or B.

### 4.4 Site structure and internal linking: HIGH → `11`

**Current state**

- Country pages have a median of 1 inbound internal link.
- Only 12 countries appear in the footer: Turkey, Thailand, Portugal, Malaysia, France, Greece, Spain, Indonesia, Philippines, UK, UAE, USA.
- The /countries/ "Browse Countries" tabs are JavaScript and Google cannot follow them.
- The product pages and /shop/ are orphans.

**Fix**

- A crawlable A–Z shortcode on /countries/.
- A new menu and footer focused on India and the UK.
- Hub-and-spoke contextual links.
- Yoast breadcrumbs, with a "Countries" step added by code.

### 4.5 On-page metadata and headings: HIGH → `04`, `07`, `08` and the CSVs

**Titles and meta descriptions**

- 226 pages have no meta description (200 of them are country pages).
- 211 country titles use "{Country} - International Driving Permit Association (IDPA)" with the H1 "{Country}".
- 88 titles are over 60 characters.
- Duplicate titles: agent-dashboard/agent-login, cart/checkout, eswatini/eswatini-2, idp/product.

**H1s**

- 27 pages have more than one H1. The homepage has two: "Home" and "International Driving Permit Ready in Just 5 Minutes".
- Pages with no H1: the flipbook sample, /checkouts/, /bahrain-permit/.

**Blog titles**

- Many blog titles do not contain the keyword. For example "Japan by Car: Rules Tourists Should Know Before Driving" for the post "Can I Drive in Japan with a UK License?".
- Years appear in slugs and H1s, which dates the content.

**Fix:** new titles, metas and H1s for every page are in the CSVs and in `04`.

### 4.6 Content strategy and cannibalisation: HIGH → `05`, `06`, `07`, `08`

**Missing pages**

- No page for UK licence holders.
- The India page is thin, not indexed and makes false claims.
- 4 of the 7 big Indian city searches have no page: Mumbai, Bangalore, Chennai, Pune.

**Cannibalising clusters**

| Cluster | What competes |
|---|---|
| What is an IDP | 2 pages |
| Renting a car without an IDP | 2 posts |
| USA | 3 posts + country page |
| UAE | 2 posts + country page |
| Philippines | 2 posts + country page |
| Japan | 2 posts + country page |
| UK | guide + 3 tag archives + country page |
| India price / renewal | posts + /pricing/ + apply page |

**Country pages:** near-duplicates of each other (0.20 average text similarity, mostly boilerplate), with no unique facts.

**Fix**

- 2 new hubs for the priority markets, then 13 more country hubs, a pillar and an IDP checker (file 15).
- 34 new pages in total, in three waves (file 15, section 6).
- 5 merges, plus 7 moves into the new hubs when each one goes live.
- A data-driven country template (ACF fields) with 3 tiers:
  - 56 rewritten
  - 162 templated
  - 23 noindexed or removed

### 4.7 Structured data: HIGH → `09`

**Keep:** the Yoast graph (WebPage, WebSite, Organization).

**Fix**

- Enrich the Organisation (legal name, address, contact point, Trustpilot in sameAs).
- Delete the invalid `Service` schema and the duplicate BreadcrumbList.
- Rebuild the Product schema so prices match the page exactly, with shipping and return-policy nodes.
- Use real Person authors and `reviewedBy`.
- FAQ schema only where Q&As are visible. No HowTo, and no self-serving review markup.

### 4.8 Performance (Core Web Vitals): HIGH → `10`

**Lighthouse, mobile**

| Page | Score | LCP | TBT | Other |
|---|---|---|---|---|
| Homepage | 33 | 23.7 s | 3,640 ms | 3.7 MB, 348 requests |
| /india-permit/ | 54 | 3.8 s | — | |
| A blog post | 40 | 8.9 s | — | |

**Causes**

- The LCP image is lazy-loaded.
- GTM and Facebook load early.
- WooCommerce and plugin assets load on every page.
- The cache is bypassed because of cookies.
- PNG images only.
- 3 font families.
- The pricing block is repeated 4 times.
- There are 2 viewport tags, one with `maximum-scale=1`.

**Fix:** step-by-step settings for SiteGround Speed Optimizer, Elementor and GTM, plus code.

### 4.9 Images: MEDIUM → `10`, section 2

- 110 empty alt attributes on the homepage, including the logo.
- No WebP.
- Many images have no width or height.
- The 454 KB hero PNG.

### 4.10 Security and technical hygiene: MEDIUM → `10`, section 8

- No HSTS, CSP, Referrer-Policy, X-Frame-Options or Permissions-Policy headers.
- `www` → non-www 301 works.
- Headers snippet provided.
- Bot protection blocks some user agents (403); check that real crawlers pass (`12`).

### 4.11 AI search (GEO): MEDIUM → `12`

- The Yoast-generated llms.txt has double-slash URLs and lists checkout and 3D pages. A clean replacement is in `implementation/llms.txt`.
- Pages need answer-first paragraphs, sourced facts and a consistent brand description.

### 4.12 Off-page and reputation: MEDIUM → `13`

- Few real referring domains, plus one obvious spam domain (monitor it; no disavow needed unless there is a manual action).
- Build honest PR, student and travel-blogger partnerships, YouTube explainers and Trustpilot review flow.

---

## 5. Roadmap (in order, no dates)

| Phase | Goal | Tasks (see `ACTION-PLAN.md`) |
|---|---|---|
| **Phase 1: Fix trust and the index** | Stop the bleeding | C1–C8: claims and template copy, testimonials, languages, Yoast settings and noindex, robots.txt, sitemap, shop/blog canonicals, old-URL redirects, duplicate H1s |
| **Phase 2: Build the pages that should rank** | Win India and the UK | H1–H12: India hub, UK hub and visitor page, Japan page, Tier 1 country rewrites, country titles and metas, /countries/ A–Z, menus and footer, blog titles and merges, schema, speed |
| **Phase 3: Grow** | Scale and authority | M1–M10 and L1–L5: city posts, new posts, Tier 2 templates, images, security headers, llms.txt, Bing and IndexNow, PR and links, Trustpilot, measurement |
| **Phase 4: Worldwide** | Rank in each country where people get an IDP | W1–W8: the pillar, the IDP checker, the Wave 2 hubs (UAE, Malaysia, Pakistan, Singapore, Philippines, Canada, Australia), then the Wave 3 hubs (USA, NZ, Ireland, South Africa, Saudi Arabia, Nigeria) |

---

## 6. Things that need the owner's decision **[OWNER]**

All of these are in `1-OWNER-DECISIONS-AND-DETAILS.md`, with a recommendation and a box to tick for each.

1. Approve the honest product wording and the removal of the UN, official, #1 and lowest-price claims (01).
2. Language strategy: Option A (remove and redirect) or Option B (keep noindexed) (02-A).
3. Publish the company registration number, legal name and the real team (01-7, 04-7).
4. Refund guarantee wording and the real refund window (01-3b, 09-3).
5. Currency display: add INR and GBP (04-2, 10-3).
6. Whether to remove "Lowest price guarantee" everywhere (strongly recommended, because it is false against official prices).
7. Approve the worldwide waves and the order of markets (15, section 2).
8. Name a person who checks each hub's facts on the official issuer's site before it is published, and who appears as "Reviewed by" (15, section 7).
9. Approve the budget for the IDP checker, a small custom plugin (15, section 9.6).
10. Approve the Saudi Arabia and Nigeria hubs; the SEO specialist confirms who issues IDPs there before they are written (15, section 8; file 3, Part 3.3).

---

## 7. File index

| File | What it contains |
|---|---|
| `1-OWNER-DECISIONS-AND-DETAILS.md` (+ .docx) | **For the owner.** Decisions with recommendations, wording to approve, business details, access and people |
| `2-DEVELOPER-GUIDE.md` (+ .docx) | **For the developer.** SEO basics, rules, the work in order (same IDs as the action plan), all chapters and the files to upload |
| `3-SEO-SPECIALIST-TASKS.md` (+ .docx) | **For the SEO specialist.** Fact checks and sign-off, indexing, Search Console routine, rank tracking by country, AI answers, reputation, links |
| `ACTION-PLAN.md` | Prioritised task list with IDs, owners, effort and "done when" checks |
| `implementation/01-trust-and-claims-copy.md` | Find and replace table, template copy, honest product paragraph, comparison table, FAQ fixes, E-E-A-T |
| `implementation/02-indexing-crawl-sitemaps-languages.md` | TranslatePress decision, Yoast settings, noindex list, sitemap, canonicals, duplicate H1s, request indexing |
| `implementation/03-redirects.md` + `htaccess-redirects.txt` + `data/redirects.csv` | All redirects and checks |
| `implementation/04-core-pages-copy.md` | Titles, metas, H1s and copy for the homepage, pricing, what-is-IDP, countries, guides, FAQ, about, contact, legal, sample, is-idpa-legit |
| `implementation/05-india-hub-page.md` | Full India hub copy, 4 city posts, UK-with-Indian-licence post, valid-countries post |
| `implementation/06-uk-hub-page.md` | Full UK hub copy and the repositioned UK visitor page |
| `implementation/07-country-page-template.md` + `data/country-pages-rewrite.csv` | Country template, ACF fields, CTA logic, Tier 1 brief, Japan example, India visitor page |
| `implementation/08-blog-posts-and-content-plan.md` + `data/blog-posts-rewrite.csv` | Post-by-post actions, checklist, new content list |
| `implementation/09-schema.md` | JSON-LD and PHP for the Organisation, Product, Article author and reviewer |
| `implementation/10-performance-images-security.md` | Speed, images, caching, scripts, fonts, security headers |
| `implementation/11-internal-linking.md` | A–Z shortcode, menus, footer, link matrix, breadcrumbs |
| `implementation/12-ai-search-geo.md` + `llms.txt` | AI search readiness |
| `implementation/13-offpage-links-reputation.md` | Links, PR, reviews, what not to do |
| `implementation/14-qa-and-measurement.md` | Page checks, a check script, the GSC routine, the rank-tracking list |
| `implementation/15-site-architecture-and-page-plan.md` + `data/site-page-plan.csv` | **Master page list:** pages to remove, keep, improve and add, in three waves; worldwide keyword data; briefs for 13 country hubs, the pillar, the IDP checker and the new posts |
| `implementation/robots.txt` | Replacement robots.txt |
| `implementation/functions-php-snippets.php` | Every PHP snippet in one file (lint-checked) |
| `data/keyword-to-url-map.csv`, `data/keyword-research.tsv` | Keyword targeting for India, the UK and the worldwide markets |
