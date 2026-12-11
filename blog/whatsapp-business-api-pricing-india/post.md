---
title: "WhatsApp Business API Pricing in India (2026): Per-Message Rates and Real Costs"
meta_title: "WhatsApp Business API Pricing India 2026: Rates & Costs"
meta_description: "WhatsApp API pricing in India: ₹0.8631 per marketing message, ₹0.115 for utility, OTP and service. What changed on 1 Oct 2026, free messages and real bills."
slug: /blog/whatsapp-business-api-pricing-india/
primary_keyword: whatsapp business api pricing india
secondary_keywords:
  - meta whatsapp business api pricing india
  - whatsapp business api pricing india 2026
  - whatsapp api cost per message india
  - is whatsapp business api free
author: Shreyas V Patil
date_published: 2026-12-11
date_modified: 2026-12-11
---

# WhatsApp Business API Pricing in India (2026): Per-Message Rates and Real Costs

**Short answer:** In India, Meta charges **₹0.8631 for each marketing message** and **₹0.115 for each utility, authentication (OTP) or service message** that reaches your customer. 18% GST is added on top. Each business phone number gets its first **1,000 service replies a month free**, and messages that fail to deliver cost nothing. Messages your customers send to you are always free.

Those are Meta's rates on its INR rate card, effective 1 October 2026. Meta has also said India's INR rates **will not change on 1 January 2027**, so these numbers hold into next year.

The rate card is the easy part, though. Most surprise bills come from three things: which category your message lands in, the October 2026 change to service replies, and your provider's fees. This guide covers each one, with worked examples you can copy for your own budget.

> **Last checked:** 11 December 2026, against Meta's pricing documentation (updated 2 December 2026). Meta can only change rates on 1 January, 1 April, 1 July or 1 October, and we review this page after each date.

## WhatsApp API rates in India at a glance

| Message category | What it's for | Meta's rate per delivered message (INR, before GST) | Cost per 1,000 messages with 18% GST |
|---|---|---|---|
| Marketing | Offers, launches, cart reminders, festival greetings, re-engagement | ₹0.8631 | ₹1,018.46 |
| Utility | Order confirmations, delivery updates, payment reminders, booking alerts | ₹0.115 | ₹135.70 |
| Authentication | One-time passwords (OTPs) for login or sign-up | ₹0.115 | ₹135.70 |
| Service | Free-form replies to a customer who messaged you | First 1,000 a month free per number, then ₹0.115 | ₹135.70 (after the free 1,000) |
| Authentication-international | OTPs to Indian numbers from businesses that qualify for this rate | ₹2.4971 | ₹2,946.58 |

A marketing message costs about **7.5 times** as much as a utility message. That one ratio decides most WhatsApp budgets in India: two businesses sending the same number of messages can get very different bills because of their mix of message types.

