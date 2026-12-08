# e-idpa.com SEO plan: owner decisions and business details

**File 1 of 3: for the business owner.**

| File | Who it is for | What it is |
|---|---|---|
| **1. Owner decisions and details** (this file) | The owner | Decisions to make, wording to approve, business details to fill in, access to give |
| 2. Developer guide | The web developer | Every change to the website, step by step, including all page content |
| 3. SEO specialist tasks | A person doing SEO or marketing (can be you) | The SEO work that needs a person, not code: fact checks, reviews, links, tracking |

**How to use this file**

1. Read the one-page summary below.
2. Answer every item. Tick one box `[x]` or write in the "Your answer" column.
3. Send the file back. The developer starts with the items your answers unlock (table at the end).

**It takes about 60–90 minutes.** Part A (decisions) and Part B (wording) matter most; the developer cannot start the trust fixes without them.

**Never write a password in this file.** Part D explains how to give access safely.

---

## The plan in one page

**The goal:** rank in the **UK and India first**, then worldwide for International Driving Permit searches.

**Why the site does not rank well now**

1. **The site contradicts itself.** Headings say "Approved by the UN" and "official" (on 242 pages), but the footer says the document is a private translation, not a government IDP. Google treats travel documents as "Your Money or Your Life" topics and is strict about misleading claims. This holds back every page on the site.
2. **About 4,000 half-translated pages** (15 languages) crowd out the English pages. Google has not indexed key India and UK pages.
3. **There is no page for UK drivers** who want an IDP, and the India page is thin.
4. **241 country pages** have almost no internal links and weak titles.
5. **Mobile pages are slow:** the main homepage image takes 23.7 seconds to appear on mobile.

**What we will do**

| Wave | What | Markets |
|---|---|---|
| **1** | Fix the trust problems and the index. Build the India and UK pages and 15 more India and UK pages. Rewrite titles on every page. Speed up the site. | UK and India |
| **2** | Add "how to get an IDP" pages for 7 more countries, a country-by-country guide and a free IDP checker tool. | UAE, Malaysia, Pakistan, Singapore, Philippines, Canada, Australia |
| **3** | Add 6 more country pages. | USA, New Zealand, Ireland, South Africa, Saudi Arabia, Nigeria |

**The strategy: be the honest expert.** The site will explain how to get the official IDP in each country, and sell the IDPA document where a translation genuinely helps. That is what Google rewards on travel-document topics, and it is what lets the site rank for years instead of weeks.

**What to expect**

- **A few weeks after Wave 1 goes live:** better click-through from new titles, the India and UK pages indexed, and faster pages.
- **Over the following months:** movement for India city searches, "international driving license india", "international driving permit uk" and destination searches such as Japan and Thailand.
- **Long term:** the biggest searches ("international driving permit", 22,200 a month in the UK alone). Government sites hold these, and only links and reputation (file 3) can move them.

Nobody can guarantee rankings. Fixing the trust problems first is what makes the rest possible.

---

## Part A: Decisions

Each item has our recommendation. Tick one box.

### A1. Remove the misleading claims

These phrases appear across the site and describe the IDPA document as something it is not:

- "Approved by the UN", "backed by the United Nations", "UN-approved", "UN-regulated"
- "official" (about the IDPA document), "legally issued", "allows you to legally drive"
- "World's #1 IDP Choice", "India's #1 IDP Choice", "world's leading IDP issuer"
- "Lowest price guarantee" (the official IDP costs £5.50 at PayPoint in the UK and about ₹1,000 at an RTO in India)
- "Trusted by police & rentals", "Globally accepted"
- "Recognised in 150+ countries" when it refers to the IDPA document (that number applies to official IDPs only)

**Why:** Google's quality guidelines give the lowest rating to pages that mislead users about a product. These claims are also a legal risk: in the UK under the CMA's consumer rules and the ASA's advertising code, and in India under the CCPA's guidelines on misleading advertisements. We recommend a lawyer reads the replacement wording in Part B.

**Recommendation:** remove all of them.

