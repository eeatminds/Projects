# 15: Site architecture and page plan (UK and India first, then worldwide)

**Priority: HIGH. This is the master list of pages.** It says which pages to remove, which to keep and improve, and which to add, in the order to do them. Where this file differs from an earlier file, this file wins.

**Every page in one spreadsheet:** `../data/site-page-plan.csv` has one row per URL: all 330 English pages, every new page and the translated copies. Columns:

- wave
- action
- page type
- market
- current URL and final URL
- target keyword and monthly searches
- SEO title, meta description and H1 (ready to paste)
- which file has the instructions
- notes

Filter it by **wave**, then by **action**.

---

## 1. How the site will rank: three questions, three kinds of page

People who search about International Driving Permits ask one of three questions. Each question gets its own kind of page, so pages never compete with each other.

| The searcher asks | Example searches | Page that answers it | URL pattern |
|---|---|---|---|
| **"How do I get an IDP where I live?"** | international driving license india · international driving permit uk · international driving license dubai (asked in the UAE) | **Source hub**: one page per country of licence | `/international-driving-permit-{country}/` or `/international-driving-license-{country}/` |
| **"Do I need an IDP to drive in X?"** | international driving permit japan · international driving permit thailand | **Destination page**: the existing country pages | `/{country}-permit/` (unchanged) |
| **"Can I drive in X with my Indian or UK licence?"** | can i drive in usa with uk licence · indian driving license valid in usa | A **section on the destination page**, or a **corridor post** when demand is big enough (rule in section 3) | `/blog/driving-in-{country}-with-{indian/uk}-license(-licence)/` |

On top of these:

- **Pillars** link everything together: What is an IDP, How to get an IDP, Countries A–Z, and the IDP checker.
- **Trust pages** prove who runs the site.
- **The product pages** sell the document.

**The same search can mean two things in two countries.** "international driving license dubai" means:

- in the UAE (5,400 searches a month): "I live in Dubai and need an IDP";
- in India (480 a month): "I'm visiting Dubai".

Google shows each country different results. So we build one page for each meaning and link them to each other:

- the UAE hub, for residents;
- the Dubai-for-Indians post, for visitors.

---

## 2. Which markets, in which order (keyword data)

Search volumes are monthly searches in each country (Semrush). Difficulty is 0–100; lower is easier.

| Wave | Market | Main "get an IDP" search | Searches | Difficulty | Head term in that country | Why this order |
|---|---|---|---|---|---|---|
| **1** | **India** | international driving license india | 6,600 | 24 | "international driving license" 8,100 | Priority market; low difficulty |
| **1** | **UK** | international driving permit uk | 4,400 | 16 | "international driving permit" 22,200 | Priority market; very low difficulty |
| 2 | UAE | international driving license dubai | 5,400 | **19** | "international driving license" 1,900 | Best worldwide ratio: big volume, easy; large Indian and British population |
| 2 | Malaysia | international driving license malaysia | **8,100** | 30 | "international driving permit" 720 | Largest single "get an IDP" search outside the head terms |
| 2 | Pakistan | international driving license pakistan | 4,400 | 34 | "international driving license" 1,300 | Big, few good English guides |
| 2 | Singapore | international driving permit singapore | 1,000 | 28 | "international driving permit" 6,600 + "license" 2,900 | Big head terms |
| 2 | Philippines | international driving permit philippines | 1,900 | 30 | "international driving permit" 480 | Existing post to build on |
| 2 | Canada | international driving permit canada | 1,300 | 30 | "international driving permit" 8,100 | Existing post (550 impressions) to build on |
| 2 | Australia | international driving permit australia | 1,000 | 39 | "international driving permit" 9,900 | Big head term |
| 3 | USA | how to get an international driving permit | 6,600 | 49 | "international driving permit" 60,500 (difficulty 77) | Biggest market but hardest: AAA dominates |
| 3 | New Zealand | international driving permit nz | 480 | 22 | "international driving permit" 1,600 | Small, easy |
| 3 | Ireland | international driving permit ireland | 390 | 35 | "international driving permit" 590 | Small |
| 3 | South Africa | international driving permit south africa | 480 | 24 | "international driving permit" 320 | Existing post to build on |
| 3 | Saudi Arabia | international driving license | 880 | — | — | Issuer must be confirmed first |
| 3 | Nigeria | international driving license | 260 | — | — | Issuer must be confirmed first |

**The biggest searches from Indian and UK drivers going abroad**

| From | Search | Searches |
|---|---|---|
| India | international driving license for usa | 390 |
| India | international driving license for uk | 320 |
| India | indian driving license valid in usa | 210 |
| India | can i drive in thailand with indian license | 210 (seasonal) |
| India | can i drive in usa with indian license | 170 |
| India | can i drive in dubai with indian license | 170 |
| India | international driving license for europe | 90 |
| India | Australia, Canada, NZ, Singapore, Malaysia, Germany | 20–40 each |
| UK | international driving permit japan | 880 |
| UK | international driving permit thailand | 720 |
| UK | international driving permit usa | 480 |
| UK | can i drive in usa with uk licence | 320 (difficulty 25) |
| UK | international driving permit 1968 | 260 |
| UK | how long does an international driving permit last | 210 |
| UK | do i need an IDP for Italy / Spain / France / Greece | 140 / 110 / 90 / 50 |

**Destinations Americans search most** (these lift the destination pages worldwide):

| Search | Searches |
|---|---|
| international driving permit japan | 1,900 |
| international driving permit italy | 1,900 |
| international driving permit spain | 480 |

There is also strong US demand for France, Greece, Thailand, Mexico, Portugal, Germany and Switzerland.

**Rule for every wave:** do not start a wave until the previous wave's pages are live and indexed, and the trust fixes (file 01) and index clean-up (file 02) are finished. New pages added to a site that Google currently distrusts will not rank.

---

## 3. URL and page rules (apply to every page)

1. **One question = one page.** Before creating a page, search the site and `../data/site-page-plan.csv` for a page that already answers the question. If one exists, improve it instead.
2. **When a corridor gets its own post.** A "Can I drive in X with an Indian/UK licence?" question gets a separate post only when:
   - (a) it has **150+ searches a month**, **and**
   - (b) the answer needs **500+ words that only apply to that licence**, such as US state-by-state rules, or the Dubai tourist-versus-resident rules.

   Otherwise the answer is a short section on the destination page, in the ACF fields `india_drivers_note` and `uk_drivers_note` (file 07). This is why the planned Australia-for-Indians post (40 searches) is **dropped**: its content goes into `/australia-permit/` and the "valid countries" post.
3. **Spelling in slugs and titles:**
   - Pages for Indian, UAE, Malaysian, Pakistani, Saudi and Nigerian readers use **"license"**. That is what they type: in India 6,600 searches for "license" against 320 for "licence".
   - UK-only pages use **"licence"** in the slug and the body, and "license" in the title only where the keyword needs it.
   - The four India posts planned with "-licence-" in the slug are renamed to "-license-". Nothing is published yet, so no redirect is needed.
4. **Source hub slugs:**
   - Use `international-driving-permit-{country}` or `international-driving-license-{country}`, whichever the country searches more. The table in section 6 already picks it.
   - Use the short, common country name: `uae`, `usa`, `uk`, `new-zealand`.
