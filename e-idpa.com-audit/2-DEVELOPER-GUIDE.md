# e-idpa.com SEO: developer guide

**File 2 of 3: for the web developer.**

| File | Who it is for | What it is |
|---|---|---|
| 1. Owner decisions and details | The owner | Decisions, approved wording and business details. **You need the owner's filled-in copy.** |
| **2. Developer guide** (this file) | You | Every change to the website, step by step, including all page content |
| 3. SEO specialist tasks | A person doing SEO or marketing | Fact checks, reviews, links, Search Console and tracking |

**You do not need to know SEO.** Every step says what to change, where to click, what to paste, and how to check that it worked. The short "why" lines are there so you can make sensible choices when a screen looks different from the description.

**Three kinds of note you will see:**

- **"owner file A4"** means: use the owner's answer to item A4 in file 1. Never guess a value the owner has to give. If an answer is missing, skip that step and ask.
- **"SEO specialist (file 3)"** means: hand over to the person doing the SEO tasks. For example, they check the facts on a new page before you publish it.
- **"Appendix B3"** means: the file is printed in full at the end of this guide (and also sent to you as a separate file).

---

## Part 1: Before you start

### 1.1 What you receive

| Item | What it is | Used in |
|---|---|---|
| This guide | All instructions and page content | Everything |
| The owner's filled-in file 1 | Decisions, approved wording, company details, prices | Wherever you see "owner file" |
| `data/site-page-plan.csv` | **Every URL on the site** (365 rows): wave, action, final URL, keyword, SEO title, meta description, H1 | Your master checklist. Filter by `wave`, then by `action` |
| `data/country-pages-rewrite.csv` | The 241 country pages: tier, new URL, SEO title, meta description, H1, page-specific fixes | Chapter 7 |
| `data/blog-posts-rewrite.csv` | The 44 posts: action, SEO title, meta description, H1, notes | Chapter 8 |
| `data/redirects.csv` | All 53 redirects, ready for the Redirection plugin | Chapter 3 |
| `data/keyword-to-url-map.csv` | Which page targets which search (reference only) | When you are unsure which page a topic belongs on |
| `robots.txt`, `llms.txt`, `htaccess-redirects.txt`, `functions-php-snippets.php` | Files to upload or paste | Appendix B |

### 1.2 Checklist before the first change

- [ ] You have your own WordPress administrator account and SiteGround access (owner file D1–D2). Never use someone else's login.
- [ ] **Full backup:** SiteGround Site Tools → Security → Backups → Create.
- [ ] **Staging copy:** SiteGround Site Tools → WordPress → Staging. Do every risky change there first: PHP snippets, removing languages, redirects, the new templates.
- [ ] You have the owner's answers to Parts A, B and C of file 1.
- [ ] You know who the SEO specialist is (owner file E2). You will hand pages to them for fact checks.
- [ ] Search Console and Bing Webmaster Tools access (owner file D3, D5).

### 1.3 Plugins you will use

All are free unless marked.

| Plugin | Used for | Chapter |
|---|---|---|
| Yoast SEO (already installed) | SEO titles, meta descriptions, noindex, sitemaps, breadcrumbs | 2, 4, 10 |
| Elementor Pro (already installed) | Page templates and content | everywhere |
| Code Snippets (already installed) or the child theme `functions.php` | The PHP snippets in Appendix B4 | 2, 7, 9, 10, 11 |
| Advanced Custom Fields (ACF) | Country facts and hub facts fields | 7, 15 |
| Redirection (only if you do not paste redirects into `.htaccess`) | Redirects | 3 |
| Better Search Replace | Updating internal links after a URL change | 3, 8 |
| IndexNow (by Microsoft Bing) | Tells Bing about every update | 2 |
| Trustpilot Reviews | Real review widgets | 1 |
| WP All Import Pro + Yoast add-on (**paid, only if the owner approved it**, owner file E) | Bulk-updating 241 country titles | 7 |

---

## Part 2: SEO in plain words

| Term | What it means | Where you set it |
|---|---|---|
| **SEO title** | The blue headline Google shows in results. Also the browser-tab title. | Yoast box → "SEO title" |
| **Meta description** | The two lines of grey text under the headline in Google. It does not change rankings directly, but a good one gets more clicks. | Yoast box → "Meta description" |
| **H1** | The single main heading on the page. Exactly **one** per page. | Elementor heading widget → HTML tag = H1 |
| **H2, H3** | Section and sub-section headings, in order. Google and AI tools use them to understand the page. | Elementor heading widget → HTML tag |
| **Slug / URL** | The address of the page, for example `/japan-permit/`. Changing it breaks every link to it unless you add a redirect. | Page settings → URL |
| **301 redirect** | A permanent forward from an old URL to a new one. Google moves the old page's ranking to the new one. | `.htaccess` or the Redirection plugin |
| **Canonical** | A tag that tells Google which URL is the "real" one when several show the same content. Yoast sets it automatically; you only fix broken ones. | Yoast (automatic) |
| **Noindex** | A tag that tells Google "do not show this page in search results". The page still works for visitors. | Yoast box → Advanced → "Allow search engines to show this page?" = No |
| **Indexed** | Google has stored the page and can show it. A page that is not indexed gets no search traffic. | Checked in Search Console |
| **XML sitemap** | The list of URLs Yoast gives Google. It must contain only real, indexable pages. | Yoast (automatic) |
| **robots.txt** | A file telling search engines which areas not to crawl. | Appendix B1 |
| **Internal link** | A link from one page of the site to another. Pages with no internal links are hard for Google to find and rank. | Page content, menus, footer |
| **Anchor text** | The clickable words of a link. Use words that describe the target page ("International Driving License India"), never "click here". | Page content |
| **Structured data (schema)** | Code that describes the page to Google (organisation, product, breadcrumbs, article). Invisible to visitors. | Appendix B4 and Chapter 9 |
| **Alt text** | A description of an image, read by Google and screen readers. | Media Library → image → Alternative text |
| **LCP (Largest Contentful Paint)** | How long the biggest thing on screen (usually the hero image) takes to appear. Google wants under 2.5 seconds. | Chapter 10 |
| **Cannibalisation** | Two pages competing for the same search. Google picks one and both rank worse. The fix is one page per question. | Chapter 15 |
| **YMYL / E-E-A-T** | "Your Money or Your Life": topics where wrong information can hurt people, such as travel documents. Google wants proof of Experience, Expertise, Authority and Trust: real authors, sources, company details, honest claims. | Chapters 1 and 4 |
| **Hub page** | A main page for a topic that links to all the smaller pages about it (for example the India page links to every India post). | Chapters 5, 6, 15 |

---

## Part 3: Rules you must never break

1. **Never** write that IDPA's document is UN-approved, official, government-issued, legally valid for driving, or accepted everywhere. The full banned list is in Chapter 1, section 1.
2. **Exactly one H1 on every page.** Every other heading is H2 or H3, in order.
3. **Paste titles, meta descriptions and H1s exactly** as given in this guide or the CSVs. Titles are 60 characters or fewer, meta descriptions 160 or fewer. Do not add the year.
4. **Never change a URL without a 301 redirect**, and then update internal links to the new URL. Do not rely on the redirect.
5. **Never redirect a deleted page to the homepage.** Redirect it to the closest matching page.
6. **Never chain redirects** (A → B → C). Point A straight to C.
7. **Never end a new non-country page slug with `-permit`.** The A–Z country list, the breadcrumbs and the country template all find country pages by that ending.
8. **Never put a year in a URL.**
9. **Never lazy-load the first (hero) image** on a page.
10. **Every new page gets at least 3 internal links** pointing to it before it goes live, including one from its hub.
11. **Never publish a fact without a source link**, and never publish a new country page until the SEO specialist has checked its facts (file 3).
12. **Never copy a paragraph from one country page to another.** Every page must have its own facts and wording.
13. **Text and links must be in the HTML**, not only inside images, sliders or JavaScript tabs. Google does not click tabs.
14. **Never add reviews, testimonials or numbers** that the owner has not provided and cannot prove.
15. **Never noindex a page** unless this guide or the CSV says so. Never noindex a hub.
16. **Staging first** for PHP snippets, redirects, removing languages and new templates.

---

## Part 4: Where each SEO field goes in WordPress

| Field | Where to enter it |
|---|---|
| **SEO title** | Edit page → Yoast SEO box → "SEO title". Delete the variables (`%%title%%` and so on) and paste the text. |
| **Meta description** | Yoast SEO box → "Meta description". |
| **H1** | The single main heading in Elementor. Select the heading widget → HTML tag → **H1**. |
| **Slug** | Change it only when the CSV or this guide says so: page → Page settings → URL. Then check that the 301 exists. |
| **Noindex** | Yoast SEO box → Advanced → "Allow search engines to show this page in search results?" → **No**. Leave "follow links" on **Yes**. |
| **Category, archive or tag titles** | Posts → Categories → Edit → Yoast tab. |
| **Image alt text** | Media → Library → click the image → "Alternative Text". |
| **Author and "Reviewed by"** | Users → add a real person per author; post → Author. "Reviewed by {name}, {role}" goes in a line at the end of the content. Names come from owner file C13 and E4. |

**Values that come from the owner file.** Wherever this guide shows a company name, company number, address, year founded, support hours, phone number, languages, prices, delivery times, refund terms, social links, Trustpilot link, team member or reviewer, use the owner's answer:

| Value | Owner file item |
|---|---|
| Legal name, company number, registered address, correspondence address, VAT | C1–C5 |
| Year founded (shown as 2022 in this guide) | C6 |
| Email, WhatsApp, phone; support hours; support languages | C7, C8, C9 |
| Social profiles; Trustpilot link | C10, C11 |
| Customer numbers or ratings (show none if the owner gave none) | C12 |
| Team members, authors | C13 |
| Prices, add-ons, shipping, delivery times, the 12 languages | C14 |
| Refund terms (and whether the money-back guarantee is mentioned at all) | A3, C15 |
| Logo and booklet photos | C16 |
| "Reviewed by" person | E4 |

If the owner chose **A3 = "Remove it"**, delete every mention of the money-back guarantee in this guide's copy.

---

## Part 5: The work, in order

Work from top to bottom. Each step has an ID (C = critical, H = high, M = medium, L = low, W = worldwide), the chapter with the exact instructions, what you need from the owner, and the check that proves the step is finished.

**Effort:** S = under 2 hours · M = half a day to 2 days · L = more than 2 days.

### Phase 1: Fix trust and the index (Wave 1)

| ID | Task | Effort | Instructions | Needs from owner | Done when |
|---|---|---|---|---|---|
| C2 | Replace the 9 shared template blocks (T1–T9) in the Elementor country template, hero, feature list and testimonial slider. Add the short disclaimer under every "Start application" button. | M | Chapter 1, section 2 | A1, B1, B4 | The check script (Chapter 14) reports "BANNED PHRASES: none" on 10 random country pages |
| C3 | Delete the fake testimonials and replace the slider with the Trustpilot widget | S | Chapter 1, section 2 (T6–T7) | A2, C11 | No testimonial text in the HTML that is not from Trustpilot |
| C4 | Find and rewrite the remaining claims in body copy. Fix the Algeria/Libya, Surin/Suriname and Bahrain-H1 bugs, the About "0+" counters and the "$69/$49" price tabs. | L | Chapter 1, section 3 | A1, C12, C14 | The database search in Chapter 1, section 3a returns 0 rows |
| C5 | Correct the FAQ answers on /idp-faqs/ and the homepage | S | Chapter 1, section 6 | B5, A3 | The new answers are live |
| C6 | Remove the 15 languages and add the 301 (Option A), or hide them (Option B) | M | Chapter 2, section A | A4 | `curl -sI https://e-idpa.com/fr/pricing/` returns 301 (A), or the page shows `noindex` (B) |
| C7 | Yoast settings and the noindex list | M | Chapter 2, sections B–C; Chapter 15, section 4.3 | A6 | `sitemap_index.xml` lists only real pages and posts (Chapter 2, section D) |
| C8 | Replace robots.txt; submit the sitemap in Search Console and Bing | S | Chapter 2, section D; Appendix B1 | — | Search Console → Sitemaps shows "Success" |
| C9 | Fix the canonicals: /shop/, /blog/ and /travel-guides/ archives; remove `/eswatini-permit-2/` | S | Chapter 2, section E | — | `/blog/` canonical is `https://e-idpa.com/blog/` |
| C10 | Install the redirects, except the merges and new-page redirects (they wait for Phase 2) and the 9 rules that start switched off | S | Chapter 3; Appendix B3 | A6 | The check loop in Chapter 3 shows 301s to the right targets |
| C11 | One H1 per page: remove the theme's title H1 (snippet) and change extra Elementor H1s to H2 | M | Chapter 2, section E | — | The check script shows `h1_count=1` on all core pages |
| C12 | Confirm HTTP → HTTPS 301 and HTTPS Enforce | S | Chapter 3, last section | — | `curl -sI http://e-idpa.com/` → 301 to https |

### Phase 2: Build the pages that should rank in India and the UK (Wave 1)

| ID | Task | Effort | Instructions | Needs from owner | Done when |
|---|---|---|---|---|---|
| H1 | Publish the India page `/international-driving-license-india/` (full copy provided), then switch on the 301 from `/apply-international-driving-license-online/` | M | Chapter 5 | C13, E4 | Live; SEO specialist has checked the facts |
| H2 | Publish the UK page `/international-driving-permit-uk/`, merge the UK travel guide and tag archives into it, then switch on their 301s | M | Chapter 6, section A | C13, E4 | Live; facts checked |
| H3 | Reposition `/united-kingdom-permit/` for foreign visitors | M | Chapter 6, section B | — | Live |
| H4 | Rewrite `/japan-permit/` (official 1949 IDP only, no order button) and reposition `/india-permit/` for visitors | M | Chapter 7, section B | A5 | Live |
| H5 | Build the new country template (ACF fields, quick facts, UK, India and US driver notes, button logic, FAQ) and apply it to every Tier 1 and Tier 2 page | L | Chapter 7, section A; Chapter 15, section 7.3 | — | 10 sample pages pass the checks in Chapter 14 |
| H6 | Paste the new titles, meta descriptions and H1s for all 241 country pages. Change the 13 slugs, then switch on their 301s | M | Chapter 7; `data/country-pages-rewrite.csv` | E (paid import plugin or not) | 0 country pages without a meta description |
| H7 | Blog: paste the new titles, meta descriptions and H1s for all posts. Do the 5 merges and switch on their 301s. Change the 2 slugs that contain a year | M | Chapter 8; `data/blog-posts-rewrite.csv` | A6 | All posts match the CSV; merged URLs return 301 |
| H8 | Core pages: new titles, meta descriptions, H1s and copy for the homepage, /pricing/, /why-do-i-need-an-idp/, /countries/, /guides/, /blog/, /travel-guides/, /idp-faqs/, /about-us/, /contact-us/, the legal pages and the sample page | L | Chapter 4 | B6, B8, C1–C15 | All match Chapter 4 |
| H9 | Internal linking: /countries/ A–Z list, header menu, footer, required links, breadcrumbs | M | Chapter 11 | — | `view-source:https://e-idpa.com/countries/` contains links to every Tier 1 and Tier 2 page |
| H10 | Structured data: organisation details, delete the custom Service and breadcrumb scripts, product data on /pricing/, real authors | M | Chapter 9 | C1–C3, C6, C7, C9–C11, C14, C16 | Rich Results Test is valid; no `Service`; one BreadcrumbList |
| H11 | Speed: hero image not lazy and preloaded, WebP, Elementor performance settings, Tag Manager timing, no duplicate Analytics, cache-breaking cookies, one pricing block, viewport fix | L | Chapter 10, sections 1–6 | A7 | Homepage mobile PageSpeed ≥ 60 and LCP under 4 s (aim for ≥ 70 and under 2.5 s) |
| H12 | Send the SEO specialist the list of pages that are now live, so they can request indexing | S | file 3 | — | The specialist confirms |

### Phase 3: Grow (Wave 1 content)

| ID | Task | Effort | Instructions | Needs from owner | Done when |
|---|---|---|---|---|---|
| M1 | Write and publish the India city posts: Mumbai, Bangalore, Chennai, Pune, each with real local RTO details | L | Chapter 5 (city template) | E4 | 4 live, facts checked, linked from the India page |
| M2 | Write and publish "Can I drive in the UK with an Indian license?" and "Indian driving license valid in which countries" | M | Chapter 5; Chapter 15, section 6 | — | Live and linked |
| M3 | Write and publish the UK posts: PayPoint guide, 1949 vs 1968, "Driving in the USA with a UK licence", "Do I need an IDP in Europe with a UK licence?" | M | Chapter 8, sections D–E; Chapter 15, sections 9.1 and 9.3 | — | Live and linked from the UK page |
| M4 | Publish `/is-idpa-legit/` | S | Chapter 4, section 10 | B7, C1–C4, C15 | Live and in the footer |
| M5 | Rewrite the Tier 1 country pages: the 23 Wave 1 pages first (marked `wave = 1` in `data/site-page-plan.csv`) | L | Chapter 7, section B | — | Each has 1,200+ words of its own facts, with sources, checked by the SEO specialist |
| M6 | Tier 2 country pages: fill the facts and add 120–200 words of their own. Each stays noindex until its facts are filled | L | Chapter 7, section C; Chapter 15, section 4.4 | — | Done for all 162 |
| M7 | Images: alt text (homepage first), WebP, width and height, file names | M | Chapter 10, section 2 | — | 0 empty alt texts on non-decorative images |
| M8 | Security headers and SG Security settings | S | Chapter 10, section 8 | — | securityheaders.com grade A or B |
| M9 | Upload the new llms.txt, check AI crawler access, set up Bing Webmaster Tools and IndexNow | S | Chapter 12; Chapter 2, section F; Appendix B2 | — | `/llms.txt` shows the new file; Bing sitemap submitted |
| M10 | Trust signals: company details, team block, editorial policy page, real author accounts, change the author slug, "Reviewed by" lines | M | Chapter 1, section 7; Chapter 15, section 9.4 | C1–C13, E4 | Live |
| L1 | Show ₹ and £ prices with a currency mode that works with the page cache | M | Chapter 4, section 2; Chapter 10, section 3 | A7, C14 | Indian visitors see ₹, UK visitors see £, and the homepage is still served from cache |
| L2 | Write and publish the India posts for Thailand, Europe and the USA; expand the Dubai-for-Indians post | L | Chapter 8, section D; Chapter 15, sections 9.1–9.2 | — | Live, facts checked |

### Phase 4: Worldwide (Waves 2 and 3)

Start when Phase 2 is finished and the SEO specialist confirms the India and UK pages are indexed.

| ID | Task | Effort | Instructions | Needs from owner | Done when |
|---|---|---|---|---|---|
| W1 | Build the country hub template: ACF field group "Licence country facts" and the 12-part layout; add `us_drivers_note` to country pages | M | Chapter 15, section 7 | — | One hub shows every field and passes Chapter 14 |
| W2 | Publish the guide `/how-to-get-an-idp/` from the old "how to apply" travel guide, then switch on that guide's 301 | M | Chapter 15, section 9.5 | — | Live, in the header menu |
| W3 | Wave 2 country hubs: UAE, Malaysia, Pakistan, Singapore, Philippines, Canada, Australia. On each launch day, switch on its move redirect (Canada, Singapore, Philippines) and add it to the menu and footer | L | Chapter 15, sections 8.1–8.7 | A8 | Each one's facts confirmed by the SEO specialist before it goes live |
| W4 | Build the IDP checker `/idp-checker/` (`[idpa_checker]` shortcode). Move the "do I need an IDP" travel guide into it and switch on that 301 | L | Chapter 15, section 9.6 | A9 | Works without JavaScript; result URLs are noindex with a canonical to `/idp-checker/` |
| W5 | Write and publish the two information posts: what an IDP looks like; IDPs for motorcycles and scooters | M | Chapter 15, section 9.7 | — | Live, linked from the guide page |
| W6 | Finish the other 33 Tier 1 country pages with the UK, India and US notes; keep running Tier 2 pages through the quality gate | L | Chapter 7; Chapter 15, sections 4.4 and 7.3 | — | All Tier 1 notes filled |
| W7 | Wave 3 country hubs: USA, New Zealand, Ireland, South Africa. Switch on the USA and South Africa move redirects on launch day | L | Chapter 15, sections 8.8–8.11 | A8 | Facts confirmed before going live |
| W8 | Saudi Arabia and Nigeria hubs, only after the SEO specialist has confirmed who issues IDPs there | M | Chapter 15, sections 8.12–8.13 | A8 | Issuer confirmed in writing; live |

### After every new or rewritten page goes live

1. Run the checks in Chapter 14, section A.
2. Make sure at least 3 other pages link to it, including its hub.
3. If it is a hub, add it to the menu, the footer and `llms.txt` (Chapter 12).
4. Send the URL to the SEO specialist (file 3) so they can request indexing and start tracking it.

---

## Part 6: How to write a new page

You will write the new posts and country hubs from the briefs in this guide. Each brief gives the URL, SEO title, meta description, H1, target searches, outline, facts with sources, and links. Follow this checklist for every page.

**Before you write**

- [ ] Read the brief and the facts table. Open every source link. If a source says something different from the brief, the source wins: note it for the SEO specialist.
- [ ] Look at the top 3 Google results for the main search (use a private browser window). Your page must answer the question more clearly and with more accurate detail than they do.

**While you write**