- [ ] Yes, remove all of them
- [ ] Remove them, except: ______________________ (tell us why, and what proof you have)

### A2. Testimonials

The homepage slider shows a review that praises "the IDA since 2019", a different company and a date before IDPA existed. Another says "I used the IDP in Australia…" with no real customer behind it.

**Recommendation:** delete both and show only real Trustpilot reviews through the official Trustpilot widget.

- [ ] Yes, delete them and use the Trustpilot widget
- [ ] These are real customers. Here is the link to each review: ______________________

### A3. The money-back guarantee

The pricing page says "If it's not accepted, you don't pay". We can only keep a guarantee that your refund policy really honours.

- [ ] **Keep it.** The real terms are in C15 below.
- [ ] **Remove it.** We will not mention a guarantee.

### A4. The 15 machine-translated languages

About 4,966 half-translated URLs (Arabic, Bengali, Chinese, Dutch, French, German, Hindi, Portuguese, Spanish, Urdu, Russian, Japanese, Vietnamese, Turkish, Italian) still have English titles and mixed English text. They hurt the English pages that should rank.

- [ ] **Option A (recommended): remove them** and send each one to its English page (301 redirect). A language can come back later, once it is fully translated by a person and there is demand for it.
- [ ] **Option B: keep them for visitors** but hide them from Google (noindex).

The developer first checks Search Console. If one language earns real visits (more than about 20 clicks a month), it is kept, whichever option you choose.

### A5. Japan and other countries that accept only the official IDP

Japan accepts only the official 1949 IDP issued in the country that issued your licence. The Japan page currently sells the IDPA document as a way to drive there. A customer who relies on it could be refused a rental car or fined.

**Recommendation:** on the Japan page (and any country with the same rule), replace the order button with links to the official IDP: PayPoint for UK drivers, Parivahan for Indian drivers. You may lose a few sales on these pages, but you avoid refunds, chargebacks and bad reviews, and the page can rank.

- [ ] Yes
- [ ] No (please explain): ______________________

### A6. Pages to delete, merge or hide from Google

The full list is in the spreadsheet `data/site-page-plan.csv`. In short:

| Action | Pages | Examples |
|---|---|---|
| Delete and redirect | 20, plus `/sitemap/` later | 8 country pages for places with no roads or residents (Antarctica, Bouvet Island, Pitcairn and others), 6 thin tag pages, the broken `/shop/` page, a duplicate Eswatini page, the old India apply page (replaced by the new India page) |
| Merge into a stronger page | 5 posts | Two "what is an IDP" pages become one; the same for rental, USA, Philippines and UAE posts |
| Move into a new country page when it launches | 7 posts | The Canada, Singapore and Philippines posts move into their new country pages |
| Keep live, hide from Google | 29 pages | Login, account and tracking pages; 15 tiny-territory country pages (for example Niue, Tokelau) |
| Keep, but hidden until the real facts are added | 162 country pages | They show again in Google once each page has its real facts |

Nothing is lost: every removed URL is redirected to the closest page, so visitors and any links still arrive somewhere useful.

- [ ] Approved
- [ ] Approved, except these pages: ______________________

### A7. Prices in Indian rupees and pounds

Prices are shown in euros. Indian visitors convert better when they see ₹ and UK visitors when they see £.

- [ ] **Yes, show ₹ and £ automatically.** Use these fixed prices: see the price table in C14 (fill in the ₹ and £ columns).
- [ ] **Yes, show ₹ and £,** converted automatically from the euro price.
- [ ] **No,** keep euros only.

### A8. Worldwide expansion: order of countries

Our order is based on monthly searches and how hard each search is to rank for:

| Wave | Countries | Main search (monthly searches in that country) |
|---|---|---|
| 2 | UAE · Malaysia · Pakistan · Singapore · Philippines · Canada · Australia | "international driving license dubai" 5,400 · "…malaysia" 8,100 · "…pakistan" 4,400 · "international driving permit singapore" 1,000 · "…philippines" 1,900 · "…canada" 1,300 · "…australia" 1,000 |
| 3 | USA · New Zealand · Ireland · South Africa · Saudi Arabia · Nigeria | "how to get an international driving permit" 6,600 (USA) · smaller searches in the others |