5. **Never end a non-country page slug with `-permit`.** Three things find country pages by that ending: the A–Z shortcode, the breadcrumb filter and the ACF location rule (files 07 and 11). So the pillar page is `/how-to-get-an-idp/`, not `/how-to-get-an-international-driving-permit/`.
6. **No years** in slugs, titles or H1s. Show a "Reviewed by {name}" line instead (file 01).
7. **Don't change a working URL** unless the CSV says so. Every change listed has its 301 in `../data/redirects.csv`.
8. **When a page moves into another page:**
   1. Copy the useful text into the new page.
   2. Publish the new page.
   3. Add the 301 **the same day**.
   4. Update internal links (Better Search Replace).
   5. Request indexing in Search Console.

---

## 4. Pages to REMOVE

### 4.1 Delete and redirect (301): 20 pages now, 1 later

Every one of these is already in `../data/redirects.csv` and `htaccess-redirects.txt`. Do them in Wave 1.

| Pages | Redirect to | Why |
|---|---|---|
| 8 country pages for places with no roads or no residents: Antarctica, Bouvet Island, French Southern Territories, Heard Island, British Indian Ocean Territory, Pitcairn, South Georgia, US Minor Outlying Islands | `/countries/` | No road network, no searches, thin pages |
| `/eswatini-permit-2/` | `/eswatini-permit/` | Duplicate |
| 3 UK tag archives (`/tag/uk-international-driver-permit/`, `/tag/international-drivers-permit-uk/`, `/tag/international-driver-permit-uk/`) | `/international-driving-permit-uk/` | Duplicate thin archives that compete with the UK hub |
| `/tag/international-driving-permit/` · `/tag/international-driving-permit-travel-guide/` · `/tag/e-idpa/` | `/why-do-i-need-an-idp/` · `/guides/` · `/` | Thin archives |
| `/shop/` · `/product-category/uncategorized/` | `/pricing/` | Broken or empty WooCommerce archives |
| `/3d-flip-book/` | the sample page | Archive of a single item |
| `/apply-international-driving-license-online/` | `/international-driving-license-india/` | Replaced by the India hub |
| `/author/barry-growthtrip-com/` | `/about-us/` | Exposes a login name; do it **after** posts are re-assigned to real authors |
| **Later:** `/sitemap/` | `/countries/` | Only once `/countries/` has the crawlable A–Z list |

**Merged into a stronger page (Wave 1; already in file 08):**

| Merge this URL | Into this URL |
|---|---|
| `/blog/what-is-idp-license/` | `/why-do-i-need-an-idp/` |
| `/blog/rent-a-car-without-international-driving-permit/` | `/blog/can-i-rent-a-car-without-an-idp-everything-you-need-to-know-before-renting-abroad/` |
| `/blog/do-i-need-an-idp-to-drive-in-usa/` | `/united-states-permit/` |
| `/blog/international-driving-permit-in-the-philippines-what-visitors-and-residents-need/` | `/philippines-permit/` |
| `/blog/international-driving-permit-uae-complete-travel-guide/` | `/united-arab-emirates-permit/` |
| UK travel guide | `/international-driving-permit-uk/` |

**Moved into new hubs (NEW in this plan).** Do each move on the day its hub goes live:

| Old URL | New URL | Wave |
|---|---|---|
| `/blog/how-to-get-an-idp-in-canada/` | `/international-driving-permit-canada/` | 2 |
| `/blog/international-driving-license-singapore/` | `/international-driving-permit-singapore/` (visitor content goes to `/singapore-permit/`) | 2 |
| `/blog/how-to-get-an-idp-in-the-philippines/` | `/international-driving-permit-philippines/` | 2 |
| `/travel-guides/how-to-apply-for-an-international-driving-permit-complete-guide/` | `/how-to-get-an-idp/` | 2 |
| `/travel-guides/international-driving-permit-complete-guide-for-driving-abroad/` | `/idp-checker/` | 2 (retitle it in Wave 1 so it holds "do i need an international driving permit" until the checker is live) |
| `/blog/how-to-get-idp-in-usa/` | `/international-driving-permit-usa/` | 3 (keep the post live and retitled until then) |
| `/blog/idp-in-south-africa/` | `/international-driving-permit-south-africa/` | 3 (same) |

### 4.2 The machine-translated copies: about 4,966 URLs

The 15 TranslatePress languages create about 15 half-translated copies of every page. This is the biggest single cause of the index problem.

- **Recommended: Option A.** Remove the languages and 301 each copy to its English page.
- **Option B:** keep the languages and noindex them.

Both are in file 02, section A. This is an **[OWNER]** decision.

**Worldwide ranking does not need these copies.** The markets in section 2 all search in English. Add a language again only when it is fully and professionally translated, and only where there is demand, for example Spanish or Arabic. When you do, add hreflang for that language only.

### 4.3 Keep live but take out of Google (noindex): 29 pages

Set **Yoast → Advanced → "Allow search engines to show this page?" = No** on each. Full list in the CSV (filter: action = NOINDEX):

- **15 tiny-territory country pages** (Tier 3b in file 07), for example Christmas Island, Niue, Tokelau.
- **Account and checkout pages:**
  - `/agent-login/` · `/agent-dashboard/` · `/manage-profile/` · `/show-details/`
  - `/download-digital-idp/` · `/ts-shipment-tracking/` · `/track-order/` · `/checkouts/`
  - `/cart/`, `/checkout/` and `/my-account/` are already noindexed.
- **Thin pages:** `/idp/` · `/lets-keep-in-touch/` · `/product/faster-digital-idp-processing/` (the urgent-processing add-on: it belongs in the cart, not in search results).

### 4.4 Quality gate for the 162 Tier 2 country pages

The Tier 2 pages get the new template (file 07). Each one stays **noindex until its ACF facts are filled in**:

- convention
- whether an IDP is required
- side of the road
- an official source link
- a reviewer

A template page with empty facts is a thin page, and 162 thin pages hold the whole site back. Switch each page to "index" as soon as its facts are in. Work in the order of the CSV.

---

## 5. Pages to KEEP and IMPROVE

| Group | Count | What changes | Instructions |
|---|---|---|---|
| Homepage, pricing, What is an IDP, countries, guides and the two blog category archives, FAQ, about, contact, verification, sample, legal pages, author archive | 18 | New copy, trust fixes, one H1. **Homepage change in this plan:** the first screen offers two routes: "Get an IDP where you live" (links to the source hubs) and "Check the rules where you're going" (links to the checker and the countries list) | 04, 01 |
| Destination pages, Tier 1 (unique rewrite) | 56 | Wave 1: the 20 destinations Indian and UK travellers visit most, plus `/united-kingdom-permit/`, `/india-permit/` and St Vincent (a quick win). Wave 2: the other 33. **Add a `us_drivers_note` field** (section 7.3) to every Tier 1 page | 07, CSV |
| Destination pages, Tier 2 (template + facts) | 162 | Template, ACF facts, quality gate (4.4) | 07, CSV |
| Blog posts and travel guides | 30 kept | Retitle, rewrite or expand (file 08) | 08, CSV |
| `/blog/how-long-does-an-idp-last/` | 1 | **Also target the UK searches** "how long does an international driving permit last" (210) and "renew international driving permit" (50), on top of the India term "international driving license validity" (390) | 08 |
| `/blog/international-driving-license-dubai-for-indians/` | 1 | Expand (section 9.2). Target "can i drive in dubai with indian license" (170) as well | 15 |

---

## 6. Pages to ADD (34 new pages and 1 existing post to expand, in order)

Titles, meta descriptions and H1s for every row are in `../data/site-page-plan.csv`, ready to paste.

