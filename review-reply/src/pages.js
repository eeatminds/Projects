const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const page = (cfg, title, body) => `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} - ${esc(cfg.appName)}</title>
<link rel="stylesheet" href="/styles.css"><main class="text"><p><a href="/">${esc(cfg.appName)}</a></p><h1>${title}</h1>${body}</main></html>`;
const contact = (cfg) => (cfg.supportEmail ? `Write to ${esc(cfg.supportEmail)}.` : 'Contact us.');

export const privacyPage = (cfg) => page(cfg, 'Privacy policy', `
<p>${esc(cfg.appName)} is run by ${esc(cfg.company)}. It replies to Google reviews for business owners who ask us to.</p>
<h2>What we use</h2><ul>
<li>Your name and email address from Google, to sign you in.</li>
<li>Permission to manage your Google Business Profile. We use it only to list your businesses, read their reviews and post replies.</li>
<li>The answers you give us about your business.</li></ul>
<h2>What we do with it</h2><ul>
<li>An AI reads each review and writes a reply. The AI runs on our own server. If we switch on Claude, the review and your business answers are sent to Anthropic to write or check the reply.</li>
<li>Replies are posted only in the way you chose, after you agreed to it.</li>
<li>We do not sell your data, use it for advertising, or use Google data to train AI models.</li></ul>
<h2>How long we keep it</h2><p>Reviews and replies are deleted from our server within 31 days. Your saved Google sign-in is encrypted.</p>
<h2>Stopping</h2><p>Choose "Disconnect Google and delete my account" at any time. This removes our access to your Google account and deletes your data from our database immediately. You can also remove access at myaccount.google.com/permissions.</p>
<p>Our use of information received from Google APIs follows the Google API Services User Data Policy, including the Limited Use requirements.</p>
<h2>Questions</h2><p>${contact(cfg)}</p>`);

export const termsPage = (cfg) => page(cfg, 'Terms', `
<ul><li>You must own the business or be allowed to manage its Google Business Profile.</li>
<li>By turning auto reply on, you allow ${esc(cfg.company)} to post replies in your business's name in the way you chose. You can turn it off at any time.</li>
<li>Replies are written by AI. We check them, but an AI can make mistakes. You can edit or delete any reply on Google.</li>
<li>Replies must follow Google's content policies.</li>
<li>${esc(cfg.appName)} is not a Google product and is not endorsed by Google.</li></ul><p>${contact(cfg)}</p>`);
