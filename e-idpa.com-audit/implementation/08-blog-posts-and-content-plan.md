# 08: Blog posts (rewrites and merges) and new content plan

**Priority: HIGH (India and UK posts) / MEDIUM (others)**

## A. What is wrong with the blog now

1. **Titles were rewritten into vague travel phrases that drop the keyword people search for.** The H1 (and what people type into Google) says one thing; the SEO title says another. Examples:

   | URL | H1 | SEO title |
   |---|---|---|
   | `/blog/can-i-drive-in-japan-with-a-uk-license/` | "Can I Drive in Japan with a UK License?" | "Japan by Car: Rules Tourists Should Know Before Driving" |
   | `/blog/how-to-get-an-idp-in-canada/` | (about getting an IDP in Canada) | "Canada Car Rental Guide for International Visitors" |

   The Canada post gets about 550 impressions, but its title does not match the query.

2. **Pages compete with each other (cannibalisation).**

   | Topic | Competing URLs |
   |---|---|
   | What is an IDP | 2 pages |
   | Renting a car without an IDP | 2 pages |
   | USA | 3 pages + the USA country page |
   | UAE | 2 pages + the UAE country page |
   | Philippines | 2 pages + the Philippines country page |
   | Japan | 2 pages + the Japan country page |
   | UK | 1 guide + 3 tag archives + the UK country page |

3. **The year is in some slugs and many H1s.** For example the slug ending `-in-2026/` and H1s ending "(year) Guide". These pages look out of date after each new year and need constant edits. Remove the year from slugs, titles and H1s, and keep the content current instead.

4. **Many posts claim IDPA issues "valid, globally accepted IDPs".** Fix these with the rules in 01.

5. **Several India posts are not indexed** (Dubai for Indians, IDP renewal, Kerala, Hyderabad). This is because they are thin, near-duplicates of each other, and/or have no internal links.

## B. The fix, post by post

**`../data/blog-posts-rewrite.csv`** lists all 44 posts with:

- the action (KEEP, REWRITE, MERGE then 301, or CHANGE URL)
- the target keyword and market
- the new SEO title, meta description and H1, ready to paste
- notes

**Merges:** before switching on a merge 301, copy any unique, accurate content into the target page.

| Merge this URL | Into this URL |
|---|---|
| /blog/what-is-idp-license/ | /why-do-i-need-an-idp/ |
| /blog/rent-a-car-without-international-driving-permit/ | /blog/can-i-rent-a-car-without-an-idp-everything-you-need-to-know-before-renting-abroad/ |
| /blog/do-i-need-an-idp-to-drive-in-usa/ | /united-states-permit/ |
| /blog/international-driving-permit-in-the-philippines-what-visitors-and-residents-need/ | /philippines-permit/ |
| /blog/international-driving-permit-uae-complete-travel-guide/ | /united-arab-emirates-permit/ |
| /travel-guides/international-driver-permit-uk-everything-you-need-to-know-before-driving/ | /international-driving-permit-uk/ (new) |
| /apply-international-driving-license-online/ | /international-driving-license-india/ (new) |

**URL changes** (remove the year from the slug):

| Old URL | New URL |
|---|---|
| /blog/best-countries-to-self-drive-as-a-tourist-in-2026/ | /blog/best-countries-to-self-drive/ |
| /blog/what-happens-if-you-drive-without-an-idp-2026/ | /blog/what-happens-if-you-drive-without-an-idp/ |

**To change a slug:**

1. Edit the post → Post settings → URL → change the slug → Update.
2. Add the 301 (it is already in the redirects file).
3. Update internal links with Better Search Replace.

## C. Checklist for every post you edit

- [ ] One H1, matching the "new_h1" column. Remove the year.
- [ ] SEO title and meta description from the CSV.
- [ ] The **first 100 words** answer the question directly and link to the relevant hub (India hub, UK hub or country page).
- [ ] A **40–60 word answer paragraph** directly under the H1. This is the text that Google snippets and AI answers quote.
- [ ] Facts sourced: a "Sources" list at the end, linking to official pages.
- [ ] Byline is a real author, plus "Reviewed by".
- [ ] Wherever the post mentions IDPA's product, use the honest product paragraph (01, section 4). Remove "valid IDP", "UN-approved" and "globally accepted".
- [ ] 3–6 internal links to related pages. Use descriptive anchors such as "International Driving License India", not "click here".
- [ ] Featured image: WebP, under 150 KB, a descriptive file name and alt text. **Not lazy-loaded** if it is the first image on the page.
- [ ] The Yoast "Article" schema type stays as "Blog Post". The author must be a Person (see 09).
- [ ] For posts over 2,000 words, add a table of contents: Easy Table of Contents plugin, or the Elementor Pro "Table of Contents" widget.