| Wave | # | New page (URL) | Type | Market | Target keyword | Monthly searches | Brief |
|---|---|---|---|---|---|---|---|
| 1 | 1 | `/international-driving-license-india/` | Source hub | India | international driving license india | 6,600 (IN) + 9 related terms | 05-india-hub-page.md |
| 1 | 2 | `/international-driving-permit-uk/` | Source hub | UK | international driving permit uk | 4,400 (UK) + 8 related terms | 06-uk-hub-page.md |
| 1 | 3 | `/is-idpa-legit/` | Trust page | Brand | is e-idpa legit | brand | 04-core-pages-copy.md (section 10) |
| 1 | 4 | `/editorial-policy/` | Trust page | All | (trust signal, not a search target) | - | 15 (section 9.4) |
| 1 | 5 | `/blog/can-i-drive-in-uk-with-indian-license/` | Corridor post | India + UK | can i drive in uk with indian license + international driving license for uk | 140 (IN) + 140 (UK) + 320 (IN) | 05-india-hub-page.md |
| 1 | 6 | `/blog/driving-in-usa-with-indian-license/` | Corridor post | India | international driving license for usa + indian driving license valid in usa + can i drive in usa with indian license | 390 + 210 + 170 (IN) | 15 (section 9.1) |
| 1 | 7 | `/blog/international-driving-license-dubai-for-indians/` | Corridor post (existing) | India | international driving license dubai + can i drive in dubai with indian license | 480 + 170 (IN) | 08 + 15 (section 9.2) |
| 1 | 8 | `/blog/international-driving-permit-paypoint/` | Info post | UK | international driving permit paypoint + post office + near me | 880 + 480 + 590 (UK) | 08 (brief E1) |
| 1 | 9 | `/blog/international-driving-permit-1949-vs-1968/` | Info post | UK + global | international driving permit 1949 + 1968 | 1,000 + 260 (UK) | 08 (brief E2) |
| 1 | 10 | `/blog/do-i-need-an-idp-in-europe-uk-licence/` | Corridor post | UK | do i need an international driving permit for italy / spain / france / greece / europe | 140 + 110 + 90 + 50 + 20 (UK) | 15 (section 9.3) |
| 1 | 11 | `/blog/driving-in-usa-with-uk-licence/` | Corridor post | UK | can i drive in usa with uk licence | 320 (UK), difficulty 25 | 15 (section 9.1) |
| 1 | 12 | `/blog/international-driving-license-mumbai/` | India city post | India | international driving license mumbai | 590 (IN) | 05-india-hub-page.md (city template) |
| 1 | 13 | `/blog/international-driving-license-bangalore/` | India city post | India | international driving license bangalore | 590 (IN) | 05-india-hub-page.md (city template) |
| 1 | 14 | `/blog/indian-driving-license-valid-countries/` | Corridor post | India | indian driving license valid in which countries | 260 (IN) + small country terms (20-40 each) | 05-india-hub-page.md |
| 1 | 15 | `/blog/driving-in-thailand-with-indian-license/` | Corridor post | India | can i drive in thailand with indian license | 210 (IN), seasonal | 08 (new content list) |
| 1 | 16 | `/blog/international-driving-license-chennai/` | India city post | India | international driving license chennai | 260 (IN) | 05-india-hub-page.md (city template) |
| 1 | 17 | `/blog/international-driving-license-pune/` | India city post | India | international driving license pune | 140 (IN) | 05-india-hub-page.md (city template) |
| 1 | 18 | `/blog/driving-in-europe-with-indian-license/` | Corridor post | India | international driving license for europe + indian driving license valid in europe | 90 + 30 (IN) | 08 (new content list) |
| 2 | 19 | `/how-to-get-an-idp/` | Pillar | Global | how to get an international driving permit + where to get international driving permit | 6,600 (US) + 4,400 (US) + every country hub | 15 (section 9.5) |
| 2 | 20 | `/idp-checker/` | Tool | Global | do i need an international driving permit | 720 (UK) + global long tail; link magnet | 15 (section 9.6) |
| 2 | 21 | `/international-driving-license-uae/` | Source hub | UAE | international driving license dubai | 5,400 (AE), difficulty 19 + 1,900 head term | 15 (section 8) |
| 2 | 22 | `/international-driving-license-malaysia/` | Source hub | Malaysia | international driving license malaysia | 8,100 (MY), difficulty 30 | 15 (section 8) |
| 2 | 23 | `/international-driving-license-pakistan/` | Source hub | Pakistan | international driving license pakistan | 4,400 (PK), difficulty 34 + 1,300 head term | 15 (section 8) |
| 2 | 24 | `/international-driving-permit-singapore/` | Source hub | Singapore | international driving permit singapore | 1,000 (SG) + 6,600 and 2,900 head terms | 15 (section 8) |
| 2 | 25 | `/international-driving-permit-philippines/` | Source hub | Philippines | international driving permit philippines | 1,900 (PH), difficulty 30 | 15 (section 8) |
| 2 | 26 | `/international-driving-permit-canada/` | Source hub | Canada | international driving permit canada | 1,300 (CA), difficulty 30 + 8,100 head term | 15 (section 8) |
| 2 | 27 | `/international-driving-permit-australia/` | Source hub | Australia | international driving permit australia | 1,000 (AU) + 9,900 head term | 15 (section 8) |
| 2 | 28 | `/blog/what-does-an-international-driving-permit-look-like/` | Info post | Global | what does an international driving permit look like + international driving permit sample | not measured (appears in US suggestions) | 15 (section 9.7) |
| 2 | 29 | `/blog/international-driving-permit-motorcycle-scooter/` | Info post | India + UK | international driving permit motorcycle | not measured (appears in US suggestions) | 15 (section 9.7) |
| 3 | 30 | `/international-driving-permit-usa/` | Source hub | USA | how to get an international driving permit (US) + international driving permit | 6,600 + 60,500 (US), difficulty 49 / 77 | 15 (section 8) |
| 3 | 31 | `/international-driving-permit-new-zealand/` | Source hub | New Zealand | international driving permit nz | 480 (NZ) + 1,600 head term | 15 (section 8) |
| 3 | 32 | `/international-driving-permit-ireland/` | Source hub | Ireland | international driving permit ireland | 390 (IE) + 590 head term | 15 (section 8) |
| 3 | 33 | `/international-driving-permit-south-africa/` | Source hub | South Africa | international driving permit south africa | 480 (ZA) + 320 head term | 15 (section 8) |
| 3 | 34 | `/international-driving-license-saudi-arabia/` | Source hub | Saudi Arabia | international driving license (SA) | 880 (SA) | 15 (section 8) |
| 3 | 35 | `/international-driving-license-nigeria/` | Source hub | Nigeria | international driving license (NG) | 260 + 170 (NG) | 15 (section 8) |

**Removed from the earlier plan:**

- `/blog/driving-in-australia-with-indian-licence/`: 40 searches a month. Covered in `/australia-permit/` and the "valid countries" post.

**Slugs changed in the earlier plan** (to "license"; nothing is published yet):

| Old planned slug | New slug |
|---|---|
| `/blog/indian-driving-licence-valid-countries/` | `/blog/indian-driving-license-valid-countries/` |
| `/blog/driving-in-thailand-with-indian-licence/` | `/blog/driving-in-thailand-with-indian-license/` |
| `/blog/driving-in-europe-with-indian-licence/` | `/blog/driving-in-europe-with-indian-license/` |
| `/blog/driving-in-usa-with-indian-licence/` | `/blog/driving-in-usa-with-indian-license/` |

---

