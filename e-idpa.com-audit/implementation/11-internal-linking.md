# 11: Internal linking and site structure

**Priority: HIGH**

## The problem

- **241 country pages are effectively orphans.** Apart from the 12 countries linked in the footer, each has a median of **1** internal link, and that link comes from `/sitemap/`, which is itself not linked from anywhere.
- **The /countries/ page shows countries in JavaScript region tabs.** Google does not click tabs, so the links are invisible to it.
- **Product pages and /shop/ are orphans.**

**Result:** Google rarely crawls the country pages. Examples:

- `/japan-permit/`: "unknown to Google"
- `/india-permit/`: "discovered, not indexed"
- `/blog/international-driving-permit-hyderabad/`: "unknown to Google"

## Target structure (hub and spoke)

The full page list is in `15-site-architecture-and-page-plan.md`. The site answers three questions, each with its own kind of page:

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

## 1. Make /countries/ a crawlable A–Z directory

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

**After this is live**, enable the `/sitemap/` → `/countries/` redirect, which is commented out in `htaccess-redirects.txt`.

## 2. Header menu (Appearance → Menus, or Elementor Header)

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

## 3. Footer: replace the "Popular Destinations" block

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

## 4. Contextual links: the required ones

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

## 5. Breadcrumbs

- Turn on **Yoast breadcrumbs:** Yoast → Settings → Advanced → Breadcrumbs → On.
- Set **"Anchor text for the homepage"** to "Home".
- Show them with the Elementor **Breadcrumbs** widget, at the top of every page and post template.
- Delete the custom duplicate breadcrumb schema (see 09).

| Page type | Breadcrumb |
|---|---|
| Country pages | Home › Countries › Japan |
| Source hubs (file 15), once `/how-to-get-an-idp/` is published | Home › Get an IDP › Canada |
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

## 6. Fix broken internal links and internal redirects

After the redirects and slug changes:

1. Run a crawl: Screaming Frog SEO Spider (free up to 500 URLs), or "Broken Link Checker" by AIOSEO.
2. Fix every internal link that returns 3xx or 4xx, so it points straight to the final URL.
3. Do not link to the `/category/…` versions of /blog/ or /travel-guides/.
