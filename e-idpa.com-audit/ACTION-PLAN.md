# e-idpa.com: SEO Action Plan (work from top to bottom)

## How to read this plan

**Columns**

| Column | Meaning |
|---|---|
| **Who** | Dev = web developer · Content = writer or editor · Owner = business decision |
| **Effort** | S = under 2 hours · M = half a day to 2 days · L = more than 2 days |
| **File** | Where the exact copy-paste instructions are |
| **Done when** | The check that proves the task is finished |

**Before you start**

- Make a full backup: SiteGround Site Tools → Security → Backups → Create.
- Do the risky changes on a **staging copy** first: SiteGround Site Tools → WordPress → Staging. Those are the PHP snippets, removing languages and the redirects.

---

## PHASE 1: CRITICAL (fix trust and the index first)

| ID | Task | Who | Effort | File | Done when |
|---|---|---|---|---|---|
| C1 | **Approve the honest wording** for the product ("IDPA International Driving Document, a translation, not a government IDP") and the removal of the UN, official, #1 and lowest-price claims | Owner | S | `implementation/01` §1–5 | Written approval |
| C2 | **Replace the 9 sitewide template blocks** (T1–T9) in the Elementor country template, hero, feature list and testimonial slider. Add the short disclaimer under every "Start application" button. | Dev | M | `01` §2 | The check script in `14` reports "BANNED PHRASES: none" on 10 random country pages |
| C3 | **Delete the fake testimonials** ("IDA since 2019", "used the IDP in Australia…") and replace the slider with the Trustpilot TrustBox widget | Dev | S | `01` §2 T6–T7 | No testimonial text in the HTML that is not from Trustpilot |
| C4 | **Search and rewrite the remaining claims in body copy** (SQL search provided). Fix the Algeria/Libya, Surin/Suriname and Bahrain-H1 bugs, the About "0+" counters and the "$69/$49" price tabs | Content + Dev | L | `01` §3 | The SQL search in `01` §3a returns 0 rows |
| C5 | **Fix the FAQ answers** (South Korea/Taiwan/Hong Kong error; "Which countries do not accept"; "Is this government-issued"; "Can I rent a car") on /idp-faqs/ and the homepage | Content | S | `01` §6 | The new answers are live |
| C6 | **Language decision and implementation:** Option A (remove the 15 languages and add the regex 301) or Option B (noindex snippet and settings) | Owner + Dev | M | `02` §A | `curl -sI https://e-idpa.com/fr/pricing/` returns 301 (A), or the page shows `noindex` (B) |
| C7 | **Yoast settings and noindex list:** products, tags, product categories, 3D flipbook archive, date and format archives off; category prefix removed; crawl optimisation on; the utility pages and Tier 3b countries noindexed | Dev | M | `02` §B–C | `sitemap_index.xml` contains only real pages and posts (§D list) |
| C8 | **Replace robots.txt** and resubmit the sitemap in GSC and Bing | Dev | S | `implementation/robots.txt`, `02` §D | GSC → Sitemaps shows "Success" |
| C9 | **Fix the canonicals:** /shop/ (WooCommerce shop page = none), /blog/ and /travel-guides/ archives (category prefix), and remove `/eswatini-permit-2/` | Dev | S | `02` §E | `/blog/` canonical = `https://e-idpa.com/blog/` |
| C10 | **Install the redirects,** except the merges and new-hub redirects, which wait for Phase 2 content (H1, H2, H7) | Dev | S | `03` + `htaccess-redirects.txt` | The check loop in `03` shows 301s to the correct targets |
| C11 | **One H1 per page:** remove the Storefront title H1 (snippet) and change the extra Elementor H1s to H2 | Dev | M | `02` §E | The check script shows `h1_count=1` on all core pages |
| C12 | **Confirm HTTP → HTTPS 301 and HTTPS Enforce** | Dev | S | `03` (last section) | `curl -sI http://e-idpa.com/` → 301 to https |

---

## PHASE 2: HIGH (build the pages that should rank in India and the UK)

