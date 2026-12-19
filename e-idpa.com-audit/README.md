# e-idpa.com SEO audit and implementation pack

This is an SEO audit of https://e-idpa.com/. It is written so a web developer with no SEO background can implement it by copying and pasting.

The main markets are **India** and the **United Kingdom**. The plan then grows worldwide in two more waves: UAE, Malaysia, Pakistan, Singapore, the Philippines, Canada and Australia, then the USA, New Zealand, Ireland, South Africa, Saudi Arabia and Nigeria.

## Send these three files

| # | File | Send to | What it is |
|---|---|---|---|
| 1 | **`1-OWNER-DECISIONS-AND-DETAILS`** (.md or .docx) | The owner, **first** | Decisions with a recommendation for each, wording to approve, business details to fill in, access to give, people and budget |
| 2 | **`2-DEVELOPER-GUIDE`** (.md or .docx) | The web developer, with the owner's answers and the `data/` folder | Everything to change on the site, step by step, for someone with no SEO knowledge: SEO basics, rules, the work in order, all page content, and the files to upload |
| 3 | **`3-SEO-SPECIALIST-TASKS`** (.md or .docx) | The person doing SEO and marketing | The work that needs a person: fact checks before pages go live, indexing, Search Console, rank tracking by country, AI answers, reviews, links and PR |

The developer guide contains every chapter of `implementation/`, so the developer does not need that folder. Also send them `data/` and the four upload files (`robots.txt`, `llms.txt`, `htaccess-redirects.txt`, `functions-php-snippets.php`).

## The full pack (reference)

1. **`FULL-AUDIT-REPORT.md`**: what is wrong, why it matters, and the strategy (health score 37/100). Read sections 1–3.
2. **`ACTION-PLAN.md`**: the task list, in order: Phase 1 Critical, then Phase 2 High, then Phase 3 Growth, then Phase 4 Worldwide.
3. **`implementation/`**: exact instructions for each task:

| File | What it covers |
|---|---|
| `01-trust-and-claims-copy.md` | **Start with this one.** Removes misleading claims and adds honest copy. |
| `02-indexing-crawl-sitemaps-languages.md` | TranslatePress, Yoast settings, noindex, sitemaps, canonicals |
| `03-redirects.md` + `htaccess-redirects.txt` | 53 redirects (9 of them are switched on later, when their new page is live) |
| `04-core-pages-copy.md` | Homepage, pricing, FAQ, about and other core pages |
| `05-india-hub-page.md` | The new India page and India posts |
| `06-uk-hub-page.md` | The new UK page and the UK visitor page |
| `07-country-page-template.md` | The 241 country pages |
| `08-blog-posts-and-content-plan.md` | Blog rewrites, merges and new content |
| `09-schema.md` | Structured data |
| `10-performance-images-security.md` | Speed, images, security headers |
| `11-internal-linking.md` | Menus, footer, A–Z country list, breadcrumbs |
| `12-ai-search-geo.md` + `llms.txt` | AI search (ChatGPT, Perplexity, AI Overviews) |
| `13-offpage-links-reputation.md` | Links and reviews |
| `14-qa-and-measurement.md` | Checks, a test script, tracking |
| `15-site-architecture-and-page-plan.md` | **The master page list:** which pages to remove, keep, improve and add, in three waves; briefs for the new country hubs, the pillar and the IDP checker |
| `robots.txt` | Replacement file |
| `functions-php-snippets.php` | All PHP code in one place |

4. **`data/`**: bulk-edit spreadsheets:

| File | What it covers |
|---|---|
| `country-pages-rewrite.csv` | 241 country pages: new title, meta, H1, tier, slug fixes, bugs |
| `blog-posts-rewrite.csv` | 44 posts: action, new title, meta, H1 |
| `site-page-plan.csv` | **Every page on the site in one sheet** (365 rows): wave, action (add, keep, revamp, merge, move, noindex, remove), final URL, keyword, title, meta, H1 |
| `redirects.csv` | Redirects, in a format the Redirection plugin can import |
| `keyword-to-url-map.csv` | Which page targets which keyword |
| `keyword-research.tsv` | Search volume and difficulty for India, the UK and 12 more countries |

## Site facts used throughout

- **Platform:** WordPress + WooCommerce + Elementor Pro, on a Storefront child theme ("IDPA").
- **Plugins:**
  - Yoast SEO
  - TranslatePress (16 languages)
  - SiteGround Speed Optimizer
  - woocommerce-multicurrency
  - GTM
  - Site Kit
  - Meta Pixel
  - Chaty
  - Trustpilot
- **Hosting:** SiteGround.
