# 12: AI search visibility (Google AI Overviews, ChatGPT, Perplexity, Gemini, Claude)

**Priority: MEDIUM**

Questions such as "Do I need an IDP for Japan?" or "How to get an international driving license in India" are now often answered by AI. To be the source those answers cite, the site needs three things:

1. Clear answer paragraphs.
2. Facts with official sources.
3. A consistent, honest description of what IDPA is.

AI systems repeat what they read. On the current site they would read "UN-approved" on one page and "not government-issued" on another, which is one more reason to finish 01 first.

## 1. llms.txt

**Current state:** Yoast generates `/llms.txt` automatically. It contains URLs with double slashes (`https://e-idpa.com//…`) and lists checkout and "3d" pages.

**Fix**

1. **Yoast SEO → Settings → Site features → APIs/AI → llms.txt:** switch to **manual page selection**, or turn Yoast's llms.txt **off**.
2. Upload the hand-written file `implementation/llms.txt` to `public_html/llms.txt` using SiteGround File Manager.
3. Check that `https://e-idpa.com/llms.txt` shows it, with no `//` in any URL.

Update the file whenever a hub page is added:

- Add each new source hub from file 15 (UAE, Malaysia, Pakistan, Singapore, Philippines, Canada, Australia, then the Wave 3 hubs) to "Getting an official International Driving Permit", but only once it is live.
- When `/how-to-get-an-idp/` goes live, replace the "How to get an International Driving Permit" link with it.
- When `/idp-checker/` goes live, replace the "Do I need an International Driving Permit?" link with it.
- Never list a page that is not live, redirects or is set to noindex.

## 2. Make AI crawlers welcome

`robots.txt` (see `implementation/robots.txt`) does not block:

- GPTBot
- OAI-SearchBot
- ChatGPT-User
- PerplexityBot
- ClaudeBot
- Google-Extended

**Check the firewall too:**

- **SiteGround Site Tools → Security → Blocked Traffic:** check that these bots are not blocked by the SiteGround firewall.
- **Bot-protection setting:** the audit crawler received **403** with a Chrome-like browser user agent and a Python user agent. Make sure SiteGround's anti-bot setting does not block real crawlers. Test with:

  ```bash
  curl -sI -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" https://e-idpa.com/ | head -1
  ```

  **Expected:** `HTTP/2 200`.

## 3. Write so AI can quote you ("citable passages")

On every hub, country page and post:

- **Answer first.** A 40–60 word paragraph directly under the H1 that answers the main question on its own, with no "as mentioned above".
- **One fact per sentence, with numbers and names.** For example: "In the UK, the IDP costs £5.50 at PayPoint." "In India, the RTO fee is about ₹1,000."
- **Question-shaped H2s and H3s** that match how people ask: "Can I drive in Japan with a UK licence?"
- **Tables for comparisons:** IDP types, fees, country requirements. Build them as HTML tables, never images.
- **Sources at the end**, linking to gov.uk, parivahan.gov.in, embassies and UNECE.
- **Consistent entity description** in the About page, the Organisation schema, llms.txt and the footer:

  > "IDPA is a private company that translates driving licences into 12 languages; it is not a government agency."

## 4. Brand signals AI systems use

AI answers favour brands that are mentioned on other trusted sites. See `13-offpage-links-reputation.md` for:

- Trustpilot
- YouTube explainers
- Reddit and Quora answers (honest, helpful, disclosed)
- Indian and UK travel publications
- A LinkedIn company page

## 5. Bing matters for ChatGPT search

ChatGPT search uses Bing's index.

- Verify the site in **Bing Webmaster Tools** (import from GSC).
- Submit the sitemap.
- Turn on **IndexNow** (see 02, section F).

## 6. Track it

Each month, ask ChatGPT, Perplexity, Gemini and Google (AI Overview) these 10 questions. Record whether e-idpa.com is cited.

1. international driving license india how to apply
2. international driving permit uk where to get
3. can i drive in japan with uk licence
4. can i drive in uk with indian licence
5. do i need an idp for thailand
6. international driving license fees india
7. is e-idpa legit
8. international driving permit online legit
9. how long is an international driving permit valid
10. international driving license dubai for indians