- [ ] **Answer first.** Directly under the H1, write a 40–60 word paragraph that answers the main question on its own. Google snippets and AI answers quote this paragraph.
- [ ] **Headings as questions people ask**, for example "How much does an IDP cost in Canada?"
- [ ] **One fact per sentence, with numbers and names:** "In the UK, the IDP costs £5.50 at PayPoint."
- [ ] **Tables** for fees, documents and comparisons. Build them as HTML tables, never as images.
- [ ] **Plain, short sentences.** No filler such as "In today's world" or "It is important to note".
- [ ] **Spelling:** pages for Indian, UAE, Malaysian, Pakistani, Saudi and Nigerian readers use "license" in the URL, title and H1. UK pages use "licence". In body text, use the official name where you quote it (India's Parivahan says "Driving Licence").
- [ ] **No year** in the title, H1 or URL. Keep the facts current instead.
- [ ] **IDPA's product:** only through the honest product box (Chapter 1, section 4). On country hubs, the official steps always come first and the box comes after them.
- [ ] **Links out:** 3–6 links to related pages on the site, with descriptive anchor text. Plus official source links.
- [ ] **Sources** list at the end: official pages only (government, the official issuer, embassies, UNECE).
- [ ] **Author** (a real person) and the line "Reviewed by {name}, {role}" (owner file E4).
- [ ] **Images:** your own screenshots or the owner's photos, saved as WebP under 150 KB, with a descriptive file name (`parivahan-sarathi-idp-step-1.webp`) and alt text. Never stock photos of fake permits.
- [ ] **Length** as the brief says. Never copy a paragraph from another page.

**Before you publish**

- [ ] Save as a draft and send the link to the SEO specialist for the fact check (file 3). Fix what they find.
- [ ] Paste the SEO title, meta description and H1 exactly as in the brief.
- [ ] Add the links **to** the new page from at least 3 pages, including its hub.
- [ ] Publish, run the checks in Chapter 14, and send the URL to the SEO specialist.

---

## The chapters

Chapters 1 to 15 hold the full instructions and page content. They are numbered by topic. Part 5 gives the order to do them in.

| Chapter | Topic |
|---|---|
| 1 | Trust, accuracy and honest wording (do first) |
| 2 | Indexing, sitemaps, Yoast settings and languages |
| 3 | Redirects |
| 4 | Core pages: homepage, pricing, about, contact, FAQ, legal |
| 5 | The India page and India posts |
| 6 | The UK page and the UK visitor page |
| 7 | The 241 country pages: template, fields and rewrites |
| 8 | Blog posts: rewrites, merges and new posts |
| 9 | Structured data (schema) |
| 10 | Speed, images and security |
| 11 | Internal links, menus, footer and breadcrumbs |
| 12 | AI search set-up (llms.txt, AI crawlers, Bing) |
| 13 | Links and reputation (done by the SEO specialist) |
| 14 | Quality checks before marking a page done |
| 15 | Site structure, the master page list and the worldwide pages |

---

## Chapter 1: Trust, accuracy and compliance fixes (do these first)

**Priority: CRITICAL. Do this before any other SEO work.**

### Why this comes first

e-idpa.com sells travel documents, so it is a "Your Money or Your Life" (YMYL) site. Google holds YMYL sites to the highest standard for accuracy and trust. Right now the site contradicts itself:

| What the site says in its footer, FAQ and legal pages | What the site says in its headings, feature lists and body copy |
|---|---|
| "a private translation of a valid national driver's license… not issued by any government… does not grant legal driving rights" | "Approved by the UN" (242 pages), "backed by the United Nations" (241 pages), "UN-approved", "UN-regulated", "official", "allows you to legally drive" |
| "IDPA is an independent travel documentation service and is not a government agency" | "World's #1 IDP Choice", "trusted global authority in issuing IDPs", "IDPA provides legally issued IDPs" |

**Why this matters**

- **Google:** search quality raters are told to give the lowest rating to pages that mislead users about what a product is. Google's spam and misrepresentation policies cover the same problem. The sharp sitewide drop in impressions shown in Search Console fits a sitewide quality reassessment. Every other fix in this report will underperform while these claims stay live.
- **Law:** unsubstantiated claims are a legal risk in both target markets.
  - **UK:** the CMA (Digital Markets, Competition and Consumers Act: misleading actions and omissions) and the ASA (CAP Code, which requires proof for objective claims and superlatives).
  - **India:** the CCPA (Consumer Protection Act and the Guidelines for Prevention of Misleading Advertisements).
- **Conversions:** a visitor who finds the disclaimer after reading "UN-approved" is likely to bounce or ask for a chargeback.

**What to do:** use the wording the owner approved in owner file Part B (B1–B5) and follow the claim decisions in owner file A1. Where the owner changed a text, use the owner's version. The replacement copy keeps the sales message and the "International Driving Permit" search keyword, but describes the product truthfully.

---

### 1. Naming rule for the whole site (give this to every writer)

| Use this | When |
|---|---|
| **International Driving Permit (IDP)** | Only for the **official** permit issued under the UN road traffic conventions. In the UK it is sold at PayPoint stores; in India it is issued by the RTO. |
| **IDPA International Driving Document** (or "IDPA licence translation") | For **IDPA's own product**. |
| **Never write** | "our IDP", "IDPA-issued IDP", "UN-approved", "UN-regulated", "backed/approved by the United Nations", "official", "legally issued", "allows you to legally drive", "globally accepted", "accepted everywhere", "World's #1", "lowest price", "trusted by police". |

The brand name "International Driving Permit Association" can stay as it is.

---

### 2. Sitewide template blocks (fix once, fixes about 240 pages)

> **Owner file:** B4 (wording for T1–T5, T8 and T9), A2 (testimonials, T6–T7), B1 (the short disclaimer).

These sentences come from shared Elementor templates and widgets: the country-page template, the testimonial slider, the feature list and the hero. Change them in the template itself, not page by page.

**How to find the template:** WordPress admin → **Templates → Saved Templates** (and **Theme Builder** if you use Elementor Pro). Open the template used by the `/…-permit/` pages and edit the widgets below.

| # | Find this exact text | Replace with this |
|---|---|---|
| T1 | Ensure smooth travel with a United Nations-regulated International Driver's Permit (IDP) – your globally recognized proof of a valid driver's license. | Check the official International Driving Permit rules for your destination, then order a 12-language translation of your driving licence if it helps your trip. |
| T2 | Lowest price guarantee · Approved by the UN · Rent cars easily · Simple & fast application · Valid from 1 to 5 years · Global express shipping (6-item icon list) | Licence translated into 12 languages · Digital PDF in minutes, printed booklet by post · Shown together with your original licence · Money-back guarantee (terms apply) · Document validity 1 to 5 years, never beyond your licence · Tracked worldwide delivery |
| T3 | What's included? An International Driving Permit (IDP), backed by the United Nations, confirms you have a valid driver's license from your home country. | What's included? A printed booklet and a digital PDF that translate the details on your driving licence (name, photo, licence categories) into 12 languages. Always carry it with your original licence. |
| T4 | Get your IDP, recognized in 150+ countries, with your name, photo, and driver info in 12 major languages. | Your name, photo and licence details translated into 12 major languages, ready as a PDF within minutes of approval. |
| T5 | Start Application Express Processing • Lowest price guarantee • Free replacements Driving Legally IDP ensures legality. | Start application · Express processing · Free replacements. Important: this is a translation, not a government-issued IDP. [Check if your destination needs an official IDP →] (link to `/why-do-i-need-an-idp/`) |
| T6 | "Incredible service. 100% accepted worldwide! I've been using the IDA since 2019, and it's recognized everywhere! …" | **Delete this testimonial.** It names a different company ("the IDA") and claims use from before IDPA existed. Replace the whole testimonial slider with the **Trustpilot TrustBox widget** (Trustpilot plugin → Widgets → "Carousel" or "Slider"), so every review shown is real and verifiable. |
| T7 | "I used the IDP in Australia, and everything was accepted smoothly at the rental car station with no issues." | Delete it, unless you can link it to a real, named customer review. If you can, show it through Trustpilot. |
| T8 | Get approved: Await confirmation and you're all set! | Receive your document: download your PDF, and the printed booklet ships by tracked post. |
| T9 | Check in seconds if you need an International Driving Permit. Use the form to quickly check if you need an international permit, based on the United Nations Road Traffic Convention. | Check in seconds whether your destination asks for an International Driving Permit. Results are based on the UN road traffic conventions and official government guidance. Always confirm with the official source shown in your result. |

**Short disclaimer:** add this line (12–13 px, grey) directly under **every** "Start application" button sitewide:

```text
IDPA is a private company. Our International Driving Document is a translation of your licence, not a government-issued International Driving Permit, and it does not replace one where the law requires it.
```

Keep the long footer disclaimer as it is.

---

### 3. Body copy on individual pages: find and rewrite

> **Owner file:** A1 (which claims go), C12 (numbers you may show), C14 (prices).

Many country pages and posts contain claims in their own body text. Use the search below to find every page, then rewrite each sentence following the rules in section 1.

#### 3a. Search the database

Elementor stores page content in `wp_postmeta` (`_elementor_data`), not only in `wp_posts`, so search both tables. In cPanel or SiteGround Site Tools → phpMyAdmin, or with WP-CLI:

```bash
wp db query "SELECT p.ID, p.post_type, p.post_name FROM wp_posts p JOIN wp_postmeta m ON m.post_id=p.ID AND m.meta_key='_elementor_data' WHERE p.post_status='publish' AND m.meta_value REGEXP 'UN-approved|UN-regulated|United Nations-regulated|backed by the United Nations|approved by the United Nations|Approved by the UN|legally issued|globally accepted|World.s #1|India.s #1|leading IDP|Lowest price guarantee|Trusted by police|IDA since' ORDER BY p.post_type, p.post_name;"
```

```bash
wp db query "SELECT ID, post_type, post_name FROM wp_posts WHERE post_status='publish' AND post_content REGEXP 'UN-approved|UN-regulated|backed by the United Nations|approved by the United Nations|legally issued|globally accepted|leading IDP|IDA since';"
```

If your table prefix is not `wp_`, change it.

#### 3b. Phrases to remove or rewrite

The counts below come from the crawl of the English site.

| Phrase found | Pages | What to do |
|---|---|---|
| "Approved by the UN" | 242 | Template T2 fixes this. |
| "United Nations" (various) | 256 | Keep only factual mentions of the conventions, for example "Japan recognises IDPs issued under the 1949 Geneva Convention". Delete every sentence that links IDPA's product to the UN. |
| "official" (about IDPA's document) | 300+ | Change "official translation" to "translation". Change "official International Driving Permit IDP" (when it means IDPA) to "IDPA International Driving Document". |
| "allows you to legally drive" / "legally drive" (about IDPA's document) | 70 | Rewrite as: "Whether you can drive legally depends on your licence and the local rules; see the requirements above." |
| "UN-regulated" / "UN-approved" | 9 | Delete. |
| "IDPA provides legally issued IDPs", "IDPA issues a valid, globally accepted International Driving Permit", "Only the UN-regulated IDP issued by authorized providers such as IDPA is legally…", "If your IDPA-issued IDP follows this format, it's valid in…" | about 40 | Delete the sentence. Replace it with the honest product paragraph in section 4. |
| "An international driving license (IDL) is not a legally recognized document and cannot replace a valid IDP" | 16 | This is true, but by the site's own definition IDPA's product is a translation, so the sentence contradicts the offer. Keep it and add straight after it: "IDPA's International Driving Document is also a translation; see what it can and cannot do below." |
| "recognized in 141 / 150+ / 165 countries", "accepted in 140+ countries" | 30+ | These numbers describe official IDPs. Write "Official IDPs are recognised in more than 140 countries" and never apply the number to IDPA's document. |
| "World's #1 IDP Choice", "India's #1 IDP Choice", "world's leading IDP issuer" | 3 | Delete. These are unsubstantiated superlatives. |
| "Lowest price guarantee" | 242 | Delete. It is false in both target markets: the official IDP costs £5.50 at PayPoint and about ₹1,000 at an RTO. |
| "Trusted by police & rentals", "Globally accepted standard" | /pricing/ | Replace with: "Helps rental staff and police read your licence" and "Translation in 12 languages". |
| "If it's not accepted, you don't pay" | /pricing/ | Replace with: "Money-back guarantee: if a rental company or authority in a country listed in our Acceptance Checker refuses the document, we refund you. [See terms]" and link to `/refund-policy/`. Only keep this if the refund policy really works this way. |

#### 3c. Page-specific content bugs found in the crawl

| Page | Problem | Fix |
|---|---|---|
| `/algeria-permit/` | Contains a copied Libya section (heading "International Driving Permit Libya" and Libya facts). | Delete the Libya block and write Algeria-only facts. |
| `/surin-permit/` | The country is shown as "Surin". | Rename to Suriname everywhere, then change the slug (see the redirects file). |
| `/bahrain-permit/` | No H1. | Add the H1 from `data/country-pages-rewrite.csv`. |
| `/japan-permit/` | Sells an "IDP online" for Japan. Japan only accepts the official 1949 IDP issued in the country that issued your licence. | Rewrite using the Japan copy in Chapter 7. Remove the "apply" CTA as a way to drive in Japan, and replace it with "Get the official IDP" links (PayPoint for the UK, Parivahan for India). |
| `/about-us/` | Counter widgets show "0+" in the HTML that Google reads, because the numbers only animate with JavaScript. | Replace the counter widgets with plain heading text (for example "180,000+ customers"). Only use figures you can prove from order records. |
| `/pricing/` | Every validity tab shows "$69 / $49", but the Product schema says EUR (€44–€79). | Show the real price for each tab (see Chapter 9, Product section). |
| `/pricing/` and the homepage | The pricing block HTML is repeated 4 times (desktop, tablet, mobile and tab copies). | Keep one responsive pricing widget. This also helps speed. |

---

### 4. Honest product paragraph (reuse on every page that sells)

> **Owner file:** B2. The 12 languages and the product facts come from C14.

Paste this wherever a page currently says IDPA issues IDPs:

```text
What is the IDPA International Driving Document?
It is a printed booklet and digital PDF that translates the information on your national driving licence (your name, photo, date of birth and licence categories) into 12 languages, including English, French, Spanish, Arabic, Russian and Chinese. Rental desks and police officers often use a translation like this to read a licence that is not written in their language.

What it is not
It is not a government-issued International Driving Permit (IDP) under the 1926, 1949 or 1968 UN conventions, and it does not give you any right to drive. Where a country's law requires an official IDP (for example Japan), you must get the official IDP from the country that issued your licence: from a PayPoint store in the UK, or from your RTO in India.

When people use it
- As a translation where a country or rental company asks for one, or accepts one
- As a backup copy of your licence details while travelling
- When you need a translation quickly and the official IDP is not required for your trip
```

---

### 5. Official IDP vs IDPA document: comparison table (required on 6 pages)

> **Owner file:** B3.

Place this table on:

- the homepage
- /pricing/
- /international-driving-license-india/ (new)
- /international-driving-permit-uk/ (new)
- /blog/international-driving-permit-vs-international-driving-licence-whats-the-difference/
- /blog/is-online-international-driving-permit-legitimate/

Build it as an HTML table (Elementor "Text Editor" widget → Code view), not an image, so Google and AI search can read it.

```html
<table class="idpa-compare">
  <caption>Official International Driving Permit vs IDPA International Driving Document</caption>
  <thead>
    <tr><th scope="col"></th><th scope="col">Official IDP</th><th scope="col">IDPA International Driving Document</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Who issues it</th><td>The authorised body in the country that issued your licence (UK: PayPoint stores; India: your RTO via Parivahan)</td><td>IDPA, a private translation service</td></tr>
    <tr><th scope="row">Legal status</th><td>Recognised under the UN road traffic conventions (1926, 1949 or 1968)</td><td>A translation of your licence; not a government document and not a convention IDP</td></tr>
    <tr><th scope="row">Meets a legal IDP requirement?</th><td>Yes</td><td>No</td></tr>
    <tr><th scope="row">Typical cost</th><td>UK £5.50 · India about ₹1,000</td><td>From €44 (digital) / €59 (digital + printed)</td></tr>
    <tr><th scope="row">How you get it</th><td>UK: in person at a PayPoint store · India: online form, then RTO visit</td><td>Fully online; PDF in minutes, booklet by post</td></tr>
    <tr><th scope="row">Validity</th><td>1949 type: 12 months · 1968 type: up to 3 years (UK) · India: 1 year</td><td>1 to 5 years, never beyond your licence expiry</td></tr>
    <tr><th scope="row">Best for</th><td>Countries where the law requires an IDP (e.g. Japan)</td><td>Rental desks and checks where a licence translation is accepted or helpful</td></tr>
  </tbody>
</table>
```

```css
/* Elementor → Site Settings → Custom CSS (or child theme style.css) */
.idpa-compare{width:100%;border-collapse:collapse;font-size:15px}
.idpa-compare caption{font-weight:700;text-align:left;margin-bottom:8px}
.idpa-compare th,.idpa-compare td{border:1px solid #e2e2e2;padding:10px;vertical-align:top;text-align:left}
.idpa-compare thead th{background:#f5f7fa}
@media(max-width:600px){.idpa-compare{font-size:13px}}
```

---

### 6. FAQ answers to correct (on /idp-faqs/ and the homepage FAQ)

> **Owner file:** B5. If the owner chose A3 = "Remove it", leave out every money-back sentence.

| Question | Replace the current answer with |
|---|---|
| Which countries do not accept your IDP? | Our International Driving Document is a translation, so it never replaces an official IDP where the law requires one. Some countries accept **only** an official IDP issued in the country where your licence was issued; Japan is the best-known example. For those countries, get the official IDP from a PayPoint store (UK licence holders) or your RTO (Indian licence holders). Use our country checker to see the rules for your destination. |
| Is this government-issued? | No. IDPA is a private company and our document is not issued by any government. It is a translation of your national driving licence and must be carried with that licence. |
| Can I rent a car using your International Driving Permit? | Many rental companies accept a licence translation alongside your original licence, but some require an official IDP. Always check your rental company's terms before you travel. If a company in a country listed in our Acceptance Checker refuses our document, our money-back guarantee applies ([terms](/refund-policy/)). |
| Am I required to have an IDP in foreign countries? | It depends on the country, the type of licence you hold and how long you stay. Some countries require an official IDP by law, some accept your licence on its own, and some require a local permit. Check your destination on our country pages, or use the UK government's IDP checker if you hold a UK licence. |

Also delete the existing statement that the IDP "is not recognised in South Korea, Taiwan and Hong Kong". It is wrong for official IDPs and confuses readers.

---

### 7. E-E-A-T trust signals to add

> **Owner file:** company details C1–C5, contact C7–C9, Trustpilot C11, team C13, "Reviewed by" person E4. The editorial policy page brief is in Chapter Chapter 15, section 9.4.

**On /about-us/ and in the footer:**

- [ ] Registered company name exactly as registered, company number, and registered office (71-75 Shelton Street, Covent Garden, London WC2H 9JQ). Also add a line such as "Correspondence address", because Shelton Street is a known virtual-office address and hiding that hurts trust.
- [ ] Real people: a "Who we are" block with 2–4 named team members (photo, role, LinkedIn).
- [ ] An editorial policy page: who writes the guides, which official sources are used (gov.uk, Parivahan, embassy sites), and how often facts are checked. Show "Reviewed by {Name}, {role}" on every guide.
- [ ] Trustpilot rating widget (real score) near the CTAs, with a link to the Trustpilot profile.
- [ ] Contact: WhatsApp +44 7557 326619, support@e-idpa.com, and response times.

**On every blog post and country page:**

- [ ] Byline with a real person (not "Customer Service" or "International Driving Permit Association"). Set this up in WordPress → Users → create a real user per writer, add a bio and photo (Gravatar or Simple Local Avatars plugin), then reassign posts.
- [ ] Change the author slug `barry-growthtrip-com`, which exposes a login name:

  ```bash
  wp user list --fields=ID,user_login,user_nicename,display_name
  ```

  ```bash
  wp user update <ID> --user_nicename=idpa-editorial
  ```

  Then enable the commented author redirect in `htaccess-redirects.txt` (Appendix B3).
- [ ] A "Sources" list at the end of each guide, with links to gov.uk, parivahan.gov.in, the relevant embassy or transport authority, and the UNECE convention page.

---

## Chapter 2: Indexing, crawling, sitemaps, canonicals and languages

**Priority: CRITICAL / HIGH**

### The problem in one paragraph

Google is shown about **5,300 URLs**:

- 4,304 page URLs
- 720 post URLs
- archives
- 2,512 images

But the site only has about **330 real English pages**. Around **4,000 URLs are partial machine translations**: 15 languages, each with English titles and meta descriptions and mixed English body text. Utility pages, thin archives and duplicates are in the sitemap too. Google spends its crawl budget on these and judges site quality partly on them.

That is why important pages are not being indexed:

| Page | Google status |
|---|---|
| `/apply-international-driving-license-online/` | Crawled, currently not indexed |
| `/blog/idp-renewal-in-india/` | Crawled, currently not indexed |
| `/blog/international-driving-license-dubai-for-indians/` | Crawled, currently not indexed |
| `/india-permit/` | Discovered, currently not indexed |
| UK guide | Discovered, currently not indexed |
| `/blog/international-driving-license-kerala/` | Discovered, currently not indexed |
| `/japan-permit/` | Unknown to Google |
| `/blog/international-driving-permit-hyderabad/` | Unknown to Google |

Fix the index, then the pages that matter get crawled and indexed.

---

### A. Languages (TranslatePress): owner file A4

> **Owner file:** A4 says which option to use. Do Option A unless the owner ticked Option B.

**Current state:**

- 16 languages in subfolders: `/ar/ /bn/ /zh/ /nl/ /fr/ /de/ /hi/ /pt_pt/ /es/ /ur/ /ru/ /ja/ /vi/ /tr/ /it/`, plus English.
- About 269 URLs per language.
- On every language version:
  - SEO titles, meta descriptions and `og:` tags are still in English.
  - Body text is a mix of English and machine translation. For example, `/fr/saint-vincent-and-the-grenadines-permit/` is mostly English.
  - hreflang is duplicated (`en-US` and `en`, `bn-BD` and `bn`, and so on) and there is no `x-default`.

Google sees these pages as thin, near-duplicate pages. They do not help in India or the UK, where people search in English.

#### Option A (recommended): remove the unfinished languages now and redirect them

This is the cleanest option: one change, nothing left half-done.

1. **Check first.** In Google Search Console → Performance → Pages, filter by URL containing `/it/`, then `/fr/`, `/de/`, `/es/` and so on. If a language earns real clicks (more than about 20 a month), keep that language and use Option B for it alone.
2. **Remove the languages.** WordPress → Settings → TranslatePress → General → All Languages → remove every language except English. Save.
3. **Add the redirect.** Put this in `.htaccess` above `# BEGIN WordPress`. First check the slugs in TranslatePress → General, in the "Slug" column, and make sure they match.

   ```apache
   # Removed machine-translated languages → English version of the same page
   RewriteEngine On
   RewriteRule ^(ar|bn|zh|nl|fr|de|hi|pt_pt|pt|es|ur|ru|ja|vi|tr|it)/(.*)$ https://e-idpa.com/$2 [R=301,L,NC]
   RewriteRule ^(ar|bn|zh|nl|fr|de|hi|pt_pt|pt|es|ur|ru|ja|vi|tr|it)/?$ https://e-idpa.com/ [R=301,L,NC]
   ```

4. **Keep the language switcher off.** With only one language, TranslatePress shows no switcher, outputs no hreflang and adds nothing to the sitemap. That fixes the duplicate hreflang problem automatically.
5. **Bringing a language back later.** Re-add it only when, for that language:
   - The body text is 100% human-checked.
   - The SEO title, meta description and URL slug are translated. That needs TranslatePress → Add-ons → **SEO Pack**.
   - The language has search demand. Good first candidates for this business are Arabic (UAE and Saudi Arabia), German, French, Spanish and Italian.

#### Option B: keep the languages for visitors but hide them from Google

Use this only if the owner chose Option B in owner file A4. Add the snippet to the child theme's `functions.php` (or the Code Snippets plugin):

```php
<?php
/**
 * IDPA: noindex every non-English TranslatePress version until it is fully translated,
 * and keep those URLs out of the Yoast sitemap and hreflang.
 */
add_filter( 'wpseo_robots', function ( $robots ) {
    global $TRP_LANGUAGE;
    $default = function_exists( 'trp_get_settings' ) ? trp_get_settings()['default-language'] : 'en_US';
    if ( ! empty( $TRP_LANGUAGE ) && $TRP_LANGUAGE !== $default ) {
        return 'noindex, follow';
    }
    return $robots;
}, 99 );
```

Then, in **TranslatePress → Settings → Advanced**:

- **Hreflang:** disable the hreflang tags (or tick "Show only region-independent hreflang" and set "x-default" to English).
- **SEO Pack → Sitemap:** untick "Include translated URLs in sitemap" (the label varies by version).

Check the result with `view-source:https://e-idpa.com/fr/` → search for "robots". It should read `noindex, follow`.

#### Option B only: hreflang settings once a language is fully translated

- Output **region-independent** codes only: `en`, `fr`, `de`. Remove `en-US`, `bn-BD` and similar. The site targets India, the UK and the whole world with one English version, so `en-US` is wrong.
- Add `x-default` pointing to the English URL.
- Every language version must point back to all the others (return links). TranslatePress does this automatically when the settings above are on.

Example of correct output for one page:

```html
<link rel="alternate" hreflang="en" href="https://e-idpa.com/japan-permit/" />
<link rel="alternate" hreflang="fr" href="https://e-idpa.com/fr/japan-permit/" />
<link rel="alternate" hreflang="x-default" href="https://e-idpa.com/japan-permit/" />
```

**Note on `en_US`:** leave WordPress and TranslatePress set to `en_US`. Changing the default language in TranslatePress can break stored translations, and Google does not use `html lang` or `og:locale` for regional targeting. Target India and the UK with content and links (sections 05 and 06), not with language codes.

---

### B. Yoast SEO settings (exact clicks)

WordPress → **Yoast SEO → Settings**. Use the search box at the top of the settings screen if a menu name differs in your version.

| Setting | Path | Set to |
|---|---|---|
| Products | Content types → Products → "Show Products in search results" | **Off** (the /pricing/ page is the commercial page; product pages are thin and orphaned) |
| 3D FlipBook (post type) | Content types → 3D FlipBook → "Show in search results" | **Off**, except the sample page; set that one page to index in its own Yoast box (see section C) |
| Tags | Categories & tags → Tags → "Show tags in search results" | **Off** |
| Product categories | Categories & tags → Product categories | **Off** |
| Product tags | Categories & tags → Product tags | **Off** |
| Category prefix | Categories & tags → Categories → "Remove the categories prefix" | **On**, so `/category/blog/` becomes `/blog/` (see section E) |
| Author archives | Advanced → Author archives | **On** only after real author profiles exist (Chapter 1, section 7). Until then: **Off** |
| Date archives | Advanced → Date archives | **Off** |
| Format archives | Advanced → Format archives | **Off** |
| Media pages | Advanced → Media pages → "Enable media pages" | **Off** (redirects attachment URLs to the file) |
| Crawl optimisation | Advanced → Crawl optimization | Turn **On**: "Remove shortlinks", "Remove REST API links", "Remove RSD / WLW links", "Remove oEmbed links", "Remove generator tag", "Remove post comments feeds", "Remove category/tag feeds", "Remove search results feeds", "Remove Atom/RDF feeds", "Remove emoji scripts", "Filter search terms" (spam and emoji). **Leave Off**: "Remove global feed" and "Remove unregistered URL parameters" (Facebook and Google click IDs use these). |
| Site representation | Site representation | Organisation → name "International Driving Permit Association (IDPA)", alternate name "IDPA", logo (square, 696 × 696 px or larger). Add social profiles: Facebook, X, Instagram, YouTube, **and the Trustpilot profile URL**. |

---

### C. Pages to set to noindex (Yoast box on each page)

> **Owner file:** A6 (pages to delete, merge or hide).

Edit each page → scroll to the **Yoast SEO** box → **Advanced** → "Allow search engines to show this page in search results?" → **No**. Leave "Should search engines follow links on this page?" on **Yes**.

| URL | Why |
|---|---|
| /agent-login/ | Login page (the same title as /agent-dashboard/) |
| /agent-dashboard/ | Private (302 to login) |
| /manage-profile/ | Account utility |
| /show-details/ | Account utility |
| /download-digital-idp/ | Customer download utility |
| /ts-shipment-tracking/ | Tracking utility |
| /track-order/ | Tracking utility |
| /lets-keep-in-touch/ | Thin form page |
| /idp/ | Thin page; it duplicates the product title |
| /checkouts/ | Checkout step (no H1) |
| /product/international-driving-permit/ | Thin product page (covered by the Products setting above) |
| /product/faster-digital-idp-processing/ | Add-on product ("Fast, URGENT!") |
| The 15 country pages marked **Tier 3b** in `data/country-pages-rewrite.csv` | No real search demand |

**Keep indexed:**

- /3d-flip-book/international-driving-permit-sample/
  - Add an H1: **"International Driving Document Sample (3D Preview)"**.
  - Add 150 words describing each page of the booklet.
  - Label it as the IDPA document.
- The legal pages (privacy, terms, refund, shipping, disclaimer). They are trust signals.

---

### D. XML sitemap: what it must contain afterwards

Open `https://e-idpa.com/sitemap_index.xml`. After A, B and C, it should list only:

- `page-sitemap.xml`: real pages only (core pages, country pages in Tiers 1 and 2, new hubs). Fewer than about 260 URLs.
- `post-sitemap.xml`: about 38 blog and guide posts after the merges.
- `category-sitemap.xml`: /blog/ and /travel-guides/.
- `author-sitemap.xml`: only once real authors exist.

**Must NOT appear:**

- /cart/, /checkout/, /checkouts/, /my-account/
- agent, profile and tracking pages
- /shop/ and /?page_id=10
- /eswatini-permit-2/
- tag archives, `product_cat`, 3d-flip-book archive
- any `/fr/`, `/de/` (and other language) URLs

**Then:**

1. **Google Search Console → Sitemaps.** Remove the old submitted sitemaps, then submit `https://e-idpa.com/sitemap_index.xml` only once.
2. **Bing Webmaster Tools.** Import the site from GSC and submit the same sitemap. Bing data also feeds ChatGPT search.

**Image sitemap:** Yoast includes images automatically. Make sure images have descriptive file names and alt text (see Chapter 10).

---

### E. Canonicals, archives and duplicate URLs

| Problem found | Fix |
|---|---|
| `/shop/` canonical points to `https://e-idpa.com/?page_id=10`, which returns 200 and canonicalises to itself. Page 10 is unpublished. | WooCommerce → Settings → Products → **Shop page**: choose "— Select a page —" (none). Then the redirects in `htaccess-redirects.txt` (Appendix B3) send `/shop/` and `/?page_id=10` to `/pricing/`. |
| `/blog/` and `/travel-guides/` return 200 but canonicalise to `/category/blog/` and `/category/travel-guides/`. | (1) If a WordPress **Page** called "Blog" exists at /blog/, check Settings → Reading → "Posts page". If it is set to that page, change it to "— Select —". (2) Turn on Yoast "Remove the categories prefix" (section B). Yoast then makes `/blog/` and `/travel-guides/` the real archive URLs and 301-redirects the `/category/…` versions. (3) Check that `view-source:https://e-idpa.com/blog/` shows `<link rel="canonical" href="https://e-idpa.com/blog/">`. |
| Three archives share the H1 "Travel Guides": /guides/, /category/blog/, /category/travel-guides/. | Give each its own H1 and intro text (copy in Chapter 4): /guides/ = "International Driving Guides" (the hub), /blog/ = "Driving Abroad Blog", /travel-guides/ = "Country Driving Guides". |
| `/PRICING/` (uppercase) returns 200 with canonical /pricing/. | This is acceptable as it is. Never link to uppercase URLs. |
| `/checkout/` 302 → `/cart/` | This is normal WooCommerce behaviour when the cart is empty. Just keep it out of the sitemap (done by noindex). |
| `/eswatini-permit-2/` duplicates `/eswatini-permit/` | Move it to the bin (Pages → Bin) and 301 it (in the redirects file). |
| Two H1s on most pages: the theme prints the page title as an H1 (for example "About Us", "Pricing", "FAQ", "Home") and the Elementor design adds a second H1. | On each page: Elementor → ⚙ Page Settings → **Hide Title = Yes**. For a sitewide fix, use the snippet below this table. Then check that every page still has **one** H1 from Elementor (change extra Elementor H1 widgets to H2). The homepage must have exactly one H1 (copy in Chapter 4). |

**Snippet: remove the theme's duplicate page-title H1** (Storefront parent theme), for the child theme `functions.php`:

```php
<?php
// Remove the Storefront page-title H1 so Elementor's H1 is the only one
add_action( 'wp', function () {
    remove_action( 'storefront_page', 'storefront_page_header', 10 );
    remove_action( 'storefront_homepage', 'storefront_homepage_header', 10 );
} );
```

---

### F. IndexNow, and asking Google to index pages

**IndexNow (Bing, Yandex and others):** Yoast Premium has it built in. On free Yoast, install the official "IndexNow" plugin (by Microsoft Bing) so every update pings Bing instantly.

**Asking Google to index pages** (Search Console → URL Inspection → Request indexing) is done by the SEO specialist (file 3). When a batch of fixes or new pages is live, send them the list of URLs (Part 5, step H12).

Do **not** install third-party "indexing API" plugins. Google's Indexing API is only for job postings and livestream pages.

---

## Chapter 3: Redirects (301)

**Priority: HIGH**

### The full list

The complete list is in `data/redirects.csv`. It contains 53 rules:

| Rules | What they redirect |
|---|---|
| 4 | Old URLs that now 404 but still appear in Google |
| 8 | New hubs and duplicate tag archives |
| 5 | Merges that stop pages competing with each other |
| 2 | URLs with the year in the slug |
| 6 | Duplicates and junk pages |
| 13 | Country slug fixes |
| 8 | Removed uninhabited territories |
| 7 | Moves into the new country hubs, the pillar and the IDP checker (Chapter 15). Switched on later, one at a time |

The same rules are ready to paste in `htaccess-redirects.txt` (Appendix B3).

### Choose ONE method

| Method | How |
|---|---|
| **A. .htaccess (fastest, no plugin)** | SiteGround Site Tools → Site → File Manager → `public_html/.htaccess`. Paste the contents of `htaccess-redirects.txt` (Appendix B3) **above** the line `# BEGIN WordPress`. Add the language rule from `02-…md` section A as well, if you chose Option A. |
| **B. Redirection plugin (easier to manage)** | Install "Redirection" (by John Godley) → Tools → Redirection → Import/Export → import `data/redirects.csv`. **Before importing, delete the 9 rows whose reason contains "Do this"** (they are listed in step 4 below) and add each one by hand when its condition is met. |

Do not use both methods, or you will create double redirects.

### Order of work

1. **Content first.** Before you redirect a "MERGE" URL, copy its useful sections into the target page (see Chapter 8).
2. **New hub pages next.** Publish `/international-driving-license-india/` and `/international-driving-permit-uk/` before you switch on the redirects that point to them.
3. **Country slug changes.**
   - Edit the page → change the URL slug (for example `viet-nam-permit` → `vietnam-permit`) → Update.
   - Then add the 301.
   - Then update the internal links: Tools → Better Search Replace → search `/viet-nam-permit/` → replace `/vietnam-permit/` → tables `wp_posts` and `wp_postmeta` → run a **dry run** first.
   - Then Elementor → Tools → **Regenerate CSS & Data**.
4. **Nine rules start commented out** (a `#` at the start of the line). Enable each one only when its condition is met:
   - `/sitemap/` → `/countries/`: only once /countries/ has the crawlable A–Z country list (see Chapter 11).
   - `/author/barry-growthtrip-com/` → `/about-us/`: only after the author slug has been changed.
   - Seven moves into the new hubs and tools from Chapter 15 (section 4.1). Switch on each one on the day its new page goes live, after copying the useful text across:

     | Old URL | New URL | Wave |
     |---|---|---|
     | `/blog/how-to-get-an-idp-in-canada/` | `/international-driving-permit-canada/` | 2 |
     | `/blog/international-driving-license-singapore/` | `/international-driving-permit-singapore/` | 2 |
     | `/blog/how-to-get-an-idp-in-the-philippines/` | `/international-driving-permit-philippines/` | 2 |
     | `/travel-guides/how-to-apply-for-an-international-driving-permit-complete-guide/` | `/how-to-get-an-idp/` | 2 |
     | `/travel-guides/international-driving-permit-complete-guide-for-driving-abroad/` | `/idp-checker/` | 2 |
     | `/blog/how-to-get-idp-in-usa/` | `/international-driving-permit-usa/` | 3 |
     | `/blog/idp-in-south-africa/` | `/international-driving-permit-south-africa/` | 3 |

### Rules for any future change

- Never chain redirects (A → B → C). Always point straight to the final URL.
- Never redirect a page to the homepage just because it is deleted. Redirect it to the closest matching page, or let it return 404/410 if nothing matches.
- After any URL change, update the internal links to the new URL. Do not rely on the redirect.

### Check after going live

Run these and confirm each line shows `301` and the right `location`:

```bash
for u in /idp-renewal-in-india/ /what-is-idp-license/ /apply-international-driving-license-online/ /shop/ /eswatini-permit-2/ /viet-nam-permit/ /tag/international-driver-permit-uk/ "/?page_id=10"; do echo "== $u"; curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" "https://e-idpa.com$u"; done
```

**If you chose Option A, also check a language URL:**

```bash
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" https://e-idpa.com/fr/pricing/
```

**Expected:** `301 https://e-idpa.com/pricing/`.

**Also confirm HTTP → HTTPS.** The proxy used for this audit could not test it:

```bash
curl -sI http://e-idpa.com/ | head -3
```

**Expected:** `301` to `https://e-idpa.com/`. If you do not get that, go to SiteGround Site Tools → Security → SSL Manager → **HTTPS Enforce: On**.

---

## Chapter 4: Core pages: titles, meta descriptions, H1s and page copy

**Priority: HIGH**

### Where each field goes

| Field | Where to enter it |
|---|---|
| **SEO title** | Edit page → Yoast SEO box → "SEO title". Delete the variables and paste the text below. |
| **Meta description** | Yoast SEO box → "Meta description". |
| **H1** | The single main heading in Elementor. Set the widget's HTML tag to **H1**. Only one H1 per page; every other heading uses H2 or H3. |
| **URL** | Do not change unless the table says so. |

Character limits used throughout: titles are 60 characters or fewer, and meta descriptions are 160 characters or fewer.

---

### 1. Homepage: https://e-idpa.com/

| Field | Value |
|---|---|
| SEO title | `International Driving Permit Help & Licence Translation \| IDPA` |
| Meta description | `Check if you need an International Driving Permit, how to get the official IDP in the UK or India, and order a 12-language licence translation online.` |
| H1 | `International Driving Permit Help and 12-Language Licence Translation` |
| Remove | The "Home" H1 (theme title, see Chapter 2 section E), "World's #1 IDP Choice", "Ready in Just 5 Minutes" as a heading, the 3 extra copies of the pricing block, and "Trusted Worldwide" |

#### Page copy, top to bottom (replace the current sections in this order)

**1) Hero**

> **Owner file:** B8 (approved hero wording). If A3 = "Remove it", delete "Money-back guarantee (terms apply)" from the trust row.

```text
H1: International Driving Permit Help and 12-Language Licence Translation

Find out in seconds whether your destination needs an official International Driving Permit (IDP), then order IDPA's International Driving Document: a translation of your driving licence into 12 languages, delivered as a PDF in minutes and as a printed booklet by post.

[Button 1] Check my destination   → scrolls to the checker
[Button 2] Order licence translation   → /pricing/

Trust row: [Trustpilot TrustBox "Micro Star" widget] · PDF in minutes · Tracked worldwide delivery · Money-back guarantee (terms apply)

Small grey line: IDPA is a private company. Our document is a translation of your licence, not a government-issued IDP.
```

**2) Checker section**

```text
H2: Do You Need an International Driving Permit?
Choose where your licence was issued and where you are going. We show whether the official IDP is required, which convention applies (1926, 1949 or 1968), and whether a licence translation is accepted.
[Country checker widget]
```

**3) Comparison**