- [ ] Approved as planned
- [ ] Change the order: ______________________
- [ ] Do not do these countries: ______________________

### A9. The free "Do I need an IDP?" checker tool

A page where a visitor picks the country of their licence and their destination, and sees whether they need an IDP, which type, and where to get it. It can win links from travel bloggers who embed it. The developer builds it as a small custom plugin, roughly 3–5 working days.

- [ ] Yes, build it in Wave 2
- [ ] Later
- [ ] No

### A10. Google Business Profile

A Google Business Profile (the business listing on Google Maps) is only allowed for an address where customers are served by staff. Google suspends profiles at virtual-office addresses. 71-75 Shelton Street, London is a widely used virtual-office address.

- [ ] It is a virtual office: **do not** create a profile (recommended in that case)
- [ ] We have a staffed office where customers can visit: ______________________ (full address)

---

## Part B: Wording to approve

This is the most sensitive wording on the site. Please read each block and tick one box. If you change something, keep it truthful: never add a claim you cannot prove.

### B1. Short disclaimer (shown under every "Start application" button)

> IDPA is a private company. Our International Driving Document is a translation of your licence, not a government-issued International Driving Permit, and it does not replace one where the law requires it.

- [ ] Approved
- [ ] Approved with these changes: ______________________

### B2. What the IDPA document is (used on every page that sells)

> **What is the IDPA International Driving Document?**
> It is a printed booklet and digital PDF that translates the information on your national driving licence (your name, photo, date of birth and licence categories) into 12 languages, including English, French, Spanish, Arabic, Russian and Chinese. Rental desks and police officers often use a translation like this to read a licence that is not written in their language.
>
> **What it is not**
> It is not a government-issued International Driving Permit (IDP) under the 1926, 1949 or 1968 UN conventions, and it does not give you any right to drive. Where a country's law requires an official IDP (for example Japan), you must get the official IDP from the country that issued your licence: from a PayPoint store in the UK, or from your RTO in India.
>
> **When people use it**
> - As a translation where a country or rental company asks for one, or accepts one
> - As a backup copy of your licence details while travelling
> - When you need a translation quickly and the official IDP is not required for your trip

- [ ] Approved
- [ ] Approved with these changes: ______________________

### B3. Comparison table (on the homepage, pricing page, India and UK pages and two guides)

| | Official IDP | IDPA International Driving Document |
|---|---|---|
| Who issues it | The authorised body in the country that issued your licence (UK: PayPoint stores; India: your RTO via Parivahan) | IDPA, a private translation service |
| Legal status | Recognised under the UN road traffic conventions (1926, 1949 or 1968) | A translation of your licence; not a government document and not a convention IDP |
| Meets a legal IDP requirement? | Yes | No |
| Typical cost | UK £5.50 · India about ₹1,000 | From €44 (digital) / €59 (digital + printed) |
| How you get it | UK: in person at a PayPoint store · India: online form, then RTO visit | Fully online; PDF in minutes, booklet by post |
| Validity | 1949 type: 12 months · 1968 type: up to 3 years (UK) · India: 1 year | 1 to 5 years, never beyond your licence expiry |
| Best for | Countries where the law requires an IDP (e.g. Japan) | Rental desks and checks where a licence translation is accepted or helpful |

- [ ] Approved
- [ ] Approved with these changes: ______________________

### B4. Replacement text for the shared page blocks

These blocks repeat on about 240 pages.