| ID | Task | Who | Effort | File | Done when |
|---|---|---|---|---|---|
| H1 | **Publish the India hub** `/international-driving-license-india/` (full copy provided), then switch on the 301 from `/apply-international-driving-license-online/` | Content + Dev | M | `05` | Live and indexed (GSC URL Inspection → "URL is on Google") |
| H2 | **Publish the UK hub** `/international-driving-permit-uk/`, merge in the UK travel guide and tag archives, then switch on their 301s | Content + Dev | M | `06` §A | Live and indexed |
| H3 | **Reposition `/united-kingdom-permit/`** for foreign visitors (new title, meta, H1, copy, box linking to the UK hub) | Content | M | `06` §B | Live |
| H4 | **Rewrite `/japan-permit/`** honestly (official 1949 IDP only, no buy button) and reposition `/india-permit/` for visitors | Content | M | `07` §B | Live |
| H5 | **Build the new country template** (ACF fields, Quick Facts, UK and India cards, CTA logic, FAQ) and apply it to every Tier 1 and Tier 2 page | Dev | L | `07` §A | 10 sample pages pass the checks in `14` |
| H6 | **Paste the new titles, metas and H1s for all 241 country pages** (WP All Import + Yoast add-on, or the Yoast bulk editor). Change the 13 slugs, then switch on their 301s | Dev | M | `data/country-pages-rewrite.csv` | 0 country pages without a meta description |
| H7 | **Blog:** paste the new titles, metas and H1s for all posts. Do the 5 merges, then switch on their 301s. Change the 2 year-slugs. | Content + Dev | M | `08` + `data/blog-posts-rewrite.csv` | All posts match the CSV; merged URLs return 301 |
| H8 | **Core pages:** new titles, metas, H1s and copy for the homepage, /pricing/, /why-do-i-need-an-idp/, /countries/, /guides/, /blog/, /travel-guides/, /idp-faqs/, /about-us/, /contact-us/, legal pages and the sample page | Content + Dev | L | `04` | All match the doc |
| H9 | **Internal linking:** /countries/ A–Z shortcode, new header menu, new footer, contextual links, breadcrumbs (Yoast + filter) | Dev | M | `11` | `view-source:/countries/` contains links to every Tier 1 and Tier 2 page |
| H10 | **Schema:** Organisation filter, delete the custom Service and Breadcrumb scripts, Product graph on /pricing/, real authors and reviewer | Dev | M | `09` | Rich Results Test is valid; no `Service`; one BreadcrumbList |
| H11 | **Speed (Phase 1 of speed):** LCP image not lazy and preloaded, WebP on, Elementor performance features on, GTM marketing tags on "Window Loaded", Site Kit GA4 duplication off, cache-breaking cookies fixed, single pricing block, viewport fix | Dev | L | `10` §1–6 | Homepage mobile PSI ≥ 60, LCP < 4 s (stretch: ≥ 70 and < 2.5 s) |
| H12 | **Request indexing** for the priority list | Dev | S | `02` §F | All 10 URLs requested |

---

## PHASE 3: MEDIUM / LOW (grow)

| ID | Task | Who | Effort | File | Done when |
|---|---|---|---|---|---|
| M1 | **Publish the Indian city posts:** Mumbai, Bangalore, Chennai, Pune. Each must have genuinely local RTO details. | Content | L | `05` | 4 live + linked from the hub |
| M2 | **Publish** "Can I drive in the UK with an Indian licence?" and "Indian driving licence valid countries" | Content | M | `05` | Live + linked |
| M3 | **Publish the UK posts:** PayPoint guide and 1949 vs 1968 | Content | M | `08` §D | Live + linked from the UK hub |
| M4 | **Publish /is-idpa-legit/** | Content | S | `04` §10 | Live + in the footer |
| M5 | **Tier 1 country rewrites,** 56 pages in CSV order (Japan and others first) | Content | L | `07` §B | Each has 1,200+ unique words and sources |
| M6 | **Tier 2 country pages:** add 120–200 unique words each | Content | L | `07` §C | Done for all 162 |
| M7 | **Images:** alt text (homepage first), WebP generation, dimensions, file-name rules | Dev + Content | M | `10` §2 | 0 empty alts on non-decorative images |
| M8 | **Security headers + SG Security settings** | Dev | S | `10` §8 | securityheaders.com grade A or B |
| M9 | **llms.txt replacement,** AI crawler access check, Bing Webmaster Tools, IndexNow | Dev | S | `12`, `02` §F | `/llms.txt` is the new file; Bing sitemap submitted |
| M10 | **E-E-A-T:** company details, team, editorial policy, author pages, change the author slug, "Reviewed by" | Owner + Content + Dev | M | `01` §7 | Live |
| L1 | **Currency:** INR and GBP display with a cache-compatible currency mode | Dev | M | `04` §2, `10` §3 | Indian visitors see ₹, UK visitors see £, and the homepage is still served from cache |
| L2 | **More India posts:** Thailand, Europe, Australia, USA with an Indian licence | Content | L | `08` §D | Live |
| L3 | **Off-page:** Trustpilot invitations, PR pitch, YouTube explainers, student/travel partners, Reddit/Quora answers | Owner + Marketing | Ongoing | `13` | Monthly report of new referring domains |
| L4 | **Measurement:** rank tracking (keyword list), monthly GSC routine, monthly AI-citation check | Owner / SEO | Ongoing | `14`, `12` §6 | Dashboard in place |
| L5 | **Re-introduce languages** (optional) only when they are fully human-translated, metadata included, and only for markets with demand | Owner + Dev | L | `02` §A | Checked hreflang with x-default |

---

## Never do these

- Never write that IDPA's document is UN-approved, official, government-issued, legally valid for driving, or accepted everywhere.
- Never publish testimonials or reviews that are not real and verifiable.
- Never put a year in a URL slug.
- Never lazy-load the first (hero) image on a page.
- Never add a new page without at least 3 internal links pointing to it.
- Never buy links or reviews.