## D. New content to create (in this order)

> **Master list:** `15-site-architecture-and-page-plan.md` (section 6) and `data/site-page-plan.csv` now hold the full list of pages to add, in three waves, including the new source hubs for other countries. This table keeps the India and UK posts from the first plan, with their slugs updated to the "license" spelling.

| # | URL | Market | Keyword (monthly searches) | Brief |
|---|---|---|---|---|
| 1 | /international-driving-license-india/ | India | international driving license india (6,600) + 9 related | `05-india-hub-page.md` (full copy) |
| 2 | /international-driving-permit-uk/ | UK | international driving permit uk (4,400) + 8 related | `06-uk-hub-page.md` (full copy) |
| 3 | /is-idpa-legit/ | Brand | is e-idpa legit | `04-core-pages-copy.md`, section 10 |
| 4 | /blog/can-i-drive-in-uk-with-indian-license/ | India + UK | can i drive in uk with indian license (140 + 140) | `05-india-hub-page.md` |
| 5 | /blog/international-driving-license-mumbai/ | India | 590 | `05` city template |
| 6 | /blog/international-driving-license-bangalore/ | India | 590 | `05` city template |
| 7 | /blog/indian-driving-license-valid-countries/ | India | indian driving license valid in which countries (260) | `05` |
| 8 | /blog/international-driving-license-chennai/ | India | 260 | `05` city template |
| 9 | /blog/international-driving-license-pune/ | India | 140 | `05` city template |
| 10 | /blog/international-driving-permit-paypoint/ | UK | international driving permit paypoint (880) + post office (480) + near me (590) | See brief E1 below |
| 11 | /blog/international-driving-permit-1949-vs-1968/ | UK | international driving permit 1949 (1,000) | See brief E2 below |
| 12 | /blog/driving-in-thailand-with-indian-license/ | India | can i drive in thailand with indian license (210) | Indian-specific rules, IDP from the RTO, scooter rules, Phuket/Bangkok rentals |
| 13 | /blog/driving-in-europe-with-indian-license/ | India | international driving license for europe (90) + Schengen road trips | Country-by-country table: which European countries need an IDP for Indian licences |
| 14 | /blog/driving-in-usa-with-indian-license/ | India | international driving license for usa (390) + indian driving license valid in usa (210) + can i drive in usa with indian license (170) | State rules, rental, insurance, when to get a US licence |
| 15 | /blog/driving-in-usa-with-uk-licence/ | UK | can i drive in usa with uk licence (320) | `15` section 9.1 |
| 16 | /blog/do-i-need-an-idp-in-europe-uk-licence/ | UK | do i need an IDP for italy / spain / france (140 / 110 / 90) | `15` section 9.3 |
| 17 | /blog/how-long-does-an-idp-last/ | UK + worldwide | how long does an international driving permit last (210) + renew (50) | `15` section 9.7 |

**Dropped:** `/blog/driving-in-australia-with-indian-licence/` (40 searches a month). Its facts go into the India box on `/australia-permit/` and into the "valid countries" post (row 7).

### E1. Brief: "International Driving Permit at PayPoint: How It Works"

| Field | Value |
|---|---|
| SEO title | `International Driving Permit PayPoint: How to Buy One` |
| Meta description | `UK IDPs are now sold only at participating PayPoint stores for £5.50. How to find a store, what to bring, and what to do if your local shop doesn't sell them.` |
| H1 | `How to Buy an International Driving Permit at PayPoint` |

**Content**

- Store finder steps
- What to bring
- What happens in store
- Which type to ask for
- Paper licence holders
- Northern Ireland residents
- "Post Office no longer sells IDPs" section
- FAQ
- Link to the UK hub in the first paragraph

### E2. Brief: "1949 vs 1968 International Driving Permit: Which Do You Need?"

| Field | Value |
|---|---|
| SEO title | `1949 vs 1968 International Driving Permit: Which You Need` |
| Meta description | `The difference between 1926, 1949 and 1968 International Driving Permits, which countries use each, how long they last, and when you need two.` |
| H1 | `1949 vs 1968 International Driving Permit: Which One Do You Need?` |

**Content**

- Table of the 3 conventions
- 25 popular countries with the type each needs (source: gov.uk)
- When you need 2 IDPs
- Validity
- FAQ

## E. Publishing rhythm

- **Order:** publish in the order of the table above.
- **Pace:** 2 new or rewritten pieces a week. Quality matters more than volume, and every piece needs official sources.
- **After publishing each piece:**
  1. Link to it from at least 3 existing related pages.
  2. Request indexing in GSC (URL Inspection).
  3. Share it on the brand's social profiles.