Always check the live numbers on [Meta's rate cards](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) before you approve a budget. Meta's card is the only source that settles a dispute with a provider.

## How WhatsApp API billing works

### You pay per delivered message

Since 1 July 2025, Meta has charged **per message**, not per 24-hour "conversation". If a guide still talks about "1,000 free conversations a month", it's describing a system that has been gone for over a year.

Three rules decide what you pay:

1. **Only delivered messages cost money.** If you send 10,000 offers and 9,200 arrive, you pay for 9,200.
2. **The rate depends on the customer's number, not your location.** A Bangalore business messaging a +971 number in Dubai pays the UAE rate. A Dubai business messaging a +91 number pays India's rate.
3. **Every message has exactly one category and one charge.** A message is never billed twice.

### The five message categories

Meta puts every message from your business into one category:

- Marketing is anything meant to sell or persuade. That includes offers, new arrivals, abandoned cart reminders, "renew now and save 10%" and even birthday wishes. If a template mixes a useful update with a promotion, Meta treats the whole message as marketing.
- Utility is an update about something the customer did or asked for, such as "Your order #4521 has shipped" or "Your appointment is at 4 pm tomorrow". It has to be specific to that customer and must not try to sell anything.
- Authentication covers OTPs for login, sign-up or account recovery, sent using Meta's authentication templates.
- Service is any reply that isn't a template, sent while a customer service window is open (more on that below). Replies typed by your staff and replies from a third-party chatbot both count as service messages.
- Meta Business Agent messages are replies written by Meta's own AI agent, added in July 2026. They're billed by AI usage instead of a flat rate. Meta charges US$2 per million tokens and says a typical message uses 20,000 to 25,000 tokens, which works out to about 4 or 5 US cents a message. That's far more than a ₹0.115 service reply, so check the numbers before you switch your support to it.

### The 24-hour customer service window

When a customer messages you, a 24-hour **customer service window** opens. Every new message from them resets the timer to 24 hours. While the window is open, you can reply with normal text, photos, PDFs and voice notes. Once it closes, the only way to reach that customer is an approved template, which is charged as marketing, utility or authentication.

You can only message people who have **opted in** to hear from you. That's Meta's rule, and it also protects you under India's data protection law.

## What changed on 1 October 2026

From November 2024 until 30 September 2026, service replies were free and unlimited. On 1 October 2026, Meta started charging for them again:

| Message | Until 30 Sep 2026 | From 1 Oct 2026 |
|---|---|---|
| Service replies (non-template) | Free, unlimited | First 1,000 a month free **per business phone number**, then ₹0.115 each |
| Utility templates sent inside an open service window | Free | ₹0.115 each |
| Marketing, authentication | Charged | Charged (India's rates unchanged) |

A few details catch people out:

- **The 1,000 free replies don't roll over.** If you use 300 in October, November still starts at 1,000.
- **The allowance is per phone number.** A business with three numbers gets 1,000 free replies on each.
- **No payment method means no replies.** Without a payment method on your Meta account, replies stop being delivered once your 1,000 free ones are used up. If your support replies suddenly stopped arriving in October, check this first.

**What this means for you:** if your team handles a lot of WhatsApp support, your bill went up in October even if you didn't send a single extra offer. A business sending 20,000 support replies a month now pays for 19,000 of them: ₹2,185 + GST a month that used to be free.

## The only fully free option left: ads that click to WhatsApp

There's still one way to message customers for free. If you already run Meta ads, it's the biggest saving available to you.

When someone taps a **Click-to-WhatsApp ad** on Facebook or Instagram and messages you from their phone:

1. A customer service window opens.
2. If you reply within that window, your reply is free and starts a **free entry point window**.
3. For **up to 7 days**, Meta doesn't charge for any marketing, utility, authentication or service message you send that person.

The only exception is Meta Business Agent replies, which are still charged.

Many older guides say this window lasts 72 hours. Meta's current documentation says up to 7 days. This matters a lot for businesses with long sales cycles, like real estate, education, interiors and healthcare. You can share the brochure, answer questions, send the site-visit reminder and confirm the booking without paying Meta anything.

Two catches: it only works when the customer messages from the **WhatsApp mobile app** (not WhatsApp Web or desktop), and only for chats that **start from the ad**.

## Your real bill: Meta's rate + provider fees + GST

Most businesses don't connect to Meta directly. They use a **Business Solution Provider (BSP)**, a company that gives you the dashboard, shared inbox, chatbot and campaign tools. Your final bill has three parts.

**1. Meta's per-message rate.** This is the table above, and it's the same whichever provider you choose. No provider can get you a lower Meta rate.

**2. Your provider's fees.** Providers usually charge in one or more of these ways:

- A monthly or yearly **platform subscription**
- A **markup** added to each message, on top of Meta's rate
- **Setup fees**, or charges for extra users, numbers or chatbot flows

When you compare quotes, ask every provider this question: *"What will I pay per marketing message and per utility message, all-in, before GST?"* If their number is higher than ₹0.8631 or ₹0.115, the difference is their markup.

**3. GST.** 18% GST applies to WhatsApp API charges in India. Since 1 January 2026, Meta bills eligible Indian businesses in INR through its Indian entity. If you're registered for GST, you can usually claim this as input tax credit, so ask your accountant.

> **INR billing deadline: 31 December 2026.** If you're an Indian business connected directly to Meta (or a provider), every WhatsApp account in your Meta business portfolio has to move to INR billing by 31 December 2026. From 1 January 2027, Meta will **stop delivering messages** from non-INR accounts of eligible businesses. If you use a provider, ask them today whether your account has been moved.

## How to estimate your monthly WhatsApp bill

Use this formula:

**Monthly Meta cost = (marketing messages × ₹0.8631) + (utility + authentication messages × ₹0.115) + (service replies above 1,000 × ₹0.115)**

Then add 18% GST and your provider's fees. Here are three examples.

### Example 1: A local clinic or shop

- 2,000 festival and offer messages (marketing)
- 1,500 appointment or order reminders (utility)
- 2,500 replies to customer questions (service): 1,000 free, 1,500 charged

| Item | Calculation | Cost |
|---|---|---|
| Marketing | 2,000 × ₹0.8631 | ₹1,726.20 |
| Utility | 1,500 × ₹0.115 | ₹172.50 |
| Service | 1,500 × ₹0.115 | ₹172.50 |
| **Meta subtotal** | | **₹2,071.20** |
| GST (18%) | | ₹372.82 |
| **Total paid to Meta** | | **₹2,444.02** |

Marketing is only 33% of the messages here, but it's 83% of the cost.

### Example 2: A D2C brand selling online

- 20,000 marketing messages (launches, cart reminders, sale alerts)
- 15,000 order and shipping updates (utility)
- 6,000 login OTPs (authentication)
- 8,000 support replies (service): 1,000 free, 7,000 charged

| Item | Calculation | Cost |
|---|---|---|
| Marketing | 20,000 × ₹0.8631 | ₹17,262.00 |
| Utility | 15,000 × ₹0.115 | ₹1,725.00 |
| Authentication | 6,000 × ₹0.115 | ₹690.00 |
| Service | 7,000 × ₹0.115 | ₹805.00 |
| **Meta subtotal** | | **₹20,482.00** |
| GST (18%) | | ₹3,686.76 |
| **Total paid to Meta** | | **₹24,168.76** |

### Example 3: A real estate developer, form leads vs Click-to-WhatsApp leads

Say a project gets 3,000 leads a month and each lead gets six messages: a welcome with the brochure, two utility reminders (site visit and booking) and three replies to questions.

**If the leads come from a website or Facebook lead form**, you have to start the chat with a template, and the welcome counts as marketing:

| Item | Calculation | Cost |
|---|---|---|
| Welcome + brochure (marketing) | 3,000 × ₹0.8631 | ₹2,589.30 |
| Visit and booking reminders (utility) | 6,000 × ₹0.115 | ₹690.00 |
| Replies (service): 9,000, of which 1,000 free | 8,000 × ₹0.115 | ₹920.00 |
| **Meta subtotal** | | **₹4,199.30** (₹4,955.17 with GST) |

**If the same 3,000 leads come from Click-to-WhatsApp ads** and you reply within 24 hours, all six messages fall inside the free entry point window. **Meta's charge: ₹0.**

You still pay for the ads, of course. But if you're deciding between a lead form and a Click-to-WhatsApp ad, the WhatsApp ad wipes out most of the follow-up cost.

## Volume discounts: who actually gets them

Meta gives **volume tiers** on utility and authentication messages only. Marketing and service messages never get volume discounts. The tiers are marginal, like income tax slabs: only the messages above each threshold get the lower rate, and the count resets every month.

For India, the first utility discount only starts at about **25 million messages a month** (according to providers that track Meta's tier card). Messages sent inside a free entry point window don't count toward the tiers. Most small and mid-size businesses will never reach a tier, so don't let a provider sell you on "volume pricing" unless you're a bank, a large e-commerce brand or a big platform.

## 6 common problems that raise your bill (and how to fix them)

**1. Your utility template gets reclassified as marketing.** Meta reviews templates and can move them to marketing if they include anything promotional, such as "Your order has shipped! Use code SAVE10 on your next order." That one line costs you 7.5 times more on every send. *Fix:* keep updates and offers in separate templates.

**2. Your support bill went up after October.** *Fix:* answer common questions (timings, prices, location, order status) with one clear reply and a quick-reply menu instead of five back-and-forth messages. Fewer replies per chat means fewer charged messages after the first 1,000.

**3. Marketing messages don't get delivered (error 131049).** Meta limits how many marketing messages each person receives from businesses, to protect the user experience. You aren't charged for messages it holds back. *Fix:* send to smaller, engaged segments instead of your whole list, and test sending at different times.

**4. Your sending limit is too low at launch.** New WhatsApp API accounts can only message a limited number of new customers in 24 hours. The limit goes up as you verify your business and keep quality high. *Fix:* complete Meta Business verification early and don't blast cold lists. A wave of blocks and reports can lower your quality rating.

**5. OTPs cost much more than you planned.** If your business qualifies for the authentication-international rate, OTPs to Indian numbers cost ₹2.4971 instead of ₹0.115. *Fix:* check your eligibility in Meta's documentation before you launch OTP login on WhatsApp.

**6. You pay for messages to people who never reply.** *Fix:* clean your list every month. Remove numbers that aren't on WhatsApp and people who haven't opened anything in 90 days.

## 7 ways to lower your WhatsApp API costs

1. **Get leads through Click-to-WhatsApp ads** so follow-ups fall in the free entry point window, which lasts up to 7 days.
2. **Reply fast.** The customer service window only lasts 24 hours. Reply while it's open and you can use cheap service messages instead of templates.
3. **Keep utility templates clean.** No offers, coupons or "shop now" buttons in order and booking updates.
4. **Send fewer, better marketing messages** to segments based on what people actually bought or asked about.
5. **Use your 1,000 free service replies** on every number, and spread support across numbers if that suits how your team works.
6. **Compare all-in prices** from providers. A cheap subscription can hide a big per-message markup.
7. **Track cost per lead and cost per sale** as well as cost per message. A ₹0.86 message that leads to a sale is cheap.

## Is the WhatsApp Business API worth the cost?

For most Indian businesses that sell through conversations, yes. A ₹0.115 utility message can carry photos, PDFs, buttons and two-way replies, which a plain SMS can't. For marketing messages, judge the ₹0.86 by how many of them turn into replies, visits and sales.

The free **WhatsApp Business app** still makes sense if you're a single shop sending a few messages by hand. Once a team shares one number, or leads arrive from ads and forms every day, the API usually earns its cost back in leads that would otherwise go cold. That's our view, anyway.

## Want WhatsApp set up without the billing surprises?

Rankyaan is a [WhatsApp marketing agency](https://rankyaan.com/whatsapp-marketing-agency/) based in Bangalore. We set up the official WhatsApp Business API for you, write and get approval for your templates (in the right category, so you're not overcharged), connect your ad and form leads, and run your campaigns. It all runs on **WA Reach**, our own WhatsApp CRM, from **₹999 a month + GST** (or ₹9,999 a year), with a shared inbox, automatic follow-ups and a dashboard that shows which leads turned into sales.

Not sure what your bill will look like? [Book a free WA Reach demo](https://rankyaan.com/whatsapp-marketing-agency/) and we'll estimate your monthly WhatsApp cost from your real lead numbers.

If you also want more leads coming in, see our [Google Ads management](https://rankyaan.com/google-ads-agency/) and [social media marketing](https://rankyaan.com/social-media-marketing-agency-bangalore/) services.

## Frequently asked questions

### Is the WhatsApp Business API free in India?
No. Access to the API itself is free, and messages customers send you are free. Meta charges for each message your business delivers: ₹0.8631 for marketing and ₹0.115 for utility, authentication and service messages, plus 18% GST. The first 1,000 service replies each month are free on every business number, and all messages in a Click-to-WhatsApp free entry point window are free.

### How much does one WhatsApp marketing message cost in India?
₹0.8631 before GST, or about ₹1.02 with 18% GST, at Meta's INR rate card effective 1 October 2026. Your provider may add a markup on top.

### Are WhatsApp service messages free?
Only the first 1,000 each month on each business phone number. Since 1 October 2026, every service reply after that costs ₹0.115 in India. Unused free replies don't roll over.

### Do I pay for WhatsApp messages that fail to deliver?
No. Meta only charges for messages that are delivered.

### Does GST apply to WhatsApp API charges in India?
Yes, 18% GST applies. Meta bills eligible Indian businesses in INR, and GST-registered businesses can usually claim input tax credit.

### Will WhatsApp API prices in India change in 2027?
Meta has said there's no change to India's rates on its INR rate card on 1 January 2027. Rates on the USD card for messages to India will go down on that date. Meta can only change rates on the first day of a quarter.

### What is the deadline to switch to INR billing?
31 December 2026. Eligible Indian businesses have to move all WhatsApp accounts in their Meta business portfolio to INR. From 1 January 2027, Meta stops delivering messages from their non-INR accounts.

### What's the difference between the WhatsApp Business app and the API?
The app is free and runs on one phone, with manual messaging. The API is paid per message but supports a shared team inbox, automation, chatbots, CRM connections and broadcasts to opted-in customers through approved templates.

## Sources

- Meta for Developers: [Pricing on the WhatsApp Business Platform](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) (updated 2 December 2026). Covers per-message pricing, categories, the free tier, the free entry point window, volume tiers, the pricing calendar, INR billing localisation and January 2027 changes.
- Meta's INR rate card and volume tiers, effective 1 October 2026 (linked from the page above).

*Written by Shreyas V Patil, Founder & CEO of Rankyaan, who has run digital marketing campaigns since 2015.*
