# e-idpa.com SEO: tasks for the SEO specialist

**File 3 of 3: the SEO work that needs a person, not a developer.**

| File | Who it is for | What it is |
|---|---|---|
| 1. Owner decisions and details | The owner | Decisions, approved wording and business details |
| 2. Developer guide | The web developer | Every change to the website, step by step, including all page content |
| **3. SEO specialist tasks** (this file) | The person doing SEO and marketing (owner file E2) | Fact checks, content reviews, getting pages into Google, tracking, reputation, links and PR |

**Why this file exists.** The developer builds and writes the pages, but some SEO work needs judgement and contact with the outside world. Software cannot do it reliably, and a developer is not trained for it:

- checking every fact on a travel-document page against the official source before it goes live;
- deciding whether a page is genuinely better than what already ranks;
- asking Google to index pages and reading what Search Console says;
- tracking rankings in each country;
- earning reviews, mentions and links from real people and publications.

e-idpa.com sells travel documents, so Google treats it as a "Your Money or Your Life" site. One wrong fee or rule on a page can cost a traveller money and cost the site its rankings. **Your fact check is the most important task in this file.**

**What you need before you start**

- [ ] Search Console (owner file D3), Bing Webmaster Tools (D5), the Trustpilot business account (D6), the social accounts and a LinkedIn company page (D7). Each as your own user, never a shared password.
- [ ] A rank tracker, if the owner approved one (owner file Part E). Without one, use Search Console only.
- [ ] The developer guide (file 2). The page briefs you will check against are in its Chapters 5, 6, 7, 8 and 15.
- [ ] The data files: `data/site-page-plan.csv` (every page), `data/keyword-research.tsv` (keywords by country), `data/keyword-to-url-map.csv` (which page owns which search).
- [ ] The owner's filled-in file 1, so your profiles and answers use the same company details as the site.

---

## Part 1: Your work at a glance

| When | Task | Part |
|---|---|---|
| Once, at the start | Set up Search Console, Bing, rank tracking, brand alerts, Trustpilot, LinkedIn and consistent business details. Record the starting numbers. | 2 |
| Every new or rewritten page, before it goes live | Fact check, content review, sign-off | 3 |
| Every page, after it goes live | Request indexing, start tracking it | 4 |
| Every week | Indexing requests for the new batch · reply to Trustpilot reviews · check brand mentions | 4, 8 |
| Every month | Search Console routine by country · rank report · AI-answer check · links report · report to the owner | 5, 6, 7, 9, 12 |
| Every 3 months | Re-check the fees and rules on every country hub and the top destination pages · review the keyword lists | 11 |
| Before each new wave | Confirm that the previous wave is indexed and getting impressions (the "go" signal for the developer) | 10 |

---

## Part 2: Set up (once)

### 2.1 Google Search Console

1. Make sure the property covers the whole site. A **Domain** property (`e-idpa.com`) is best; a URL-prefix property for `https://e-idpa.com/` also works.
2. Settings → Users and permissions: you and the developer have **Full** access.
3. **Record the starting numbers** before the developer changes anything. Performance → Search results → last 3 months → export to Google Sheets, three times:
   - all countries;
   - Country = India;
   - Country = United Kingdom.
   Also note Pages → "Indexed" and "Not indexed" totals. You will compare every monthly report with this baseline.
4. Sitemaps: once the developer has cleaned up the sitemap (developer guide, step C8), check that `https://e-idpa.com/sitemap_index.xml` shows **Success**.

### 2.2 Bing Webmaster Tools

ChatGPT search uses Bing's index, so Bing matters more than its own traffic suggests.

1. The developer imports the site from Search Console and submits the sitemap (developer guide, step M9).
2. You check: Sitemaps shows the sitemap as processed; URL Inspection on the homepage shows "Indexed"; IndexNow shows recent submissions after the developer installs the plugin.

### 2.3 Rank tracking

Set up one project per country with the right location setting. A keyword tracked in the wrong country gives you a meaningless number: track "international driving license malaysia" in **Malaysia**, not in the UK.

- **Start with India, the UK and Brand** (the lists in Part 6).
- **Add each new country** only when its hub page goes live (Part 6.4).
- Record the starting position for every keyword (most will be "not in top 100").

### 2.4 Brand monitoring