## 7. The source hub template (build once, use for every country)

Build it like the country template in file 07:

- one **Elementor Theme Builder** single-page template;
- an **ACF field group** for the facts.

Every hub then has the same structure and only the facts change. The India and UK hubs (files 05 and 06) already follow this shape.

### 7.1 ACF field group "Licence country facts"

**Location rule:** Page template is equal to "Source hub". Create the template in Elementor first, so the rule can select it.

| Field (key) | Type | Example (Canada) |
|---|---|---|
| `licence_country` | Text | Canada |
| `issuer_name` | Text | Canadian Automobile Association (CAA) |
| `issuer_url` | URL | https://www.caa.ca/services/travel/international-driving-permit/ |
| `issuer_is_only_one` | True/False | Yes |
| `idp_types_issued` | Select: 1926 / 1949 / 1968 / 1949 and 1968 | 1949 and 1968 (check with the issuer) |
| `fee` | Text | $33 including tax (most clubs) |
| `how_to_apply` | Checkbox: Online / In person / By post | Online · In person · By post |
| `processing_time` | Text | Same day in store; by post longer |
| `validity` | Text | 1 year |
| `eligibility` | Text area | 18+, valid full Canadian licence |
| `documents` | Text area | Licence (both sides), 2 passport photos, application form |
| `official_sources` | Text area (one URL per line) | caa.ca, caaquebec.com |
| `reviewed_by` | Text | Name of the reviewer |

### 7.2 Page layout (top to bottom)

1. **Breadcrumb:** Home › Get an IDP › {Country} (snippet in section 10).
2. **H1** from the CSV.
3. **Answer box** of 40–60 words, built from the fields. Example: "In Canada, only CAA issues International Driving Permits. It costs $33 including tax at most clubs, lasts one year, and you can apply online, in a CAA store or by post. You need a valid full Canadian licence and two passport photos."
4. **Key facts table:** issuer, cost, validity, how to apply, processing time, IDP types.
5. **H2 "How to apply, step by step":** numbered steps, one per channel (online, in person, by post).
6. **H2 "Documents you need".**
7. **H2 "Which countries need an IDP from {country} drivers":** links to 8–12 destination pages that people from that country visit most, plus `/idp-checker/`.
8. **H2 "1949 or 1968: which permit do you need?":** short; links to the 1949-vs-1968 post.
9. **H2 "Driving in {country} as a visitor?":** 2–3 lines and a link to the destination page (for example `/canada-permit/`).
10. **Honest product box** (wording in file 01, section 4). Show the order button **only** where the translation genuinely helps. On the Malaysia, USA and Canada hubs, put the box after the official steps, never above them.
11. **FAQ:** 5–6 real questions from People Also Ask.
12. **Sources:** official links only, plus the "Reviewed by" line and a link to `/editorial-policy/`.

**Length:** 1,200–1,800 words. Unique facts only: never copy a paragraph from one hub to another.

**Schema:** keep the Yoast WebPage and BreadcrumbList. FAQ markup is optional (file 09: Google shows FAQ rich results only for government and health sites). Do not add Product schema to hubs.

### 7.3 New ACF field for destination pages

Add **`us_drivers_note`** (text area) to the "Country driving facts" group from file 07. Show it next to the UK and India notes as "Driving here on a US licence". American searches for "international driving permit japan" (1,900) and "international driving permit italy" (1,900) are the largest destination searches. A short, accurate US note, for example "US drivers: get the 1949 IDP from AAA or AATA", makes these pages relevant worldwide.

---

## 8. Source hub briefs: verified facts

The facts below were checked against the sources linked. **Fees change:** check each one on the official site on the day you publish, and keep the "Reviewed by" line current.

### 8.1 UAE: `/international-driving-license-uae/` (Wave 2)

| Field | Value |
|---|---|
| SEO title | `International Driving License Dubai & UAE: How to Apply` |
| Meta description | `How UAE residents get an International Driving License: RTA (AED 197), Emirates Post or ATCUAE, the documents you need, validity, and where it is required.` |
| H1 | `International Driving License in Dubai and the UAE: How to Get One` |
| Target searches | international driving license dubai: 5,400 (AE), difficulty 19 + 1,900 head term |

**Keywords for H2s:**

- international driving license dubai (5,400)
- international driving license (1,900)
- RTA international driving license
- Emirates Post international driving license
- international driving license Abu Dhabi

**Verified facts**