```text
H2: Official IDP or Licence Translation: Which Do You Need?
[Comparison table from Chapter 1, section 5]
```

**4) How it works** (use H3s for the 3 steps)

```text
H2: How to Get Your IDPA International Driving Document
H3: 1. Fill in the form. Enter your licence details and choose digital only or digital + printed.
H3: 2. Upload your licence and photo. Front and back of your licence plus a passport-style photo.
H3: 3. Receive your document. Download the PDF in minutes after approval. The printed booklet ships by tracked post (standard 9–18 business days, express 4–7 business days).
```

**5) Official IDP for UK and Indian drivers** (two cards side by side)

```text
H2: Getting the Official IDP in the UK or India
Card 1 → H3: UK licence holders: Buy the official IDP at a PayPoint store for £5.50. [How it works →] (/international-driving-permit-uk/)
Card 2 → H3: Indian licence holders: Apply through Parivahan Sarathi and your RTO. [Step-by-step guide →] (/international-driving-license-india/)
```

**6) Popular destinations.** These must be plain text links in HTML (not JavaScript), 18 links.

```text
H2: Driving Rules for Popular Destinations
Japan · Thailand · USA · UAE · Australia · Turkey · Spain · France · Italy · Greece · Portugal · Singapore · Malaysia · Indonesia (Bali) · Sri Lanka · Nepal · New Zealand · Canada
[See all countries A–Z →] (/countries/)
```

Anchor text format for each link: "Driving in Japan" → /japan-permit/, and so on.

**7) Pricing.** ONE pricing widget only.

```text
H2: Prices
Digital only from €44 · Digital + printed from €59 · Validity 1, 2, 3 or 5 years (never beyond your licence) · Express processing +€10
[See all prices →] (/pricing/)
```

**8) Why IDPA**

```text
H2: Why Travellers Choose IDPA
H3: Clear about what you get: we tell you when you need the official IDP instead of our document.
H3: Fast: PDF within minutes of approval, 24/7.
H3: Real support: WhatsApp and email support in several languages.
H3: Money-back guarantee: see the terms on our refund policy.
H3: Secure payments: card payments processed by our payment provider; we never store card numbers.
```

**9) Latest guides.** Six post cards with crawlable links, for example:

- Japan with a UK licence
- Delhi IDP
- Dubai for Indians
- Do I need an IDP?
- IDP vs licence
- Is an online IDP legit

**10) FAQ.** H2 "Frequently Asked Questions", with 6 Q&As (use the corrected answers from Chapter 1, section 6) plus:

```text
Q: How long does it take?
A: After approval, the digital document is usually ready within minutes. Printed booklets ship by tracked post: standard 9–18 business days, express 4–7 business days.

Q: How much does it cost?
A: From €44 for a digital-only document valid for 1 year, or €59 for digital plus printed. See all options on our pricing page.
```

---

### 2. Pricing: https://e-idpa.com/pricing/