| # | Current text | New text |
|---|---|---|
| T1 | Ensure smooth travel with a United Nations-regulated International Driver's Permit (IDP) – your globally recognized proof of a valid driver's license. | Check the official International Driving Permit rules for your destination, then order a 12-language translation of your driving licence if it helps your trip. |
| T2 | Lowest price guarantee · Approved by the UN · Rent cars easily · Simple & fast application · Valid from 1 to 5 years · Global express shipping | Licence translated into 12 languages · Digital PDF in minutes, printed booklet by post · Shown together with your original licence · Money-back guarantee (terms apply) · Document validity 1 to 5 years, never beyond your licence · Tracked worldwide delivery |
| T3 | What's included? An International Driving Permit (IDP), backed by the United Nations, confirms you have a valid driver's license from your home country. | What's included? A printed booklet and a digital PDF that translate the details on your driving licence (name, photo, licence categories) into 12 languages. Always carry it with your original licence. |
| T4 | Get your IDP, recognized in 150+ countries, with your name, photo, and driver info in 12 major languages. | Your name, photo and licence details translated into 12 major languages, ready as a PDF within minutes of approval. |
| T5 | Start Application Express Processing • Lowest price guarantee • Free replacements Driving Legally IDP ensures legality. | Start application · Express processing · Free replacements. Important: this is a translation, not a government-issued IDP. [Check if your destination needs an official IDP →] |
| T8 | Get approved: Await confirmation and you're all set! | Receive your document: download your PDF, and the printed booklet ships by tracked post. |
| T9 | Check in seconds if you need an International Driving Permit. Use the form to quickly check if you need an international permit, based on the United Nations Road Traffic Convention. | Check in seconds whether your destination asks for an International Driving Permit. Results are based on the UN road traffic conventions and official government guidance. Always confirm with the official source shown in your result. |

(T6 and T7 are the testimonials in A2.) If you chose "Remove it" in A3, the developer drops "Money-back guarantee (terms apply)" from T2.

- [ ] Approved
- [ ] Approved with these changes: ______________________

### B5. FAQ answers to correct

The current FAQ says the IDP "is not recognised in South Korea, Taiwan and Hong Kong". That is wrong for official IDPs, and it will be deleted. The new answers:

| Question | New answer |
|---|---|
| Which countries do not accept your IDP? | Our International Driving Document is a translation, so it never replaces an official IDP where the law requires one. Some countries accept **only** an official IDP issued in the country where your licence was issued; Japan is the best-known example. For those countries, get the official IDP from a PayPoint store (UK licence holders) or your RTO (Indian licence holders). Use our country checker to see the rules for your destination. |
| Is this government-issued? | No. IDPA is a private company and our document is not issued by any government. It is a translation of your national driving licence and must be carried with that licence. |
| Can I rent a car using your International Driving Permit? | Many rental companies accept a licence translation alongside your original licence, but some require an official IDP. Always check your rental company's terms before you travel. If a company in a country listed in our Acceptance Checker refuses our document, our money-back guarantee applies (terms). |
| Am I required to have an IDP in foreign countries? | It depends on the country, the type of licence you hold and how long you stay. Some countries require an official IDP by law, some accept your licence on its own, and some require a local permit. Check your destination on our country pages, or use the UK government's IDP checker if you hold a UK licence. |

If you chose "Remove it" in A3, the developer drops the last sentence of the third answer.

- [ ] Approved
- [ ] Approved with these changes: ______________________

### B6. About page: opening paragraph

> IDPA (International Driving Permit Association) is a private company, founded in **[year from C6]**, that helps travellers drive abroad with confidence. We publish free, source-checked guides to International Driving Permit rules for more than 200 destinations, and we produce the IDPA International Driving Document: a translation of your national driving licence into 12 languages. We are not a government agency and our document is not a government-issued International Driving Permit. Where the law requires the official IDP, our guides show you exactly where to get it.

- [ ] Approved
- [ ] Approved with these changes: ______________________

### B7. New "Is IDPA legit?" page: opening answer

People search "is e-idpa legit". If the site does not answer, review sites and forums will.

> Yes, IDPA is a real, registered company that has served customers since **[year from C6]**. But it is important to know what we sell: the IDPA International Driving Document is a translation of your licence, not a government-issued International Driving Permit. If your destination legally requires the official IDP, get it from PayPoint (UK) or your RTO (India).

The rest of the page shows the company details from Part C, the refund terms, the Trustpilot widget and "How to spot a fake IDP website".

- [ ] Approved
- [ ] Approved with these changes: ______________________

### B8. Homepage: top section

