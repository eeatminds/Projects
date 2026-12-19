# 01: Trust, accuracy and compliance fixes (do these first)

**Priority: CRITICAL. Do this before any other SEO work.**

## Why this comes first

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

**What to do:** have the business owner (and ideally a lawyer) sign off on the copy below before it goes live. The replacement copy keeps the sales message and the "International Driving Permit" search keyword, but describes the product truthfully.

---

## 1. Naming rule for the whole site (give this to every writer)

| Use this | When |
|---|---|
| **International Driving Permit (IDP)** | Only for the **official** permit issued under the UN road traffic conventions. In the UK it is sold at PayPoint stores; in India it is issued by the RTO. |
| **IDPA International Driving Document** (or "IDPA licence translation") | For **IDPA's own product**. |
| **Never write** | "our IDP", "IDPA-issued IDP", "UN-approved", "UN-regulated", "backed/approved by the United Nations", "official", "legally issued", "allows you to legally drive", "globally accepted", "accepted everywhere", "World's #1", "lowest price", "trusted by police". |

The brand name "International Driving Permit Association" can stay as it is.

---

## 2. Sitewide template blocks (fix once, fixes about 240 pages)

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

## 3. Body copy on individual pages: find and rewrite

Many country pages and posts contain claims in their own body text. Use the search below to find every page, then rewrite each sentence following the rules in section 1.

### 3a. Search the database

Elementor stores page content in `wp_postmeta` (`_elementor_data`), not only in `wp_posts`, so search both tables. In cPanel or SiteGround Site Tools → phpMyAdmin, or with WP-CLI:

```bash
wp db query "SELECT p.ID, p.post_type, p.post_name FROM wp_posts p JOIN wp_postmeta m ON m.post_id=p.ID AND m.meta_key='_elementor_data' WHERE p.post_status='publish' AND m.meta_value REGEXP 'UN-approved|UN-regulated|United Nations-regulated|backed by the United Nations|approved by the United Nations|Approved by the UN|legally issued|globally accepted|World.s #1|India.s #1|leading IDP|Lowest price guarantee|Trusted by police|IDA since' ORDER BY p.post_type, p.post_name;"
```

```bash
wp db query "SELECT ID, post_type, post_name FROM wp_posts WHERE post_status='publish' AND post_content REGEXP 'UN-approved|UN-regulated|backed by the United Nations|approved by the United Nations|legally issued|globally accepted|leading IDP|IDA since';"
```

If your table prefix is not `wp_`, change it.

### 3b. Phrases to remove or rewrite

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

### 3c. Page-specific content bugs found in the crawl

| Page | Problem | Fix |
|---|---|---|
| `/algeria-permit/` | Contains a copied Libya section (heading "International Driving Permit Libya" and Libya facts). | Delete the Libya block and write Algeria-only facts. |
| `/surin-permit/` | The country is shown as "Surin". | Rename to Suriname everywhere, then change the slug (see the redirects file). |
| `/bahrain-permit/` | No H1. | Add the H1 from `data/country-pages-rewrite.csv`. |
| `/japan-permit/` | Sells an "IDP online" for Japan. Japan only accepts the official 1949 IDP issued in the country that issued your licence. | Rewrite using the Japan copy in `07-country-page-template.md`. Remove the "apply" CTA as a way to drive in Japan, and replace it with "Get the official IDP" links (PayPoint for the UK, Parivahan for India). |
| `/about-us/` | Counter widgets show "0+" in the HTML that Google reads, because the numbers only animate with JavaScript. | Replace the counter widgets with plain heading text (for example "180,000+ customers"). Only use figures you can prove from order records. |
| `/pricing/` | Every validity tab shows "$69 / $49", but the Product schema says EUR (€44–€79). | Show the real price for each tab (see `09-schema.md`, Product section). |
| `/pricing/` and the homepage | The pricing block HTML is repeated 4 times (desktop, tablet, mobile and tab copies). | Keep one responsive pricing widget. This also helps speed. |

---

## 4. Honest product paragraph (reuse on every page that sells)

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

## 5. Official IDP vs IDPA document: comparison table (required on 6 pages)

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

## 6. FAQ answers to correct (on /idp-faqs/ and the homepage FAQ)

| Question | Replace the current answer with |
|---|---|
| Which countries do not accept your IDP? | Our International Driving Document is a translation, so it never replaces an official IDP where the law requires one. Some countries accept **only** an official IDP issued in the country where your licence was issued; Japan is the best-known example. For those countries, get the official IDP from a PayPoint store (UK licence holders) or your RTO (Indian licence holders). Use our country checker to see the rules for your destination. |
| Is this government-issued? | No. IDPA is a private company and our document is not issued by any government. It is a translation of your national driving licence and must be carried with that licence. |
| Can I rent a car using your International Driving Permit? | Many rental companies accept a licence translation alongside your original licence, but some require an official IDP. Always check your rental company's terms before you travel. If a company in a country listed in our Acceptance Checker refuses our document, our money-back guarantee applies ([terms](/refund-policy/)). |
| Am I required to have an IDP in foreign countries? | It depends on the country, the type of licence you hold and how long you stay. Some countries require an official IDP by law, some accept your licence on its own, and some require a local permit. Check your destination on our country pages, or use the UK government's IDP checker if you hold a UK licence. |

Also delete the existing statement that the IDP "is not recognised in South Korea, Taiwan and Hong Kong". It is wrong for official IDPs and confuses readers.

---

## 7. E-E-A-T trust signals to add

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

  Then enable the commented author redirect in `htaccess-redirects.txt`.
- [ ] A "Sources" list at the end of each guide, with links to gov.uk, parivahan.gov.in, the relevant embassy or transport authority, and the UNECE convention page.