> **Owner file:** C14 (prices, add-ons and delivery times: if the owner corrected any figure, use the owner's figure everywhere, including the schema in Chapter 9), A7 (₹ and £ display), A3 and C15 (refund wording).

| Field | Value |
|---|---|
| SEO title | `IDPA Prices: International Driving Document From €44` |
| Meta description | `Digital licence translation from €44, or digital plus printed booklet from €59, valid 1 to 5 years. Express processing and tracked worldwide delivery.` |
| H1 | `International Driving Document Prices` (remove the second H1 "Pricing") |

**Copy and fixes**

1. **Price table.** Show the **real price for every validity tab**. Right now every tab shows "$69 / $49". Use the same currency the customer will pay:

   | Validity | Digital + printed | Digital only |
   |---|---|---|
   | 1 year | €59 | €44 |
   | 2 years | €64 | €49 |
   | 3 years | €69 | €54 |
   | 5 years | €79 | €65 |

   Add-ons: urgent processing +€10 · Standard shipping €20 (9–18 business days) · Express shipping €40 (4–7 business days).

2. **Currency.** In the multicurrency plugin, add **INR** and keep **GBP**. Turn on "auto-detect currency by visitor location" so Indian visitors see ₹ and UK visitors see £. The plugin must work with the page cache (see Chapter Chapter 10, section 3). Whatever currency is shown must match the Product schema (Chapter 9).
3. **Replace the feature bullets** using the T2 copy in Chapter 1 section 2, and the "Trusted by police" and "If it's not accepted, you don't pay" copy in Chapter 1 section 3b.
4. **Under the table, add:**
   - H2: `What You Get`, using the honest product paragraph from Chapter 1 section 4.
   - H2: `Official IDP vs IDPA Document`, using the comparison table.
   - H2: `Pricing FAQ`, with Q&As on refunds, delivery, express processing and replacements.
5. **Promo code.** Show IDP5OFF only in a banner, never in the title or meta description.

---

### 3. What is an IDP: https://e-idpa.com/why-do-i-need-an-idp/

This URL already ranks #1 for "idp meaning". Keep the URL. It becomes the single "what is an IDP" page; `/blog/what-is-idp-license/` merges into it.

| Field | Value |
|---|---|
| SEO title | `What Is an International Driving Permit? IDP Meaning & Uses` |
| Meta description | `An International Driving Permit (IDP) is a UN-convention translation of your licence issued in your home country. See who needs one and how to get it.` |
| H1 | `What Is an International Driving Permit (IDP) and Do You Need One?` |

**Outline** (target length 1,500–1,800 words)

1. **Answer block.** Put this first, directly under the H1, in a 45–60 word paragraph. It is the text Google snippets and AI answers quote.

   ```text
   An International Driving Permit (IDP) is a booklet that translates your national driving licence into several languages. It is issued under a United Nations road traffic convention (1926, 1949 or 1968) by an authorised body in the country that issued your licence, and it is only valid together with that licence.
   ```

2. H2 `What an IDP Is (and Is Not)`
3. H2 `The Three IDP Types: 1926, 1949 and 1968`. Use a table: convention / validity / example countries that use it.
4. H2 `Who Issues the IDP in Your Country`. Use a table:

   | Country | Who issues the IDP |
   |---|---|
   | UK | PayPoint |
   | India | RTO via Parivahan |
   | USA | AAA and AATA |
   | Canada | CAA |
   | Australia | State motoring clubs (NRMA, RACV and others) |
   | South Africa | AA |
   | Philippines | AAP |

5. H2 `When You Need an IDP`, covering:
   - legal requirement
   - rental company rules
   - licences not in English or not in the Roman alphabet
6. H2 `IDP vs Licence Translation`. Use the comparison table plus 2 sentences on IDPA.
7. H2 `How Long an IDP Lasts`. Link to /blog/how-long-does-an-idp-last/.
8. H2 `FAQs`, with 5 questions.

**Internal links out:** /international-driving-permit-uk/, /international-driving-license-india/, /countries/, /blog/international-driving-permit-vs-international-driving-licence-whats-the-difference/.

---

### 4. Countries directory: https://e-idpa.com/countries/

| Field | Value |
|---|---|
| SEO title | `IDP Requirements by Country: A–Z List of Destinations` |
| Meta description | `Find the International Driving Permit rules for any country: which convention applies, whether your licence is accepted and what rental firms ask for.` |
| H1 | `International Driving Permit Requirements by Country` |

**Must have:** a plain HTML A–Z list of **every Tier 1 and Tier 2 country page**, grouped by region with H2s: Europe, Asia, Middle East, Africa, North America, Central America & Caribbean, South America, Oceania.

The current "Browse Countries" region tabs are built with JavaScript and Google cannot follow them. Build the list as static links with an Elementor "Icon List" or "Text Editor" widget, or use the shortcode in Chapter 11.

Remove the "World's #1 IDP Choice" text from this page.

---

### 5. Guides hub and blog archives

| URL | SEO title | Meta description | H1 | Intro text (80–120 words, unique) |
|---|---|---|---|---|
| /guides/ | `International Driving Guides for Travellers \| IDPA` | `Country driving guides, IDP how-tos and car rental tips for UK and Indian travellers, written from official government sources.` | `International Driving Guides` | Explain the three groups: (1) Getting an IDP (UK, India, USA…), (2) Driving in a country, (3) Car rental and rules. Link to each group. |
| /blog/ (category "Blog": edit the category → Yoast tab) | `Driving Abroad Blog: IDP Tips & Rules \| IDPA` | `Practical articles on International Driving Permits, licence rules and renting a car abroad, for drivers from the UK, India and beyond.` | `Driving Abroad Blog` | Short intro plus links to the India hub and the UK hub. |
| /travel-guides/ (category "Travel Guides") | `Country Driving Guides for Tourists \| IDPA` | `In-depth driving guides for popular destinations: road rules, tolls, speed limits, IDP requirements and car rental tips.` | `Country Driving Guides` | Short intro plus links to Italy, Thailand and others. |

To show a category description as intro text: Posts → Categories → Edit → Description. Your theme or Elementor archive template must output it. In the Elementor Theme Builder archive template, add the "Archive Description" widget.

---

### 6. FAQ page: https://e-idpa.com/idp-faqs/

> **Owner file:** B5, A3.

| Field | Value |
|---|---|
| SEO title | `IDP FAQs: International Driving Permit Questions Answered` |
| Meta description | `Answers to common questions about International Driving Permits and IDPA's licence translation: eligibility, validity, delivery, refunds and acceptance.` |
| H1 | `International Driving Permit FAQs` (remove the extra H1s "FAQ" and "Frequently Asked Questions") |

**Fixes**

- Make every question an **H3** under 4 group headings (H2):
  - About IDPs
  - About Our Document
  - Orders & Delivery
  - Refunds & Support
- Replace the incorrect answers using Chapter 1 section 6.

---

### 7. About: https://e-idpa.com/about-us/

> **Owner file:** B6 (opening paragraph; the founding year comes from C6), C1–C5 (company details), C13 (team), C12 (numbers: show none unless the owner gave them).

| Field | Value |
|---|---|
| SEO title | `About IDPA: Who We Are and What Our Document Is` |
| Meta description | `IDPA is a private company that translates driving licences into 12 languages for travellers. Meet the team, see our company details and how we work.` |
| H1 | `About the International Driving Permit Association (IDPA)` (remove the duplicate "About Us" H1) |

**Opening paragraph** (replaces "trusted global authority in issuing IDPs, compliant with UN regulations and recognized in over 165 countries")

```text
IDPA (International Driving Permit Association) is a private company, founded in 2022, that helps travellers drive abroad with confidence. We publish free, source-checked guides to International Driving Permit rules for more than 200 destinations, and we produce the IDPA International Driving Document: a translation of your national driving licence into 12 languages. We are not a government agency and our document is not a government-issued International Driving Permit. Where the law requires the official IDP, our guides show you exactly where to get it.
```

**Add these sections**

- H2 `Company Details`: legal name, company number, registered office, correspondence address, VAT number if any.
- H2 `Our Team`: named people with photos and roles.
- H2 `How We Check Our Information`: the editorial policy.
- H2 `What Customers Say`: Trustpilot widget.
- H2 `Contact`.

Replace the "0+" animated counters with static text, and only use figures you can prove.

---

### 8. Contact: https://e-idpa.com/contact-us/

> **Owner file:** C7 (email, WhatsApp, phone), C8 (hours and response time), C3–C4 (address).

| Field | Value |
|---|---|
| SEO title | `Contact IDPA: WhatsApp, Email and Support Hours` |
| Meta description | `Contact IDPA support by WhatsApp (+44 7557 326619) or email (support@e-idpa.com) for help with orders, delivery, corrections and refunds.` |
| H1 | `Contact IDPA` (remove the duplicate H1) |

**Add**

- Support hours with time zone (for example "Monday to Sunday, 08:00–22:00 UK time").
- Expected response time.
- Company address block, the same as on the About page.
- Links to /track-order/ and /refund-policy/.

---

### 9. Other existing pages

> **Owner file:** if A3 = "Remove it", use `Refund Policy | IDPA` as the refund page's SEO title and take "money-back guarantee" out of its meta description. Delivery times come from C14.

| URL | SEO title | Meta description | H1 |
|---|---|---|---|
| /dual-verification-system/ | `How to Verify an IDPA Document: Dual Verification` | `Rental companies and authorities can check an IDPA International Driving Document online. See how our two-step verification works and what it confirms.` | `IDPA Dual Verification System` |
| /legal-disclaimer/ | `Legal Disclaimer \| IDPA` | `Important information about what the IDPA International Driving Document is and is not, and how to check official IDP requirements for your trip.` | `Legal Disclaimer` |
| /privacy-policy/ | `Privacy Policy \| IDPA` | `How IDPA collects, uses and protects your personal data, including licence images and payment information, and how to exercise your rights.` | `Privacy Policy` |
| /refund-policy/ | `Refund Policy and Money-Back Guarantee \| IDPA` | `When you can get a refund from IDPA, how the money-back guarantee works, and how to make a request. Clear terms, no hidden conditions.` | `Refund Policy and Money-Back Guarantee` |
| /shipping-policy/ | `Shipping and Delivery Times \| IDPA` | `Delivery options for the printed IDPA booklet: standard 9–18 business days, express 4–7 business days, tracked worldwide. Digital PDF in minutes.` | `Shipping and Delivery Policy` |
| /terms-and-conditions/ | `Terms and Conditions \| IDPA` | `The terms that apply when you use e-idpa.com and order the IDPA International Driving Document, including eligibility, delivery and refunds.` | `Terms and Conditions` |
| /3d-flip-book/international-driving-permit-sample/ | `International Driving Document Sample: 3D Preview \| IDPA` | `Flip through a sample of the IDPA International Driving Document page by page: licence details, photo and translations in 12 languages.` | `International Driving Document Sample (3D Preview)` |

On every legal page, remove the duplicate H1 (theme title plus Elementor heading).

---

### 10. NEW page: https://e-idpa.com/is-idpa-legit/

> **Owner file:** B7 (opening answer), C1–C4 (company details), C13 (team), C15 (refunds).

**Why:** people search "is e-idpa legit" and you rank around position 5. If you do not answer it, review sites and forums will.

| Field | Value |
|---|---|
| SEO title | `Is IDPA (e-idpa.com) Legit? Honest Answers` |
| Meta description | `Is e-idpa.com legit? See who runs IDPA, what our document is and isn't, how refunds work, and real customer reviews before you order.` |
| H1 | `Is IDPA Legit? What We Are, and What We Are Not` |
| Parent / menu | Footer → Company column |
| Length | 800–1,000 words |

**Outline**

1. Answer block, 50 words:

   ```text
   Yes, IDPA is a real, registered company that has served customers since 2022. But it is important to know what we sell: the IDPA International Driving Document is a translation of your licence, not a government-issued International Driving Permit. If your destination legally requires the official IDP, get it from PayPoint (UK) or your RTO (India).
   ```

2. H2 `Who Runs IDPA`: legal name, company number, address, team.
3. H2 `What Our Document Is`: the honest product paragraph.
4. H2 `What Our Document Is Not`.
5. H2 `When You Should Buy the Official IDP Instead`: Japan and other examples, with links to the UK and India hubs.
6. H2 `Refunds and Guarantee`, with a link.
7. H2 `Customer Reviews`: Trustpilot widget with the real score.
8. H2 `How to Spot a Fake "IDP" Website`: no company number, claims of government approval, no physical address, no refund policy.

---

## Chapter 5: NEW India hub page (main India money page)

**Priority: HIGH. This is the page that should rank in India.**

> **Spelling:** slugs, SEO titles and H1s for Indian readers use **"license"**, because that is what India searches (6,600 a month against 320 for "licence"). In body copy, keep the official name "Driving Licence" where you quote Parivahan or the RTO. The full list of India pages and their place in the site is in Chapter 15.

| Field | Value |
|---|---|
| URL | `https://e-idpa.com/international-driving-license-india/` (new WordPress page; publish it, then switch on the 301 from `/apply-international-driving-license-online/`) |
| SEO title | `International Driving License India: Apply, Fees & Documents` |
| Meta description | `How to get an International Driving License in India: apply on Parivahan Sarathi, Form 4A, documents, the ₹1,000 RTO fee, validity and online options.` |
| H1 | `International Driving License in India: How to Apply Online and at the RTO` |
| Primary keywords (India monthly searches) | international driving license india (6,600) · international driving permit india (1,900) · how to get international driving license in india (1,000) · international driving license online (1,000) · international driving license apply online (880) · international driving license price (1,300) · fees (210) · validity (390) · parivahan international driving license (260) · indian driving license valid in which countries (260) |
| Length | 2,200–2,600 words (the top competitor page has about 1,800) |
| Schema | Article + BreadcrumbList + FAQPage (see Chapter 9). Do **not** add HowTo schema; Google no longer shows it. |
| Author | A named person, plus "Reviewed by {name}" (see Chapter 1, section 7) |
| Images | 4–6 screenshots of the Parivahan Sarathi steps (take them yourself), saved as WebP. File names like `parivahan-sarathi-idp-step-1.webp` and alt text like "Parivahan Sarathi: Apply for International Driving Permit menu". |

The writer should check every fact below against parivahan.gov.in and the state transport website before publishing. Fees and documents can differ slightly between states.

---

### Copy-paste page content

```text
H1: International Driving License in India: How to Apply Online and at the RTO

[Answer box, light blue background]
In India, the official International Driving Permit (IDP), often called an international driving license, is issued by your Regional Transport Office (RTO). You apply online on the Parivahan Sarathi portal using Form 4A, pay the government fee of about ₹1,000, and then visit the RTO with your original documents. The permit is valid for one year.

[Key facts table]
| Issued by | Your RTO (Regional Transport Office) |
| Apply at | sarathi.parivahan.gov.in, then an RTO visit |
| Application form | Form 4A |
| Government fee | About ₹1,000 (check your state's fee page) |
| Validity | 1 year from issue, and never beyond your Indian licence |
| Convention | 1949 Geneva Convention format |
| Typical time | Same day to a few working days after your RTO visit (varies by RTO) |

H2: Who Can Apply for an International Driving License in India?
You can apply if:
- You hold a valid permanent Indian driving licence (a learner's licence is not enough)
- You hold a valid Indian passport
- You are travelling abroad (most RTOs ask for a visa and/or ticket as proof)
- The vehicle classes you want on the IDP are already on your Indian licence (for example LMV for cars, MCWG for motorcycles)
Apply to the RTO that has jurisdiction over your current address or the RTO that issued your licence, as your state's rules require.

H2: Documents Required
Prepare self-attested copies, and take the originals to the RTO:
- Form 4A: application for an International Driving Permit (filled in online on Sarathi)
- Valid Indian driving licence
- Valid passport
- Visa for the country you are visiting (if that country needs one)
- Air ticket or travel itinerary
- Form 1A medical certificate signed by a registered doctor (most RTOs ask for it)
- Recent passport-size photographs (usually 2–4)
- Proof of address, if your current address differs from your licence
- Fee payment receipt

[Tip box] Your name and date of birth must match exactly on your licence and passport. Mismatches are the most common reason for delays.

H2: How to Apply on Parivahan Sarathi: Step by Step
1. Go to sarathi.parivahan.gov.in and choose your state.
2. Open "Driving Licence Related Services" and select "Apply for International Driving Permit".
3. Enter your driving licence number and date of birth, then fetch your licence details.
4. Fill in Form 4A: passport number, visa details, travel dates and the countries you will visit.
5. Upload your photo, signature and supporting documents in the sizes the portal asks for.
6. Pay the fee online (card, UPI or net banking) and save the receipt.
7. Book an RTO appointment slot if your state requires one.
8. Visit the RTO with all originals. After verification, the IDP is issued in person or by post, depending on your RTO.
[Screenshot of each step, with alt text]

H2: International Driving License Fees in India
| Item | Typical cost |
| Government fee for the IDP | About ₹1,000 |
| Medical certificate (Form 1A) | Doctor's fee, varies |
| Photographs and copies | Small extra cost |
| Agent or consultant (optional) | Varies; not required |
Pay the government fee only through Parivahan or at the RTO. You do not need an agent.
[Link: Full breakdown of costs → /blog/international-driving-license-price-registration/]

H2: How Long Does It Take?
Most RTOs issue the IDP on the day of your visit or within a few working days. Apply at least 2–3 weeks before you fly, to allow for appointment slots and document checks.

H2: Validity and Renewal
An Indian IDP is valid for one year from the date of issue and can never be valid longer than your Indian driving licence. It cannot be extended: when it expires, you apply for a new one. If you are already abroad, contact the RTO that issued your licence or the Indian embassy or consulate, as the process differs by state.
[Link: International driving license renewal in India → /blog/idp-renewal-in-india/]

H2: Indian Driving Licence: Valid in Which Countries?
Several countries let short-term visitors drive on a valid Indian licence printed in English, often for up to 12 months. Rental companies may still ask for an IDP, so carrying one is the safe choice.
| Country | Can visitors use an Indian licence? | Notes |
| United Kingdom | Yes, for up to 12 months | Must be a valid full licence → /blog/can-i-drive-in-uk-with-indian-license/ |
| USA | In many states | Rules vary by state; many rental firms ask for an IDP |
| Australia | Yes, as a temporary visitor | Licence must be in English or translated; rules vary by state |
| New Zealand | Yes, for up to 12 months | Licence must be in English or translated |
| Singapore | Yes, for up to 12 months | IDP or translation needed if the licence is not in English |
| South Africa | Yes | Licence must be in English with your photo and signature |
Always check the official transport authority of the country before you travel.

H2: Countries Where Indian Drivers Need an International Driving Permit
Get the official IDP from your RTO before visiting countries such as:
- Japan: only the official 1949 IDP issued in India is accepted; translations are not
- United Arab Emirates (Dubai, Abu Dhabi) → /blog/international-driving-license-dubai-for-indians/
- Thailand → /thailand-permit/
- Italy, Spain and Greece → country pages
- Most countries where your licence is not in the local language
[Link: Check any country → /countries/]

H2: Can You Get an International Driving License Online in India?
Partly. You fill in the application and pay online on Parivahan Sarathi, but you must visit the RTO, and the RTO issues the official IDP.
Websites that promise an "international driving license online in 5 minutes" sell a private translation of your licence, not the official IDP. IDPA's International Driving Document is one of these, and we are open about it:
[Comparison table from Chapter 1 section 5]
When our document helps: as a quick 12-language translation to show at rental desks, as a backup copy, or when your trip does not legally require the official IDP.
When it does not: in countries such as Japan, where the law requires the official IDP from your RTO.
[Button] Order a licence translation → /pricing/
[Small grey line] IDPA is a private company. Our document is not a government-issued International Driving Permit.

H2: International Driving License by City
Step-by-step guides for your local RTO:
- Delhi → /blog/how-to-get-international-driving-permit-in-delhi/
- Mumbai → /blog/international-driving-license-mumbai/ (new)
- Bangalore → /blog/international-driving-license-bangalore/ (new)
- Hyderabad → /blog/international-driving-permit-hyderabad/
- Chennai → /blog/international-driving-license-chennai/ (new)
- Kerala → /blog/international-driving-license-kerala/
- Pune → /blog/international-driving-license-pune/ (new)

H2: Common Reasons Applications Are Delayed or Rejected
- Name or date of birth differs between licence and passport
- Learner's licence instead of a permanent licence
- Vehicle class on the IDP request is not on your licence
- Missing medical certificate (Form 1A)
- Licence about to expire (renew your licence first)
- Wrong RTO for your address

H2: Frequently Asked Questions
H3: What is the difference between an international driving license and an international driving permit?
They mean the same official document. Its correct legal name is International Driving Permit (IDP). "International driving license" is the common term in India. Any document sold as an "international driving license" that is not issued by an RTO is a private translation, not an IDP.
H3: Can I apply for an international driving license online in India?
You apply and pay online on Parivahan Sarathi, but you must visit the RTO to complete verification. The IDP is issued by the RTO.
H3: How much does an international driving license cost in India?
The government fee is about ₹1,000. Add the cost of the medical certificate and photographs.
H3: How long is an Indian international driving license valid?
One year from the date of issue, and never beyond the expiry of your Indian licence.
H3: Can I get an IDP without a passport?
Generally no. RTOs require a valid passport, and usually a visa and ticket, as proof of travel.
H3: How do I check the status of my international driving license application?
On Parivahan Sarathi, choose your state, then use "Application Status" with your application number and date of birth. If the status has not moved for a long time, contact the RTO where you applied.
H3: Can NRIs apply from abroad?
The rules depend on the state that issued your licence. Contact that RTO or the Indian embassy or consulate in your country.
H3: Is an online international driving license valid in India or abroad?
A private online document is a translation only. It is not an IDP and does not replace one where the law requires it.
H3: Do I need an IDP to drive in the UK with an Indian licence?
No. Visitors can drive in Great Britain on a valid Indian licence for up to 12 months, though some rental companies ask for an IDP.

H2: Sources
- Parivahan Sewa: Sarathi (Ministry of Road Transport & Highways): https://sarathi.parivahan.gov.in/
- Your state transport department website
- UNECE: Convention on Road Traffic (1949)
[Reviewed by {Name}, {role}]
```

---

### New India city posts (create 4; use the same structure for all)

Create each one as a **Post** in the "Blog" category.

| URL | SEO title | Meta description | H1 | Keyword (IN/month) |
|---|---|---|---|---|
| /blog/international-driving-license-mumbai/ | `International Driving License Mumbai: Apply, Fees, Docs` | `How to get an International Driving Permit in Mumbai: apply on Parivahan Sarathi, visit your RTO (Andheri, Tardeo, Wadala or Borivali), documents and fees.` | `International Driving License in Mumbai: How to Apply` | 590 |
| /blog/international-driving-license-bangalore/ | `International Driving License Bangalore: Apply & Fees` | `How to get an International Driving Permit in Bangalore: Parivahan Sarathi steps, your Karnataka RTO, Form 4A, documents, fees and timelines.` | `International Driving License in Bangalore: How to Apply` | 590 |
| /blog/international-driving-license-chennai/ | `International Driving License Chennai: Apply, Fees, Docs` | `How to get an International Driving Permit in Chennai: Parivahan Sarathi steps, your Tamil Nadu RTO, Form 4A, documents, fees and timelines.` | `International Driving License in Chennai: How to Apply` | 260 |
| /blog/international-driving-license-pune/ | `International Driving License Pune: Apply, Fees & Docs` | `How to get an International Driving Permit in Pune: Parivahan Sarathi steps, Pune RTO visit, Form 4A, documents, fees and timelines.` | `International Driving License in Pune: How to Apply` | 140 |

Check the RTO names in the Mumbai meta description against the Maharashtra transport website before publishing.

**Structure** for every city post (1,200–1,600 words; each city must have **genuinely local** details, not the same text with the city name swapped):

1. Answer box with the city's RTO process in 50 words.
2. H2 `Which RTO in {City} Handles IDPs`: list the RTO offices with area, address and map link (from the state transport site).
3. H2 `Documents Required`: short list, with a link to the India hub for the full list.
4. H2 `Step-by-Step: Apply on Parivahan Sarathi ({State})`.
5. H2 `Fees in {City}`.
6. H2 `Appointment and Waiting Times in {City}`: local tips.
7. H2 `Popular Destinations From {City}`: for example Dubai, Thailand, Singapore, Europe, with links to the country pages.
8. H2 `Online Options and What They Are`: a short honest paragraph plus the comparison table link.
9. H2 `FAQs`: 4–5 questions.
10. Link back to `/international-driving-license-india/` in the first 100 words, with the anchor "international driving license in India".

---

### New India-UK bridge post

| Field | Value |
|---|---|
| URL | `/blog/can-i-drive-in-uk-with-indian-license/` |
| SEO title | `Can I Drive in the UK With an Indian License? Rules` |
| Meta description | `Yes. Visitors can drive in Great Britain on a valid Indian license for up to 12 months. See rental rules, insurance, when to exchange and what students need.` |
| H1 | `Can I Drive in the UK With an Indian Driving License?` |
| Keyword | can i drive in uk with indian license (140 India + 140 UK per month) |
| Length | 1,400–1,800 words |

**Outline**

1. Answer box.
2. H2 `How Long You Can Drive on an Indian License`: up to 12 months from your last entry, if you are a visitor.
3. H2 `If You Move to the UK`: India is not a "designated country", so after 12 months you need a provisional licence and must pass the UK theory and practical tests.
4. H2 `Renting a Car in the UK With an Indian License`: rental age, licence held for 1–2 years, credit card, IDP sometimes requested.
5. H2 `Insurance`.
6. H2 `Students and Work Visa Holders`.
7. H2 `UK Road Rules Indians Should Know`: drive on the left (same as India), speed limits, roundabouts, ULEZ and Congestion Charge in London.
8. H2 `FAQs`.
9. H2 `Sources`: gov.uk/driving-nongb-licence and gov.uk exchange rules.

**Links:** to /united-kingdom-permit/, /international-driving-license-india/ and /blog/india-to-england-by-road/.

---

### New "Indian license valid countries" post

| Field | Value |
|---|---|
| URL | `/blog/indian-driving-license-valid-countries/` |
| SEO title | `Indian Driving License Valid in Which Countries? Full List` |
| Meta description | `The countries where visitors can drive on an Indian license, how long it is valid in each, and where you must carry an International Driving Permit.` |
| H1 | `Indian Driving License: Valid in Which Countries?` |
| Keyword | indian driving license valid in which countries (260 India per month) |

**Content:** a table of 25–30 popular destinations with these columns:

- Indian license accepted alone? (Yes / With IDP / With translation / No)
- Maximum period
- Notes
- Official source link

Every row needs a source link (the country's transport authority or embassy).

---

## Chapter 6: NEW UK hub page and repositioned UK country page

**Priority: HIGH. This is the page that should rank in the UK.**

### The problem

All of these UK searches land on `/united-kingdom-permit/`:

- "international driving license" (UK, about 171 impressions, position 6.4)
- "international driving permit uk" (position 71)
- "idp uk"

That page is written for foreigners visiting the UK, not for UK licence holders going abroad. Google sees the mismatch, and nobody clicks: recent Search Console data shows 0 clicks from the UK.

### The fix: two pages with two clear jobs

| Page | Who it is for | Target searches |
|---|---|---|
| **NEW** `/international-driving-permit-uk/` | UK licence holders going abroad | international driving permit uk (4,400/mo) · idp uk (1,300) · international driving licence / license (2,900 / 9,900) · international drivers licence uk (320) · international driving permit paypoint (880) · post office (480) · near me (590) · cost (260) · 1949 (1,000) |
| **Repositioned** `/united-kingdom-permit/` | Foreign visitors driving in the UK (including Indians) | driving in uk with foreign licence · can i drive in uk with indian/us/… licence |

The old UK travel guide and the 3 UK tag archives 301-redirect to the new hub (see Chapter 3).

---

### A. NEW page: https://e-idpa.com/international-driving-permit-uk/

| Field | Value |
|---|---|
| SEO title | `International Driving Permit UK: Where to Get One (£5.50)` |
| Meta description | `UK licence holders buy their IDP at PayPoint for £5.50. See which type you need (1926, 1949 or 1968), what to bring, how long it lasts and where it's needed.` |
| H1 | `International Driving Permit UK: How to Get One and Which Type You Need` |
| Length | 2,000–2,400 words |
| Schema | Article + BreadcrumbList + FAQPage |
| Spelling | British English: "licence" (noun) in the body text. Keep "license" only in the title, because that is how many people search. |

Before publishing, check the facts below against gov.uk/driving-abroad/international-driving-permit and the PayPoint IDP page.

```text
H1: International Driving Permit UK: How to Get One and Which Type You Need

[Answer box]
If you hold a UK driving licence, you can buy the official International Driving Permit (IDP) in person at a participating PayPoint store for £5.50. You must be 18 or over, live in Great Britain or Northern Ireland, and bring your full UK driving licence and a passport-style photo. The Post Office no longer sells IDPs.

[Key facts table]
| Where to buy | Participating PayPoint stores (in person only) |
| Cost | £5.50 per permit |
| Who can apply | UK residents aged 18+ with a full UK driving licence |
| What to bring | Full UK licence (photocard; or paper licence plus a valid passport), passport-style photo |
| Types | 1926, 1949 and 1968 conventions (some trips need more than one) |
| Validity | 1926 and 1949: 12 months · 1968: 3 years, or until your licence expires if sooner |
| Online? | No. The official UK IDP is not sold online |

H2: Do You Need an International Driving Permit?
You do not need an IDP to drive in EU countries, Switzerland, Iceland, Liechtenstein or Norway if you have a UK photocard licence. You may need one if you have a paper licence, or a licence issued in Gibraltar, Guernsey, Jersey or the Isle of Man.
Outside Europe, many countries require an IDP, and some require a specific type. Use the UK government's IDP checker for your exact trip, or see our country pages.
[Link] Do I need an International Driving Permit? Check by country → /travel-guides/international-driving-permit-complete-guide-for-driving-abroad/
[Dev note, do not publish this line] When `/idp-checker/` goes live (Chapter 15, Wave 2), change the link above to `/idp-checker/`.

H2: Which IDP Do You Need: 1926, 1949 or 1968?
| Type | Valid for | Used by (examples) |
| 1926 | 12 months | A small number of countries; check the gov.uk tool |
| 1949 | 12 months | Japan, the USA, Australia, India and many others |
| 1968 | 3 years (or until licence expiry) | Many countries in Europe outside the EU, the Middle East and Asia |
Some trips through several countries need two different IDPs. The PayPoint assistant can issue more than one.

H2: Where to Get an International Driving Permit in the UK
H3: PayPoint stores (the only official option)
Find a participating store with the PayPoint store locator (search "International Driving Permit"). Not every PayPoint shop sells IDPs, so check before you go.
H3: Can I still get an IDP at the Post Office?
No. The Post Office stopped selling IDPs and they are now sold only by PayPoint.
H3: Can I get an International Driving Permit online in the UK?
No. The official UK IDP is only sold in person. Websites that sell an "IDP online", including IDPA, sell a translation of your licence, not the official permit. See the difference below.

H2: What to Bring to PayPoint
- Your full, valid UK driving licence (photocard). Paper licence holders also bring a valid UK passport.
- One passport-style photo, signed on the back
- £5.50 per IDP (cash or card, depending on the store)
- Your travel details: the countries you will drive in, so the right type is issued
You must be 18 or over, and you can only apply in person.

H2: How Long Does a UK IDP Last?
1926 and 1949 IDPs last 12 months. A 1968 IDP lasts 3 years, or until your UK licence expires if that is sooner. An IDP becomes invalid if your licence is revoked or expires.

H2: Countries Where UK Drivers Usually Need an IDP
| Destination | What UK licence holders typically need |
| Japan | 1949 IDP: required. Translations are not accepted → /blog/can-i-drive-in-japan-with-a-uk-license/ |
| USA | Not normally required by law; some states and rental firms ask for a 1949 IDP → /united-states-permit/ |
| Thailand | IDP needed; check the type on gov.uk → /thailand-permit/ |
| India | 1949 IDP required to drive → /india-permit/ |
| Turkey | Licence accepted for short visits; check gov.uk for longer stays → /blog/can-i-drive-in-turkey-with-uk-or-us-license/ |
| UAE | Visitors can usually rent and drive on a UK licence → /united-arab-emirates-permit/ |
| Australia | UK licence accepted for visitors → /australia-permit/ |
| EU, Switzerland, Norway, Iceland | No IDP with a photocard licence |
Always confirm on gov.uk before you travel, because rules change.

H2: International Driving Permit vs Licence Translation
[Comparison table from Chapter 1 section 5]
IDPA's International Driving Document is a 12-language translation of your licence. It does not replace the official IDP where the law requires one. Some UK travellers order it as an extra translation for rental desks, or as a backup copy while abroad.
[Button] See translation prices → /pricing/
[Small grey line] IDPA is a private company. Our document is not a government-issued International Driving Permit.

H2: Lost or Stolen IDP Abroad?
→ /blog/lost-international-drivers-license/

H2: Frequently Asked Questions
H3: How much is an international driving permit in the UK?
£5.50 per permit at participating PayPoint stores.
H3: Can I get an international driving permit at the Post Office?
No. IDPs are now only sold at PayPoint stores.
H3: Can I get a UK international driving permit online?
No. You must buy it in person. Online "IDPs" are translation documents, not the official permit.
H3: Do I need an IDP to drive in Europe?
Not in EU countries, Switzerland, Iceland, Liechtenstein or Norway if you have a UK photocard licence.
H3: Which IDP do I need for Japan?
The 1949 IDP. Japan does not accept translations or online documents.
H3: How long does a UK international driving permit last?
12 months for 1926 and 1949 IDPs; 3 years (or until your licence expires) for a 1968 IDP.
H3: Can I get an IDP with a provisional licence?
No. You need a full UK driving licence.
H3: What is the difference between an international driving licence and an international driving permit?
They usually mean the same official document; "International Driving Permit" is the correct name. → /blog/international-driving-permit-vs-international-driving-licence-whats-the-difference/

H2: Sources
- GOV.UK: International driving permits (IDPs) for UK drivers: https://www.gov.uk/driving-abroad/international-driving-permit
- GOV.UK: Driving abroad: https://www.gov.uk/driving-abroad
- PayPoint: International Driving Permit
[Reviewed by {Name}, {role}]
```

**Content to carry across:** before redirecting, copy any unique, accurate paragraphs from `/travel-guides/international-driver-permit-uk-everything-you-need-to-know-before-driving/` and the 3 UK tag archives into the matching sections above.

---

### B. REPOSITION: https://e-idpa.com/united-kingdom-permit/ (foreign visitors to the UK)

Keep the URL: it has the most impressions of any inner page (866).

| Field | Value |
|---|---|
| SEO title | `Driving in the UK on a Foreign Licence: Visitor Rules` |
| Meta description | `Visiting Great Britain? You can drive on a valid foreign licence for up to 12 months. See when an IDP helps, rental rules, and what Indian licence holders need.` |
| H1 | `Driving in the UK With a Foreign Driving Licence` |
| Length | 1,500–1,800 words |

**Delete** "UK authorities… rely on… IDP from a trusted provider such as IDPA" and every "UN-approved" claim.

**Outline**

1. Answer box:

   ```text
   If you are visiting Great Britain, you can drive any small vehicle shown on your full, valid foreign licence for up to 12 months from your last entry. An IDP is not normally required, but it helps if your licence is not in English, and some rental firms ask for one.
   ```

2. H2 `How Long You Can Drive on a Foreign Licence`.
3. H2 `If You Become a UK Resident`: exchange rules. "Designated countries" (for example Australia, Canada, New Zealand, South Africa) can exchange; others, including India and the USA, must pass the UK tests.
4. H2 `Do Visitors Need an International Driving Permit in the UK?`
5. H2 `Renting a Car in the UK`: age, credit card, licence held for 1–2 years, DVLA check code (UK licences only).
6. H2 `UK Road Rules for Visitors`: driving on the left, speed limits in mph, roundabouts, ULEZ and Congestion Charge, speed cameras.
7. H2 `Driving in the UK With an Indian Licence`: short summary linking to /blog/can-i-drive-in-uk-with-indian-license/.
8. H2 `Licence Translation for Non-English Licences`: an honest IDPA offer for visitors whose licence is not in English.
9. H2 `FAQs`.
10. H2 `Sources`: gov.uk/driving-nongb-licence.

**Links:** add a prominent box near the top: "Have a UK licence and travelling abroad? → International Driving Permit UK" (/international-driving-permit-uk/).

---

## Chapter 7: Country pages (/{country}-permit/): template, data fields and rewrites

**Priority: HIGH (Tier 1) / MEDIUM (Tier 2)**

### Current state of the 241 country pages

| Issue | Count |
|---|---|
| Pages with no meta description | 200 |
| Pages using the weak title "{Country} - International Driving Permit Association (IDPA)" with the H1 "{Country}" | 211 |
| Titles over 60 characters | 88 |
| Pages with 2 H1s (theme title plus Elementor heading) | most |

- **Duplicate content:** most body text is shared template text, and the pages are near-duplicates of each other.
- **Orphan pages:** apart from the 12 footer countries, each page has **1 internal link** (from the orphaned /sitemap/ page). Google finds them hard to reach, which is why `/japan-permit/` is "unknown to Google".
- **Trust:** every page carries the "Approved by the UN" and "IDA since 2019" claims (fixed in Chapter 1).

### What to do

The file `data/country-pages-rewrite.csv` lists **every** country page with:

- **priority_tier:**
  - **1** = rewrite with unique content: 56 pages, ordered by priority
  - **2** = apply the template: 162 pages
  - **3b** = noindex: 15 pages
  - **3a** = delete and 301: 8 pages
- the new URL (13 slug fixes)
- the new SEO title, meta description and H1, ready to paste
- the current inbound link count, the current word count, and page-specific bugs

**How to apply the titles and metas in bulk:**

1. Open the CSV in Google Sheets or Excel.
2. For each row, edit the page → Yoast box → paste the "new_seo_title" and "new_meta_description" columns → set the H1 widget text to "new_h1".
3. With 200+ pages, it is faster to use **WP All Import Pro** with the Yoast add-on: match on URL and update only the Yoast title and meta fields. Alternatively, use Yoast's bulk editor (Yoast SEO → Tools → Bulk editor) to paste titles and descriptions in a list.

---

### A. The new country page template (build once in Elementor)

Build one **Elementor Pro Theme Builder → Single → Page** template, or a saved section, that every country page uses. Store the country-specific values as **ACF (Advanced Custom Fields)** fields on each page, and show them with Elementor Dynamic Tags. Country pages then share a design but each shows unique facts.

#### A1. ACF field group "Country driving facts" (location rule: Page slug ends with `-permit`)

| Field name (key) | Type | Example (Japan) |
|---|---|---|
| `country_name` | Text | Japan |
| `idp_required` | Select: Required by law / Recommended / Not required / Local permit required | Required by law |
| `idp_convention` | Select: 1926 / 1949 / 1968 / 1949 or 1968 / Not applicable | 1949 |
| `translation_accepted` | Select: Yes / Some rental firms / No | No |
| `foreign_licence_period` | Text | Up to 1 year from entry (with a 1949 IDP) |
| `drive_side` | Select: Left / Right | Left |
| `min_rental_age` | Text | 18 (varies by rental firm) |
| `speed_limits` | Text | Urban 40–60 km/h · Expressways 100–120 km/h |
| `emergency_number` | Text | 110 police / 119 ambulance & fire |
| `uk_drivers_note` | Text area | UK drivers need the 1949 IDP from PayPoint. |
| `india_drivers_note` | Text area | Indian drivers need the 1949 IDP from their RTO. |
| `official_source_url` | URL | Link to the official transport authority or embassy page |
| `last_checked_by` | Text | Name of the reviewer (shown as "Reviewed by") |

**Data accuracy rule:** every value must come from an official source (gov.uk country pages, the destination's transport authority, its embassy, or the UNECE convention status list). If no source confirms a value, leave the field empty and the template hides that row. Never guess.

#### A2. Page layout (top to bottom)

```text
[Breadcrumb] Home › Countries › {country_name}

H1: International Driving Permit for {country_name}: Do You Need One?   (exact H1 from the CSV)

[Answer box, 2–3 sentences generated from the fields]
"{idp_required} for visitors driving in {country_name}. {country_name} uses the {idp_convention} IDP format. Licence translations: {translation_accepted}."

[Quick Facts table]
IDP required? · Which IDP · Translation accepted? · How long a foreign licence is valid · Drives on the · Minimum rental age · Speed limits · Emergency number

[Two cards side by side]
UK licence holders → {uk_drivers_note} → link /international-driving-permit-uk/
Indian licence holders → {india_drivers_note} → link /international-driving-license-india/

H2: Driving in {country_name} as a Visitor            (Tier 1: 250–400 unique words · Tier 2: 120–200 unique words)
H2: Renting a Car in {country_name}                   (rental age, documents, deposit, insurance, local tips)
H2: Road Rules to Know                                (5–8 bullets that are specific to this country)
H2: Official IDP or Licence Translation?              (comparison table plus the CTA logic below)
H2: Frequently Asked Questions about Driving in {country_name}   (4–6 Q&As, H3 for each question)
H2: Sources                                           ({official_source_url} plus gov.uk country page)
"Reviewed by {last_checked_by}"
```

#### A3. CTA logic (important for honesty and conversion)

| If `translation_accepted` is… | Show |
|---|---|
| **No** (for example Japan) | **No buy button.** Show: "In {country_name} only the official IDP issued in your home country is accepted. Get it from PayPoint (UK) or your RTO (India)." Link to both hubs. |
| **Some rental firms** | Button: "Order a licence translation", plus the small disclaimer line. |
| **Yes** | Button: "Order a licence translation", plus the small disclaimer line. |

#### A4. Remove from the old template

- The 6-item feature list
- "backed by the United Nations"
- The fake testimonials
- The "Driving Legally IDP ensures legality" strip
- The second H1
- The generic "What is an IDP vs IDL" block repeated on every page: replace it with one sentence and a link to the IDP vs licence article

#### A5. FAQ block

Use questions that people really ask about each country:

- Do I need an International Driving Permit for {country}?
- Can I drive in {country} with a UK licence?
- Can I drive in {country} with an Indian licence?
- Which IDP type does {country} accept?
- Can I rent a car in {country} without an IDP?
- How long can I drive in {country} on a foreign licence?

Answer each in 40–80 words. Use H3 for each question. Add FAQPage schema only for questions that are visible on the page (see Chapter 9).

---

### B. Tier 1 rewrite brief (56 pages; the order is in the CSV)

Each Tier 1 page gets 1,200–1,800 words of **unique** content written for travellers from the UK and India.

- Facts come from the official sources in A1.
- Add 1–2 original photos or a simple map (WebP, under 120 KB, descriptive alt text).
- Link to any related blog post. For example:
  - /japan-permit/ ↔ /blog/can-i-drive-in-japan-with-a-uk-license/
  - /japan-permit/ ↔ /blog/driving-in-japan-with-foreign-licence/
  - /thailand-permit/ ↔ the Thailand travel guide
- Pages that absorb a merged blog post (USA, UAE, Philippines): copy across the best sections before the 301.

#### Example: rewritten opening for /japan-permit/

> **Owner file:** A5 (Japan and the other "official IDP only" countries: no order button).

```text
H1: International Driving Permit for Japan: The 1949 IDP Rule Explained

[Answer box]
To drive in Japan as a visitor, you need your national driving licence plus an official 1949 Geneva Convention International Driving Permit issued in the same country as your licence. UK drivers buy it at PayPoint for £5.50; Indian drivers get it from their RTO. Japan does not accept online translation documents (including IDPA's) in place of the IDP.

Exception: drivers with licences from a few countries that do not issue 1949 IDPs (such as Switzerland, Germany, France, Belgium, Monaco, Taiwan and Estonia) use an official Japanese translation instead. Check the current list with JAF or the Japanese embassy.

[Quick Facts]
IDP required? Yes, by law · Which IDP: 1949 · Translation accepted? No (except the official JAF/embassy translation for the countries above) · Valid for: up to 1 year from entry · Drives on the: left · Emergency: 110 police / 119 ambulance & fire

[UK card]   UK licence holders: buy the 1949 IDP at PayPoint before you travel → /international-driving-permit-uk/
[India card] Indian licence holders: apply on Parivahan Sarathi for the IDP from your RTO → /international-driving-license-india/

[NO buy button on this page: see the CTA logic]
```

#### Repositioned visitor page: /india-permit/ (foreign visitors driving in India)

| Field | Value |
|---|---|
| SEO title, meta, H1 | In the CSV |
| Length | 1,500 words |

**Outline**

1. Answer: foreign visitors can drive in India with their national licence plus a valid IDP, usually for up to one year.
2. H2 `Which IDP Is Accepted in India` (India is a party to the 1949 Geneva Convention).
3. H2 `Renting a Car in India` (most visitors hire a car with a driver; self-drive rentals exist in major cities).
4. H2 `Road Rules and Driving Conditions` (left-hand traffic, FASTag tolls, documents to carry).
5. H2 `If You Move to India` (converting a foreign licence at an RTO).
6. H2 `FAQs`.
7. H2 `Sources`.

Add a box at the top: "Have an Indian licence and travelling abroad? → International Driving License India".

---

### C. Tier 2 pages (162)

Apply the new template with the facts filled in, the new title, meta and H1 from the CSV, plus **120–200 words of country-specific text** in "Driving in {country} as a Visitor". Without that unique text, the pages remain near-duplicates of each other (currently 0.20 average text similarity, mostly from shared boilerplate) and Google is unlikely to index them.

### D. Tier 3 pages

| Tier | Pages | What to do |
|---|---|---|
| **3b (noindex)** | 15 pages: for example North Korea, Western Sahara, Vatican City, Tokelau, Svalbard, Christmas Island, Nauru, Tuvalu | Yoast → Advanced → noindex (follow stays on). Keep the pages live for anyone who finds them through the site. |
| **3a (delete + 301 to /countries/)** | Antarctica, Bouvet Island, Heard & McDonald Islands, French Southern Territories, South Georgia, US Minor Outlying Islands, British Indian Ocean Territory, Pitcairn | Move them to the Bin, then use the redirects already in `htaccess-redirects.txt` (Appendix B3). |

---

## Chapter 8: Blog posts (rewrites and merges) and new content plan

**Priority: HIGH (India and UK posts) / MEDIUM (others)**

### A. What is wrong with the blog now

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

4. **Many posts claim IDPA issues "valid, globally accepted IDPs".** Fix these with the rules in Chapter 1.

5. **Several India posts are not indexed** (Dubai for Indians, IDP renewal, Kerala, Hyderabad). This is because they are thin, near-duplicates of each other, and/or have no internal links.

### B. The fix, post by post

**`data/blog-posts-rewrite.csv`** lists all 44 posts with:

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

### C. Checklist for every post you edit

- [ ] One H1, matching the "new_h1" column. Remove the year.
- [ ] SEO title and meta description from the CSV.
- [ ] The **first 100 words** answer the question directly and link to the relevant hub (India hub, UK hub or country page).
- [ ] A **40–60 word answer paragraph** directly under the H1. This is the text that Google snippets and AI answers quote.
- [ ] Facts sourced: a "Sources" list at the end, linking to official pages.
- [ ] Byline is a real author, plus "Reviewed by".
- [ ] Wherever the post mentions IDPA's product, use the honest product paragraph (Chapter 1, section 4). Remove "valid IDP", "UN-approved" and "globally accepted".
- [ ] 3–6 internal links to related pages. Use descriptive anchors such as "International Driving License India", not "click here".
- [ ] Featured image: WebP, under 150 KB, a descriptive file name and alt text. **Not lazy-loaded** if it is the first image on the page.
- [ ] The Yoast "Article" schema type stays as "Blog Post". The author must be a Person (see Chapter 9).
- [ ] For posts over 2,000 words, add a table of contents: Easy Table of Contents plugin, or the Elementor Pro "Table of Contents" widget.

### D. New content to create (in this order)

> **Master list:** Chapter 15 (section 6) and `data/site-page-plan.csv` now hold the full list of pages to add, in three waves, including the new source hubs for other countries. This table keeps the India and UK posts from the first plan, with their slugs updated to the "license" spelling.

| # | URL | Market | Keyword (monthly searches) | Brief |
|---|---|---|---|---|
| 1 | /international-driving-license-india/ | India | international driving license india (6,600) + 9 related | Chapter 5 (full copy) |
| 2 | /international-driving-permit-uk/ | UK | international driving permit uk (4,400) + 8 related | Chapter 6 (full copy) |
| 3 | /is-idpa-legit/ | Brand | is e-idpa legit | Chapter 4, section 10 |
| 4 | /blog/can-i-drive-in-uk-with-indian-license/ | India + UK | can i drive in uk with indian license (140 + 140) | Chapter 5 |
| 5 | /blog/international-driving-license-mumbai/ | India | 590 | Chapter 5 city template |
| 6 | /blog/international-driving-license-bangalore/ | India | 590 | Chapter 5 city template |
| 7 | /blog/indian-driving-license-valid-countries/ | India | indian driving license valid in which countries (260) | Chapter 5 |
| 8 | /blog/international-driving-license-chennai/ | India | 260 | Chapter 5 city template |
| 9 | /blog/international-driving-license-pune/ | India | 140 | Chapter 5 city template |
| 10 | /blog/international-driving-permit-paypoint/ | UK | international driving permit paypoint (880) + post office (480) + near me (590) | See brief E1 below |
| 11 | /blog/international-driving-permit-1949-vs-1968/ | UK | international driving permit 1949 (1,000) | See brief E2 below |
| 12 | /blog/driving-in-thailand-with-indian-license/ | India | can i drive in thailand with indian license (210) | Indian-specific rules, IDP from the RTO, scooter rules, Phuket/Bangkok rentals |
| 13 | /blog/driving-in-europe-with-indian-license/ | India | international driving license for europe (90) + Schengen road trips | Country-by-country table: which European countries need an IDP for Indian licences |
| 14 | /blog/driving-in-usa-with-indian-license/ | India | international driving license for usa (390) + indian driving license valid in usa (210) + can i drive in usa with indian license (170) | State rules, rental, insurance, when to get a US licence |
| 15 | /blog/driving-in-usa-with-uk-licence/ | UK | can i drive in usa with uk licence (320) | Chapter Chapter 15 section 9.1 |
| 16 | /blog/do-i-need-an-idp-in-europe-uk-licence/ | UK | do i need an IDP for italy / spain / france (140 / 110 / 90) | Chapter Chapter 15 section 9.3 |
| 17 | /blog/how-long-does-an-idp-last/ | UK + worldwide | how long does an international driving permit last (210) + renew (50) | Chapter Chapter 15 section 9.7 |

**Dropped:** `/blog/driving-in-australia-with-indian-licence/` (40 searches a month). Its facts go into the India box on `/australia-permit/` and into the "valid countries" post (row 7).

#### E1. Brief: "International Driving Permit at PayPoint: How It Works"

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

#### E2. Brief: "1949 vs 1968 International Driving Permit: Which Do You Need?"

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

### E. Publishing rhythm

- **Order:** publish in the order of the table above.
- **Pace:** 2 new or rewritten pieces a week. Quality matters more than volume, and every piece needs official sources.
- **After publishing each piece:**
  1. Link to it from at least 3 existing related pages.
  2. Request indexing in GSC (URL Inspection).
  3. Share it on the brand's social profiles.

---

## Chapter 9: Structured data (schema.org JSON-LD)

**Priority: HIGH**

### What exists now

Yoast outputs a correct base graph: WebPage, WebSite with SearchAction, and Organization (name, logo, 4 social profiles). There are four problems on top of it.

| Problem | What it is now | Fix |
|---|---|---|
| Organisation details are thin | No legal name, address, contact point or Trustpilot link. | Add the filter in section 1 below. |
| The custom "Service" schema is invalid | `areaServed` is a Country called "Worldwide", which is not a real country. Its offers duplicate the product. | **Delete** this custom script. Look in Elementor → Custom Code, in the child theme `header.php`, or in a code-snippets plugin. |
| A custom BreadcrumbList duplicates Yoast's | Google Search Console shows it as "Unnamed item". | **Delete** the custom breadcrumb script. Turn on Yoast breadcrumbs (Yoast → Settings → Advanced → Breadcrumbs → On) and show them with the Elementor "Breadcrumbs" widget. |
| Product prices do not match the page | Product "IDP" has an empty description, AggregateOffer €44–79, and no image or brand. The page shows "$69 / $49". | Use the corrected Product JSON-LD in section 3. |
| The Article author is the brand | The author is a Person named "International Driving Permit Association". | Use real authors (section 4). |
| FAQPage on the homepage | Valid, but Google now only shows FAQ rich results for well-known government and health websites. | Keep FAQ schema **only** where the Q&As are visible on the page. It still helps AI search engines understand the page. Do not expect FAQ dropdowns in Google. |

**Validate every change:**

- https://validator.schema.org/
- https://search.google.com/test/rich-results

---

### 1. Organisation (sitewide): add to the child theme `functions.php`

Fill in the values from the owner file: `legalName` = C1, `{COMPANY NUMBER}` = C2, `address` = C3, `foundingDate` = C6, `email` and `telephone` = C7, `availableLanguage` = C9, `sameAs` = C10, `{TRUSTPILOT PROFILE URL}` = C11. Leave a field out rather than guess it, and delete any line the owner answered "none".

```php
<?php
/**
 * IDPA: enrich Yoast's Organization schema.
 */
add_filter( 'wpseo_schema_organization', function ( $data ) {
    $data['name']          = 'International Driving Permit Association (IDPA)';
    $data['alternateName'] = array( 'IDPA', 'e-idpa' );
    $data['legalName']     = '{REGISTERED COMPANY NAME}';        // exactly as on the company register
    $data['url']           = 'https://e-idpa.com/';
    $data['email']         = 'support@e-idpa.com';
    $data['foundingDate']  = '2022';
    $data['description']   = 'IDPA is a private company that publishes driving-abroad guides and produces the IDPA International Driving Document, a 12-language translation of a national driving licence. It is not a government agency and does not issue government International Driving Permits.';
    $data['address']       = array(
        '@type'           => 'PostalAddress',
        'streetAddress'   => '71-75 Shelton Street, Covent Garden',
        'addressLocality' => 'London',
        'postalCode'      => 'WC2H 9JQ',
        'addressCountry'  => 'GB',
    );
    $data['contactPoint']  = array(
        array(
            '@type'             => 'ContactPoint',
            'contactType'       => 'customer support',
            'telephone'         => '+44-7557-326619',
            'email'             => 'support@e-idpa.com',
            'availableLanguage' => array( 'English', 'Hindi', 'Arabic', 'French', 'Spanish' ), // only languages you really support
            'areaServed'        => array( 'GB', 'IN', 'AE', 'US', 'SG', 'AU' ),
        ),
    );
    // Add registration number only if real: 'identifier' => array('@type'=>'PropertyValue','propertyID'=>'Companies House','value'=>'{COMPANY NUMBER}'),
    $data['sameAs'] = array(
        'https://www.facebook.com/eipda2026',
        'https://x.com/eidpa2026',
        'https://www.instagram.com/eidpa2026/',
        'https://www.youtube.com/@eipda2026',
        '{TRUSTPILOT PROFILE URL}',
        // add LinkedIn company page when created
    );
    return $data;
} );
```

Do **not** add an `AggregateRating` to the Organisation using Trustpilot numbers. Google does not allow self-serving review markup on an organisation, nor ratings collected on third-party sites. Show the Trustpilot widget visually instead.

---

### 2. WebSite

Leave it as Yoast creates it. If the internal search page is disallowed in robots.txt and has no value, you can remove the SearchAction:

```php
add_filter( 'disable_wpseo_json_ld_search', '__return_true' );
```

---

### 3. Product: on /pricing/ only

> **Owner file:** C14. The prices here must match the owner's confirmed prices and the pricing page.

The visible prices on the page must exactly match this markup: same currency, same numbers. If you show a different currency to visitors from other countries, either output the matching currency in the schema or keep the schema in EUR and make sure EUR prices are visible on the page too.

Add it in an Elementor **HTML** widget at the bottom of /pricing/, or with a Code Snippets plugin rule for that page only. Once product pages are noindexed, turn off any WooCommerce or Yoast WooCommerce product schema so the product is not marked up twice.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      "@id": "https://e-idpa.com/pricing/#product",
      "name": "IDPA International Driving Document (licence translation)",
      "description": "A printed booklet and digital PDF that translate the details of your national driving licence into 12 languages. It is a private translation, not a government-issued International Driving Permit, and must be carried with your original licence.",
      "brand": { "@type": "Brand", "name": "IDPA" },
      "image": [
        "https://e-idpa.com/wp-content/uploads/{booklet-photo-1x1}.webp",
        "https://e-idpa.com/wp-content/uploads/{booklet-photo-4x3}.webp",
        "https://e-idpa.com/wp-content/uploads/{booklet-photo-16x9}.webp"
      ],
      "sku": "IDPA-IDD",
      "offers": [
        { "@type": "Offer", "name": "Digital only, 1 year",  "price": "44.00", "priceCurrency": "EUR", "availability": "https://schema.org/InStock", "url": "https://e-idpa.com/pricing/" },
        { "@type": "Offer", "name": "Digital only, 2 years", "price": "49.00", "priceCurrency": "EUR", "availability": "https://schema.org/InStock", "url": "https://e-idpa.com/pricing/" },
        { "@type": "Offer", "name": "Digital only, 3 years", "price": "54.00", "priceCurrency": "EUR", "availability": "https://schema.org/InStock", "url": "https://e-idpa.com/pricing/" },
        { "@type": "Offer", "name": "Digital only, 5 years", "price": "65.00", "priceCurrency": "EUR", "availability": "https://schema.org/InStock", "url": "https://e-idpa.com/pricing/" },
        { "@type": "Offer", "name": "Digital + printed, 1 year",  "price": "59.00", "priceCurrency": "EUR", "availability": "https://schema.org/InStock", "url": "https://e-idpa.com/pricing/", "shippingDetails": { "@id": "https://e-idpa.com/pricing/#shipping-standard" }, "hasMerchantReturnPolicy": { "@id": "https://e-idpa.com/pricing/#returns" } },
        { "@type": "Offer", "name": "Digital + printed, 2 years", "price": "64.00", "priceCurrency": "EUR", "availability": "https://schema.org/InStock", "url": "https://e-idpa.com/pricing/", "shippingDetails": { "@id": "https://e-idpa.com/pricing/#shipping-standard" }, "hasMerchantReturnPolicy": { "@id": "https://e-idpa.com/pricing/#returns" } },
        { "@type": "Offer", "name": "Digital + printed, 3 years", "price": "69.00", "priceCurrency": "EUR", "availability": "https://schema.org/InStock", "url": "https://e-idpa.com/pricing/", "shippingDetails": { "@id": "https://e-idpa.com/pricing/#shipping-standard" }, "hasMerchantReturnPolicy": { "@id": "https://e-idpa.com/pricing/#returns" } },
        { "@type": "Offer", "name": "Digital + printed, 5 years", "price": "79.00", "priceCurrency": "EUR", "availability": "https://schema.org/InStock", "url": "https://e-idpa.com/pricing/", "shippingDetails": { "@id": "https://e-idpa.com/pricing/#shipping-standard" }, "hasMerchantReturnPolicy": { "@id": "https://e-idpa.com/pricing/#returns" } }
      ]
    },
    {
      "@type": "OfferShippingDetails",
      "@id": "https://e-idpa.com/pricing/#shipping-standard",
      "shippingRate": { "@type": "MonetaryAmount", "value": "20.00", "currency": "EUR" },
      "shippingDestination": [ { "@type": "DefinedRegion", "addressCountry": "GB" }, { "@type": "DefinedRegion", "addressCountry": "IN" } ],
      "deliveryTime": {
        "@type": "ShippingDeliveryTime",
        "handlingTime": { "@type": "QuantitativeValue", "minValue": 0, "maxValue": 1, "unitCode": "DAY" },
        "transitTime":  { "@type": "QuantitativeValue", "minValue": 9, "maxValue": 18, "unitCode": "DAY" }
      }
    },
    {
      "@type": "MerchantReturnPolicy",
      "@id": "https://e-idpa.com/pricing/#returns",
      "applicableCountry": ["GB", "IN"],
      "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
      "merchantReturnDays": 30,
      "returnFees": "https://schema.org/FreeReturn",
      "url": "https://e-idpa.com/refund-policy/"
    }
  ]
}
</script>
```

**Before going live**, set `merchantReturnDays` and `returnFees` to match the real refund policy, or delete the `MerchantReturnPolicy` node and the `hasMerchantReturnPolicy` lines. Do not publish markup that differs from the policy.

---

### 4. Articles (blog posts, guides, hubs): real author and reviewer

> **Owner file:** C13 (writers and team), E4 (the "Reviewed by" person).

1. Create real WordPress users for the writers and the reviewer: Users → Add New, then add a bio, a photo and website/LinkedIn links in the profile.
2. Reassign the posts to them: Posts → select → Bulk Edit → Author.
3. In Yoast → Settings → Content types → Posts → Schema → "Article type" = **Blog Post**.

Yoast then outputs the author as a real Person, with `sameAs` taken from the user profile fields.

**Show the reviewer on the visible page** (for example "Reviewed by Jane Doe, Licensing Specialist"), and add it to the schema with this snippet:

```php
<?php
/**
 * Add "reviewedBy" to WebPage schema when a post has the custom field reviewed_by_user_id.
 * Create the custom field with ACF (type: User) named reviewed_by_user_id.
 */
