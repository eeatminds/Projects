# e-idpa.com: SEO Action Plan (work from top to bottom)

## The three files to send

This plan is split into three files, one for each person. Send them in this order:

| File | Who | What is in it |
|---|---|---|
| `1-OWNER-DECISIONS-AND-DETAILS.md` | The owner | Every decision in this plan (C1, the languages, refunds, prices, waves) and the business details to fill in. **Send this first.** |
| `2-DEVELOPER-GUIDE.md` | The web developer | Every developer step below, with the same IDs, in Part 5, plus all instructions and page content |
| `3-SEO-SPECIALIST-TASKS.md` | The person doing SEO | Fact checks before each page goes live, indexing requests (H12), tracking (L4, W9), reputation and links (L3) |

The table below is the combined view for whoever manages the project.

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
- **The master list of pages** is `implementation/15-site-architecture-and-page-plan.md` and `data/site-page-plan.csv` (one row per URL). Phases 1–3 below are Wave 1 (UK and India). Phase 4 is the worldwide expansion (Waves 2 and 3). Filter the CSV by wave to see every page in a phase.

---

## PHASE 1: CRITICAL (fix trust and the index first)

| ID | Task | Who | Effort | File | Done when |
|---|---|---|---|---|---|
| C1 | **Approve the honest wording** for the product ("IDPA International Driving Document, a translation, not a government IDP") and the removal of the UN, official, #1 and lowest-price claims | Owner | S | `implementation/01` §1–5; owner file A1 and Part B | Written approval |
| C2 | **Replace the 9 sitewide template blocks** (T1–T9) in the Elementor country template, hero, feature list and testimonial slider. Add the short disclaimer under every "Start application" button. | Dev | M | `01` §2 | The check script in `14` reports "BANNED PHRASES: none" on 10 random country pages |
| C3 | **Delete the fake testimonials** ("IDA since 2019", "used the IDP in Australia…") and replace the slider with the Trustpilot TrustBox widget | Dev | S | `01` §2 T6–T7 | No testimonial text in the HTML that is not from Trustpilot |
| C4 | **Search and rewrite the remaining claims in body copy** (SQL search provided). Fix the Algeria/Libya, Surin/Suriname and Bahrain-H1 bugs, the About "0+" counters and the "$69/$49" price tabs | Content + Dev | L | `01` §3 | The SQL search in `01` §3a returns 0 rows |
| C5 | **Fix the FAQ answers** (South Korea/Taiwan/Hong Kong error; "Which countries do not accept"; "Is this government-issued"; "Can I rent a car") on /idp-faqs/ and the homepage | Content | S | `01` §6 | The new answers are live |
| C6 | **Language decision and implementation:** Option A (remove the 15 languages and add the regex 301) or Option B (noindex snippet and settings) | Owner + Dev | M | `02` §A | `curl -sI https://e-idpa.com/fr/pricing/` returns 301 (A), or the page shows `noindex` (B) |
| C7 | **Yoast settings and noindex list:** products, tags, product categories, 3D flipbook archive, date and format archives off; category prefix removed; crawl optimisation on; the utility pages and Tier 3b countries noindexed | Dev | M | `02` §B–C, `15` §4.3 | `sitemap_index.xml` contains only real pages and posts (§D list) |
| C8 | **Replace robots.txt** and resubmit the sitemap in GSC and Bing | Dev | S | `implementation/robots.txt`, `02` §D | GSC → Sitemaps shows "Success" |
| C9 | **Fix the canonicals:** /shop/ (WooCommerce shop page = none), /blog/ and /travel-guides/ archives (category prefix), and remove `/eswatini-permit-2/` | Dev | S | `02` §E | `/blog/` canonical = `https://e-idpa.com/blog/` |
| C10 | **Install the redirects,** except the merges and new-hub redirects, which wait for Phase 2 content (H1, H2, H7), and the 9 rules that start switched off (`03` step 4) | Dev | S | `03` + `htaccess-redirects.txt` | The check loop in `03` shows 301s to the correct targets |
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
| H12 | **Request indexing** for the priority list (the developer sends the list of live pages) | SEO | S | file 3, Part 4 | All 10 URLs requested |

---

## PHASE 3: MEDIUM / LOW (grow)

