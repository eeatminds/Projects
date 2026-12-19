# 04: Core pages: titles, meta descriptions, H1s and page copy

**Priority: HIGH**

## Where each field goes

| Field | Where to enter it |
|---|---|
| **SEO title** | Edit page → Yoast SEO box → "SEO title". Delete the variables and paste the text below. |
| **Meta description** | Yoast SEO box → "Meta description". |
| **H1** | The single main heading in Elementor. Set the widget's HTML tag to **H1**. Only one H1 per page; every other heading uses H2 or H3. |
| **URL** | Do not change unless the table says so. |

Character limits used throughout: titles are 60 characters or fewer, and meta descriptions are 160 characters or fewer.

---

## 1. Homepage: https://e-idpa.com/

| Field | Value |
|---|---|
| SEO title | `International Driving Permit Help & Licence Translation \| IDPA` |
| Meta description | `Check if you need an International Driving Permit, how to get the official IDP in the UK or India, and order a 12-language licence translation online.` |
| H1 | `International Driving Permit Help and 12-Language Licence Translation` |
| Remove | The "Home" H1 (theme title, see 02 section E), "World's #1 IDP Choice", "Ready in Just 5 Minutes" as a heading, the 3 extra copies of the pricing block, and "Trusted Worldwide" |

### Page copy, top to bottom (replace the current sections in this order)

**1) Hero**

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
[Comparison table from 01-trust-and-claims-copy.md, section 5]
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

**10) FAQ.** H2 "Frequently Asked Questions", with 6 Q&As (use the corrected answers from 01, section 6) plus:

```text
Q: How long does it take?
A: After approval, the digital document is usually ready within minutes. Printed booklets ship by tracked post: standard 9–18 business days, express 4–7 business days.

Q: How much does it cost?
A: From €44 for a digital-only document valid for 1 year, or €59 for digital plus printed. See all options on our pricing page.
```

---

## 2. Pricing: https://e-idpa.com/pricing/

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

2. **Currency.** In the multicurrency plugin, add **INR** and keep **GBP**. Turn on "auto-detect currency by visitor location" so Indian visitors see ₹ and UK visitors see £. The plugin must work with the page cache (see `10-performance-images-security.md`, section 3). Whatever currency is shown must match the Product schema (`09-schema.md`).
3. **Replace the feature bullets** using the T2 copy in 01 section 2, and the "Trusted by police" and "If it's not accepted, you don't pay" copy in 01 section 3b.
4. **Under the table, add:**
   - H2: `What You Get`, using the honest product paragraph from 01 section 4.
   - H2: `Official IDP vs IDPA Document`, using the comparison table.
   - H2: `Pricing FAQ`, with Q&As on refunds, delivery, express processing and replacements.
5. **Promo code.** Show IDP5OFF only in a banner, never in the title or meta description.

---

## 3. What is an IDP: https://e-idpa.com/why-do-i-need-an-idp/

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

## 4. Countries directory: https://e-idpa.com/countries/

| Field | Value |
|---|---|
| SEO title | `IDP Requirements by Country: A–Z List of Destinations` |
| Meta description | `Find the International Driving Permit rules for any country: which convention applies, whether your licence is accepted and what rental firms ask for.` |
| H1 | `International Driving Permit Requirements by Country` |

**Must have:** a plain HTML A–Z list of **every Tier 1 and Tier 2 country page**, grouped by region with H2s: Europe, Asia, Middle East, Africa, North America, Central America & Caribbean, South America, Oceania.

The current "Browse Countries" region tabs are built with JavaScript and Google cannot follow them. Build the list as static links with an Elementor "Icon List" or "Text Editor" widget, or use the shortcode in `11-internal-linking.md`.

Remove the "World's #1 IDP Choice" text from this page.

---

## 5. Guides hub and blog archives

| URL | SEO title | Meta description | H1 | Intro text (80–120 words, unique) |
|---|---|---|---|---|
| /guides/ | `International Driving Guides for Travellers \| IDPA` | `Country driving guides, IDP how-tos and car rental tips for UK and Indian travellers, written from official government sources.` | `International Driving Guides` | Explain the three groups: (1) Getting an IDP (UK, India, USA…), (2) Driving in a country, (3) Car rental and rules. Link to each group. |
| /blog/ (category "Blog": edit the category → Yoast tab) | `Driving Abroad Blog: IDP Tips & Rules \| IDPA` | `Practical articles on International Driving Permits, licence rules and renting a car abroad, for drivers from the UK, India and beyond.` | `Driving Abroad Blog` | Short intro plus links to the India hub and the UK hub. |
| /travel-guides/ (category "Travel Guides") | `Country Driving Guides for Tourists \| IDPA` | `In-depth driving guides for popular destinations: road rules, tolls, speed limits, IDP requirements and car rental tips.` | `Country Driving Guides` | Short intro plus links to Italy, Thailand and others. |

To show a category description as intro text: Posts → Categories → Edit → Description. Your theme or Elementor archive template must output it. In the Elementor Theme Builder archive template, add the "Archive Description" widget.

---

## 6. FAQ page: https://e-idpa.com/idp-faqs/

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
- Replace the incorrect answers using 01 section 6.

---

## 7. About: https://e-idpa.com/about-us/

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

## 8. Contact: https://e-idpa.com/contact-us/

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

## 9. Other existing pages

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

## 10. NEW page: https://e-idpa.com/is-idpa-legit/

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
