# 02: Indexing, crawling, sitemaps, canonicals and languages

**Priority: CRITICAL / HIGH**

## The problem in one paragraph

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

## A. Languages (TranslatePress): decide and implement

**Current state:**

- 16 languages in subfolders: `/ar/ /bn/ /zh/ /nl/ /fr/ /de/ /hi/ /pt_pt/ /es/ /ur/ /ru/ /ja/ /vi/ /tr/ /it/`, plus English.
- About 269 URLs per language.
- On every language version:
  - SEO titles, meta descriptions and `og:` tags are still in English.
  - Body text is a mix of English and machine translation. For example, `/fr/saint-vincent-and-the-grenadines-permit/` is mostly English.
  - hreflang is duplicated (`en-US` and `en`, `bn-BD` and `bn`, and so on) and there is no `x-default`.

Google sees these pages as thin, near-duplicate pages. They do not help in India or the UK, where people search in English.

### Option A (recommended): remove the unfinished languages now and redirect them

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

### Option B: keep the languages for visitors but hide them from Google

Use this only if the owner wants to keep translated pages for visitors. Add the snippet to the child theme's `functions.php` (or the Code Snippets plugin):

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

### Option B only: hreflang settings once a language is fully translated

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

## B. Yoast SEO settings (exact clicks)

WordPress → **Yoast SEO → Settings**. Use the search box at the top of the settings screen if a menu name differs in your version.

| Setting | Path | Set to |
|---|---|---|
| Products | Content types → Products → "Show Products in search results" | **Off** (the /pricing/ page is the commercial page; product pages are thin and orphaned) |
| 3D FlipBook (post type) | Content types → 3D FlipBook → "Show in search results" | **Off**, except the sample page; set that one page to index in its own Yoast box (see section C) |
| Tags | Categories & tags → Tags → "Show tags in search results" | **Off** |
| Product categories | Categories & tags → Product categories | **Off** |
| Product tags | Categories & tags → Product tags | **Off** |
| Category prefix | Categories & tags → Categories → "Remove the categories prefix" | **On**, so `/category/blog/` becomes `/blog/` (see section E) |
| Author archives | Advanced → Author archives | **On** only after real author profiles exist (01, section 7). Until then: **Off** |
| Date archives | Advanced → Date archives | **Off** |
| Format archives | Advanced → Format archives | **Off** |
| Media pages | Advanced → Media pages → "Enable media pages" | **Off** (redirects attachment URLs to the file) |
| Crawl optimisation | Advanced → Crawl optimization | Turn **On**: "Remove shortlinks", "Remove REST API links", "Remove RSD / WLW links", "Remove oEmbed links", "Remove generator tag", "Remove post comments feeds", "Remove category/tag feeds", "Remove search results feeds", "Remove Atom/RDF feeds", "Remove emoji scripts", "Filter search terms" (spam and emoji). **Leave Off**: "Remove global feed" and "Remove unregistered URL parameters" (Facebook and Google click IDs use these). |
| Site representation | Site representation | Organisation → name "International Driving Permit Association (IDPA)", alternate name "IDPA", logo (square, 696 × 696 px or larger). Add social profiles: Facebook, X, Instagram, YouTube, **and the Trustpilot profile URL**. |

---

## C. Pages to set to noindex (Yoast box on each page)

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

## D. XML sitemap: what it must contain afterwards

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

**Image sitemap:** Yoast includes images automatically. Make sure images have descriptive file names and alt text (see `10-performance-images-security.md`).

---

## E. Canonicals, archives and duplicate URLs

| Problem found | Fix |
|---|---|
| `/shop/` canonical points to `https://e-idpa.com/?page_id=10`, which returns 200 and canonicalises to itself. Page 10 is unpublished. | WooCommerce → Settings → Products → **Shop page**: choose "— Select a page —" (none). Then the redirects in `htaccess-redirects.txt` send `/shop/` and `/?page_id=10` to `/pricing/`. |
| `/blog/` and `/travel-guides/` return 200 but canonicalise to `/category/blog/` and `/category/travel-guides/`. | (1) If a WordPress **Page** called "Blog" exists at /blog/, check Settings → Reading → "Posts page". If it is set to that page, change it to "— Select —". (2) Turn on Yoast "Remove the categories prefix" (section B). Yoast then makes `/blog/` and `/travel-guides/` the real archive URLs and 301-redirects the `/category/…` versions. (3) Check that `view-source:https://e-idpa.com/blog/` shows `<link rel="canonical" href="https://e-idpa.com/blog/">`. |
| Three archives share the H1 "Travel Guides": /guides/, /category/blog/, /category/travel-guides/. | Give each its own H1 and intro text (copy in `04-core-pages-copy.md`): /guides/ = "International Driving Guides" (the hub), /blog/ = "Driving Abroad Blog", /travel-guides/ = "Country Driving Guides". |
| `/PRICING/` (uppercase) returns 200 with canonical /pricing/. | This is acceptable as it is. Never link to uppercase URLs. |
| `/checkout/` 302 → `/cart/` | This is normal WooCommerce behaviour when the cart is empty. Just keep it out of the sitemap (done by noindex). |
| `/eswatini-permit-2/` duplicates `/eswatini-permit/` | Move it to the bin (Pages → Bin) and 301 it (in the redirects file). |
| Two H1s on most pages: the theme prints the page title as an H1 (for example "About Us", "Pricing", "FAQ", "Home") and the Elementor design adds a second H1. | On each page: Elementor → ⚙ Page Settings → **Hide Title = Yes**. For a sitewide fix, use the snippet below this table. Then check that every page still has **one** H1 from Elementor (change extra Elementor H1 widgets to H2). The homepage must have exactly one H1 (copy in 04). |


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

## F. Request indexing (after the fixes are live)

In Google Search Console → **URL Inspection** → paste the URL → **Request indexing**. The daily limit is about 10 URLs, so go in this order:

1. https://e-idpa.com/
2. https://e-idpa.com/international-driving-license-india/ (new)
3. https://e-idpa.com/international-driving-permit-uk/ (new)
4. https://e-idpa.com/pricing/
5. https://e-idpa.com/japan-permit/
6. https://e-idpa.com/united-kingdom-permit/
7. https://e-idpa.com/india-permit/
8. https://e-idpa.com/blog/international-driving-license-dubai-for-indians/
9. https://e-idpa.com/blog/idp-renewal-in-india/
10. https://e-idpa.com/blog/international-driving-license-kerala/

Then, on the following days, the remaining India city posts and the Tier 1 country pages.

Do **not** use third-party "indexing API" tools. Google's Indexing API is only for job postings and livestream pages.

**IndexNow (Bing, Yandex and others):** Yoast Premium has it built in. On free Yoast, install the official "IndexNow" plugin (by Microsoft Bing) so every update pings Bing instantly.
