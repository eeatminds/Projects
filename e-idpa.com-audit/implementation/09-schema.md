# 09: Structured data (schema.org JSON-LD)

**Priority: HIGH**

## What exists now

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

## 1. Organisation (sitewide): add to the child theme `functions.php`

Fill in the `{…}` values. Use the exact registered company name and number. Leave a field out rather than guess it.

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

## 2. WebSite

Leave it as Yoast creates it. If the internal search page is disallowed in robots.txt and has no value, you can remove the SearchAction:

```php
add_filter( 'disable_wpseo_json_ld_search', '__return_true' );
```

---

## 3. Product: on /pricing/ only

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

## 4. Articles (blog posts, guides, hubs): real author and reviewer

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

## 5. Country pages and hubs

Yoast's WebPage and BreadcrumbList are enough. On top of that:

- **FAQPage:** add it for the visible FAQ block only. The easiest way is to build the FAQ with Yoast's **FAQ block** (Gutenberg) or the Elementor Pro **FAQ/Accordion** widget with "FAQ Schema: Yes". Never add both, or you will get duplicate FAQPage markup.
- **Do NOT add:**
  - HowTo markup (Google no longer shows it)
  - `Service` markup with fake `areaServed`
  - Review or AggregateRating markup on these pages

---

## 6. Quick check after the changes

```bash
curl -s https://e-idpa.com/pricing/ -A "curl/8.5.0" | grep -o '"@type":"[A-Za-z]*"' | sort | uniq -c
```

**Expected:** Product, Offer (×8), WebPage, Organization, WebSite, BreadcrumbList. There should be no `Service` and only **one** BreadcrumbList.