| ID | Task | Who | Effort | File | Done when |
|---|---|---|---|---|---|
| M1 | **Publish the Indian city posts:** Mumbai, Bangalore, Chennai, Pune. Each must have genuinely local RTO details. | Content | L | `05` | 4 live + linked from the hub |
| M2 | **Publish** "Can I drive in the UK with an Indian license?" and "Indian driving license valid in which countries" (slugs use "license") | Content | M | `05`, `15` §6 | Live + linked |
| M3 | **Publish the UK posts:** PayPoint guide, 1949 vs 1968, "Driving in the USA with a UK licence" and "Do I need an IDP in Europe with a UK licence?" | Content | M | `08` §D, `15` §9.1 and §9.3 | Live + linked from the UK hub |
| M4 | **Publish /is-idpa-legit/** | Content | S | `04` §10 | Live + in the footer |
| M5 | **Tier 1 country rewrites,** 56 pages in CSV order (Japan and others first) | Content | L | `07` §B | Each has 1,200+ unique words and sources |
| M6 | **Tier 2 country pages:** add 120–200 unique words each | Content | L | `07` §C | Done for all 162 |
| M7 | **Images:** alt text (homepage first), WebP generation, dimensions, file-name rules | Dev + Content | M | `10` §2 | 0 empty alts on non-decorative images |
| M8 | **Security headers + SG Security settings** | Dev | S | `10` §8 | securityheaders.com grade A or B |
| M9 | **llms.txt replacement,** AI crawler access check, Bing Webmaster Tools, IndexNow | Dev | S | `12`, `02` §F | `/llms.txt` is the new file; Bing sitemap submitted |
| M10 | **E-E-A-T:** company details, team, editorial policy (`/editorial-policy/`), author pages, change the author slug, "Reviewed by" | Owner + Content + Dev | M | `01` §7, `15` §9.4 | Live |
| L1 | **Currency:** INR and GBP display with a cache-compatible currency mode | Dev | M | `04` §2, `10` §3 | Indian visitors see ₹, UK visitors see £, and the homepage is still served from cache |
| L2 | **More India posts:** Thailand, Europe and USA with an Indian license; expand the Dubai-for-Indians post. (Australia is covered on `/australia-permit/` instead of its own post.) | Content | L | `08` §D, `15` §9.1–9.2 | Live |
| L3 | **Off-page:** Trustpilot invitations, PR pitch, YouTube explainers, student/travel partners, Reddit/Quora answers | Owner + SEO | Ongoing | file 3, Parts 8–9 | Monthly report of new referring domains |
| L4 | **Measurement:** rank tracking (keyword list), monthly GSC routine, monthly AI-citation check | SEO | Ongoing | file 3, Parts 5–7 | Dashboard in place |
| L5 | **Re-introduce languages** (optional) only when they are fully human-translated, metadata included, and only for markets with demand | Owner + Dev | L | `02` §A | Checked hreflang with x-default |

---

## PHASE 4: WORLDWIDE (Waves 2 and 3)

Start this phase when Phase 2 is done and the India and UK hubs are indexed. Do not publish a hub until its facts have been checked on the official issuer's site.

| ID | Task | Who | Effort | File | Done when |
|---|---|---|---|---|---|
| W1 | **Build the source hub template:** ACF field group "Licence country facts" and the 12-part page layout; add the `us_drivers_note` field to country pages | Dev | M | `15` §7 | One hub page shows every field, and the checks in `14` pass |
| W2 | **Publish the pillar** `/how-to-get-an-idp/` from the old "how to apply" travel guide, then switch on that guide's 301 | Content + Dev | M | `15` §9.5 | Live, indexed, in the header menu |
| W3 | **Publish the Wave 2 hubs:** UAE, Malaysia, Pakistan, Singapore, Philippines, Canada, Australia. On each hub's launch day, switch on its move redirect (Canada, Singapore, Philippines) and add it to the menu and footer | Content + Dev | L | `15` §8.1–8.7 | Each hub is indexed and gets impressions from its own country (GSC → Performance → Countries) |
| W4 | **Build the IDP checker** `/idp-checker/` (`[idpa_checker]` shortcode). Move the "do I need an IDP" travel guide into it and switch on that 301 | Dev + Content | L | `15` §9.6 | The form works without JavaScript; result URLs are noindex with a canonical to `/idp-checker/` |
| W5 | **Publish the two information posts:** what an IDP looks like, and IDPs for motorcycles and scooters | Content | M | `15` §9.7 | Live + linked from the pillar |
| W6 | **Finish the remaining Tier 1 destination pages** (33 pages), with the India, UK and US driver notes, and run the Tier 2 pages through the quality gate | Content | L | `07`, `15` §4.4 and §7.3 | Every Tier 1 page has its notes filled; Tier 2 pages are indexed only once their facts are filled |
| W7 | **Publish the Wave 3 hubs:** USA, New Zealand, Ireland, South Africa. Switch on the USA and South Africa move redirects on launch day | Content + Dev | L | `15` §8.8–8.11 | Same as W3 |
| W8 | **Saudi Arabia and Nigeria hubs,** only after the SEO specialist confirms the issuer on an official source | SEO + Content | M | `15` §8.12–8.13 | Issuer confirmed in writing; hubs live |
| W9 | **Rank tracking by country:** track each hub's keywords in its own country | SEO | S | file 3, Part 6.4; `data/keyword-research.tsv` | Tracking set up for every live hub |

---

## Never do these

- Never write that IDPA's document is UN-approved, official, government-issued, legally valid for driving, or accepted everywhere.
- Never publish testimonials or reviews that are not real and verifiable.
- Never put a year in a URL slug.
- Never lazy-load the first (hero) image on a page.
- Never add a new page without at least 3 internal links pointing to it.
- Never end a new non-country page slug with `-permit`: the A–Z list, the breadcrumbs and the country template all match on that ending.
- Never publish a country hub without a source link for every fact.
- Never buy links or reviews.
