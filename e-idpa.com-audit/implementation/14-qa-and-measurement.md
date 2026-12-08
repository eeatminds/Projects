# 14: Quality checks and measurement

## A. Checks before marking any page "done"

Open the page → right-click → **View page source** and check each item:

| # | Check | How |
|---|---|---|
| 1 | One `<title>` with the new SEO title | Search for `<title>` |
| 2 | One `<meta name="description">` with the new text | Search for `name="description"` |
| 3 | `<meta name="robots" content="index, follow…">` (or `noindex` where planned) | Search for `name="robots"` |
| 4 | `<link rel="canonical" href="https://e-idpa.com/{own-url}/">` pointing to itself | Search for `canonical` |
| 5 | Exactly **one** `<h1` | Search for `<h1`: there must be 1 result |
| 6 | No "UN-approved", "Approved by the UN", "backed by the United Nations", "IDA since", "Lowest price" | Search for each phrase |
| 7 | Schema is valid | https://search.google.com/test/rich-results |
| 8 | Hero image is not lazy and has `fetchpriority="high"` | Search the hero file name |
| 9 | Only one `name="viewport"` and no `maximum-scale` | Search for `viewport` |
| 10 | Mobile layout looks correct | Chrome DevTools → device toolbar |

**Sitewide check script.** It prints the title, H1 count, robots and canonical for each URL, and flags banned phrases. Run it from any computer with curl and Python 3:

```bash
cat > idpa_check.py <<'PY'
import re, sys, urllib.request
BANNED = ['UN-approved', 'Approved by the UN', 'backed by the United Nations', 'United Nations-regulated',
          'IDA since', 'Lowest price guarantee', "World’s #1", "World's #1", 'Trusted by police']
for url in [l.strip() for l in open(sys.argv[1]) if l.strip()]:
    req = urllib.request.Request(url, headers={'User-Agent': 'curl/8.5.0'})
    try:
        html = urllib.request.urlopen(req, timeout=30).read().decode('utf-8', 'ignore')
    except Exception as e:
        print(url, 'ERROR', e); continue
    title = re.search(r'<title>(.*?)</title>', html, re.S)
    h1 = len(re.findall(r'<h1[\s>]', html, re.I))
    robots = re.search(r'name="robots" content="([^"]*)"', html)
    canon = re.search(r'rel="canonical" href="([^"]*)"', html)
    bad = [b for b in BANNED if b.lower() in html.lower()]
    print(f"{url}\n  title={title.group(1).strip() if title else None!r} ({len(title.group(1).strip()) if title else 0} chars)"
          f"\n  h1_count={h1} robots={robots.group(1) if robots else None} canonical={canon.group(1) if canon else None}"
          f"\n  BANNED PHRASES: {bad or 'none'}")
PY
```

```bash
python3 idpa_check.py urls.txt
```

`urls.txt` is one URL per line. Start with the URLs in `data/country-pages-rewrite.csv` (new_url column) and `data/blog-posts-rewrite.csv`.

## B. After launch: Google Search Console routine

**Week 1 after each batch**

1. Sitemaps: the sitemap index shows "Success" and the discovered URL count is close to the real page count.
2. URL Inspection → Request indexing for the priority list (02, section F).
3. Pages report: watch "Crawled – currently not indexed" and "Discovered – currently not indexed" fall for the India and UK pages.

**Every month**

| Report | What to look at |
|---|---|
| Performance → filter **Country = India** | Queries containing "international driving license", "idp", the city names, "dubai", "renewal", "fees" |
| Performance → filter **Country = United Kingdom** | Queries containing "international driving permit", "idp uk", "paypoint", "post office", "japan", "1949" |
| Performance → Pages | Clicks and position for both hubs, /pricing/, /japan-permit/, /united-kingdom-permit/ |
| Experience → Core Web Vitals | Mobile URLs in "Good" |
| Links | New referring domains |
| Manual actions / Security issues | Must say "No issues detected" |

## C. Keywords to track (in any rank tracker: Semrush, Ahrefs, SE Ranking or Ubersuggest)

**India (location: India, language: English)**

- international driving license india
- international driving permit india
- how to get international driving license in india
- international driving license online
- international driving license apply online
- international driving license price
- international driving license fees
- international driving license validity
- international driving license renewal
- parivahan international driving license
- indian driving license valid in which countries
- international driving license delhi
- international driving license mumbai
- international driving license bangalore
- international driving license hyderabad
- international driving license chennai
- international driving license kerala
- international driving license pune
- international driving license dubai
- can i drive in uk with indian license
- idp online

**UK (location: United Kingdom)**

- international driving permit uk
- idp uk
- international driving permit
- international driving license
- international driving licence
- international drivers licence uk
- international driving permit paypoint
- international driving permit post office
- international driving permit near me
- international driving permit cost
- international driving permit 1949
- do i need an international driving permit
- international driving permit japan
- international driving permit thailand
- international driving permit usa
- international driving permit australia
- international driving permit dubai
- can i drive in japan with a uk licence
- international driving permit online

**Brand (both markets)**

- e-idpa
- idpa
- is e-idpa legit

## D. Realistic expectations

| Group | Expectation |
|---|---|
| Fast wins (a few weeks after the fixes go live) | Better click-through from the new titles and metas, indexing of the India and UK pages, recovery of the old 404 URLs, faster pages |
| Medium term | Ranking movement for the India city keywords, "international driving license india", "international driving permit uk" and the destination keywords (Japan, Thailand, Dubai, Saint Vincent) |
| Long term | The head terms "international driving permit" and "international driving license". Government sites (gov.uk, parivahan.gov.in) and long-established brands hold these; they need links and brand reputation (section 13) |
