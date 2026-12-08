# 07: Country pages (/{country}-permit/): template, data fields and rewrites

**Priority: HIGH (Tier 1) / MEDIUM (Tier 2)**

## Current state of the 241 country pages

| Issue | Count |
|---|---|
| Pages with no meta description | 200 |
| Pages using the weak title "{Country} - International Driving Permit Association (IDPA)" with the H1 "{Country}" | 211 |
| Titles over 60 characters | 88 |
| Pages with 2 H1s (theme title plus Elementor heading) | most |

- **Duplicate content:** most body text is shared template text, and the pages are near-duplicates of each other.
- **Orphan pages:** apart from the 12 footer countries, each page has **1 internal link** (from the orphaned /sitemap/ page). Google finds them hard to reach, which is why `/japan-permit/` is "unknown to Google".
- **Trust:** every page carries the "Approved by the UN" and "IDA since 2019" claims (fixed in 01).

## What to do

The file `../data/country-pages-rewrite.csv` lists **every** country page with:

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

## A. The new country page template (build once in Elementor)

Build one **Elementor Pro Theme Builder → Single → Page** template, or a saved section, that every country page uses. Store the country-specific values as **ACF (Advanced Custom Fields)** fields on each page, and show them with Elementor Dynamic Tags. Country pages then share a design but each shows unique facts.

### A1. ACF field group "Country driving facts" (location rule: Page slug ends with `-permit`)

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

### A2. Page layout (top to bottom)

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

### A3. CTA logic (important for honesty and conversion)

| If `translation_accepted` is… | Show |
|---|---|
| **No** (for example Japan) | **No buy button.** Show: "In {country_name} only the official IDP issued in your home country is accepted. Get it from PayPoint (UK) or your RTO (India)." Link to both hubs. |
| **Some rental firms** | Button: "Order a licence translation", plus the small disclaimer line. |
| **Yes** | Button: "Order a licence translation", plus the small disclaimer line. |

### A4. Remove from the old template

- The 6-item feature list
- "backed by the United Nations"
- The fake testimonials
- The "Driving Legally IDP ensures legality" strip
- The second H1
- The generic "What is an IDP vs IDL" block repeated on every page: replace it with one sentence and a link to the IDP vs licence article

### A5. FAQ block

Use questions that people really ask about each country:

- Do I need an International Driving Permit for {country}?
- Can I drive in {country} with a UK licence?
- Can I drive in {country} with an Indian licence?
- Which IDP type does {country} accept?
- Can I rent a car in {country} without an IDP?
- How long can I drive in {country} on a foreign licence?

Answer each in 40–80 words. Use H3 for each question. Add FAQPage schema only for questions that are visible on the page (see 09).

---

## B. Tier 1 rewrite brief (56 pages; the order is in the CSV)

Each Tier 1 page gets 1,200–1,800 words of **unique** content written for travellers from the UK and India.

- Facts come from the official sources in A1.
- Add 1–2 original photos or a simple map (WebP, under 120 KB, descriptive alt text).
- Link to any related blog post. For example:
  - /japan-permit/ ↔ /blog/can-i-drive-in-japan-with-a-uk-license/
  - /japan-permit/ ↔ /blog/driving-in-japan-with-foreign-licence/
  - /thailand-permit/ ↔ the Thailand travel guide
- Pages that absorb a merged blog post (USA, UAE, Philippines): copy across the best sections before the 301.

### Example: rewritten opening for /japan-permit/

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

### Repositioned visitor page: /india-permit/ (foreign visitors driving in India)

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

## C. Tier 2 pages (162)

Apply the new template with the facts filled in, the new title, meta and H1 from the CSV, plus **120–200 words of country-specific text** in "Driving in {country} as a Visitor". Without that unique text, the pages remain near-duplicates of each other (currently 0.20 average text similarity, mostly from shared boilerplate) and Google is unlikely to index them.

## D. Tier 3 pages

| Tier | Pages | What to do |
|---|---|---|
| **3b (noindex)** | 15 pages: for example North Korea, Western Sahara, Vatican City, Tokelau, Svalbard, Christmas Island, Nauru, Tuvalu | Yoast → Advanced → noindex (follow stays on). Keep the pages live for anyone who finds them through the site. |
| **3a (delete + 301 to /countries/)** | Antarctica, Bouvet Island, Heard & McDonald Islands, French Southern Territories, South Georgia, US Minor Outlying Islands, British Indian Ocean Territory, Pitcairn | Move them to the Bin, then use the redirects already in `htaccess-redirects.txt`. |
