<?php
/**
 * e-idpa.com SEO snippets: every PHP snippet from the implementation/*.md files in one place.
 * HOW TO USE: add each block to the CHILD theme functions.php (Appearance → Theme File Editor → IDPA child theme)
 * or, safer, add each block as its own snippet in the free "Code Snippets" plugin so you can switch it off.
 * Fill in every {PLACEHOLDER} first. Test on a staging copy (SiteGround → Staging) before going live.
 */

/* ===== From 02-indexing-crawl-sitemaps-languages.md, snippet 1: ONLY IF you chose Option B (keep languages, noindex them). Skip if Option A. ===== */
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

/* ===== From 02-indexing-crawl-sitemaps-languages.md, snippet 2: Removes the duplicate theme H1 on pages. ===== */
// Remove the Storefront page-title H1 so Elementor's H1 is the only one
add_action( 'wp', function () {
    remove_action( 'storefront_page', 'storefront_page_header', 10 );
    remove_action( 'storefront_homepage', 'storefront_homepage_header', 10 );
} );

/* ===== From 09-schema.md, snippet 1: Organisation schema. Fill the {PLACEHOLDERS} first. ===== */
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

/* ===== From 09-schema.md, snippet 2: OPTIONAL: removes the WebSite SearchAction. ===== */
add_filter( 'disable_wpseo_json_ld_search', '__return_true' );

/* ===== From 09-schema.md, snippet 3: reviewedBy in schema (needs the ACF user field reviewed_by_user_id). ===== */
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

/* ===== From 10-performance-images-security.md, snippet 1: Hero image: no lazy-load + preload. Replace {BANNER-1}. ===== */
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

/* ===== From 10-performance-images-security.md, snippet 2: Dequeue WooCommerce/flipbook assets. TEST all forms after enabling. ===== */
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

/* ===== From 10-performance-images-security.md, snippet 3: Remove Storefront Google font. ===== */
add_action( 'wp_enqueue_scripts', function(){ wp_dequeue_style('storefront-fonts'); }, 100 );

/* ===== From 11-internal-linking.md, snippet 1: [idpa_country_list] shortcode for /countries/. ===== */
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

/* ===== From 11-internal-linking.md, snippet 2: Adds "Countries" to breadcrumbs on country pages, and "Get an IDP" on source hubs (file 15). ===== */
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

