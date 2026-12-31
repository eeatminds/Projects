# Review Reply

Your own platform that replies to Google reviews for many clients. No Pabbly or other middleman.

**What a client does:** sign in with Google, tick their business, answer a few easy questions, turn it on.

**What you do:** open `/admin` to see clients, set how long each plan runs, pause a client, and choose the AI.

## Try it on your computer

You need [Node.js 22.13 or newer](https://nodejs.org) and, for real AI replies, [Ollama](https://ollama.com).

1. Copy `.env.example` to `.env`. Fill in `ADMIN_PASSWORD` and `APP_SECRET`.
2. Run `ollama pull gemma4:12b`
3. Run `npm install`, then `npm start`
4. Open http://localhost:3100 and press **Try the demo**. You can play the customer and leave reviews.

The demo uses sample businesses. Nothing goes to Google.

## Put it on your server

Use Ubuntu with 16 GB memory. Point your domain to it, copy `deploy/install-vps.sh` to the server, and run as root:

    DOMAIN=reviews.example.com bash install-vps.sh

It installs the app, the free AI and https, and prints your admin password.
Then put `COMPANY_NAME` and `SUPPORT_EMAIL` in `/opt/review-reply/.env` and run `systemctl restart review-reply`.

## Connect Google

Only you do this, once. Clients never need it.

1. **Google Cloud project:** create one at https://console.cloud.google.com
2. **Ask for access:** send the [Business Profile API form](https://support.google.com/business/contact/api_default) and choose "Application for Basic API Access". You need a verified Business Profile that has been active for 60 days or more, and a website for that business.
3. **After approval, enable:** Google My Business API, My Business Account Management API, and My Business Business Information API.
4. **Sign-in screen:** in the Google Auth Platform, add your app name, domain, `https://YOUR-DOMAIN/privacy` and `https://YOUR-DOMAIN/terms`. Add the scope `https://www.googleapis.com/auth/business.manage`. Submit it for verification before you take on many clients.
5. **Keys:** create an OAuth client of type "Web application" with the redirect address `https://YOUR-DOMAIN/auth/google/callback`. Put the two keys in `.env` and restart.

The demo switches off by itself once the keys are in. Set `DEMO_MODE=true` to keep it.

## How a review is handled

1. Every 5 minutes the app looks for new reviews.
2. The AI writes a reply from the client's answers.
3. Fixed rules check it: no links, no wrong phone number, no refund or discount promises, right language, no repeated sentences.
4. The AI checks it again for invented facts, tone and misunderstandings.
5. If it fails, it is written again, up to 2 times. If it still fails, the client is asked.
6. If it passes, the client's choice decides:

| Choice | 4-5 stars | 1-3 stars |
|---|---|---|
| Smart | posted | asks the client |
| Ask me every time | asks the client | asks the client |
| Fully automatic | posted | posted |

Always asks the client: reviews from before they turned it on, reviews the customer changed, and replies Google rejected.
It never overwrites a reply the client wrote on Google.

## Good to know

- **AI choice:** `/admin` offers the free AI, "free AI writes, Claude checks", or Claude for both.
- **Speed:** on a 4-core server without a graphics card, the free AI takes about 1 minute per reply, longer after a rewrite. Reviews are handled one by one.
- **Google's rules built in:** the client's permission is recorded, review data is deleted after 30 days, and clients can disconnect at any time.
- **Payments:** not automatic yet. When a client pays you, set their "Plan until" date in `/admin`. When it ends, replies stop.
- **Email alerts:** fill in `SMTP_URL` and clients get an email when a reply waits for them.
- **Backup:** save the `data` folder and `.env` together. One does not work without the other.
- **Legal pages:** `/privacy` and `/terms` are simple starting texts. Have them checked before you sell.

Run the tests with `npm test`.