add_filter( 'wpseo_schema_webpage', function ( $data ) {
    if ( ! is_singular() ) { return $data; }
    $uid = function_exists( 'get_field' ) ? get_field( 'reviewed_by_user_id' ) : 0;
    if ( is_array( $uid ) ) { $uid = $uid['ID'] ?? 0; }
    if ( $uid ) {
        $data['reviewedBy'] = array(
            '@type' => 'Person',
            'name'  => get_the_author_meta( 'display_name', $uid ),
            'url'   => get_author_posts_url( $uid ),
        );
    }
    return $data;
} );
```

---

### 5. Country pages and hubs

Yoast's WebPage and BreadcrumbList are enough. On top of that:

- **FAQPage:** add it for the visible FAQ block only. The easiest way is to build the FAQ with Yoast's **FAQ block** (Gutenberg) or the Elementor Pro **FAQ/Accordion** widget with "FAQ Schema: Yes". Never add both, or you will get duplicate FAQPage markup.
- **Do NOT add:**
  - HowTo markup (Google no longer shows it)
  - `Service` markup with fake `areaServed`
  - Review or AggregateRating markup on these pages

---

### 6. Quick check after the changes

```bash
curl -s https://e-idpa.com/pricing/ -A "curl/8.5.0" | grep -o '"@type":"[A-Za-z]*"' | sort | uniq -c
```

**Expected:** Product, Offer (×8), WebPage, Organization, WebSite, BreadcrumbList. There should be no `Service` and only **one** BreadcrumbList.

---

## Chapter 10: Speed (Core Web Vitals), images and security headers

**Priority: HIGH**

### Lab test results (Lighthouse, mobile)

| Page | Performance score | LCP (target under 2.5 s) | Total Blocking Time (target under 200 ms) | Notes |
|---|---|---|---|---|
| Homepage | **33 / 100** | **23.7 s** | 3,640 ms | 3.7 MB, 348 requests, 124 scripts, 2,176 DOM elements, 762 KB of HTML, server response 1.09 s |
| /india-permit/ | 54 / 100 | 3.8 s | 1,880 ms | |
| /blog/idp-renewal-in-india/ | 40 / 100 | 8.9 s | 1,720 ms | |

**Main causes, in order of impact**

1. The LCP (largest) image is **lazy-loaded**:
   - homepage: `BANNER-1` PNG, 454 KB
   - blog posts: `light-shade-1`
   The browser waits until JavaScript runs before it even starts downloading the most important image.
2. **Google Tag Manager (683 KB, 3.2 s of blocking time)** and **Facebook Pixel (332 KB)** load on every page, at the start.
3. **WooCommerce, flipbook, select2 and flatpickr scripts** load on pages that do not use them.
4. **The homepage is not served from the cache** (`sg-f-cache: BYPASS`), because the page sets cookies (`_fbp`, currency) on the first visit.
5. **Images are PNG/JPG** with no WebP, and many have no width or height.
6. **4 font families and duplicate font loads:** Source Sans Pro, Poppins (loaded twice) and Inter.
7. **The same pricing block appears 4 times** in the HTML (desktop, tablet and mobile copies).
8. **Two `<meta name="viewport">` tags**, one with `maximum-scale=1`. That blocks zooming, which is an accessibility failure.

---

### 1. LCP image: stop lazy-loading it and load it first

**SiteGround Speed Optimizer → Media → Lazy Load**

- Keep lazy load **On**.
- Under **"Exclude images"** (or "Exclude by URL"), add the hero image file names: `BANNER-1`, `light-shade-1`, and any first-screen image on the country pages.

**Elementor → Settings → Features (Performance)**

- Turn **"Optimized Image Loading" Active**. This adds `fetchpriority="high"` to the first large image and removes lazy loading from it.
- Also turn **Active**:
  - Improved Asset Loading
  - Optimized DOM Output
  - Improved CSS Loading
  - Lazy Load Background Images
  - Element Caching (test it)

**Exclude a hero image by class.** If the hero is a background image, change it to an Image widget. Then add the CSS class `idpa-hero` (Image widget → Advanced → CSS Classes) and add this code to the child theme:

```php
<?php
// Never lazy-load images with the class "idpa-hero" (SiteGround Speed Optimizer)
add_filter( 'sgo_lazy_load_exclude_classes', function ( $classes ) {
    $classes[] = 'idpa-hero';
    return $classes;
} );
// Preload the homepage hero image (change the URL to the WebP version)
add_action( 'wp_head', function () {
    if ( is_front_page() ) {
        echo '<link rel="preload" as="image" href="https://e-idpa.com/wp-content/uploads/{BANNER-1}.webp" fetchpriority="high">' . "\n";
    }
}, 1 );
```

**Resize the hero** to its displayed size: 1,200 px wide on desktop, and a separate 750 px wide mobile crop. Target under 120 KB as WebP.

---

### 2. Images: WebP, sizes, alt text

**SiteGround Speed Optimizer → Media**

- **"Use WebP Images": On.** Then run **"Generate WebP copies"** for the existing library.
- **"Image compression": On** (lossy, about 85 quality).
- **"Add missing image dimensions": On.** This fixes layout shift (CLS).

**Upload rules for everyone**

- Maximum 1,600 px wide.
- Descriptive file name. Write `driving-in-japan-left-side-road.webp`, not `IMG_2023.png`.
- Fill in the alt text.

**Alt text.** 110 images on the homepage have empty alt text, including the logo. Fix them in Media → Library → each image → "Alternative Text".

| Image type | Alt text pattern |
|---|---|
| Logo | `IDPA – International Driving Permit Association logo` |
| Flags in the country grid | `Flag of Japan` |
| Booklet photos | `IDPA International Driving Document booklet, open at the translation pages` |
| Purely decorative images (lines, background shapes) | Keep the alt empty (`alt=""`). That is correct for decoration. |

---

### 3. Caching: make the homepage cacheable

> **Owner file:** A7 (whether prices show in ₹ and £, and how).

1. **SiteGround Speed Optimizer → Caching:**
   - **Dynamic Caching: On.**
   - **File-Based Caching: On.**
   - **Memcached: On.**
2. **Find which cookie breaks the cache:**

   ```bash
   curl -sI https://e-idpa.com/ -A "curl/8.5.0" | grep -iE "set-cookie|sg-f-cache|x-proxy-cache|cache-control"
   ```

   **Goal:** no `Set-Cookie` on a first anonymous visit, and `x-proxy-cache: HIT` on the second request.
3. **Currency plugin (woocommerce-multicurrency):**
   - In its settings, enable the cache-compatible / AJAX price mode, or switch off "store currency in cookie on first visit".
   - Then the currency is set only when a visitor uses the switcher or the cart.
   - If the plugin cannot do this, use a currency plugin that has a cache-compatible mode (for example CURCY or WPML WooCommerce Multilingual & Multicurrency).
4. **Facebook (Meta) plugin:** the `_fbp` cookie is being set by the server (`Set-Cookie`). In the Meta Pixel / Facebook for WooCommerce settings, turn off any server-side "first-party cookie" option. Better still, load the Pixel through GTM (section 4) and remove the plugin's own pixel. Conversions API can stay on for purchase events only.

---

### 4. JavaScript: GTM, Facebook, Chaty and Site Kit

**Google Tag Manager (container GT-NNVDTC4F)**

- **Check for duplicate GA4.** Google Site Kit may also be adding GA4. Pick one:
  - **Recommended:** keep GA4 in GTM, then in Site Kit → Settings → Analytics → "Place Google Analytics code" = **Off**.
- **Delete** unused tags, triggers and old Universal Analytics tags.
- For **marketing tags** (Facebook Pixel, TikTok, Hotjar, Clarity and similar), change the trigger from "All Pages" (Page View) to **"Window Loaded"**, or better, a custom "user interaction" trigger (first scroll or click). This takes about 2–3 seconds of blocking time off every page.
- **Consent Mode v2** is required for UK/EU visitors. Use a consent banner that supports it (for example Complianz, CookieYes or Cookiebot) and configure GTM consent settings, so tags only fire after consent.

**Chaty widget**

- In Chaty settings, set "Trigger: show after X seconds" or "on scroll", so its script loads later.

**SiteGround Speed Optimizer → Frontend**

| Group | Setting | Value |
|---|---|---|
| CSS | Minify CSS | On |
| CSS | Combine CSS | On (test the pages) |
| CSS | Preload Combined CSS | On |
| JavaScript | Minify JavaScript | On |
| JavaScript | Combine JavaScript | **Off** at first (often breaks Elementor); test later |
| JavaScript | **Defer Render-blocking JavaScript** | On. Exclude `jquery-core` if the menus or forms break. |
| General | Minify HTML | On |
| General | Remove Query Strings | On |
| General | Disable Emojis | On |
| Fonts | **Web Fonts Optimization** | On (loads Google Fonts locally) |

**Stop WooCommerce and plugin assets loading on pages that do not need them** (child theme `functions.php`):

```php
<?php
/**
 * IDPA: dequeue WooCommerce, flipbook and form-library assets outside shop/checkout/order pages.
 * Test every form (application, checker, tracking) after adding this.
 */