> **International Driving Permit Help and 12-Language Licence Translation**
>
> Find out in seconds whether your destination needs an official International Driving Permit (IDP), then order IDPA's International Driving Document: a translation of your driving licence into 12 languages, delivered as a PDF in minutes and as a printed booklet by post.
>
> [Check my destination] [Order licence translation]
>
> Trustpilot rating · PDF in minutes · Tracked worldwide delivery · Money-back guarantee (terms apply)
>
> *IDPA is a private company. Our document is a translation of your licence, not a government-issued IDP.*

- [ ] Approved
- [ ] Approved with these changes: ______________________

---

## Part C: Business details to fill in

Google and customers check who is behind a site that sells travel documents. These details appear on the About, Contact and "Is IDPA legit?" pages, in the footer, and in the site's structured data. **Write only what is true and can be checked.** If something does not exist, write "none".

| # | Detail | What we found on the site | Your answer |
|---|---|---|---|
| C1 | Legal company name, exactly as registered | not shown | |
| C2 | Company number and where it is registered (for example Companies House, England and Wales) | not shown | |
| C3 | Registered office address | 71-75 Shelton Street, Covent Garden, London WC2H 9JQ | Correct? |
| C4 | Is C3 a virtual office? If yes, the address where the business actually operates (a "correspondence address" builds trust) | | |
| C5 | VAT number (if any) | not shown | |
| C6 | Year the company started serving customers | 2022 | Correct? |
| C7 | Support email · WhatsApp · any other phone (an Indian WhatsApp or phone number helps in India) | support@e-idpa.com · +44 7557 326619 | Correct? Others? |
| C8 | Support hours with time zone, and usual response time | not shown | for example "Every day, 08:00–22:00 UK time; reply within 2 hours" |
| C9 | Languages your support team really speaks | not shown | |
| C10 | Public social profiles | facebook.com/eipda2026 · x.com/eidpa2026 · instagram.com/eidpa2026 · youtube.com/@eipda2026 | Correct? LinkedIn company page? |
| C11 | Trustpilot profile link, and whether you have claimed the business account | not linked | |
| C12 | Numbers you want on the site (customers served, countries delivered to, rating), each with where the number comes from | The About page shows animated counters that read "0+" to Google | Only numbers you can prove from your order records, or "show no numbers" |

### C13. The people behind the site

Google looks for real, named people on travel-document sites. Add 2–4 team members. Each person needs a photo (square, at least 400 × 400 px) and must agree to be shown.

| Name | Role | 2-line bio (experience relevant to travel, licences or customer service) | LinkedIn URL (optional) |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

### C14. Product facts (please confirm or correct)

| Validity | Digital only | Digital + printed | ₹ price (if A7 = fixed prices) | £ price (if A7 = fixed prices) |
|---|---|---|---|---|
| 1 year | €44 | €59 | | |
| 2 years | €49 | €64 | | |
| 3 years | €54 | €69 | | |
| 5 years | €65 | €79 | | |

| Fact | What the site says | Correct? |
|---|---|---|
| Urgent processing | +€10 | |
| Standard shipping | €20, 9–18 business days, tracked | |
| Express shipping | €40, 4–7 business days, tracked | |
| Digital PDF | Within minutes of approval | |
| The 12 languages | Includes English, French, Spanish, Arabic, Russian and Chinese | Please list all 12: |
| Free replacements | Yes (conditions?) | |
| Promo code | IDP5OFF (we will show it only in a banner, never in Google titles) | Still active? |

### C15. Refund policy (needed if you ticked "Keep it" in A3)

| Question | Your answer |
|---|---|
| How many days after purchase can a customer ask for a refund? | |
| What exactly qualifies? (For example: a rental company or authority in a listed country refuses the document) | |
| What proof does the customer send? | |
| Full or partial refund? Is shipping refunded? | |
| How does the customer ask? (email, form) | |

### C16. Images