| Fact | Source |
|---|---|
| Dubai RTA issues an International Driving Licence to holders of a **Dubai-issued** licence. Fee AED 197. | [rta.ae service page](https://www.rta.ae/wps/portal/rta/ae/home/rta-services/service-details?serviceId=123) |
| Emirates Post issues IDPs: **AED 178.50** at branches and service centres, **AED 199.50** online. | [emiratespost.ae](https://www.emiratespost.ae/all-services/international-driving-permit) |
| The Automobile & Touring Club for UAE (ATCUAE) issues them too. Documents: Emirates ID, a copy of a valid UAE driving licence, two passport photos. | [atcuae.ae](https://atcuae.ae/idl-international-driving-license/) |
| Visitors on a visit visa can drive in Dubai with an IDP issued **outside** the UAE plus their home licence. | RTA FAQ on the same service page |

**Confirm before publishing:**

- validity;
- delivery times;
- which channel holders of an Abu Dhabi or Sharjah licence should use.

**Page specifics:**

- A comparison table of the three channels: who can use it, fee, online or not, delivery.
- Two prominent links:
  - "Visiting Dubai from India? Read /blog/international-driving-license-dubai-for-indians/".
  - "Visiting the UAE? Read /united-arab-emirates-permit/".

### 8.2 Malaysia: `/international-driving-license-malaysia/` (Wave 2)

| Field | Value |
|---|---|
| SEO title | `International Driving License Malaysia: JPJ Fee & Steps` |
| Meta description | `How to get an International Driving Permit in Malaysia from JPJ: the RM150 fee, documents, one-year validity, and how to avoid fake IDP sellers.` |
| H1 | `International Driving License in Malaysia: How to Apply at JPJ` |
| Target searches | international driving license malaysia: 8,100 (MY), difficulty 30 |

**Keywords:**

- international driving license malaysia (8,100)
- international driving permit (720)
- JPJ international driving permit
- Permit Memandu Antarabangsa: use this Malay name once in the text and once in an image alt text

**Verified facts**

| Fact | Source |
|---|---|
| JPJ (Road Transport Department) issues the IDP, called *Permit Memandu Antarabangsa*. It is valid for **one year only**. JPJ lists the documents, including identity card and driving licence. | [jpj.gov.my](https://www.jpj.gov.my/pusat-media-3/informasi-perkhidmatan-jpj/pemandu/permohonan-permit-memandu-antarabangsa/) |
| Fee: **RM150** for one year (reported by TNG Digital, citing JPJ; confirm on jpj.gov.my). | [tngdigital.com.my](https://www.tngdigital.com.my/blog/international-driving-license-malaysia/) |
| JPJ has acted against people selling "IDPs" to foreigners for up to RM500 with a claimed five-year validity. | News report linked in the research (Malaysia Gazette) |

**Honesty rule for this page.** Because of that warning, this page must say clearly that:

- the official Malaysian IDP comes only from JPJ;
- it lasts one year;
- IDPA's multi-year document is a translation, **not** a JPJ permit.

Do not show the order button above the official steps.

**Confirm before publishing:** whether JPJ offers online applications (MyJPJ or MyEG), and the processing time.

### 8.3 Pakistan: `/international-driving-license-pakistan/` (Wave 2)

| Field | Value |
|---|---|
| SEO title | `International Driving License Pakistan: How to Apply` |
| Meta description | `How to get an International Driving License in Pakistan: where to apply in Islamabad, Punjab, Sindh and KP, documents, fees and processing time.` |
| H1 | `International Driving License in Pakistan: How to Apply by Province` |
| Target searches | international driving license pakistan: 4,400 (PK), difficulty 34 + 1,300 head term |

**Keywords:**

- international driving license pakistan (4,400)
- international driving license (1,300)
- city terms (Lahore, Karachi, Islamabad, Rawalpindi) as H3s under each province

**Verified facts**

| Fact | Source |
|---|---|
| IDPs are issued **by province or territory**, not by one national office. | Islamabad and Punjab government pages below |
| **Islamabad:** ICT Administration. Apply and verify through the Pak App ("International Driving Permit" tab). | [ictadministration.gov.pk](https://ictadministration.gov.pk/international-driving-permit/) |
| **Punjab, Police Khidmat Markaz:** processing fee **Rs 350**, about 3 working days after application, original CNIC needed. | [pkm.punjab.gov.pk](https://pkm.punjab.gov.pk/public/app/our_services?id=e) |
| **Punjab, e-Khidmat Markaz:** fee paid through HBL, delivery in **15 working days**. | [ekhidmat.punjab.gov.pk](https://ekhidmat.punjab.gov.pk/services/e-khidmat-marakaz/international-driving-license) |

**Confirm before publishing:**

- the permit fee itself in each province (third-party sites report about Rs 1,830 for one year in Punjab);
- the offices and fees in Sindh (Karachi), Khyber Pakhtunkhwa and Balochistan;
- validity options.

**Page specifics:** one H2 per province, each with its own steps and an official link. This is what makes the page better than the current results.

### 8.4 Singapore: `/international-driving-permit-singapore/` (Wave 2)

| Field | Value |
|---|---|
| SEO title | `International Driving Permit Singapore: AAS Fee & Steps` |
| Meta description | `How to get an International Driving Permit in Singapore from the Automobile Association (AAS): S$20 walk-in, the online option, documents and validity.` |
| H1 | `International Driving Permit in Singapore: How to Get One` |
| Target searches | international driving permit singapore: 1,000 (SG) + 6,600 and 2,900 head terms |

**Keywords:**

- international driving permit singapore (1,000)
- international driving permit (6,600)
- international driving license (2,900)
- AA Singapore IDP
- IDP Singapore online

**Verified facts**

| Fact | Source |
|---|---|
| The Automobile Association of Singapore (AAS) issues IDPs for **S$20**. | [aas.com.sg](https://aas.com.sg/idp-carnet/) |
| Walk-in is same day. Online with courier is reported at about S$27 (S$20 + S$7). | [budgetdirect.com.sg](https://www.budgetdirect.com.sg/car-insurance/articles/international-driving-permit-easy-answers-to-tough-questions) (confirm on aas.com.sg) |

**Confirm before publishing:**

- validity;
- the documents (licence, photo, NRIC or passport);
- whether foreigners holding a Singapore licence can apply.

**Move:** `/blog/international-driving-license-singapore/` (645 impressions). Resident content goes here and visitor content goes to `/singapore-permit/`. Then add the 301.

### 8.5 Philippines: `/international-driving-permit-philippines/` (Wave 2)

| Field | Value |
|---|---|
| SEO title | `International Driving Permit Philippines: AAP Guide` |
| Meta description | `How to get an International Driving Permit in the Philippines from AAP: requirements, 2x2 photos, membership and fees, walk-in or online, and validity.` |
| H1 | `International Driving Permit in the Philippines: How to Apply` |
| Target searches | international driving permit philippines: 1,900 (PH), difficulty 30 |

**Keywords:**

- international driving permit philippines (1,900)
- international driving permit (480)
- international driving license (320)
- AAP international driving permit
- LTO international driving permit

**Verified facts**

| Fact | Source |
|---|---|
| The Automobile Association Philippines (AAP) issues IDPs. A new application needs the original and a photocopy of a Philippine driver's licence (valid for at least one year), and two 2x2 coloured ID photos. | [aap.org.ph](https://www.aap.org.ph/services/international-driving-permit) |
| Reported first-time cost about **₱4,180**, including the required one-year AAP membership. | [motorist.ph](https://www.motorist.ph/article/6360/how-to-get-an-international-driving-permit-in-the-philippines) (confirm on aap.org.ph) |

**Confirm before publishing:**

- whether the LTO also issues IDPs (some guides mention a government processing fee): check lto.gov.ph;
- validity;
- the online option.

**Move:** `/blog/how-to-get-an-idp-in-the-philippines/` into this hub (301). Visitors go to `/philippines-permit/`.

### 8.6 Canada: `/international-driving-permit-canada/` (Wave 2)

| Field | Value |
|---|---|
| SEO title | `International Driving Permit Canada: CAA Cost & Steps` |
| Meta description | `How to get an International Driving Permit in Canada: CAA is the only authorised issuer. The cost ($33 with tax at most clubs), online, in store or by mail.` |
| H1 | `International Driving Permit in Canada: How to Get One from CAA` |
| Target searches | international driving permit canada: 1,300 (CA), difficulty 30 + 8,100 head term |

**Keywords:**

- international driving permit canada (1,300)
- international driving permit (8,100)
- international driving license (1,600)
- CAA international driving permit
- IDP Canada online

**Verified facts**

| Fact | Source |
|---|---|
| **CAA is the only authorised issuer** of IDPs in Canada. You can apply online (idpwithcaa.com, in some regions), in a CAA store or by mail. | [caa.ca](https://www.caa.ca/services/travel/international-driving-permit/) |
| Cost **$33 including tax** at CAA-Quebec, CAA South Central Ontario and CAA Atlantic. Online applications add a photo fee. | [caaquebec.com](https://www.caaquebec.com/en/travel/international-driving-permit) · [caasco.com](https://www.caasco.com/travel/travel-information/international-driving-permit) · [atlantic.caa.ca](https://atlantic.caa.ca/travel/international-driving-permit) |

**Confirm before publishing:**

- the requirements (age, licence, photos);
- validity;
- the fee in BC, Alberta and Saskatchewan.

**Page specifics:** many Canadian searchers are newcomers. Add an H2: "New to Canada? Driving on your foreign licence", linking to `/canada-permit/` and to the India hub.

**Move:** `/blog/how-to-get-an-idp-in-canada/` (550 impressions) into this hub (301).

### 8.7 Australia: `/international-driving-permit-australia/` (Wave 2)

| Field | Value |
|---|---|
| SEO title | `International Driving Permit Australia: Cost & How to Apply` |
| Meta description | `How Australians get an International Driving Permit: the AAA and your state motoring club (NRMA, RACV, RACQ, RAA, RAC), A$55 plus postage, online or in person.` |
| H1 | `International Driving Permit in Australia: How to Apply` |
| Target searches | international driving permit australia: 1,000 (AU) + 9,900 head term |

**Keywords:**

- international driving permit australia (1,000)
- international driving permit (9,900)
- international driving license (1,300)
- NRMA / RACV international driving permit
- IDP online Australia

**Verified facts**

| Fact | Source |
|---|---|
| The Australian Automobile Association (AAA) is the authorised issuer. IDPs are sold through the state and territory motoring clubs. | [aaa.asn.au](https://www.aaa.asn.au/international-motoring/international-driving-permits/) |
| Cost **A$55 plus postage**: within Australia, express post A$11.75 or registered post A$18.00. | aaa.asn.au |
| RACV A$55 · RAC (WA) A$55 in branch · NRMA online from A$64.40. | [racv.com.au](https://www.racv.com.au/travel-experiences/holiday-transport/international-driving-permit.html) · [rac.com.au](https://rac.com.au/travel-touring/international-driving-permit) · [mynrma.com.au](https://www.mynrma.com.au/travel/international-driving-permits) |

**Confirm before publishing:**

- the RACQ, RAA, RACT and AANT channels;
- the documents;
- validity.

**Page specifics:** a table of the clubs by state, with a link to each.

### 8.8 USA: `/international-driving-permit-usa/` (Wave 3)

| Field | Value |
|---|---|
| SEO title | `International Driving Permit USA: AAA & AATA Explained` |
| Meta description | `Only AAA and AATA may issue International Driving Permits in the US. The cost ($20 plus photos), how to apply online, in a branch or by mail, and validity.` |
| H1 | `How to Get an International Driving Permit in the USA` |
| Target searches | how to get an international driving permit (US) + international driving permit: 6,600 + 60,500 (US), difficulty 49 / 77 |

**Keywords:**

- how to get an international driving permit (6,600, difficulty 49)
- where to get an international driving permit (4,400)
- international driving permit (60,500, difficulty 77): long term only

**Who owns these US searches:** until this hub is live, the pillar `/how-to-get-an-idp/` targets them. When this hub goes live, it takes over the US searches: change the pillar's first table row for the USA to a link here with the anchor "how to get an International Driving Permit in the USA", and do not add more US-specific text to the pillar. The aim: US searchers land on the US page, and searchers everywhere else land on the pillar.

**Verified facts**

| Fact | Source |
|---|---|
| The US government says to get an IDP from **AAA or AATA**. | [travel.state.gov](https://travel.state.gov/en/international-travel/planning/guidance/driving-transportation.html) · [usa.gov](https://www.usa.gov/international-drivers-license) |
| AAA: **$20** permit fee, two original passport photos signed on the back, a copy of both sides of the licence, and the application form. Online applications have extra photo fees. | [aaa.com](https://www.aaa.com/vacation/idpf.html) |
| AATA: apply online with a passport photo and a US licence. An IDP is valid for **one year and cannot be renewed**. | usa.gov |

**Page specifics:** be direct that the official IDP comes only from AAA or AATA. This is the most competitive market, so this page wins only by being the clearest. Link the 10 destination pages Americans search most: Japan, Italy, Spain, France, Greece, Thailand, Mexico, Portugal, Germany, Switzerland.

**Move:** `/blog/how-to-get-idp-in-usa/` into this hub (301) when the hub goes live.

### 8.9 New Zealand: `/international-driving-permit-new-zealand/` (Wave 3)

| Field | Value |
|---|---|
| SEO title | `International Driving Permit NZ: AA Cost & How to Apply` |
| Meta description | `How New Zealanders get an International Driving Permit from the AA: $49.50 online plus delivery or $39.50 in person, what to bring, and validity.` |
| H1 | `International Driving Permit in New Zealand: How to Apply` |
| Target searches | international driving permit nz: 480 (NZ) + 1,600 head term |

| Fact | Source |
|---|---|
| The AA is the **only** place to apply for an IDP for a New Zealand licence. | [nzta.govt.nz](https://www.nzta.govt.nz/driving-skills/safe-driving-habits/kiwis-overseas) |
| **$49.50** online plus delivery; **$39.50** in person at an AA Driver Licensing outlet. | [aa.co.nz](https://www.aa.co.nz/drivers/driver-licences/driving-permits-for-driving-overseas/) · [cab.org.nz](https://www.cab.org.nz/article/KB00001608) |

### 8.10 Ireland: `/international-driving-permit-ireland/` (Wave 3)

| Field | Value |
|---|---|
| SEO title | `International Driving Permit Ireland: NDLS Fee & Booking` |
| Meta description | `How to get an International Driving Permit in Ireland: book by phone with the NDLS, pay €15 by card, what to bring, and how long the permit lasts.` |
| H1 | `International Driving Permit in Ireland: How to Get One` |
| Target searches | international driving permit ireland: 390 (IE) + 590 head term |

| Fact | Source |
|---|---|
| IDPs are issued at **NDLS** centres. Book by phone on 0818 919 090. **€15**, card only. Valid for one year. | [ndls.ie](https://www.ndls.ie/licensed-driver/international-driver-permit.html) · [citizensinformation.ie](https://www.citizensinformation.ie/en/travel-and-recreation/motoring/driver-licensing/international-driving-permit/) |

**Note:** older AA Ireland application forms are still online. Make sure the page describes the NDLS process.

### 8.11 South Africa: `/international-driving-permit-south-africa/` (Wave 3)

| Field | Value |
|---|---|
| SEO title | `International Driving Permit South Africa: AA Guide` |
| Meta description | `How South Africans get an International Driving Permit from the AA: 1949 vs 1968 permits, one or three years of validity, documents and where to apply.` |
| H1 | `International Driving Permit in South Africa: How to Apply` |
| Target searches | international driving permit south africa: 480 (ZA) + 320 head term |

| Fact | Source |
|---|---|
| The AA of South Africa issues IDPs. The **1949** permit lasts up to one year; the **1968** permit up to three years from the date of issue. | [aa.co.za](https://aa.co.za/travel/international-driving-permit/) |

**Confirm before publishing:** the current fee on aa.co.za (a third-party reseller lists R399).

**Move:** `/blog/idp-in-south-africa/` into this hub (301).

### 8.12 Saudi Arabia: `/international-driving-license-saudi-arabia/` (Wave 3)

| Field | Value |
|---|---|
| SEO title | `International Driving License Saudi Arabia: How to Apply` |
| Meta description | `How Saudi licence holders get an International Driving License: the issuing body, documents, fees and validity, and the countries that ask for one.` |
| H1 | `International Driving License in Saudi Arabia: How to Apply` |
| Target searches | international driving license (SA): 880 (SA) |

**Not ready to write.** This research did not confirm the issuing body. Confirm it on an official Saudi source (Absher or the Saudi motoring authority) before you brief a writer. If it cannot be confirmed, leave the page out.

### 8.13 Nigeria: `/international-driving-license-nigeria/` (Wave 3)

| Field | Value |
|---|---|
| SEO title | `International Driving License Nigeria: How to Apply` |
| Meta description | `How Nigerian licence holders get an International Driving Permit: the issuing office, documents, fees and validity, and the countries that ask for one.` |
| H1 | `International Driving License in Nigeria: How to Get One` |
| Target searches | international driving license (NG): 260 + 170 (NG) |

**Confirm the issuer first.** Several sources name the Federal Road Safety Corps (FRSC). The Nigeria Police Force website also lists an IDP service ([npf.gov.ng](https://www.npf.gov.ng/services/international-driving-permit)). Confirm the current route, fee and documents on frsc.gov.ng before writing.

---

## 9. Briefs for the other new pages

### 9.1 USA corridor posts (India → USA and UK → USA)

| Field | Value |
|---|---|
| SEO title | `Indian Driving License in the USA: Rules, IDP & Car Rental` |
| Meta description | `Can you drive in the USA with an Indian driving license? State rules, when you need an IDP from your RTO, car rental checks, and rules for students.` |
| H1 | `Driving in the USA with an Indian License: What You Need` |
| Target searches | international driving license for usa + indian driving license valid in usa + can i drive in usa with indian license: 390 + 210 + 170 (IN) |

| Field | Value |
|---|---|
| SEO title | `Can I Drive in the USA with a UK Licence? Rules & IDP` |
| Meta description | `Driving in the USA on a UK licence: how long it's valid, state rules, whether rental firms ask for an IDP, and where to buy the 1949 permit if you need it.` |
| H1 | `Can I Drive in the USA with a UK Licence?` |
| Target searches | can i drive in usa with uk licence: 320 (UK), difficulty 25 |

**Outline for both posts** (1,500–2,000 words; write each separately for its reader):

1. **Answer first** (40–60 words). Example for India:

   > "Yes. Visitors can usually drive in the USA on a valid Indian driving license for a limited time, but each state sets its own rules. Carry an International Driving Permit from your RTO with your Indian license: many states and most rental companies expect it."

   Check every claim against the state sources in step 2 before publishing.

2. **H2 "Do I need an IDP in the USA? State by state":** a table of the 10 states each audience visits most. Columns: how long a visitor's foreign licence is valid; IDP required or recommended; link to that state's DMV page.
   - **India:** California, New York, New Jersey, Texas, Florida, Illinois, Washington, Massachusetts, Georgia, Pennsylvania.
   - **UK:** Florida, California, New York, Nevada, Hawaii, Texas, Arizona, Utah, Colorado, Massachusetts.
3. **H2 "How to get your IDP before you fly":**
   - India: link the India hub (Parivahan, RTO, Form 4A, about ₹1,000).
   - UK: link the PayPoint post (1949 IDP, £5.50).
4. **H2 "Renting a car in the USA":** age, credit card, insurance terms (CDW/LDW, liability cover), and what rental desks ask for.
5. **H2 "Living or studying in the USA":**
   - India: F-1 students and H-1B/H-4 holders: when a state licence is required. Link the existing student post.
   - UK: moving to the US.
6. **H2 "If police stop you"**, then **FAQ**, then **Sources** (state DMV pages, travel.state.gov, gov.uk or parivahan.gov.in).

**Avoid competing pages:** `/united-states-permit/` stays the general "Driving in the USA" page and links to both posts in its UK and India notes.

### 9.2 Expand `/blog/international-driving-license-dubai-for-indians/`

| Field | Value |
|---|---|
| SEO title | `Can I Drive in Dubai with an Indian License? IDP Rules` |
| Meta description | `Indian tourists can drive in Dubai with an IDP from their RTO and their Indian license. Rental rules, RTA fines, and what changes once you are a resident.` |
| H1 | `Driving in Dubai with an Indian License: Tourist and Resident Rules` |
| Target searches | international driving license dubai + can i drive in dubai with indian license: 480 + 170 (IN) |

**Sections:**

1. Answer first: tourists drive with an IDP from their RTO plus their Indian license.
2. **Tourists vs residents** (the RTA rule for visit-visa holders is in section 8.1).
3. Getting the IDP in India (link the India hub).
4. Renting a car in Dubai: age, deposit, Salik tolls.
5. Fines and common mistakes.
6. "Moving to the UAE?": a UAE licence is needed. Link `/international-driving-license-uae/` for UAE residents who later need an IDP.
7. FAQ and sources.

Search Console reports this post as "Crawled – currently not indexed". The new content and links from the India hub, the UAE hub and `/united-arab-emirates-permit/` fix that.

### 9.3 UK licence in Europe: `/blog/do-i-need-an-idp-in-europe-uk-licence/`

| Field | Value |
|---|---|
| SEO title | `Do I Need an IDP in Europe with a UK Licence?` |
| Meta description | `UK photocard licence holders don't need an IDP in the EU, Switzerland, Norway, Iceland or Liechtenstein. When you still do, and the rules country by country.` |
| H1 | `Do UK Drivers Need an International Driving Permit in Europe?` |
| Target searches | do i need an international driving permit for italy / spain / france / greece / europe: 140 + 110 + 90 + 50 + 20 (UK) |

**Verified rule.** You **do not need an IDP** to drive in the EU, Switzerland, Norway, Iceland or Liechtenstein if you have a UK **photocard** licence ([gov.uk IDP checker](https://www.gov.uk/driving-abroad/international-driving-permit)).

**Outline:**

1. Answer first (the rule above, in 40–60 words).
2. **H2 "When you might still need an IDP in Europe":**
   - with a **paper** licence, or a licence issued in Gibraltar, Guernsey, Jersey or the Isle of Man: gov.uk says you might need an IDP in some EU countries and Norway;
   - in non-EU countries such as Albania, Bosnia and Herzegovina, Moldova, Montenegro, North Macedonia, Serbia and Turkey.

   Take each country's answer from the gov.uk table and link it.
3. **H2 "Country by country":** a table of about 30 European countries: IDP needed with a photocard (yes or no), which type if needed, and a link to the destination page.
4. **H2 "Other things to carry":** UK sticker (not GB), insurance, V5C or hire agreement, country-specific kit (for example the French breathalyser rule). Check each on gov.uk or the country's official site.
5. FAQ and sources.

**Linking:** every EU destination page links here from its `uk_drivers_note`. This post is the one page answering "Do I need an IDP for Spain / Italy / France / Greece / Europe?" for UK drivers.

### 9.4 Editorial policy: `/editorial-policy/`

| Field | Value |
|---|---|
| SEO title | `Editorial Policy: How We Check Driving Rules | IDPA` |
| Meta description | `How IDPA researches and checks driving rules: official sources only, named reviewers, regular re-checks, and how to report a mistake to our team.` |
| H1 | `How We Research and Check Driving Rules` |
| Target searches | (trust signal, not a search target): - |

**Sections:**

1. Who writes and reviews: named people with their role and experience; link their author pages.
2. Sources we use: government, transport authorities, embassies, UNECE. Never other IDP sellers.
3. How often we re-check: every hub and Tier 1 page is re-checked at least twice a year, and immediately when a rule changes.
4. How we write about our own product: we always say it is a translation, not a government IDP.
5. How to report a mistake: an email address, and what happens next.
6. Advertising and commercial relationships.

**Linking:** link this page from the footer and from every "Reviewed by" line. It supports trust (E-E-A-T) on a travel-document (YMYL) site.

### 9.5 Pillar: `/how-to-get-an-idp/`

| Field | Value |
|---|---|
| SEO title | `How to Get an International Driving Permit (By Country)` |
| Meta description | `Where to get an International Driving Permit in your country: the official issuer, cost and steps for the UK, India, USA, Canada, Australia, UAE and more.` |
| H1 | `How to Get an International Driving Permit: Country-by-Country Guide` |
| Target searches | how to get an international driving permit + where to get international driving permit, in every market without its own hub (6,600 + 4,400 in the US until the USA hub is live; see 8.8) |

**Built from** `/travel-guides/how-to-apply-for-an-international-driving-permit-complete-guide/` (301 that guide here).

**Outline:**

1. Answer first: "An IDP is issued only in the country that issued your driving licence, usually by the national motoring club or transport authority. You cannot get an official IDP from another country or from a website that is not authorised by your country."
2. **H2 "Where to get an IDP in your country":** a table of every source hub with issuer, cost and a link. Until a hub exists, show the issuer with a link to the official site.
3. **H2 "1926, 1949 and 1968 permits"** (link the 1949-vs-1968 post).
4. **H2 "Can you get an IDP online?"**: honest answer (official online channels exist in the USA, Canada, Australia, NZ and Singapore), and what online "IDPs" from private sites really are. Link `/blog/is-online-international-driving-permit-legitimate/` and `/is-idpa-legit/`.
5. **H2 "Checklist before you apply"**, then **FAQ**.

### 9.6 IDP checker: `/idp-checker/`

| Field | Value |
|---|---|
| SEO title | `Do I Need an International Driving Permit? Free Checker` |
| Meta description | `Pick the country on your licence and where you are going. See if you need an IDP, which type (1949 or 1968), and where to get it at home.` |
| H1 | `Do I Need an International Driving Permit? Check Your Trip` |
| Target searches | do i need an international driving permit: 720 (UK) + global long tail; link magnet |

**What it does:**

- The user picks the **country on their licence** and the **destination**.
- The result shows:
  - whether an IDP is required, recommended or not needed;
  - which type (1949 or 1968);
  - where to get it at home (issuer and link to the source hub);
  - whether the IDPA translation is accepted there;
  - a link to the destination page.

**Data:**

- **Destinations:** the ACF fields `idp_required`, `idp_convention` and `translation_accepted` on country pages (file 07).
- **Licence countries:** `idp_types_issued` and `issuer_name` on hub pages (section 7.1).
- For licence countries without a hub, add a small options table in the plugin settings.

**Build:**

- a small custom plugin with a shortcode `[idpa_checker]` that outputs a plain HTML form;
- the page works without JavaScript: the form submits and the server shows the result;
- vanilla JS updates the result in place.

**SEO rules:**

- **Only `/idp-checker/` is indexable.** Results use query parameters (`?from=in&to=jp`).
- Parameter URLs output `<meta name="robots" content="noindex, follow">` and a canonical to `/idp-checker/`.
- Do not list parameter URLs in the sitemap.

**Built from** `/travel-guides/international-driving-permit-complete-guide-for-driving-abroad/`. That guide targets the same search, so the two must not both stay live. In Wave 1, retitle the guide (file 08). On the day the checker goes live, move the guide's country table under the tool and 301 the guide to `/idp-checker/`.

**Under the tool:** 300–500 words explaining how IDPs work, the country table from the old guide, and links to the pillars.

**Reuse:** offer an embeddable version to travel bloggers (file 13).

### 9.7 Two information posts (Wave 2)

- **`/blog/what-does-an-international-driving-permit-look-like/`:**
  - Describe the official 1949 and 1968 formats in words and tables: grey booklet or paper, pages, stamps, photo, vehicle categories.
  - Show the IDPA document only as a clearly labelled translation.
  - Do not use images of official permits that you don't own.
- **`/blog/international-driving-permit-motorcycle-scooter/`:**
  - Explains why the IDP must show category A for scooters and motorcycles.
  - How Indian and UK riders get it.
  - The insurance trap: travel insurance often doesn't cover riding without the right licence category.
  - Strong for Thailand, Bali and Vietnam.
  - **Check the search volume first.** It was not measured.

---

## 10. Menus, breadcrumbs and internal links for the new structure

### 10.1 Header menu (the same menu is now in file 11)

| Menu item | Dropdown |
|---|---|
| Get an IDP ▾ | India · UK · UAE · Malaysia · Pakistan · Singapore · Philippines · Canada · Australia · All countries (`/how-to-get-an-idp/`) |
| Driving abroad ▾ | IDP checker · Japan · Thailand · USA · UAE · Spain · Italy · Turkey · Countries A–Z |
| Guides | `/guides/` |
| Pricing | `/pricing/` |
| Is IDPA legit? | `/is-idpa-legit/` |

**Add a dropdown item only when its page is live.** In Wave 1, "Get an IDP" shows only India and UK.

### 10.2 Breadcrumbs

File 11 and `functions-php-snippets.php` (snippet 2) already contain this version. If the older snippet is installed on the site, **replace** it with the one below. It also covers hubs, and adds the hub step only once `/how-to-get-an-idp/` is published:

```php
<?php
// Yoast breadcrumbs (and BreadcrumbList schema):
//  - country pages (/…-permit/):              Home › Countries › Japan
//  - source hubs (/international-driving-…/): Home › Get an IDP › Canada   (only once /how-to-get-an-idp/ is published)
add_filter( 'wpseo_breadcrumb_links', function ( $links ) {
    if ( ! is_page() ) {
        return $links;
    }
    $slug = get_post_field( 'post_name', get_queried_object_id() );
    if ( preg_match( '/-permit$/', $slug ) ) {
        array_splice( $links, 1, 0, array( array( 'url' => home_url( '/countries/' ), 'text' => 'Countries' ) ) );
    } elseif ( preg_match( '/^international-driving-(permit|license)-[a-z-]+$/', $slug ) ) {
        $pillar = get_page_by_path( 'how-to-get-an-idp' );
        if ( $pillar && 'publish' === get_post_status( $pillar ) ) {
            array_splice( $links, 1, 0, array( array( 'url' => get_permalink( $pillar ), 'text' => 'Get an IDP' ) ) );
        }
    }
    return $links;
} );
```

### 10.3 Linking rules

| From | Must link to |
|---|---|
| Every source hub | The pillar · 8–12 destination pages · its own country's destination page · the checker · the 1949-vs-1968 post |
| Every Tier 1 destination page | The India hub and the UK hub (in the notes) · the matching corridor post where one exists · the checker · the source hub of the same country (for example `/canada-permit/` → `/international-driving-permit-canada/`) |
| India hub | All India city posts · India corridor posts · fees, validity and renewal posts · the UAE hub (for Indians living in the UAE) |
| UK hub | PayPoint post · 1949-vs-1968 post · Europe post · USA post · Japan post · Turkey post |
| Homepage | Both priority hubs above the fold · the pillar · the checker · countries A–Z |
| Footer (every page) | India hub · UK hub · How to get an IDP · Countries A–Z · Editorial policy · Is IDPA legit? |

**Anchor text:** use the page's keyword, for example "International Driving Permit Canada" or "how to get an International Driving License in Malaysia". Never use "click here" or "read more".

---

## 11. Rollout and what "done" looks like

| Wave | Build | Done when |
|---|---|---|
| **1: UK and India** | Everything in file 01 and file 02 · removals, merges and noindex (section 4) · 17 new pages · 23 Tier 1 destination rewrites · core page rewrites | The India and UK hubs are indexed. The translated copies are gone or noindexed. Search Console shows the India and UK hubs getting impressions for their main keywords. |
| **2: Worldwide 1** | Pillar · checker · UAE, Malaysia, Pakistan, Singapore, Philippines, Canada and Australia hubs (with the moves in 4.1) · 2 info posts · the other 33 Tier 1 pages · Tier 2 pages through the quality gate | Each new hub is indexed and has impressions from its own country (Search Console → Performance → Countries). |
| **3: Worldwide 2** | USA, New Zealand, Ireland and South Africa hubs · Saudi Arabia and Nigeria hubs once their issuer is confirmed | Same as Wave 2. |

**Pace:**

- 2–3 new or rewritten pages a week.
- Each hub needs its facts checked on the official site the day it is published.
- After publishing:
  1. Link the page from 3+ related pages.
  2. Request indexing.
  3. Add it to `llms.txt` (file 12): add lines only for pages that are live.

**Tracking each wave:**

- Add the hub keywords to rank tracking with the matching country setting. For example, track "international driving license malaysia" in Malaysia, not in the UK.
- The keyword lists are in `../data/keyword-research.tsv` (market column).