add_action( 'wp_enqueue_scripts', function () {
    if ( is_admin() ) { return; }
    $needs_wc = ( function_exists( 'is_woocommerce' ) && ( is_woocommerce() || is_cart() || is_checkout() || is_account_page() ) )
        || is_page( array( 'pricing', 'checkouts', 'track-order', 'download-digital-idp', 'manage-profile', 'show-details' ) );
    if ( ! $needs_wc ) {
        foreach ( array( 'wc-cart-fragments', 'woocommerce', 'wc-add-to-cart', 'select2', 'selectWoo', 'flatpickr' ) as $h ) {
            wp_dequeue_script( $h );
        }
        foreach ( array( 'woocommerce-general', 'woocommerce-layout', 'woocommerce-smallscreen', 'wc-blocks-style', 'select2', 'flatpickr' ) as $h ) {
            wp_dequeue_style( $h );
        }
    }
    // 3D flipbook only on its own page
    if ( ! is_singular( '3d-flip-book' ) ) {
        wp_dequeue_script( '3d-flip-book' );
        wp_dequeue_style( '3d-flip-book' );
    }
}, 100 );
```

The handle names may differ slightly. To see the real ones, install **Query Monitor** → open a page → "Scripts" and "Styles". Adjust the arrays to match.

**If the "Start application" form on country pages uses WooCommerce** (add-to-cart via AJAX), add those pages to `$needs_wc`. A better option is to link the button to /pricing/ or to the checkout.

---

### 5. Fonts: use one family

- Pick **one** family, Poppins or Inter, with 2 weights (400 and 600).
- In **Elementor → Site Settings → Global Fonts**, set all 4 global fonts to that family.
- Remove the other fonts:
  - Source Sans Pro may come from the Storefront parent theme. Dequeue `storefront-fonts`:

    ```php
    add_action( 'wp_enqueue_scripts', function(){ wp_dequeue_style('storefront-fonts'); }, 100 );
    ```

- **Elementor → Settings → Advanced:**
  - "Load Google Fonts Locally" = **Active**
  - "Google Fonts Load" = **Swap**

---

### 6. Viewport meta and the repeated pricing block

**Viewport**

- Keep only one tag: `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Search the child theme for `maximum-scale` and delete that tag (usually in `header.php` or a `wp_head` hook):

  ```bash
  grep -rn "maximum-scale" wp-content/themes/
  ```

**Pricing block**

- Replace the 4 copies with **one** responsive pricing widget.
- Do not use Elementor's "Hide on desktop/tablet/mobile" to show different copies. Each copy is still in the HTML (762 KB on the homepage).

---

### 7. Server response time

- Server response is about 1.1 s on uncached pages; the target is under 0.6 s.
- **SiteGround Site Tools → Devs → PHP Manager:** use the newest PHP version the plugins support (8.2 or newer).
- **Turn on OPcache:** Site Tools → Speed → Caching.
- **Clean the database:** SG Optimizer → Environment → "Database Optimization" (scheduled).
- **Turn on Heartbeat control:** Speed Optimizer → Environment.
- **Turn off unused plugins.** Check whether Essential Addons, the flipbook plugin and Chaty are all needed.

---

### 8. Security headers (also a trust signal)

These headers are missing:

- HSTS
- Content-Security-Policy
- Referrer-Policy
- X-Frame-Options
- Permissions-Policy

Add this to `public_html/.htaccess` (SiteGround runs Apache behind nginx, so `.htaccess` works):

```apache
# ---- IDPA security headers ----
<IfModule mod_headers.c>
  Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(self)"
  # Start CSP in report-only mode so nothing breaks; tighten later
  Header always set Content-Security-Policy-Report-Only "default-src 'self' https: data: 'unsafe-inline' 'unsafe-eval'; frame-ancestors 'self'"
</IfModule>
# ---- end IDPA security headers ----
```

**Before enabling HSTS**, make sure every subdomain works on HTTPS. If you are unsure, first use `max-age=300` without `includeSubDomains`, then raise it.

**Check the result:** https://securityheaders.com/?q=e-idpa.com (target grade A).

**Also**

- **SiteGround Site Tools → Security → SSL Manager:** HTTPS Enforce **On**.
- **SG Security plugin:**
  - Login protection On
  - "Disable XML-RPC" On (unless an app needs it)
  - "Hide WordPress version" On

---

### 9. Re-test after the changes