| File | Use | Size |
|---|---|---|
| Logo, square | Google search results and structured data | at least 696 × 696 px, PNG |
| Photos of the real booklet: one square, one 4:3, one 16:9 | Pricing page and product structured data | at least 1200 px wide; your own photos, not stock images |
| Team photos | About page, author bylines | at least 400 × 400 px |

Send them as files, with the answers.

---

## Part D: Access for the developer and the SEO specialist

**Add each person as their own user.** Never send passwords by email or in this file. You can remove their access when the work is done.

| # | Access | Who needs it | How to give it | Done |
|---|---|---|---|---|
| D1 | WordPress administrator | Developer | WordPress → Users → Add New → role "Administrator" | [ ] |
| D2 | SiteGround Site Tools (backups, staging, file manager, database) | Developer | SiteGround → Websites → Site Tools → add a collaborator | [ ] |
| D3 | Google Search Console | Developer and SEO specialist | Search Console → Settings → Users and permissions → Add user (Full) | [ ] |
| D4 | Google Analytics 4 and Google Tag Manager | Developer | Admin → Account access management → Add user (Editor; Publish in Tag Manager) | [ ] |
| D5 | Bing Webmaster Tools | Developer | Add the site and import it from Search Console, then add the developer as a user | [ ] |
| D6 | Trustpilot business account | Developer (widget, invitations) and SEO specialist (replies) | Trustpilot Business → Settings → Users | [ ] |
| D7 | Social accounts and a new LinkedIn company page | SEO specialist | Add as page admin | [ ] |
| D8 | Elementor Pro licence: confirm it is active | Owner | Elementor account → Subscriptions | [ ] |

---

## Part E: People and budget

| # | Question | Your answer |
|---|---|---|
| E1 | Who is the developer for file 2? | |
| E2 | Who does the SEO tasks in file 3 (an SEO specialist, a marketing person, or you)? | |
| E3 | Who writes the new pages? File 2 gives the developer a full brief for every page. A writer is optional. | [ ] Developer  [ ] A writer: ______ |
| E4 | Who checks the facts on each new page against the official source and appears as "Reviewed by" on guides? (Must be a real person; can be one of the people in C13) | |
| E5 | Who can speak to journalists as the company's expert, for press quotes and links? (file 3) | |

**Paid tools.** Everything else uses free plugins.

| Tool | Why | Needed? | Approve? |
|---|---|---|---|
| A rank tracker (for example Semrush, SE Ranking or Ubersuggest) | Tracks positions in each country every month | Recommended | [ ] Yes [ ] No |
| WP All Import Pro with its Yoast add-on | Updates titles and descriptions on 241 country pages in one import instead of by hand | Optional: saves the developer days of copy-paste | [ ] Yes [ ] No |
| Trustpilot paid plan | Only if the free plan's review invitations are not enough for your order volume | Optional | [ ] Yes [ ] No |
| Developer time for the IDP checker (A9) | About 3–5 working days | If A9 = Yes | [ ] Yes [ ] No |

---

## What your answers unlock

The developer can start the technical fixes (speed, redirects, Google settings) straight away. These steps wait for your answers:

| Your answer | Unlocks (developer guide step) |
|---|---|
| A1, B1, B4 | Fixing the shared page blocks and the claims on every page (C2, C4) |
| A2, C11 | Replacing the testimonials with the Trustpilot widget (C3) |
| A3, C15 | Pricing page, refund page and FAQ wording (C4, C5, H8) |
| A4 | Removing or hiding the languages (C6) |
| A5 | The Japan page and the other "official IDP only" pages (H4) |
| A6 | Deleting, merging and hiding pages (C7, C10, H7) |
| A7, C14 | Currency display and the pricing page (H8, L1) |
| A8, A9 | The worldwide pages and the checker (Phase 4) |
| B5 | The FAQ page (C5) |
| B6, B7, B8, C1–C13 | About, Contact, "Is IDPA legit?", the homepage, the footer, team and author profiles, structured data (H8, H10, M4, M10) |
| C16 | Pricing page images and structured data (H10) |
| D1–D8 | Everything: the developer needs access before any work |
| E1–E5 | Who does what in files 2 and 3 |

**Signed off by (name and role):** ______________________