1. **Google Alerts** (google.com/alerts): set up alerts for `"e-idpa"`, `"e-idpa.com"` and `"International Driving Permit Association"`. Deliver: as-it-happens.
2. **Reddit and Quora:** save searches for `e-idpa`, `idpa scam` and `idpa legit`. Check them weekly.
3. **Trustpilot:** turn on email notifications for new reviews.

### 2.5 Trustpilot

1. Claim the business profile if the owner has not already (owner file C11).
2. The developer connects Trustpilot's automatic invitations to WooCommerce, so every customer is invited after delivery (developer guide, Chapter 13).
3. Prepare the reply templates in Part 8.

### 2.6 The same business details everywhere

Google and AI tools compare what different sites say about a business. Every profile must show the **same** name, address, phone, email and website as the owner's answers in file 1 (C1–C10) and the site's footer.

| Profile | Check name, address, phone, email, website, description |
|---|---|
| Trustpilot | [ ] |
| Facebook | [ ] |
| X | [ ] |
| Instagram | [ ] |
| YouTube (About tab) | [ ] |
| LinkedIn company page (create it; owner file D7) | [ ] |

**Use this description everywhere** (the same sentence is on the About page, in the site's schema and in `llms.txt`):

```text
IDPA is a private company that translates driving licences into 12 languages; it is not a government agency.
```

### 2.7 Google Business Profile

Only if the owner answered **Yes** to A10 **and** the business serves customers at a staffed address. The Shelton Street address is a virtual office; a profile there breaks Google's rules and can be suspended. If both conditions are not met, do not create one.

---

## Part 3: Fact check and sign-off for every new or rewritten page

### 3.1 How it works

1. The developer saves the page as a **draft** and sends you the preview link with the brief's location (for example "developer guide, Chapter 15, section 8.6").
2. You check it with the three checklists below (3.2, 3.3, 3.4).
3. You send back either **"Approved"** with the sign-off note (3.5), or a numbered list of fixes.
4. The developer fixes, publishes, and sends you the live URL.
5. You request indexing and start tracking it (Part 4).

**Never approve a page you have not checked line by line.** If you cannot confirm a fact on an official source, the fact comes out of the page.

### 3.2 Fact check

Open every source link on the page. For each fact, tick one box:

| Fact on the page | Official source opened | Matches | Changed (write the correct value) | Not confirmable (remove it) |
|---|---|---|---|---|
| | | [ ] | | [ ] |

**What counts as an official source:**

- the government or the authorised issuer (gov.uk, parivahan.gov.in, the national motoring club that issues IDPs);
- the destination country's transport authority or embassy;
- the UNECE list of countries in each road traffic convention.

A travel blog, a rental-car site or another IDP seller is **never** enough on its own. Where the brief says "reported by" a third party, find the official confirmation or write the fact as "about" with the official link for readers to check.

**Check especially:** fees and currency · validity (and whether it can be renewed) · who issues it · where and how to apply (online, in person, by post) · documents needed · processing time · which convention a country uses (1926, 1949 or 1968) · whether the country accepts a licence translation.

### 3.3 Open questions on each new page

The briefs in the developer guide already have checked facts with sources. These points were **not** confirmed by an official source and must be confirmed before the page goes live:

| Page | Brief | Confirm before publishing | Where to check |
|---|---|---|---|
| India hub | Chapter 5 | Fee (about ₹1,000; it varies by state), Form 4A, the Parivahan Sarathi steps, validity | parivahan.gov.in and the state transport site |
| India city posts (Mumbai, Bangalore, Chennai, Pune) | Chapter 5, city template | The RTO offices that serve each city, their addresses, appointment process and any local fee. **These must be genuinely local.** | The state transport department site; phone the RTO if the site is unclear |
| UK hub | Chapter 6 | £5.50 at PayPoint, which stores, what to bring, which permit type each country needs | gov.uk "International driving permits" and the country checker |
| UAE | Chapter 15, 8.1 | Validity · delivery times · which channel holders of an Abu Dhabi or Sharjah licence should use | The RTA, Abu Dhabi Police and Emirates Post sites |
| Malaysia | Chapter 15, 8.2 | The RM150 fee on jpj.gov.my · whether online applications exist (MyJPJ or MyEG) · processing time | jpj.gov.my |
| Pakistan | Chapter 15, 8.3 | The permit fee in each province (about Rs 1,830 for one year in Punjab is only reported) · offices and fees in Sindh (Karachi), Khyber Pakhtunkhwa and Balochistan · validity options | Each province's licensing authority |
| Singapore | Chapter 15, 8.4 | Validity · documents (licence, photo, NRIC or passport) · whether foreigners holding a Singapore licence can apply | The AA Singapore site |
| Philippines | Chapter 15, 8.5 | The first-time cost (about ₱4,180 with membership is only reported) · whether the LTO also issues IDPs · validity · the online option | The AAP and lto.gov.ph |
| Canada | Chapter 15, 8.6 | Requirements (age, licence, photos) · validity · the fee in British Columbia, Alberta and Saskatchewan | caa.ca and the provincial clubs |
| Australia | Chapter 15, 8.7 | The RACQ, RAA, RACT and AANT channels · documents · validity | aaa.asn.au and each club |
| USA | Chapter 15, 8.8 | The AAA fee and online photo fees · the AATA process | travel.state.gov, aaa.com |
| New Zealand | Chapter 15, 8.9 | The online and in-person prices | aa.co.nz |
| Ireland | Chapter 15, 8.10 | The page describes the **NDLS** process (older AA Ireland forms are still online) · €15 · phone booking | ndls.ie |
| South Africa | Chapter 15, 8.11 | The current fee on aa.co.za (a reseller lists R399) | aa.co.za |
| Saudi Arabia | Chapter 15, 8.12 | **Who issues IDPs.** Not confirmed. | Absher or the Saudi motoring authority |
| Nigeria | Chapter 15, 8.13 | **Who issues IDPs**, the route, fee and documents. Sources name both the FRSC and the Nigeria Police Force. | frsc.gov.ng and npf.gov.ng |
| Tier 1 destination pages | Chapter 7, section B | Every value in the "country facts" fields: IDP required or not, convention, whether a translation is accepted, how long a visitor may drive on a foreign licence | gov.uk foreign travel advice (Driving section), the destination's transport authority or embassy, UNECE |

**Saudi Arabia and Nigeria:** send the owner and developer a written confirmation of the issuer (the official link and a screenshot) before the developer starts these pages. If you cannot confirm it from an official source, these two pages are not built.

### 3.4 Content review

Tick every line. Send back anything that fails.

- [ ] **The answer comes first.** Directly under the H1, a 40–60 word paragraph answers the main question on its own.
- [ ] **Better than what ranks.** Search the main keyword in a private window (with the country set, for example via a VPN or the rank tracker's live view). The page answers the question more clearly, more accurately or more completely than the top 3 results. If not, say what is missing.
- [ ] **The official route comes first** on country hubs. The IDPA product box comes after the official steps, and only where the brief says to show it.
- [ ] **Honest wording.** None of these words or phrases appear: "UN-approved", "approved/backed by the United Nations", "UN-regulated", "official" (about IDPA's product), "legally issued", "allows you to legally drive", "globally accepted", "accepted everywhere", "World's #1", "lowest price", "trusted by police", "our IDP". IDPA's product is called the "IDPA International Driving Document" or "licence translation".
- [ ] **Own words.** No paragraph copied from another page of the site. Paste 2–3 sentences into Google in quotes to check.
- [ ] **Title, meta description and H1** match the brief exactly. No year in the title, H1 or URL.
- [ ] **Spelling:** "license" in the URL, title and H1 for Indian, UAE, Malaysian, Pakistani, Saudi and Nigerian readers; "licence" for UK readers.
- [ ] **Headings** are questions people ask; one H1 only.
- [ ] **Tables** for fees and documents, as real tables (not images).
- [ ] **At least 3 links to the page** from related pages, including its hub, with descriptive link words (never "click here").
- [ ] **Sources** list at the end, official sources only.
- [ ] **Author** is a real person, and the "Reviewed by {name}, {role}" line is there (owner file E4).
- [ ] **Images** are real (screenshots or the owner's photos), with alt text. No stock photos of fake permits.

### 3.5 Sign-off note (copy, fill in, send to the developer)

```text
Page: {URL}
Brief: developer guide, {chapter and section}
Facts checked against: {official sources}
Changes needed: none / {numbered list}
Content review: passed / {numbered list}
Approved for publishing: yes / no
Checked by: {name}
```

Keep every sign-off note in one shared folder. It is your record of who checked what, and Google's quality guidelines reward sites that can show it.

---

## Part 4: Getting pages into Google

### 4.1 Request indexing

Search Console → **URL Inspection** → paste the URL → **Request indexing**. The limit is about 10 URLs a day.

**First batch, when the developer has finished Phases 1 and 2** (in this order):

1. https://e-idpa.com/
2. https://e-idpa.com/international-driving-license-india/
3. https://e-idpa.com/international-driving-permit-uk/
4. https://e-idpa.com/pricing/
5. https://e-idpa.com/japan-permit/
6. https://e-idpa.com/united-kingdom-permit/
7. https://e-idpa.com/india-permit/
8. https://e-idpa.com/blog/international-driving-license-dubai-for-indians/
9. https://e-idpa.com/blog/idp-renewal-in-india/
10. https://e-idpa.com/blog/international-driving-license-kerala/

**Then**, on the following days: the India city posts, the Tier 1 destination pages and every new page the developer sends you, about 10 a day, most important first.

**Do not** use third-party "indexing" tools or services. Google's Indexing API is only for job postings and livestreams, and these tools can get a site flagged.

### 4.2 After each batch (the first week)

1. **Sitemaps:** the sitemap index shows "Success", and the number of discovered URLs is close to the real number of pages (`data/site-page-plan.csv`, rows not marked delete, merge or noindex).
2. **URL Inspection** on 3–5 new pages: "URL is on Google", the user-declared canonical matches the page, and "Page fetch: Successful".
3. **Pages report:** "Crawled – currently not indexed" and "Discovered – currently not indexed" should fall for the India and UK pages over the following weeks. If a page stays out for more than 4 weeks, check it with Part 3.4 again: Google usually leaves out pages it sees as thin or duplicate.
4. **Redirects:** spot-check 5 old URLs from `data/redirects.csv`. Each should return 301 to its target, not 404 or a chain.

### 4.3 Bing

The developer's IndexNow plugin notifies Bing automatically. For important new pages, also use Bing Webmaster Tools → **URL Submission**.

---

## Part 5: Monthly Search Console routine

Compare each month with the baseline from Part 2.1, using the last 28 days against the 28 days before.

| Report | Filter | What to look at |
|---|---|---|
| Performance | Country = **India** | Queries containing "international driving license", "idp", the city names, "dubai", "renewal", "fees". Impressions and average position for the India hub. |
| Performance | Country = **United Kingdom** | Queries containing "international driving permit", "idp uk", "paypoint", "post office", "japan", "1949". Impressions and position for the UK hub. |
| Performance | Country = each country with a live hub (UAE, Malaysia, Pakistan, Singapore, Philippines, Canada, Australia, then USA, New Zealand, Ireland, South Africa) | Is that country's hub getting impressions for its main keyword? (Part 6.4) |
| Performance → Pages | — | Clicks, impressions and position for both hubs, /pricing/, /japan-permit/, /united-kingdom-permit/ and every new hub |
| Performance → Queries | — | **Cannibalisation check:** for the 10 biggest queries, click the query → Pages tab. If two of the site's pages share the impressions, tell the developer; `data/keyword-to-url-map.csv` says which page should own it. |
| Pages (indexing) | — | Indexed total rising; "Not indexed" reasons |
| Experience → Core Web Vitals | Mobile | Share of URLs in "Good" |
| Links | — | New sites linking to e-idpa.com |
| Manual actions · Security issues | — | Must say "No issues detected". **If not, tell the owner the same day.** |

**Click-through check:** in Performance → Pages, find pages with many impressions and a CTR well below the site average. Suggest a better title or meta description to the developer (keep the main keyword at the start).

---

## Part 6: Rank tracking

Track these in a rank tracker (Semrush, Ahrefs, SE Ranking or Ubersuggest), each list in its own country. Monthly volumes are in `data/keyword-research.tsv`.

### 6.1 India (location: India, language: English)

- international driving license india
- international driving permit india
- how to get international driving license in india
- international driving license online
- international driving license apply online
- international driving license price
- international driving license fees
- international driving license validity
- international driving license renewal
- parivahan international driving license
- indian driving license valid in which countries
- international driving license delhi
- international driving license mumbai
- international driving license bangalore
- international driving license hyderabad
- international driving license chennai
- international driving license kerala
- international driving license pune
- international driving license dubai
- international driving license for usa
- international driving license for uk
- can i drive in uk with indian license
- can i drive in dubai with indian license
- can i drive in thailand with indian license
- idp online

### 6.2 United Kingdom (location: United Kingdom)

- international driving permit uk
- idp uk
- international driving permit
- international driving license
- international driving licence
- international drivers licence uk
- international driving permit paypoint
- international driving permit post office
- international driving permit near me
- international driving permit cost
- international driving permit 1949
- international driving permit 1968
- how long does an international driving permit last
- do i need an international driving permit
- international driving permit japan
- international driving permit thailand
- international driving permit usa
- international driving permit australia
- international driving permit dubai
- can i drive in japan with a uk licence
- can i drive in usa with uk licence
- international driving permit online

### 6.3 Brand (India and UK)

- e-idpa
- idpa
- is e-idpa legit

### 6.4 Worldwide: add each list only when that country's hub is live

| Country (tracker location) | Keywords | Hub |
|---|---|---|
| United Arab Emirates | international driving license dubai · international driving license · international driving permit · international driving permit dubai | `/international-driving-license-uae/` |
| Malaysia | international driving license malaysia · international driving permit | `/international-driving-license-malaysia/` |
| Pakistan | international driving license pakistan · international driving license | `/international-driving-license-pakistan/` |
| Singapore | international driving permit singapore · international driving permit · international driving license | `/international-driving-permit-singapore/` |
| Philippines | international driving permit philippines · international driving permit · international driving license | `/international-driving-permit-philippines/` |
| Canada | international driving permit canada · international driving permit · international driving license | `/international-driving-permit-canada/` |
| Australia | international driving permit australia · international driving permit · international driving license | `/international-driving-permit-australia/` |
| United States | how to get an international driving permit · where to get an international driving permit · international driving permit · international driving permit online · international driving permit japan · international driving permit italy · international driving permit spain | `/how-to-get-an-idp/` until the USA hub is live, then `/international-driving-permit-usa/` |
| New Zealand | international driving permit nz · international driving permit | `/international-driving-permit-new-zealand/` |
| Ireland | international driving permit ireland · international driving permit | `/international-driving-permit-ireland/` |
| South Africa | international driving permit south africa · international driving permit · international drivers licence | `/international-driving-permit-south-africa/` |
| Saudi Arabia | international driving license | `/international-driving-license-saudi-arabia/` (only if built) |
| Nigeria | international driving license · international driving permit | `/international-driving-license-nigeria/` (only if built) |

When the IDP checker `/idp-checker/` is live, also track "do i need an international driving permit" in the UK and the USA.

**Check that the right page ranks.** For every keyword, the tracker shows which URL ranks. If it is not the page in `data/keyword-to-url-map.csv`, tell the developer which page should get more internal links with that keyword.

---

## Part 7: AI search (ChatGPT, Perplexity, Gemini, Google AI Overviews)

### 7.1 Monthly check

Ask each of **ChatGPT (with search), Perplexity, Gemini and Google (AI Overview)** these questions, in a private or logged-out window. Record whether e-idpa.com is cited or linked, and whether what the answer says about IDPA is correct.

1. international driving license india how to apply
2. international driving permit uk where to get
3. can i drive in japan with uk licence
4. can i drive in uk with indian licence
5. do i need an idp for thailand
6. international driving license fees india
7. is e-idpa legit
8. international driving permit online legit
9. how long is an international driving permit valid
10. international driving license dubai for indians

**Add one question per new hub** when it goes live, for example "how to get an international driving permit in canada" or "international driving license malaysia how to apply".

| Question | ChatGPT | Perplexity | Gemini | Google AI Overview | Is IDPA described correctly? |
|---|---|---|---|---|---|
| 1 | cited / not | | | | |

If an AI tool describes IDPA wrongly (for example as an official IDP issuer), find the page it quotes and ask the developer to fix that page. AI tools repeat what they read.

### 7.2 Brand signals AI tools use

AI answers favour brands that trusted sites mention. Your work in Parts 8 and 9 feeds this directly:

- Trustpilot reviews;
- YouTube explainers;
- honest, disclosed Reddit and Quora answers;
- mentions in Indian and UK travel publications;
- the LinkedIn company page;
- the same company description everywhere (Part 2.6).

---

## Part 8: Reputation

### 8.1 Trustpilot

- **Reply to every review within 48 hours**, including the negative ones.
- **Never buy, write, filter or gate reviews** (for example asking only happy customers). The CMA in the UK and the CCPA in India treat fake reviews as illegal, and Trustpilot removes them and flags the business.
- Pass every complaint about the product itself to the owner. Patterns (delivery, refunds, "not accepted") are business problems, not SEO problems.

**Reply templates** (adapt each one; never send the same text twice in a row):

```text
Positive:
Thank you, {first name}. We're glad the translation was ready in time for your trip to {country}. Safe driving!
```

```text
Negative, delivery or service:
We're sorry, {first name}. That isn't the service we aim for. Please email support@e-idpa.com with your order number so we can look into it straight away and put it right.
```

```text
Negative, "the document was not accepted":
We're sorry this happened, {first name}. Our document is a translation of your licence, not a government-issued International Driving Permit, and some countries and rental companies accept only the official IDP. Please email support@e-idpa.com with your order number{, and we will apply our refund policy / so we can help}.
```

Use the support email and refund wording from the owner's file 1 (C7, A3, C15).

### 8.2 Brand mentions and "scam" threads

- Check the Google Alerts and saved Reddit/Quora searches every week.
- Where someone asks whether IDPA is legit or calls it a scam, reply **once, politely, with facts**: what the document is, what it is not, the company details, and a link to `/is-idpa-legit/`. Say that you work for IDPA.
- Never argue, never use a fake account, never ask friends to post.

---

## Part 9: Links and PR

The site has very few real sites linking to it. Links from trusted travel and news sites are what will move the head terms ("international driving permit", "international driving license") in the long term.

### 9.1 What to do

| Idea | Market | How |
|---|---|---|
| "Official IDP vs online translation" explainer | UK + India | Pitch it to travel journalists (Which?, The Independent travel desk, Times of India travel, Hindustan Times, Condé Nast Traveller India, Outlook Traveller). Angle: "How to avoid fake international driving permit websites". Honesty is the story. |
| Expert quotes | UK + India, then worldwide | Sign up the company spokesperson (owner file E5) to Qwoted, Featured.com and SourceBottle, and answer journalist requests about driving abroad. |
| Free "Do I need an IDP?" checker widget | Worldwide | Only if the owner approved the checker (owner file A9). Offer the embeddable version to travel bloggers and rental-car comparison sites, with a credit link. |
| Guest guides for travel blogs | India | Indian travel bloggers (road trips to Bhutan, Nepal and Dubai) take guest posts such as "Driving in Bhutan with an Indian licence". Link to the matching IDPA guide, not the pricing page. |
| University and international-student offices | UK + India | Indian students going to the UK, USA, Australia and Canada. Offer a free "driving abroad" guide for student portals and Facebook groups. |
| YouTube | India first | 3–5 minute videos: "How to apply for an international driving license on Parivahan (step by step)", "Can I drive in the UK with an Indian licence?". Send each to the developer to embed on the matching page. |
| Reddit and Quora | UK + India | Answer real questions in r/travel, r/india, r/unitedkingdom and r/JapanTravel accurately. Disclose that you work for IDPA. Link only when the guide really answers the question. |
| Partnerships | India, then UAE | Car rental brokers, travel agencies and visa consultants in Delhi, Mumbai, Bangalore and Dubai. They can link to the city guides and the UAE hub. |
| Expat and newcomer communities | Worldwide | Canada, Australia, UAE and Malaysia have large expat and newcomer communities. Share the hub guides where people ask how to get an IDP or drive on a foreign licence. |
| Motoring clubs and official pages | Worldwide | Some motoring club and embassy pages list "useful resources". Where a hub page is genuinely the clearest guide, ask politely. Expect few yeses; one is worth a lot. |

### 9.2 Rules

- **Link words:** most links should use the brand ("IDPA", "e-idpa.com") or the page title. Avoid bulk exact-match link words such as "international driving permit online".
- **Never buy links**, guest posts on link farms or "link insertion" packages. Travel-document sites are watched closely; a link penalty would undo all the other work.
- **Spam links:** Google ignores most of them, so do nothing for now. A spam blogspot site (`gjjhjjjhjjhhhhhhhhhhhhhhhhhhhhhhhhh.blogspot.com`) links to the India page. **Only** if Search Console ever shows a Manual Action for links, upload a disavow file at https://search.google.com/search-console/disavow-links containing:

  ```text
  domain:gjjhjjjhjjhhhhhhhhhhhhhhhhhhhhhhhhh.blogspot.com
  ```

### 9.3 Monthly links report

| New site linking to us | Page it links to | Link words | How we got it |
|---|---|---|---|

Sources: Search Console → Links, Bing Webmaster Tools → Backlinks, and your rank tracker's backlink report if it has one.

---

## Part 10: Country signals and the go signal for each wave

### 10.1 What tells Google a page is for India or the UK

**India:**

- prices in ₹ (owner file A7);
- the Indian city guides;
- support in Hindi, if real (owner file C9);
- an Indian phone or WhatsApp number, if available (C7);
- links and mentions from Indian travel sites.

**UK:**

- prices in £;
- the UK hub;
- UK press mentions;
- the UK company number on the site (C2).

**Other countries:** the hub itself, links from that country's sites and communities, and the local currency in the hub's fee table.

### 10.2 Go signal for the next wave

The developer starts a new wave only when you say so. Send the owner and developer a short note when:

| Before starting | Check |
|---|---|
| **Wave 2** (UAE, Malaysia, Pakistan, Singapore, Philippines, Canada, Australia, the guide page and the checker) | The India and UK hubs are indexed · they get impressions for their main keywords in their own country · the machine-translated copies are gone or noindexed (Pages report) · no Manual Action |
| **Wave 3** (USA, New Zealand, Ireland, South Africa, then Saudi Arabia and Nigeria) | Each Wave 2 hub is indexed and gets impressions from its own country (Performance → Countries) · Saudi Arabia and Nigeria: issuer confirmed in writing (Part 3.3) |

---

## Part 11: Keeping the facts current

Fees, offices and rules change. A page with an old fee loses trust with readers and with Google.

**Every 3 months**, re-check against the official source:

- every country hub (fee, validity, issuer, how to apply);
- the Tier 1 destination pages Indian and UK travellers visit most (Japan, Thailand, the UAE, the USA, Australia, the Schengen countries);
- the India city posts (RTO offices and process).

**Straight away** when you hear of a change: a customer email, a news story, a Reddit thread, or a source page that has changed.

For each change, send the developer: the URL, the old text, the new text and the official source. Log it with your sign-off notes. Do not add a year or "updated" date to titles or H1s; the "Reviewed by" line stays.

**Review the keyword lists every 3 months:** add new searches people use (Search Console → Queries) and remove ones that bring nothing.

---

## Part 12: Monthly report to the owner

Keep it to one page:

```text
SEO report: {period}

1. Search Console (against the previous report and the baseline)
   India: clicks {n}, impressions {n}, India hub average position {n}
   UK: clicks {n}, impressions {n}, UK hub average position {n}
   Other live hubs: {country: impressions, position}
   Indexed pages: {n} · Manual actions: none / {details}

2. Rankings: top movers up and down (India, UK, worldwide)

3. AI answers: cited in {n} of {n} questions; anything wrong said about IDPA

4. Reputation: Trustpilot rating {n} from {n} reviews; new reviews {n}; replied to all: yes / no

5. Links: new linking sites {n} (list)

6. Pages checked and approved since the last report: {list}
   Fact changes found: {list}

7. Next: {3 priorities}
   Waiting on the owner: {items from file 1}
   Waiting on the developer: {steps}
```

---

## Part 13: What not to do

- Do not buy links, reviews, followers or "IDP" keyword links.
- Do not post fake reviews or testimonials, or ask staff and friends to review.
- Do not create near-identical pages, for example hundreds of city pages with only the name changed.
- Do not approve a page with a fact you could not confirm.
- Do not let anyone describe IDPA's product as an official, government-issued or UN-approved International Driving Permit, on the site or off it.
- Do not use third-party indexing tools.

---

## Part 14: Realistic expectations

Share this with the owner at the start, so nobody expects overnight results.

| When | What usually happens |
|---|---|
| A few weeks after the fixes go live | Better click-through from the new titles and descriptions; the India and UK hubs indexed; old 404 URLs recovered through redirects; faster pages |
| The following months | Movement for the India city keywords, "international driving license india", "international driving permit uk" and destination keywords such as Japan, Thailand, Dubai and Saint Vincent |
| Long term | The head terms "international driving permit" and "international driving license". Government sites (gov.uk, parivahan.gov.in) and long-established brands hold these. They need the links and reputation from Parts 8 and 9. |

Rankings are never guaranteed. What you control is accuracy, usefulness, honesty and steady promotion; those are what this plan is built on.