Re-test on the same 3 pages with PageSpeed Insights (https://pagespeed.web.dev/), mobile.

| Metric | Target |
|---|---|
| Performance score | 70 or higher |
| LCP | under 2.5 s |
| TBT | under 300 ms |
| CLS | under 0.1 |

**Real-user data:** Google's real Core Web Vitals report is in GSC → Experience → Core Web Vitals. It updates from real Chrome users over about 28 days.

---

## Chapter 11: Internal linking and site structure

**Priority: HIGH**

### The problem

- **241 country pages are effectively orphans.** Apart from the 12 countries linked in the footer, each has a median of **1** internal link, and that link comes from `/sitemap/`, which is itself not linked from anywhere.
- **The /countries/ page shows countries in JavaScript region tabs.** Google does not click tabs, so the links are invisible to it.
- **Product pages and /shop/ are orphans.**

**Result:** Google rarely crawls the country pages. Examples:

- `/japan-permit/`: "unknown to Google"
- `/india-permit/`: "discovered, not indexed"
- `/blog/international-driving-permit-hyderabad/`: "unknown to Google"

### Target structure (hub and spoke)

The full page list is in Chapter 15. The site answers three questions, each with its own kind of page:

```text
Home
├── Get an IDP where I live (source hubs)
│   ├── International Driving License India (Wave 1) ── city posts (Delhi, Mumbai, Bangalore, Hyderabad, Chennai, Kerala, Pune)
│   │                                               ── fees, renewal, valid-countries, UK / USA / Thailand / Europe / Dubai with an Indian license
│   ├── International Driving Permit UK (Wave 1)    ── PayPoint, 1949 vs 1968, USA / Europe / Japan / Turkey with a UK licence
│   ├── UAE · Malaysia · Pakistan · Singapore · Philippines · Canada · Australia hubs (Wave 2)
│   ├── USA · New Zealand · Ireland · South Africa · Saudi Arabia · Nigeria hubs (Wave 3)
│   └── Pillar: How to get an IDP, by country (/how-to-get-an-idp/, Wave 2) ── links every hub
├── Driving in a country (destination pages)
│   ├── Countries A–Z (/countries/) ── every Tier 1 + Tier 2 country page (/…-permit/)
│   └── IDP checker (/idp-checker/, Wave 2) ── licence country + destination
├── What is an IDP (/why-do-i-need-an-idp/) ── IDP vs licence, how long an IDP lasts, online IDP legit?, what an IDP looks like
├── Guides (/guides/) → /blog/ + /travel-guides/
└── Pricing / About / Is IDPA legit / Editorial policy / FAQ / Contact
```

### 1. Make /countries/ a crawlable A–Z directory

Add this shortcode to the child theme `functions.php`, then put `[idpa_country_list]` in an Elementor **Shortcode** widget on `/countries/`. Place it under the checker, and keep the JS tabs if you like them for visitors.

```php
<?php
/**
 * [idpa_country_list] – plain HTML A–Z list of all published, indexable country pages (/…-permit/).
 */
add_shortcode( 'idpa_country_list', function () {
    $pages = get_posts( array(
        'post_type'      => 'page',
        'post_status'    => 'publish',
        'posts_per_page' => -1,
        'orderby'        => 'title',
        'order'          => 'ASC',
        'no_found_rows'  => true,
    ) );
    $items = array();
    foreach ( $pages as $p ) {
        if ( ! preg_match( '/-permit$/', $p->post_name ) ) { continue; }
        // skip pages set to noindex in Yoast
        if ( get_post_meta( $p->ID, '_yoast_wpseo_meta-robots-noindex', true ) === '1' ) { continue; }
        $name = get_post_meta( $p->ID, 'country_name', true ); // ACF field from 07; falls back to the title
        if ( ! $name ) { $name = preg_replace( '/\s*[-–|].*$/', '', $p->post_title ); }
        $letter = strtoupper( remove_accents( mb_substr( $name, 0, 1 ) ) );
        $items[ $letter ][] = sprintf( '<li><a href="%s">%s</a></li>', esc_url( get_permalink( $p ) ), esc_html( 'Driving in ' . $name ) );
    }
    ksort( $items );
    $out = '<nav class="idpa-az" aria-label="Countries A to Z">';
    foreach ( $items as $letter => $links ) {
        $out .= '<h2 id="az-' . esc_attr( $letter ) . '">' . esc_html( $letter ) . '</h2><ul>' . implode( '', $links ) . '</ul>';
    }
    return $out . '</nav>';
} );
```

```css
.idpa-az ul{columns:4 200px;list-style:none;padding:0;margin:0 0 24px}
.idpa-az li{margin:0 0 6px;break-inside:avoid}
.idpa-az h2{font-size:20px;margin:24px 0 8px;border-bottom:1px solid #eee}
```

**After this is live**, enable the `/sitemap/` → `/countries/` redirect, which is commented out in `htaccess-redirects.txt` (Appendix B3).

### 2. Header menu (Appearance → Menus, or Elementor Header)

| Menu item | Dropdown |
|---|---|
| Get an IDP ▾ | India · UK · UAE · Malaysia · Pakistan · Singapore · Philippines · Canada · Australia · All countries (`/how-to-get-an-idp/`) |
| Driving abroad ▾ | IDP checker · Japan · Thailand · USA · UAE · Spain · Italy · Turkey · Countries A–Z |
| Guides | `/guides/` |
| Pricing | `/pricing/` |
| Is IDPA legit? | `/is-idpa-legit/` |

- **Add a dropdown item only when its page is live.** In Wave 1, "Get an IDP" shows only India and UK, and "Driving abroad" has no checker yet.
- The order button stays on the right of the header and links to `/pricing/`.
- About, FAQ and Contact move to the footer.

**Check:** menus must be real `<a href>` links in the HTML, not JavaScript click handlers. To verify, open `view-source:` on any page and search for `/international-driving-license-india/`.

### 3. Footer: replace the "Popular Destinations" block

**Popular Destinations** (16 links). Swap the current list for the destinations that UK and Indian travellers visit most:

> Japan · Thailand · USA · UAE · Australia · Turkey · Spain · France · Italy · Greece · Singapore · Malaysia · Indonesia · Sri Lanka · Nepal · Canada + "All countries A–Z →"

**For Drivers From** (new column):

- International Driving License India
- International Driving Permit UK
- Driving in the UK on a foreign licence
- Driving in India on a foreign licence
- Add each new source hub here on the day it goes live (Wave 2: UAE, Malaysia, Pakistan, Singapore, Philippines, Canada, Australia; Wave 3: USA, New Zealand, Ireland, South Africa, Saudi Arabia, Nigeria), and end the column with "All countries → /how-to-get-an-idp/" once the pillar is live.

**Company:**

- About
- Is IDPA legit?
- Editorial policy (once `/editorial-policy/` is live)
- FAQ
- Dual verification
- Become an agent
- Contact

**Legal:**

- Privacy
- Terms
- Refunds
- Shipping
- Disclaimer

Remove `/sitemap/` from the footer once the redirect is active.

### 4. Contextual links: the required ones

These links go inside the body text, with descriptive anchor text.

| From | To | Anchor text |
|---|---|---|
| Homepage | /international-driving-license-india/ | international driving license in India |
| Homepage | /international-driving-permit-uk/ | International Driving Permit UK |
| Every India city post (first 100 words) | /international-driving-license-india/ | international driving license India |
| India hub | Every city post, the fees post, the renewal post and Dubai for Indians | city / topic names |
| UK hub | /blog/can-i-drive-in-japan-with-a-uk-license/, Turkey post, PayPoint post, 1949 vs 1968 post | topic names |
| /united-kingdom-permit/ | /international-driving-permit-uk/ (box at the top) | Have a UK licence? Get an IDP in the UK |
| /india-permit/ | /international-driving-license-india/ (box at the top) | Have an Indian licence? Get an IDP in India |
| Every country page | /international-driving-permit-uk/ and /international-driving-license-india/ | via the UK and India cards in the template |
| Every country page | 3 nearby countries (for example Thailand → Malaysia, Cambodia, Laos) | Driving in {Country} |
| /why-do-i-need-an-idp/ | Both hubs, /countries/, IDP vs licence | descriptive |
| Every blog post | The related country page + 2 related posts | descriptive |

**Related countries automatically.** Add a "Nearby countries" section to the country template: an Elementor Pro "Posts" widget filtered by a "region" custom taxonomy or ACF field. If that is too much work, add the 3 links by hand on the 56 Tier 1 pages.

### 5. Breadcrumbs

- Turn on **Yoast breadcrumbs:** Yoast → Settings → Advanced → Breadcrumbs → On.
- Set **"Anchor text for the homepage"** to "Home".
- Show them with the Elementor **Breadcrumbs** widget, at the top of every page and post template.
- Delete the custom duplicate breadcrumb schema (see Chapter 9).

| Page type | Breadcrumb |
|---|---|
| Country pages | Home › Countries › Japan |
| Source hubs (Chapter 15), once `/how-to-get-an-idp/` is published | Home › Get an IDP › Canada |
| Blog posts | Home › Blog › {post title} |
| Guides | Home › Guides › {title} |

**Do NOT set a Parent page on country pages.** In WordPress, a parent changes the URL (for example to `/countries/japan-permit/`). Add the "Countries" step with this filter instead. The URLs stay the same.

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

### 6. Fix broken internal links and internal redirects

After the redirects and slug changes:

1. Run a crawl: Screaming Frog SEO Spider (free up to 500 URLs), or "Broken Link Checker" by AIOSEO.
2. Fix every internal link that returns 3xx or 4xx, so it points straight to the final URL.
3. Do not link to the `/category/…` versions of /blog/ or /travel-guides/.

---

## Chapter 12: AI search visibility (Google AI Overviews, ChatGPT, Perplexity, Gemini, Claude)

**Priority: MEDIUM**

Questions such as "Do I need an IDP for Japan?" or "How to get an international driving license in India" are now often answered by AI. To be the source those answers cite, the site needs three things:

1. Clear answer paragraphs.
2. Facts with official sources.
3. A consistent, honest description of what IDPA is.

AI systems repeat what they read. On the current site they would read "UN-approved" on one page and "not government-issued" on another, which is one more reason to finish Chapter 1 first.

### 1. llms.txt

**Current state:** Yoast generates `/llms.txt` automatically. It contains URLs with double slashes (`https://e-idpa.com//…`) and lists checkout and "3d" pages.

**Fix**

1. **Yoast SEO → Settings → Site features → APIs/AI → llms.txt:** switch to **manual page selection**, or turn Yoast's llms.txt **off**.
2. Upload the hand-written file `llms.txt` (Appendix B2) to `public_html/llms.txt` using SiteGround File Manager.
3. Check that `https://e-idpa.com/llms.txt` shows it, with no `//` in any URL.

Update the file whenever a hub page is added:

- Add each new source hub from Chapter 15 (UAE, Malaysia, Pakistan, Singapore, Philippines, Canada, Australia, then the Wave 3 hubs) to "Getting an official International Driving Permit", but only once it is live.
- When `/how-to-get-an-idp/` goes live, replace the "How to get an International Driving Permit" link with it.
- When `/idp-checker/` goes live, replace the "Do I need an International Driving Permit?" link with it.
- Never list a page that is not live, redirects or is set to noindex.

### 2. Make AI crawlers welcome

`robots.txt` (see Appendix B1) does not block:

- GPTBot
- OAI-SearchBot
- ChatGPT-User
- PerplexityBot
- ClaudeBot
- Google-Extended

**Check the firewall too:**

- **SiteGround Site Tools → Security → Blocked Traffic:** check that these bots are not blocked by the SiteGround firewall.
- **Bot-protection setting:** the audit crawler received **403** with a Chrome-like browser user agent and a Python user agent. Make sure SiteGround's anti-bot setting does not block real crawlers. Test with:

  ```bash
  curl -sI -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://e-idpa.com/ | head -1
  ```

  **Expected:** `HTTP/2 200`.

### 3. Write so AI can quote you ("citable passages")

On every hub, country page and post:

- **Answer first.** A 40–60 word paragraph directly under the H1 that answers the main question on its own, with no "as mentioned above".
- **One fact per sentence, with numbers and names.** For example: "In the UK, the IDP costs £5.50 at PayPoint." "In India, the RTO fee is about ₹1,000."
- **Question-shaped H2s and H3s** that match how people ask: "Can I drive in Japan with a UK licence?"
- **Tables for comparisons:** IDP types, fees, country requirements. Build them as HTML tables, never images.
- **Sources at the end**, linking to gov.uk, parivahan.gov.in, embassies and UNECE.
- **Consistent entity description** in the About page, the Organisation schema, llms.txt and the footer:

  > "IDPA is a private company that translates driving licences into 12 languages; it is not a government agency."

### 4. Bing matters for ChatGPT search

ChatGPT search uses Bing's index.

- Verify the site in **Bing Webmaster Tools** (import from GSC).
- Submit the sitemap.
- Turn on **IndexNow** (see Chapter 2, section F).

**Brand mentions and the monthly AI-answer check** are done by the SEO specialist (file 3).

---

## Chapter 13: Links and reputation

The SEO specialist does this work (file 3). Your part is small:

- Install the Trustpilot widget (Chapter 1, section 2) and switch on Trustpilot's automatic review invitations for WooCommerce, so every customer is invited after delivery (owner file D6).
- Keep the business name, address, phone and email **exactly the same** in the footer, on the About and Contact pages and in the Organisation schema (Chapter 9).
- Embed the YouTube videos the SEO specialist sends you on the matching pages.
- If the owner approved the checker (owner file A9), build the embeddable version the SEO specialist will offer to travel bloggers (Chapter 15, section 9.6).
- Never buy links, add fake reviews or testimonials, or create near-identical city pages with only the name changed.

---

## Chapter 14: Quality checks

### A. Checks before marking any page "done"

Open the page → right-click → **View page source** and check each item:

| # | Check | How |
|---|---|---|
| 1 | One `<title>` with the new SEO title | Search for `<title>` |
| 2 | One `<meta name="description">` with the new text | Search for `name="description"` |
| 3 | `<meta name="robots" content="index, follow…">` (or `noindex` where planned) | Search for `name="robots"` |
| 4 | `<link rel="canonical" href="https://e-idpa.com/{own-url}/">` pointing to itself | Search for `canonical` |
| 5 | Exactly **one** `<h1` | Search for `<h1`: there must be 1 result |
| 6 | No "UN-approved", "Approved by the UN", "backed by the United Nations", "IDA since", "Lowest price" | Search for each phrase |
| 7 | Schema is valid | https://search.google.com/test/rich-results |
| 8 | Hero image is not lazy and has `fetchpriority="high"` | Search the hero file name |
| 9 | Only one `name="viewport"` and no `maximum-scale` | Search for `viewport` |
| 10 | Mobile layout looks correct | Chrome DevTools → device toolbar |

**Sitewide check script.** It prints the title, H1 count, robots and canonical for each URL, and flags banned phrases. Run it from any computer with curl and Python 3:

```bash
cat > idpa_check.py <<'PY'
import re, sys, urllib.request
BANNED = ['UN-approved', 'Approved by the UN', 'backed by the United Nations', 'United Nations-regulated',
          'IDA since', 'Lowest price guarantee', "World’s #1", "World's #1", 'Trusted by police']
for url in [l.strip() for l in open(sys.argv[1]) if l.strip()]:
    req = urllib.request.Request(url, headers={'User-Agent': 'curl/8.5.0'})
    try:
        html = urllib.request.urlopen(req, timeout=30).read().decode('utf-8', 'ignore')
    except Exception as e:
        print(url, 'ERROR', e); continue
    title = re.search(r'<title>(.*?)</title>', html, re.S)
    h1 = len(re.findall(r'<h1[\s>]', html, re.I))
    robots = re.search(r'name="robots" content="([^"]*)"', html)
    canon = re.search(r'rel="canonical" href="([^"]*)"', html)
    bad = [b for b in BANNED if b.lower() in html.lower()]
    print(f"{url}\n  title={title.group(1).strip() if title else None!r} ({len(title.group(1).strip()) if title else 0} chars)"
          f"\n  h1_count={h1} robots={robots.group(1) if robots else None} canonical={canon.group(1) if canon else None}"
          f"\n  BANNED PHRASES: {bad or 'none'}")
PY
```

```bash
python3 idpa_check.py urls.txt
```

`urls.txt` is one URL per line. Start with the URLs in `data/country-pages-rewrite.csv` (new_url column) and `data/blog-posts-rewrite.csv`.

The Search Console routine, rank tracking and what results to expect are in file 3 (SEO specialist).

---

## Chapter 15: Site architecture and page plan (UK and India first, then worldwide)

**Priority: HIGH. This is the master list of pages.** It says which pages to remove, which to keep and improve, and which to add, in the order to do them. Where this file differs from an earlier file, this file wins.

**Every page in one spreadsheet:** `data/site-page-plan.csv` has one row per URL: all 330 English pages, every new page and the translated copies. Columns:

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

### 1. How the site will rank: three questions, three kinds of page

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

### 2. Which markets, in which order (keyword data)

> **Owner file:** A8 (the order of the worldwide waves).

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

**Rule for every wave:** do not start a wave until the previous wave's pages are live and indexed, and the trust fixes (Chapter 1) and index clean-up (Chapter 2) are finished. New pages added to a site that Google currently distrusts will not rank.

---

### 3. URL and page rules (apply to every page)

1. **One question = one page.** Before creating a page, search the site and `data/site-page-plan.csv` for a page that already answers the question. If one exists, improve it instead.
2. **When a corridor gets its own post.** A "Can I drive in X with an Indian/UK licence?" question gets a separate post only when:
   - (a) it has **150+ searches a month**, **and**
   - (b) the answer needs **500+ words that only apply to that licence**, such as US state-by-state rules, or the Dubai tourist-versus-resident rules.

   Otherwise the answer is a short section on the destination page, in the ACF fields `india_drivers_note` and `uk_drivers_note` (Chapter 7). This is why the planned Australia-for-Indians post (40 searches) is **dropped**: its content goes into `/australia-permit/` and the "valid countries" post.
3. **Spelling in slugs and titles:**
   - Pages for Indian, UAE, Malaysian, Pakistani, Saudi and Nigerian readers use **"license"**. That is what they type: in India 6,600 searches for "license" against 320 for "licence".
   - UK-only pages use **"licence"** in the slug and the body, and "license" in the title only where the keyword needs it.
   - The four India posts planned with "-licence-" in the slug are renamed to "-license-". Nothing is published yet, so no redirect is needed.
4. **Source hub slugs:**
   - Use `international-driving-permit-{country}` or `international-driving-license-{country}`, whichever the country searches more. The table in section 6 already picks it.
   - Use the short, common country name: `uae`, `usa`, `uk`, `new-zealand`.
5. **Never end a non-country page slug with `-permit`.** Three things find country pages by that ending: the A–Z shortcode, the breadcrumb filter and the ACF location rule (Chapters 7 and 11). So the pillar page is `/how-to-get-an-idp/`, not `/how-to-get-an-international-driving-permit/`.
6. **No years** in slugs, titles or H1s. Show a "Reviewed by {name}" line instead (Chapter 1).
7. **Don't change a working URL** unless the CSV says so. Every change listed has its 301 in `data/redirects.csv`.
8. **When a page moves into another page:**
   1. Copy the useful text into the new page.
   2. Publish the new page.
   3. Add the 301 **the same day**.
   4. Update internal links (Better Search Replace).
   5. Request indexing in Search Console.

---

### 4. Pages to REMOVE

#### 4.1 Delete and redirect (301): 20 pages now, 1 later

Every one of these is already in `data/redirects.csv` and `htaccess-redirects.txt` (Appendix B3). Do them in Wave 1.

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

**Merged into a stronger page (Wave 1; already in Chapter 8):**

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

#### 4.2 The machine-translated copies: about 4,966 URLs

The 15 TranslatePress languages create about 15 half-translated copies of every page. This is the biggest single cause of the index problem.

- **Recommended: Option A.** Remove the languages and 301 each copy to its English page.
- **Option B:** keep the languages and noindex them.

Both are in Chapter 2, section A. The owner decides this in owner file A4.

**Worldwide ranking does not need these copies.** The markets in section 2 all search in English. Add a language again only when it is fully and professionally translated, and only where there is demand, for example Spanish or Arabic. When you do, add hreflang for that language only.

#### 4.3 Keep live but take out of Google (noindex): 29 pages

Set **Yoast → Advanced → "Allow search engines to show this page?" = No** on each. Full list in the CSV (filter: action = NOINDEX):

- **15 tiny-territory country pages** (Tier 3b in Chapter 7), for example Christmas Island, Niue, Tokelau.
- **Account and checkout pages:**
  - `/agent-login/` · `/agent-dashboard/` · `/manage-profile/` · `/show-details/`
  - `/download-digital-idp/` · `/ts-shipment-tracking/` · `/track-order/` · `/checkouts/`
  - `/cart/`, `/checkout/` and `/my-account/` are already noindexed.
- **Thin pages:** `/idp/` · `/lets-keep-in-touch/` · `/product/faster-digital-idp-processing/` (the urgent-processing add-on: it belongs in the cart, not in search results).

#### 4.4 Quality gate for the 162 Tier 2 country pages

The Tier 2 pages get the new template (Chapter 7). Each one stays **noindex until its ACF facts are filled in**:

- convention
- whether an IDP is required
- side of the road
- an official source link
- a reviewer

A template page with empty facts is a thin page, and 162 thin pages hold the whole site back. Switch each page to "index" as soon as its facts are in. Work in the order of the CSV.

---

### 5. Pages to KEEP and IMPROVE

| Group | Count | What changes | Instructions |
|---|---|---|---|
| Homepage, pricing, What is an IDP, countries, guides and the two blog category archives, FAQ, about, contact, verification, sample, legal pages, author archive | 18 | New copy, trust fixes, one H1. **Homepage change in this plan:** the first screen offers two routes: "Get an IDP where you live" (links to the source hubs) and "Check the rules where you're going" (links to the checker and the countries list) | Chapter 4, Chapter 1 |
| Destination pages, Tier 1 (unique rewrite) | 56 | Wave 1: the 20 destinations Indian and UK travellers visit most, plus `/united-kingdom-permit/`, `/india-permit/` and St Vincent (a quick win). Wave 2: the other 33. **Add a `us_drivers_note` field** (section 7.3) to every Tier 1 page | Chapter 7, CSV |
| Destination pages, Tier 2 (template + facts) | 162 | Template, ACF facts, quality gate (4.4) | Chapter 7, CSV |
| Blog posts and travel guides | 30 kept | Retitle, rewrite or expand (Chapter 8) | Chapter 8, CSV |
| `/blog/how-long-does-an-idp-last/` | 1 | **Also target the UK searches** "how long does an international driving permit last" (210) and "renew international driving permit" (50), on top of the India term "international driving license validity" (390) | Chapter 8 |
| `/blog/international-driving-license-dubai-for-indians/` | 1 | Expand (section 9.2). Target "can i drive in dubai with indian license" (170) as well | Chapter 15 |

---

### 6. Pages to ADD (34 new pages and 1 existing post to expand, in order)

Titles, meta descriptions and H1s for every row are in `data/site-page-plan.csv`, ready to paste.

| Wave | # | New page (URL) | Type | Market | Target keyword | Monthly searches | Brief |
|---|---|---|---|---|---|---|---|
| 1 | 1 | `/international-driving-license-india/` | Source hub | India | international driving license india | 6,600 (IN) + 9 related terms | Chapter 5 |
| 1 | 2 | `/international-driving-permit-uk/` | Source hub | UK | international driving permit uk | 4,400 (UK) + 8 related terms | Chapter 6 |
| 1 | 3 | `/is-idpa-legit/` | Trust page | Brand | is e-idpa legit | brand | Chapter 4 (section 10) |
| 1 | 4 | `/editorial-policy/` | Trust page | All | (trust signal, not a search target) | - | Chapter 15 (section 9.4) |
| 1 | 5 | `/blog/can-i-drive-in-uk-with-indian-license/` | Corridor post | India + UK | can i drive in uk with indian license + international driving license for uk | 140 (IN) + 140 (UK) + 320 (IN) | Chapter 5 |
| 1 | 6 | `/blog/driving-in-usa-with-indian-license/` | Corridor post | India | international driving license for usa + indian driving license valid in usa + can i drive in usa with indian license | 390 + 210 + 170 (IN) | Chapter 15 (section 9.1) |
| 1 | 7 | `/blog/international-driving-license-dubai-for-indians/` | Corridor post (existing) | India | international driving license dubai + can i drive in dubai with indian license | 480 + 170 (IN) | Chapter 8 + Chapter 15 (section 9.2) |
| 1 | 8 | `/blog/international-driving-permit-paypoint/` | Info post | UK | international driving permit paypoint + post office + near me | 880 + 480 + 590 (UK) | Chapter 8 (brief E1) |
| 1 | 9 | `/blog/international-driving-permit-1949-vs-1968/` | Info post | UK + global | international driving permit 1949 + 1968 | 1,000 + 260 (UK) | Chapter 8 (brief E2) |
| 1 | 10 | `/blog/do-i-need-an-idp-in-europe-uk-licence/` | Corridor post | UK | do i need an international driving permit for italy / spain / france / greece / europe | 140 + 110 + 90 + 50 + 20 (UK) | Chapter 15 (section 9.3) |
| 1 | 11 | `/blog/driving-in-usa-with-uk-licence/` | Corridor post | UK | can i drive in usa with uk licence | 320 (UK), difficulty 25 | Chapter 15 (section 9.1) |
| 1 | 12 | `/blog/international-driving-license-mumbai/` | India city post | India | international driving license mumbai | 590 (IN) | Chapter 5 (city template) |
| 1 | 13 | `/blog/international-driving-license-bangalore/` | India city post | India | international driving license bangalore | 590 (IN) | Chapter 5 (city template) |
| 1 | 14 | `/blog/indian-driving-license-valid-countries/` | Corridor post | India | indian driving license valid in which countries | 260 (IN) + small country terms (20-40 each) | Chapter 5 |
| 1 | 15 | `/blog/driving-in-thailand-with-indian-license/` | Corridor post | India | can i drive in thailand with indian license | 210 (IN), seasonal | Chapter 8 (new content list) |
| 1 | 16 | `/blog/international-driving-license-chennai/` | India city post | India | international driving license chennai | 260 (IN) | Chapter 5 (city template) |
| 1 | 17 | `/blog/international-driving-license-pune/` | India city post | India | international driving license pune | 140 (IN) | Chapter 5 (city template) |
| 1 | 18 | `/blog/driving-in-europe-with-indian-license/` | Corridor post | India | international driving license for europe + indian driving license valid in europe | 90 + 30 (IN) | Chapter 8 (new content list) |
| 2 | 19 | `/how-to-get-an-idp/` | Pillar | Global | how to get an international driving permit + where to get international driving permit | 6,600 (US) + 4,400 (US) + every country hub | Chapter 15 (section 9.5) |
| 2 | 20 | `/idp-checker/` | Tool | Global | do i need an international driving permit | 720 (UK) + global long tail; link magnet | Chapter 15 (section 9.6) |
| 2 | 21 | `/international-driving-license-uae/` | Source hub | UAE | international driving license dubai | 5,400 (AE), difficulty 19 + 1,900 head term | Chapter 15 (section 8) |
| 2 | 22 | `/international-driving-license-malaysia/` | Source hub | Malaysia | international driving license malaysia | 8,100 (MY), difficulty 30 | Chapter 15 (section 8) |
| 2 | 23 | `/international-driving-license-pakistan/` | Source hub | Pakistan | international driving license pakistan | 4,400 (PK), difficulty 34 + 1,300 head term | Chapter 15 (section 8) |
| 2 | 24 | `/international-driving-permit-singapore/` | Source hub | Singapore | international driving permit singapore | 1,000 (SG) + 6,600 and 2,900 head terms | Chapter 15 (section 8) |
| 2 | 25 | `/international-driving-permit-philippines/` | Source hub | Philippines | international driving permit philippines | 1,900 (PH), difficulty 30 | Chapter 15 (section 8) |
| 2 | 26 | `/international-driving-permit-canada/` | Source hub | Canada | international driving permit canada | 1,300 (CA), difficulty 30 + 8,100 head term | Chapter 15 (section 8) |
| 2 | 27 | `/international-driving-permit-australia/` | Source hub | Australia | international driving permit australia | 1,000 (AU) + 9,900 head term | Chapter 15 (section 8) |
| 2 | 28 | `/blog/what-does-an-international-driving-permit-look-like/` | Info post | Global | what does an international driving permit look like + international driving permit sample | not measured (appears in US suggestions) | Chapter 15 (section 9.7) |
| 2 | 29 | `/blog/international-driving-permit-motorcycle-scooter/` | Info post | India + UK | international driving permit motorcycle | not measured (appears in US suggestions) | Chapter 15 (section 9.7) |
| 3 | 30 | `/international-driving-permit-usa/` | Source hub | USA | how to get an international driving permit (US) + international driving permit | 6,600 + 60,500 (US), difficulty 49 / 77 | Chapter 15 (section 8) |
| 3 | 31 | `/international-driving-permit-new-zealand/` | Source hub | New Zealand | international driving permit nz | 480 (NZ) + 1,600 head term | Chapter 15 (section 8) |
| 3 | 32 | `/international-driving-permit-ireland/` | Source hub | Ireland | international driving permit ireland | 390 (IE) + 590 head term | Chapter 15 (section 8) |
| 3 | 33 | `/international-driving-permit-south-africa/` | Source hub | South Africa | international driving permit south africa | 480 (ZA) + 320 head term | Chapter 15 (section 8) |
| 3 | 34 | `/international-driving-license-saudi-arabia/` | Source hub | Saudi Arabia | international driving license (SA) | 880 (SA) | Chapter 15 (section 8) |
| 3 | 35 | `/international-driving-license-nigeria/` | Source hub | Nigeria | international driving license (NG) | 260 + 170 (NG) | Chapter 15 (section 8) |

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

### 7. The source hub template (build once, use for every country)

Build it like the country template in Chapter 7:

- one **Elementor Theme Builder** single-page template;
- an **ACF field group** for the facts.

Every hub then has the same structure and only the facts change. The India and UK hubs (Chapters 5 and 6) already follow this shape.

#### 7.1 ACF field group "Licence country facts"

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

#### 7.2 Page layout (top to bottom)

1. **Breadcrumb:** Home › Get an IDP › {Country} (snippet in section 10).
2. **H1** from the CSV.
3. **Answer box** of 40–60 words, built from the fields. Example: "In Canada, only CAA issues International Driving Permits. It costs $33 including tax at most clubs, lasts one year, and you can apply online, in a CAA store or by post. You need a valid full Canadian licence and two passport photos."
4. **Key facts table:** issuer, cost, validity, how to apply, processing time, IDP types.
5. **H2 "How to apply, step by step":** numbered steps, one per channel (online, in person, by post).
6. **H2 "Documents you need".**
7. **H2 "Which countries need an IDP from {country} drivers":** links to 8–12 destination pages that people from that country visit most, plus `/idp-checker/`.
8. **H2 "1949 or 1968: which permit do you need?":** short; links to the 1949-vs-1968 post.
9. **H2 "Driving in {country} as a visitor?":** 2–3 lines and a link to the destination page (for example `/canada-permit/`).
10. **Honest product box** (wording in Chapter 1, section 4). Show the order button **only** where the translation genuinely helps. On the Malaysia, USA and Canada hubs, put the box after the official steps, never above them.
11. **FAQ:** 5–6 real questions from People Also Ask.
12. **Sources:** official links only, plus the "Reviewed by" line and a link to `/editorial-policy/`.

**Length:** 1,200–1,800 words. Unique facts only: never copy a paragraph from one hub to another.

**Schema:** keep the Yoast WebPage and BreadcrumbList. FAQ markup is optional (Chapter 9: Google shows FAQ rich results only for government and health sites). Do not add Product schema to hubs.

#### 7.3 New ACF field for destination pages

Add **`us_drivers_note`** (text area) to the "Country driving facts" group from Chapter 7. Show it next to the UK and India notes as "Driving here on a US licence". American searches for "international driving permit japan" (1,900) and "international driving permit italy" (1,900) are the largest destination searches. A short, accurate US note, for example "US drivers: get the 1949 IDP from AAA or AATA", makes these pages relevant worldwide.

---

### 8. Source hub briefs: verified facts

The facts below were checked against the sources linked. **Fees change:** check each one on the official site on the day you publish, and keep the "Reviewed by" line current.

#### 8.1 UAE: `/international-driving-license-uae/` (Wave 2)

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

#### 8.2 Malaysia: `/international-driving-license-malaysia/` (Wave 2)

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

#### 8.3 Pakistan: `/international-driving-license-pakistan/` (Wave 2)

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

#### 8.4 Singapore: `/international-driving-permit-singapore/` (Wave 2)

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

#### 8.5 Philippines: `/international-driving-permit-philippines/` (Wave 2)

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

#### 8.6 Canada: `/international-driving-permit-canada/` (Wave 2)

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

#### 8.7 Australia: `/international-driving-permit-australia/` (Wave 2)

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

#### 8.8 USA: `/international-driving-permit-usa/` (Wave 3)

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

#### 8.9 New Zealand: `/international-driving-permit-new-zealand/` (Wave 3)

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

#### 8.10 Ireland: `/international-driving-permit-ireland/` (Wave 3)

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

#### 8.11 South Africa: `/international-driving-permit-south-africa/` (Wave 3)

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

#### 8.12 Saudi Arabia: `/international-driving-license-saudi-arabia/` (Wave 3)

| Field | Value |
|---|---|
| SEO title | `International Driving License Saudi Arabia: How to Apply` |
| Meta description | `How Saudi licence holders get an International Driving License: the issuing body, documents, fees and validity, and the countries that ask for one.` |
| H1 | `International Driving License in Saudi Arabia: How to Apply` |
| Target searches | international driving license (SA): 880 (SA) |

**Not ready to write.** This research did not confirm the issuing body. Confirm it on an official Saudi source (Absher or the Saudi motoring authority) before you brief a writer. If it cannot be confirmed, leave the page out.

#### 8.13 Nigeria: `/international-driving-license-nigeria/` (Wave 3)

| Field | Value |
|---|---|
| SEO title | `International Driving License Nigeria: How to Apply` |
| Meta description | `How Nigerian licence holders get an International Driving Permit: the issuing office, documents, fees and validity, and the countries that ask for one.` |
| H1 | `International Driving License in Nigeria: How to Get One` |
| Target searches | international driving license (NG): 260 + 170 (NG) |

**Confirm the issuer first.** Several sources name the Federal Road Safety Corps (FRSC). The Nigeria Police Force website also lists an IDP service ([npf.gov.ng](https://www.npf.gov.ng/services/international-driving-permit)). Confirm the current route, fee and documents on frsc.gov.ng before writing.

---

### 9. Briefs for the other new pages

#### 9.1 USA corridor posts (India → USA and UK → USA)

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

#### 9.2 Expand `/blog/international-driving-license-dubai-for-indians/`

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

#### 9.3 UK licence in Europe: `/blog/do-i-need-an-idp-in-europe-uk-licence/`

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

#### 9.4 Editorial policy: `/editorial-policy/`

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

#### 9.5 Pillar: `/how-to-get-an-idp/`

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

#### 9.6 IDP checker: `/idp-checker/`

> **Owner file:** A9 (build it or not) and E (developer time).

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

- **Destinations:** the ACF fields `idp_required`, `idp_convention` and `translation_accepted` on country pages (Chapter 7).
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

**Built from** `/travel-guides/international-driving-permit-complete-guide-for-driving-abroad/`. That guide targets the same search, so the two must not both stay live. In Wave 1, retitle the guide (Chapter 8). On the day the checker goes live, move the guide's country table under the tool and 301 the guide to `/idp-checker/`.

**Under the tool:** 300–500 words explaining how IDPs work, the country table from the old guide, and links to the pillars.

**Reuse:** offer an embeddable version to travel bloggers (the SEO specialist does this, file 3).

#### 9.7 Two information posts (Wave 2)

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

### 10. Menus, breadcrumbs and internal links for the new structure

#### 10.1 Header menu (the same menu is now in Chapter 11)

| Menu item | Dropdown |
|---|---|
| Get an IDP ▾ | India · UK · UAE · Malaysia · Pakistan · Singapore · Philippines · Canada · Australia · All countries (`/how-to-get-an-idp/`) |
| Driving abroad ▾ | IDP checker · Japan · Thailand · USA · UAE · Spain · Italy · Turkey · Countries A–Z |
| Guides | `/guides/` |
| Pricing | `/pricing/` |
| Is IDPA legit? | `/is-idpa-legit/` |

**Add a dropdown item only when its page is live.** In Wave 1, "Get an IDP" shows only India and UK.

#### 10.2 Breadcrumbs

Chapter 11 and `functions-php-snippets.php` (Appendix B4) (snippet 2) already contain this version. If the older snippet is installed on the site, **replace** it with the one below. It also covers hubs, and adds the hub step only once `/how-to-get-an-idp/` is published:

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

#### 10.3 Linking rules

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

### 11. Rollout and what "done" looks like

| Wave | Build | Done when |
|---|---|---|
| **1: UK and India** | Everything in Chapter 1 and Chapter 2 · removals, merges and noindex (section 4) · 17 new pages · 23 Tier 1 destination rewrites · core page rewrites | The India and UK hubs are indexed. The translated copies are gone or noindexed. Search Console shows the India and UK hubs getting impressions for their main keywords. |
| **2: Worldwide 1** | Pillar · checker · UAE, Malaysia, Pakistan, Singapore, Philippines, Canada and Australia hubs (with the moves in 4.1) · 2 info posts · the other 33 Tier 1 pages · Tier 2 pages through the quality gate | Each new hub is indexed and has impressions from its own country (Search Console → Performance → Countries). |
| **3: Worldwide 2** | USA, New Zealand, Ireland and South Africa hubs · Saudi Arabia and Nigeria hubs once their issuer is confirmed | Same as Wave 2. |

**Pace:**

- 2–3 new or rewritten pages a week.
- Each hub needs its facts checked on the official site the day it is published.
- After publishing:
  1. Link the page from 3+ related pages.
  2. Send the URL to the SEO specialist, who requests indexing (file 3).
  3. Add it to `llms.txt` (Chapter 12): add lines only for pages that are live.

**Tracking each wave** (done by the SEO specialist, file 3):

- Add the hub keywords to rank tracking with the matching country setting. For example, track "international driving license malaysia" in Malaysia, not in the UK.
- The keyword lists are in `data/keyword-research.tsv` (market column).

---

## Appendix A: The data files

These spreadsheets come with this guide. Open them in Excel or Google Sheets. **Do not re-save them as anything other than CSV (UTF-8)**: the import plugins need that format.

| File | Rows | Columns you will use | How to use it |
|---|---|---|---|
| `data/site-page-plan.csv` | 365 | `wave`, `action`, `current_url`, `final_url`, `seo_title`, `meta_description`, `h1`, `instructions` | Your master checklist. Filter `wave` = 1 first, then by `action` (keep, rewrite, new, merge, delete, noindex). Mark each row done in your own copy. |
| `data/country-pages-rewrite.csv` | 241 | `priority_tier`, `current_url`, `new_url`, the new SEO title, meta description and H1, `page_specific_notes` | Chapter 7. Tier 1 rows are full rewrites; Tier 2 rows get the template plus their own facts; Tier 3b rows are set to noindex. |
| `data/blog-posts-rewrite.csv` | 44 | `current_url`, `action`, `new_seo_title`, `new_meta_description`, `new_h1`, `notes` | Chapter 8. `action` says keep, rewrite, merge (with the target) or change the slug. |
| `data/redirects.csv` | 53 | `source`, `target`, `regex`, `code`, `reason` | Chapter 3. Import into the Redirection plugin, or use `htaccess-redirects.txt` (Appendix B3) instead. Rows whose `reason` contains "Do this" start switched off. |
| `data/keyword-to-url-map.csv` | 112 | `market`, `keyword`, `target_url` | Reference only: which page owns which search. Use it when you are unsure where a topic belongs. |
| `data/keyword-research.tsv` | 106 | `market`, `keyword`, `volume` | Reference only. The SEO specialist uses it for rank tracking. |

---

## Appendix B: Files to upload or paste

These are also sent to you as separate files. Copy from the separate files when you can: copying from a Word document can change quote marks and break the code.

### B1. `robots.txt`

Replace the whole robots.txt with this file: Yoast SEO → Tools → File editor, or `public_html/robots.txt` in SiteGround File Manager. Chapter 2, section D.

```text
# robots.txt for https://e-idpa.com
# Replace the whole current file with this one: Yoast SEO → Tools → File editor → robots.txt
# (or /public_html/robots.txt in SiteGround File Manager).

User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php

# WooCommerce and account pages (already noindex; this stops wasted crawling)
Disallow: /cart/
Disallow: /checkout/
Disallow: /my-account/
Disallow: /*?add-to-cart=
Disallow: /*&add-to-cart=

# Internal search and parameter URLs
Disallow: /?s=
Disallow: /*?s=
Disallow: /search/
Disallow: /*?orderby=
Disallow: /*?filter_

# Private documents folder
Disallow: /wp-content/themes/IDA/documents/

# AI search crawlers are allowed on purpose (visibility in ChatGPT, Perplexity, Claude, Gemini).
# Do not block GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot or Google-Extended.

Sitemap: https://e-idpa.com/sitemap_index.xml
```

### B2. `llms.txt`

Upload to `public_html/llms.txt`. Chapter 12, section 1. Add a line only when a page is live.

```text
# IDPA – International Driving Permit Association

> IDPA (e-idpa.com) is a private company with a London address that publishes source-checked guides to International Driving Permit (IDP) rules for travellers, especially drivers from the UK and India, and sells the IDPA International Driving Document: a 12-language translation of a national driving licence. IDPA is not a government agency. Its document is not a government-issued International Driving Permit and does not replace one where the law requires it. Official IDPs are sold at PayPoint stores in the UK (£5.50) and issued by Regional Transport Offices (RTOs) in India (about ₹1,000).

## Getting an official International Driving Permit
- [International Driving License India](https://e-idpa.com/international-driving-license-india/): how Indian licence holders apply on Parivahan Sarathi and at the RTO (Form 4A, documents, fee, validity)
- [International Driving Permit UK](https://e-idpa.com/international-driving-permit-uk/): how UK licence holders buy the official IDP at PayPoint, which type (1926, 1949, 1968) and validity
- [What is an International Driving Permit?](https://e-idpa.com/why-do-i-need-an-idp/): definition, conventions, who issues IDPs in each country
- [Do I need an International Driving Permit?](https://e-idpa.com/travel-guides/international-driving-permit-complete-guide-for-driving-abroad/): country-by-country requirements
- [How to get an International Driving Permit](https://e-idpa.com/travel-guides/how-to-apply-for-an-international-driving-permit-complete-guide/): issuing bodies in the UK, India, USA, Canada, Australia

## Country driving rules
- [IDP requirements by country (A–Z)](https://e-idpa.com/countries/)
- [Japan](https://e-idpa.com/japan-permit/): only the official 1949 IDP from the licence-issuing country is accepted
- [Driving in the UK on a foreign licence](https://e-idpa.com/united-kingdom-permit/)
- [Driving in India on a foreign licence](https://e-idpa.com/india-permit/)
- [Thailand](https://e-idpa.com/thailand-permit/)
- [United States](https://e-idpa.com/united-states-permit/)
- [United Arab Emirates](https://e-idpa.com/united-arab-emirates-permit/)

## Common questions
- [International Driving Permit vs International Driving Licence](https://e-idpa.com/blog/international-driving-permit-vs-international-driving-licence-whats-the-difference/)
- [Is an online International Driving Permit legitimate?](https://e-idpa.com/blog/is-online-international-driving-permit-legitimate/)
- [How long is an International Driving Permit valid?](https://e-idpa.com/blog/how-long-does-an-idp-last/)
- [Can I drive in the UK with an Indian licence?](https://e-idpa.com/blog/can-i-drive-in-uk-with-indian-license/)
- [International Driving License fees in India](https://e-idpa.com/blog/international-driving-license-price-registration/)

## About IDPA and its document
- [Is IDPA legit?](https://e-idpa.com/is-idpa-legit/): who runs IDPA, what the document is and is not
- [About IDPA](https://e-idpa.com/about-us/)
- [Prices](https://e-idpa.com/pricing/): IDPA International Driving Document, digital from €44, digital + printed from €59
- [FAQ](https://e-idpa.com/idp-faqs/)
- [Refund policy](https://e-idpa.com/refund-policy/)
- [Contact](https://e-idpa.com/contact-us/)
```

### B3. `htaccess-redirects.txt`

Paste at the top of `public_html/.htaccess`, above the `# BEGIN WordPress` block. Take a copy of the old file first. Chapter 3.

```apache
# ---- e-idpa.com SEO redirects (301) ----
# Paste ABOVE the "# BEGIN WordPress" line in /public_html/.htaccess
# (or import data/redirects.csv into the free "Redirection" plugin instead - do NOT do both).
<IfModule mod_rewrite.c>
RewriteEngine On

# Old WooCommerce shop page id
RewriteCond %{QUERY_STRING} ^page_id=10$
RewriteRule ^$ https://e-idpa.com/pricing/? [R=301,L]

# Old URL now 404 but still shows in Google
RewriteRule ^idp-renewal-in-india/?$ https://e-idpa.com/blog/idp-renewal-in-india/ [R=301,L,NC]
# Old URL now 404 but still shows in Google
RewriteRule ^what-is-idp-license/?$ https://e-idpa.com/why-do-i-need-an-idp/ [R=301,L,NC]
# Old URL now 404 but still shows in Google
RewriteRule ^international-driving-license-dubai-for-indians/?$ https://e-idpa.com/blog/international-driving-license-dubai-for-indians/ [R=301,L,NC]
# Old URL now 404 but still shows in Google
RewriteRule ^international-driving-license-price-registration/?$ https://e-idpa.com/blog/international-driving-license-price-registration/ [R=301,L,NC]
# Replaced by the new India hub
RewriteRule ^apply-international-driving-license-online/?$ https://e-idpa.com/international-driving-license-india/ [R=301,L,NC]
# Moved into the new UK hub
RewriteRule ^travel-guides/international-driver-permit-uk-everything-you-need-to-know-before-driving/?$ https://e-idpa.com/international-driving-permit-uk/ [R=301,L,NC]
# Duplicate tag archive
RewriteRule ^tag/international-driver-permit-uk/?$ https://e-idpa.com/international-driving-permit-uk/ [R=301,L,NC]
# Duplicate tag archive
RewriteRule ^tag/international-drivers-permit-uk/?$ https://e-idpa.com/international-driving-permit-uk/ [R=301,L,NC]
# Duplicate tag archive
RewriteRule ^tag/uk-international-driver-permit/?$ https://e-idpa.com/international-driving-permit-uk/ [R=301,L,NC]
# Thin tag archive
RewriteRule ^tag/international-driving-permit/?$ https://e-idpa.com/why-do-i-need-an-idp/ [R=301,L,NC]
# Thin tag archive
RewriteRule ^tag/international-driving-permit-travel-guide/?$ https://e-idpa.com/guides/ [R=301,L,NC]
# Thin tag archive
RewriteRule ^tag/e-idpa/?$ https://e-idpa.com/ [R=301,L,NC]
# Merge: same intent
RewriteRule ^blog/what-is-idp-license/?$ https://e-idpa.com/why-do-i-need-an-idp/ [R=301,L,NC]
# Merge: same intent
RewriteRule ^blog/rent-a-car-without-international-driving-permit/?$ https://e-idpa.com/blog/can-i-rent-a-car-without-an-idp-everything-you-need-to-know-before-renting-abroad/ [R=301,L,NC]
# Merge: same intent
RewriteRule ^blog/do-i-need-an-idp-to-drive-in-usa/?$ https://e-idpa.com/united-states-permit/ [R=301,L,NC]
# Merge: same intent
RewriteRule ^blog/international-driving-permit-in-the-philippines-what-visitors-and-residents-need/?$ https://e-idpa.com/philippines-permit/ [R=301,L,NC]
# Merge: same intent
RewriteRule ^blog/international-driving-permit-uae-complete-travel-guide/?$ https://e-idpa.com/united-arab-emirates-permit/ [R=301,L,NC]
# Year removed from the URL
RewriteRule ^blog/best-countries-to-self-drive-as-a-tourist-in-2026/?$ https://e-idpa.com/blog/best-countries-to-self-drive/ [R=301,L,NC]
# Year removed from the URL
RewriteRule ^blog/what-happens-if-you-drive-without-an-idp-2026/?$ https://e-idpa.com/blog/what-happens-if-you-drive-without-an-idp/ [R=301,L,NC]
# Duplicate page
RewriteRule ^eswatini-permit-2/?$ https://e-idpa.com/eswatini-permit/ [R=301,L,NC]
# Broken WooCommerce shop page (canonical points to ?page_id=10)
RewriteRule ^shop/?$ https://e-idpa.com/pricing/ [R=301,L,NC]
# Empty product category archive
RewriteRule ^product-category/uncategorized/?$ https://e-idpa.com/pricing/ [R=301,L,NC]
# Thin archive of a single item
RewriteRule ^3d-flip-book/?$ https://e-idpa.com/3d-flip-book/international-driving-permit-sample/ [R=301,L,NC]
# Do this only AFTER /countries/ has the crawlable A-Z country list  >>> ENABLE LATER: remove the "#" at the start of the next line when the condition is met
# RewriteRule ^sitemap/?$ https://e-idpa.com/countries/ [R=301,L,NC]
# Author archive exposes a login name. Do this after changing the author slug  >>> ENABLE LATER: remove the "#" at the start of the next line when the condition is met
# RewriteRule ^author/barry-growthtrip-com/?$ https://e-idpa.com/about-us/ [R=301,L,NC]
# Country slug fixed to match how people search
RewriteRule ^viet-nam-permit/?$ https://e-idpa.com/vietnam-permit/ [R=301,L,NC]
# Country slug fixed to match how people search
RewriteRule ^korea-republic-of-korea-permit/?$ https://e-idpa.com/south-korea-permit/ [R=301,L,NC]
# Country slug fixed to match how people search
RewriteRule ^brunei-darussalam-permit/?$ https://e-idpa.com/brunei-permit/ [R=301,L,NC]
# Country slug fixed to match how people search
RewriteRule ^cura-ao-permit/?$ https://e-idpa.com/curacao-permit/ [R=301,L,NC]
# Country slug fixed to match how people search
RewriteRule ^congo-democratic-republic-of-the-permit/?$ https://e-idpa.com/dr-congo-permit/ [R=301,L,NC]
# Country slug fixed to match how people search
RewriteRule ^lao-people-s-democratic-republic-permit/?$ https://e-idpa.com/laos-permit/ [R=301,L,NC]
# Country slug fixed to match how people search
RewriteRule ^palestine-state-of-permit/?$ https://e-idpa.com/palestine-permit/ [R=301,L,NC]
# Country slug fixed to match how people search
RewriteRule ^russian-federation-permit/?$ https://e-idpa.com/russia-permit/ [R=301,L,NC]
# Country slug fixed to match how people search
RewriteRule ^r-union-permit/?$ https://e-idpa.com/reunion-permit/ [R=301,L,NC]
# Country slug fixed to match how people search
RewriteRule ^saint-barth-lemy-permit/?$ https://e-idpa.com/saint-barthelemy-permit/ [R=301,L,NC]
# Country slug fixed to match how people search
RewriteRule ^surin-permit/?$ https://e-idpa.com/suriname-permit/ [R=301,L,NC]
# Country slug fixed to match how people search
RewriteRule ^syrian-arab-republic-permit/?$ https://e-idpa.com/syria-permit/ [R=301,L,NC]
# Country slug fixed to match how people search
RewriteRule ^tanzania-united-republic-of-permit/?$ https://e-idpa.com/tanzania-permit/ [R=301,L,NC]
# Country page removed (no road network / no demand)
RewriteRule ^antarctica-permit/?$ https://e-idpa.com/countries/ [R=301,L,NC]
# Country page removed (no road network / no demand)
RewriteRule ^bouvet-island-permit/?$ https://e-idpa.com/countries/ [R=301,L,NC]
# Country page removed (no road network / no demand)
RewriteRule ^french-southern-territories-permit/?$ https://e-idpa.com/countries/ [R=301,L,NC]
# Country page removed (no road network / no demand)
RewriteRule ^heard-island-and-mcdonald-islands-permit/?$ https://e-idpa.com/countries/ [R=301,L,NC]
# Country page removed (no road network / no demand)
RewriteRule ^british-indian-ocean-territory-permit/?$ https://e-idpa.com/countries/ [R=301,L,NC]
# Country page removed (no road network / no demand)
RewriteRule ^pitcairn-permit/?$ https://e-idpa.com/countries/ [R=301,L,NC]
# Country page removed (no road network / no demand)
RewriteRule ^south-georgia-and-the-south-sandwich-islands-permit/?$ https://e-idpa.com/countries/ [R=301,L,NC]
# Country page removed (no road network / no demand)
RewriteRule ^united-states-minor-outlying-islands-permit/?$ https://e-idpa.com/countries/ [R=301,L,NC]
# ---- Moves into the new hubs and tools (Chapter 15, section 4.1) ----
# Each line stays switched off until its new page is live. Enable one line at a time.
# Moved into the Canada hub. Do this only on the day the Canada hub goes live  >>> ENABLE LATER: remove the "#" at the start of the next line when the condition is met
# RewriteRule ^blog/how-to-get-an-idp-in-canada/?$ https://e-idpa.com/international-driving-permit-canada/ [R=301,L,NC]
# Moved into the Singapore hub. Do this only on the day the Singapore hub goes live  >>> ENABLE LATER: remove the "#" at the start of the next line when the condition is met
# RewriteRule ^blog/international-driving-license-singapore/?$ https://e-idpa.com/international-driving-permit-singapore/ [R=301,L,NC]
# Moved into the Philippines hub. Do this only on the day the Philippines hub goes live  >>> ENABLE LATER: remove the "#" at the start of the next line when the condition is met
# RewriteRule ^blog/how-to-get-an-idp-in-the-philippines/?$ https://e-idpa.com/international-driving-permit-philippines/ [R=301,L,NC]
# Moved into the pillar /how-to-get-an-idp/. Do this only on the day the pillar /how-to-get-an-idp/ goes live  >>> ENABLE LATER: remove the "#" at the start of the next line when the condition is met
# RewriteRule ^travel-guides/how-to-apply-for-an-international-driving-permit-complete-guide/?$ https://e-idpa.com/how-to-get-an-idp/ [R=301,L,NC]
# Moved into the IDP checker. Do this only on the day the IDP checker goes live  >>> ENABLE LATER: remove the "#" at the start of the next line when the condition is met
# RewriteRule ^travel-guides/international-driving-permit-complete-guide-for-driving-abroad/?$ https://e-idpa.com/idp-checker/ [R=301,L,NC]
# Moved into the USA hub. Do this only on the day the USA hub goes live  >>> ENABLE LATER: remove the "#" at the start of the next line when the condition is met
# RewriteRule ^blog/how-to-get-idp-in-usa/?$ https://e-idpa.com/international-driving-permit-usa/ [R=301,L,NC]
# Moved into the South Africa hub. Do this only on the day the South Africa hub goes live  >>> ENABLE LATER: remove the "#" at the start of the next line when the condition is met
# RewriteRule ^blog/idp-in-south-africa/?$ https://e-idpa.com/international-driving-permit-south-africa/ [R=301,L,NC]
</IfModule>
# ---- end e-idpa.com SEO redirects ----
```

### B4. `functions-php-snippets.php`

Add each snippet as its own entry in the Code Snippets plugin ("Run everywhere"), on staging first. Chapters 2, 7, 9, 10 and 11.

```php
<?php
/**
 * e-idpa.com SEO snippets: every PHP snippet from the developer guide (Chapters 2, 9, 10 and 11) in one place.
 * HOW TO USE: add each block to the CHILD theme functions.php (Appearance → Theme File Editor → IDPA child theme)
 * or, safer, add each block as its own snippet in the free "Code Snippets" plugin so you can switch it off.
 * Fill in every {PLACEHOLDER} first. Test on a staging copy (SiteGround → Staging) before going live.
 */

/* ===== From Chapter 2, snippet 1: ONLY IF you chose Option B (keep languages, noindex them). Skip if Option A. ===== */
/**
 * IDPA: noindex every non-English TranslatePress version until it is fully translated,
 * and keep those URLs out of the Yoast sitemap and hreflang.
 */
add_filter( 'wpseo_robots', function ( $robots ) {
    global $TRP_LANGUAGE;
    $default = function_exists( 'trp_get_settings' ) ? trp_get_settings()['default-language'] : 'en_US';
    if ( ! empty( $TRP_LANGUAGE ) && $TRP_LANGUAGE !== $default ) {
        return 'noindex, follow';
    }
    return $robots;
}, 99 );

/* ===== From Chapter 2, snippet 2: Removes the duplicate theme H1 on pages. ===== */
// Remove the Storefront page-title H1 so Elementor's H1 is the only one
add_action( 'wp', function () {
    remove_action( 'storefront_page', 'storefront_page_header', 10 );
    remove_action( 'storefront_homepage', 'storefront_homepage_header', 10 );
} );

/* ===== From Chapter 9, snippet 1: Organisation schema. Fill the {PLACEHOLDERS} from the owner file first. ===== */
/**
 * IDPA: enrich Yoast's Organization schema.
 */
add_filter( 'wpseo_schema_organization', function ( $data ) {
    $data['name']          = 'International Driving Permit Association (IDPA)';
    $data['alternateName'] = array( 'IDPA', 'e-idpa' );
    $data['legalName']     = '{REGISTERED COMPANY NAME}';        // exactly as on the company register
    $data['url']           = 'https://e-idpa.com/';
    $data['email']         = 'support@e-idpa.com';
    $data['foundingDate']  = '2022';
    $data['description']   = 'IDPA is a private company that publishes driving-abroad guides and produces the IDPA International Driving Document, a 12-language translation of a national driving licence. It is not a government agency and does not issue government International Driving Permits.';
    $data['address']       = array(
        '@type'           => 'PostalAddress',
        'streetAddress'   => '71-75 Shelton Street, Covent Garden',
        'addressLocality' => 'London',
        'postalCode'      => 'WC2H 9JQ',
        'addressCountry'  => 'GB',
    );
    $data['contactPoint']  = array(
        array(
            '@type'             => 'ContactPoint',
            'contactType'       => 'customer support',
            'telephone'         => '+44-7557-326619',
            'email'             => 'support@e-idpa.com',
            'availableLanguage' => array( 'English', 'Hindi', 'Arabic', 'French', 'Spanish' ), // only languages you really support
            'areaServed'        => array( 'GB', 'IN', 'AE', 'US', 'SG', 'AU' ),
        ),
    );
    // Add registration number only if real: 'identifier' => array('@type'=>'PropertyValue','propertyID'=>'Companies House','value'=>'{COMPANY NUMBER}'),
    $data['sameAs'] = array(
        'https://www.facebook.com/eipda2026',
        'https://x.com/eidpa2026',
        'https://www.instagram.com/eidpa2026/',
        'https://www.youtube.com/@eipda2026',
        '{TRUSTPILOT PROFILE URL}',
        // add LinkedIn company page when created
    );
    return $data;
} );

/* ===== From Chapter 9, snippet 2: OPTIONAL: removes the WebSite SearchAction. ===== */
add_filter( 'disable_wpseo_json_ld_search', '__return_true' );

/* ===== From Chapter 9, snippet 3: reviewedBy in schema (needs the ACF user field reviewed_by_user_id). ===== */
/**
 * Add "reviewedBy" to WebPage schema when a post has the custom field reviewed_by_user_id.
 * Create the custom field with ACF (type: User) named reviewed_by_user_id.
 */
add_filter( 'wpseo_schema_webpage', function ( $data ) {
    if ( ! is_singular() ) { return $data; }
    $uid = function_exists( 'get_field' ) ? get_field( 'reviewed_by_user_id' ) : 0;
    if ( is_array( $uid ) ) { $uid = $uid['ID'] ?? 0; }
    if ( $uid ) {
        $data['reviewedBy'] = array(
            '@type' => 'Person',
            'name'  => get_the_author_meta( 'display_name', $uid ),
            'url'   => get_author_posts_url( $uid ),
        );
    }
    return $data;
} );

/* ===== From Chapter 10, snippet 1: Hero image: no lazy-load + preload. Replace {BANNER-1}. ===== */
// Never lazy-load images with the class "idpa-hero" (SiteGround Speed Optimizer)
add_filter( 'sgo_lazy_load_exclude_classes', function ( $classes ) {
    $classes[] = 'idpa-hero';
    return $classes;
} );
// Preload the homepage hero image (change the URL to the WebP version)
add_action( 'wp_head', function () {
    if ( is_front_page() ) {
        echo '<link rel="preload" as="image" href="https://e-idpa.com/wp-content/uploads/{BANNER-1}.webp" fetchpriority="high">' . "\n";
    }
}, 1 );

/* ===== From Chapter 10, snippet 2: Dequeue WooCommerce/flipbook assets. TEST all forms after enabling. ===== */
/**
 * IDPA: dequeue WooCommerce, flipbook and form-library assets outside shop/checkout/order pages.
 * Test every form (application, checker, tracking) after adding this.
 */
add_action( 'wp_enqueue_scripts', function () {
    if ( is_admin() ) { return; }
    $needs_wc = ( function_exists( 'is_woocommerce' ) && ( is_woocommerce() || is_cart() || is_checkout() || is_account_page() ) )
        || is_page( array( 'pricing', 'checkouts', 'track-order', 'download-digital-idp', 'manage-profile', 'show-details' ) );
    if ( ! $needs_wc ) {
        foreach ( array( 'wc-cart-fragments', 'woocommerce', 'wc-add-to-cart', 'select2', 'selectWoo', 'flatpickr' ) as $h ) {
            wp_dequeue_script( $h );
        }
        foreach ( array( 'woocommerce-general', 'woocommerce-layout', 'woocommerce-smallscreen', 'wc-blocks-style', 'select2', 'flatpickr' ) as $h ) {
            wp_dequeue_style( $h );
        }
    }
    // 3D flipbook only on its own page
    if ( ! is_singular( '3d-flip-book' ) ) {
        wp_dequeue_script( '3d-flip-book' );
        wp_dequeue_style( '3d-flip-book' );
    }
}, 100 );

/* ===== From Chapter 10, snippet 3: Remove Storefront Google font. ===== */
add_action( 'wp_enqueue_scripts', function(){ wp_dequeue_style('storefront-fonts'); }, 100 );

/* ===== From Chapter 11, snippet 1: [idpa_country_list] shortcode for /countries/. ===== */
/**
 * [idpa_country_list] – plain HTML A–Z list of all published, indexable country pages (/…-permit/).
 */
add_shortcode( 'idpa_country_list', function () {
    $pages = get_posts( array(
        'post_type'      => 'page',
        'post_status'    => 'publish',
        'posts_per_page' => -1,
        'orderby'        => 'title',
        'order'          => 'ASC',
        'no_found_rows'  => true,
    ) );
    $items = array();
    foreach ( $pages as $p ) {
        if ( ! preg_match( '/-permit$/', $p->post_name ) ) { continue; }
        // skip pages set to noindex in Yoast
        if ( get_post_meta( $p->ID, '_yoast_wpseo_meta-robots-noindex', true ) === '1' ) { continue; }
        $name = get_post_meta( $p->ID, 'country_name', true ); // ACF field from 07; falls back to the title
        if ( ! $name ) { $name = preg_replace( '/\s*[-–|].*$/', '', $p->post_title ); }
        $letter = strtoupper( remove_accents( mb_substr( $name, 0, 1 ) ) );
        $items[ $letter ][] = sprintf( '<li><a href="%s">%s</a></li>', esc_url( get_permalink( $p ) ), esc_html( 'Driving in ' . $name ) );
    }
    ksort( $items );
    $out = '<nav class="idpa-az" aria-label="Countries A to Z">';
    foreach ( $items as $letter => $links ) {
        $out .= '<h2 id="az-' . esc_attr( $letter ) . '">' . esc_html( $letter ) . '</h2><ul>' . implode( '', $links ) . '</ul>';
    }
    return $out . '</nav>';
} );

/* ===== From Chapter 11, snippet 2: Adds "Countries" to breadcrumbs on country pages, and "Get an IDP" on source hubs (Chapter 15). ===== */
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
