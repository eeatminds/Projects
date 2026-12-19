# 10: Speed (Core Web Vitals), images and security headers

**Priority: HIGH**

## Lab test results (Lighthouse, mobile)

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

## 1. LCP image: stop lazy-loading it and load it first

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

## 2. Images: WebP, sizes, alt text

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

## 3. Caching: make the homepage cacheable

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

## 4. JavaScript: GTM, Facebook, Chaty and Site Kit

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

## 5. Fonts: use one family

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

## 6. Viewport meta and the repeated pricing block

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

## 7. Server response time

- Server response is about 1.1 s on uncached pages; the target is under 0.6 s.
- **SiteGround Site Tools → Devs → PHP Manager:** use the newest PHP version the plugins support (8.2 or newer).
- **Turn on OPcache:** Site Tools → Speed → Caching.
- **Clean the database:** SG Optimizer → Environment → "Database Optimization" (scheduled).
- **Turn on Heartbeat control:** Speed Optimizer → Environment.
- **Turn off unused plugins.** Check whether Essential Addons, the flipbook plugin and Chaty are all needed.

---

## 8. Security headers (also a trust signal)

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

## 9. Re-test after the changes

Re-test on the same 3 pages with PageSpeed Insights (https://pagespeed.web.dev/), mobile.

| Metric | Target |
|---|---|
| Performance score | 70 or higher |
| LCP | under 2.5 s |
| TBT | under 300 ms |
| CLS | under 0.1 |

**Real-user data:** Google's real Core Web Vitals report is in GSC → Experience → Core Web Vitals. It updates from real Chrome users over about 28 days.
