# 06: NEW UK hub page and repositioned UK country page

**Priority: HIGH. This is the page that should rank in the UK.**

## The problem

All of these UK searches land on `/united-kingdom-permit/`:

- "international driving license" (UK, about 171 impressions, position 6.4)
- "international driving permit uk" (position 71)
- "idp uk"

That page is written for foreigners visiting the UK, not for UK licence holders going abroad. Google sees the mismatch, and nobody clicks: recent Search Console data shows 0 clicks from the UK.

## The fix: two pages with two clear jobs

| Page | Who it is for | Target searches |
|---|---|---|
| **NEW** `/international-driving-permit-uk/` | UK licence holders going abroad | international driving permit uk (4,400/mo) · idp uk (1,300) · international driving licence / license (2,900 / 9,900) · international drivers licence uk (320) · international driving permit paypoint (880) · post office (480) · near me (590) · cost (260) · 1949 (1,000) |
| **Repositioned** `/united-kingdom-permit/` | Foreign visitors driving in the UK (including Indians) | driving in uk with foreign licence · can i drive in uk with indian/us/… licence |

The old UK travel guide and the 3 UK tag archives 301-redirect to the new hub (see `03-redirects.md`).

---

## A. NEW page: https://e-idpa.com/international-driving-permit-uk/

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
[Dev note, do not publish this line] When `/idp-checker/` goes live (file 15, Wave 2), change the link above to `/idp-checker/`.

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
[Comparison table from 01-trust-and-claims-copy.md section 5]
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

## B. REPOSITION: https://e-idpa.com/united-kingdom-permit/ (foreign visitors to the UK)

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
