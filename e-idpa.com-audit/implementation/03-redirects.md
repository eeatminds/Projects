# 03: Redirects (301)

**Priority: HIGH**

## The full list

The complete list is in `../data/redirects.csv`. It contains 53 rules:

| Rules | What they redirect |
|---|---|
| 4 | Old URLs that now 404 but still appear in Google |
| 8 | New hubs and duplicate tag archives |
| 5 | Merges that stop pages competing with each other |
| 2 | URLs with the year in the slug |
| 6 | Duplicates and junk pages |
| 13 | Country slug fixes |
| 8 | Removed uninhabited territories |
| 7 | Moves into the new country hubs, the pillar and the IDP checker (file 15). Switched on later, one at a time |

The same rules are ready to paste in `htaccess-redirects.txt`.

## Choose ONE method

| Method | How |
|---|---|
| **A. .htaccess (fastest, no plugin)** | SiteGround Site Tools → Site → File Manager → `public_html/.htaccess`. Paste the contents of `htaccess-redirects.txt` **above** the line `# BEGIN WordPress`. Add the language rule from `02-…md` section A as well, if you chose Option A. |
| **B. Redirection plugin (easier to manage)** | Install "Redirection" (by John Godley) → Tools → Redirection → Import/Export → import `data/redirects.csv`. **Before importing, delete the 9 rows whose reason contains "Do this"** (they are listed in step 4 below) and add each one by hand when its condition is met. |

Do not use both methods, or you will create double redirects.

## Order of work

1. **Content first.** Before you redirect a "MERGE" URL, copy its useful sections into the target page (see `08-blog-posts.md`).
2. **New hub pages next.** Publish `/international-driving-license-india/` and `/international-driving-permit-uk/` before you switch on the redirects that point to them.
3. **Country slug changes.**
   - Edit the page → change the URL slug (for example `viet-nam-permit` → `vietnam-permit`) → Update.
   - Then add the 301.
   - Then update the internal links: Tools → Better Search Replace → search `/viet-nam-permit/` → replace `/vietnam-permit/` → tables `wp_posts` and `wp_postmeta` → run a **dry run** first.
   - Then Elementor → Tools → **Regenerate CSS & Data**.
4. **Nine rules start commented out** (a `#` at the start of the line). Enable each one only when its condition is met:
   - `/sitemap/` → `/countries/`: only once /countries/ has the crawlable A–Z country list (see `11-internal-linking.md`).
   - `/author/barry-growthtrip-com/` → `/about-us/`: only after the author slug has been changed.
   - Seven moves into the new hubs and tools from `15-site-architecture-and-page-plan.md` (section 4.1). Switch on each one on the day its new page goes live, after copying the useful text across:

     | Old URL | New URL | Wave |
     |---|---|---|
     | `/blog/how-to-get-an-idp-in-canada/` | `/international-driving-permit-canada/` | 2 |
     | `/blog/international-driving-license-singapore/` | `/international-driving-permit-singapore/` | 2 |
     | `/blog/how-to-get-an-idp-in-the-philippines/` | `/international-driving-permit-philippines/` | 2 |
     | `/travel-guides/how-to-apply-for-an-international-driving-permit-complete-guide/` | `/how-to-get-an-idp/` | 2 |
     | `/travel-guides/international-driving-permit-complete-guide-for-driving-abroad/` | `/idp-checker/` | 2 |
     | `/blog/how-to-get-idp-in-usa/` | `/international-driving-permit-usa/` | 3 |
     | `/blog/idp-in-south-africa/` | `/international-driving-permit-south-africa/` | 3 |

## Rules for any future change

- Never chain redirects (A → B → C). Always point straight to the final URL.
- Never redirect a page to the homepage just because it is deleted. Redirect it to the closest matching page, or let it return 404/410 if nothing matches.
- After any URL change, update the internal links to the new URL. Do not rely on the redirect.

## Check after going live

Run these and confirm each line shows `301` and the right `location`:

```bash
for u in /idp-renewal-in-india/ /what-is-idp-license/ /apply-international-driving-license-online/ /shop/ /eswatini-permit-2/ /viet-nam-permit/ /tag/international-driver-permit-uk/ "/?page_id=10"; do echo "== $u"; curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" "https://e-idpa.com$u"; done
```

**If you chose Option A, also check a language URL:**

```bash
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" https://e-idpa.com/fr/pricing/
```

**Expected:** `301 https://e-idpa.com/pricing/`.

**Also confirm HTTP → HTTPS.** The proxy used for this audit could not test it:

```bash
curl -sI http://e-idpa.com/ | head -3
```

**Expected:** `301` to `https://e-idpa.com/`. If you do not get that, go to SiteGround Site Tools → Security → SSL Manager → **HTTPS Enforce: On**.
