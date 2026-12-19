---
name: app-audit-appstore
description: Growth audit of an iOS App Store or Google Play app, focused on distribution (ASO: impressions, product page views, downloads, rankings, ratings), conversion, retention and monetization, examined through store presence, onboarding, UX and usability. Walks the real first session and returning-user journeys, reads store, product and subscription analytics, and returns a ranked backlog of concrete product changes and experiments with evidence and success metrics. Use for growth, ASO, store listing, keyword, ratings, activation, onboarding, paywall, pricing, trial, churn or store-page conversion audits of a mobile app. Not a compliance review; policy and release issues are only noted in one line when they block growth.
---

# app-audit-appstore

Find where the app fails to be found, where users fail to reach value, come back or pay, and say exactly what to change.

## Scope

Four outcomes, weighted equally until the data shows where the biggest loss is:

1. **Distribution (ASO)**: how many people see the app and download it. That covers impressions by source (search, browse, referrals, web), keyword coverage and ranking, category, ratings volume and average, localization by market, featuring, and the store tools that add reach (custom product pages, in-app events, Play promotional content, store listing experiments). Raw volume counts here: an app with a perfect funnel and 50 impressions a day still has a distribution problem.
2. **Conversion**: store page → install → activation (first real value) → first paywall → trial or purchase.
3. **Retention**: first return, habit at the app's natural interval, re-engagement, churn.
4. **Monetization**: what is free and what is paid, paywall placement and timing, plans, prices and trials, purchase and restore reliability, renewal, cancellation and win-back.

Store presence (title, subtitle, keywords, icon, screenshots, preview video, description, ratings) is the lens for distribution. Onboarding, UX and usability are the lens for the other three. Most findings should name a screen, step or interaction where a real user struggles, hesitates or gives up.

**Out of scope:** compliance work such as privacy forms, policy declarations, SDK and target levels, version codes and release configuration. If you notice something that would block a release or get the app removed, add one line with the evidence under "Noticed outside scope" and move on. Never lead the report with it, and do not spend passes on it.

## 1. Profile the app (briefly)

- The job users hire the app for, its "aha" moment (first real value) and its natural return interval (daily logger, weekly planner, occasional tool).
- The business model: free-tier limits, paywall triggers, plans, prices, trials and bundles.
- What the store page promises in its first screenshots, title, subtitle and first lines. This sets what the first session must deliver.
- Store position: category, main markets and localized listings, rating count and average per market, the search terms it should win, and three to five direct competitors and how their listings differ.
- The data on hand: product analytics, store analytics, subscription backend, reviews, support mail, crash tool. Note the gaps.

Use a low-cost sub-agent for read-only discovery when available. Ask only for what would change the plan, such as the target market or a sign-in to a console you cannot reach.

## 2. Plan the passes

Start with the platform that has more users or revenue at stake. Break ties with better data. When impressions are so low that funnel numbers are mostly noise, start with distribution. One pass covers one journey end to end on one platform, for example:

- Discovery: search and browse → impression → product page → download, per main market.
- New user: store page → onboarding → first value → first paywall.
- Returning user: days 1–7, what brings them back and what they do.
- Paying user: purchase → access → renewal → cancel or win-back.
- Free user hitting a limit.

State the journeys, the reason for the order and what comes next. Check each platform on its own even with shared code, because permission prompts, paywalls, billing and notifications differ. With sub-agents, split by evidence type (walkthrough, code, numbers) and spot-check their citations before using them.

## 3. Gather evidence

Every finding needs at least one kind of evidence below. The strongest have two.

- **Walkthrough.** Use the app as a new user whenever a running build, simulator, emulator or a recent screen recording is available. Never start a build or take over a shared device without the user's OK. For each screen, record what the user is asked to do, how many taps and fields it takes, the time spent, permission prompts, confusing choices, dead ends, and empty, loading and error states. Repeat as a user who skips everything, refuses permissions, comes back the next day, hits the free limit, or tries to cancel. Spot-check large text, a slow network and a second language if the app ships one.
- **Code.** Trace the routes behind each step: onboarding order and skip paths, when and how often paywalls appear, offer loading and its fallback, purchase, restore and pending handling, entitlement refresh after purchase, the manage-subscription entry, and reminders, widgets and deep links that bring users back. Cite file:line.
- **Numbers.** Build the funnel with exact definitions (numerator, denominator, cohort, window, source). Store side: impressions → product page views → installs, by source and country. Product side: install → each onboarding step → first value → D1/D7/D30 return → paywall view → purchase start → paid. From the subscription backend: trial → paid after a full trial window, churn, refunds and billing retry. Find the biggest drop that is large enough to matter. With small samples give counts, not percentages, and call them directional. Never invent benchmarks or uplift.
- **Store presence and ASO.** Read the live listing in each main market and compare it with competitors. Check which keywords the title, subtitle, keyword field or description actually cover, and where the app ranks for its core terms. Use the console or an ASO tool when available and say which; never guess ranks. Check whether the first two or three screenshots sell the "aha" moment and are readable at thumbnail size, and whether the main markets are localized or fall back to English. Check rating count, average and recency per market, plus when and to whom the app asks for a rating (cite file:line). Note use of custom product pages, in-app events, promotional content and listing experiments. From analytics, split impressions and downloads by source and country over time, and tie spikes and cliffs to releases, listing changes, featuring or ranking changes. Do not claim causes without evidence.
- **Voice of the user.** Store ratings and reviews, support mail, surveys and cancellation reasons.

If a metric is missing, turn the finding into a "measure first" item that names the event or report to add.

## 4. Check current platform levers

Look up current Apple and Google guidance only for the growth levers that bear on your findings. Examples: metadata fields, character limits and what search indexes; screenshot and preview rules; localization; ratings prompt APIs and their limits; featuring nominations; onboarding and permission patterns; subscription offers (introductory, promotional, win-back, offer codes); paywall and price display rules that affect conversion; product page optimization, custom product pages and Play store listing experiments; in-app events and Play promotional content; widgets, notifications and Live Activities for re-engagement. Recommend at most three platform features per platform, each tied to a finding, with eligibility checked.

Open each page before citing it, prefer official sources, and note publication and effective dates. Never cite from memory. Use these as starting points and follow links to the current page:

| | Apple | Google |
|---|---|---|
| What's new | [Developer News](https://developer.apple.com/news/), [What's new on the App Store](https://developer.apple.com/app-store/whats-new/) | [Android Developers Blog](https://developer.android.com/blog), [What's new in Play](https://google.play/business/whats-new/) |
| Onboarding and UX | [HIG: Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding), [HIG](https://developer.apple.com/design/human-interface-guidelines/) | [Design](https://developer.android.com/design), [App quality](https://developer.android.com/quality) |
| Subscriptions and offers | [Subscriptions](https://developer.apple.com/app-store/subscriptions/) | [Play Billing subscriptions](https://developer.android.com/google/play/billing/subscriptions) |
| ASO and discovery | [Product page](https://developer.apple.com/app-store/product-page/), [Ratings and reviews](https://developer.apple.com/app-store/ratings-and-reviews/), [Custom product pages](https://developer.apple.com/app-store/custom-product-pages/), [In-app events](https://developer.apple.com/app-store/in-app-events/), [Getting featured](https://developer.apple.com/app-store/getting-featured/) | [Get discovered on Play search](https://support.google.com/googleplay/android-developer/answer/4448378), [Store listing experiments](https://support.google.com/googleplay/android-developer/answer/6227309), [In-app review](https://developer.android.com/guide/playcore/in-app-review) |
| Store page growth | [Product page optimization](https://developer.apple.com/app-store/product-page-optimization/), [App Store](https://developer.apple.com/app-store/) | [Distribution](https://developer.android.com/distribute), [Play Console Help](https://support.google.com/googleplay/android-developer/) |
| Analytics | [App Store Connect Help](https://developer.apple.com/help/app-store-connect/) | [Play Console Help](https://support.google.com/googleplay/android-developer/) |

## 5. Report

Write for an owner who is not an engineer. Use short sentences and the screen names users see. Explain any jargon.

1. **Top three changes.** Lead with the three changes most likely to move downloads, retention or revenue, and why, in a few lines.
2. **Ranked backlog**, grouped under Distribution (ASO), Conversion, Retention and Monetization. Rank by expected impact on the target metric × confidence ÷ effort. For each item give:
   - **Problem**, as the user experiences it, with the screen or step.
   - **Evidence**: a walkthrough note, file:line, a metric with its definition, or a review quote.
   - **Change**: a concrete flow, design or copy change. "Consider improving X" is not a change.
   - **Measure**: the metric and its baseline, and how to test (A/B test, before/after, store experiment), with the volume needed. When volume is too low, say "ship it and watch the counts and reviews".
   - **Effort** (S/M/L) and the platforms affected.
3. **Measure first**: the gaps that block a decision, each with the event or report to add.
4. **Noticed outside scope**: one line each, if any.
5. **Coverage**: one or two lines on which journeys and platforms were walked, which were only read in code or data, and what remains.

Give the report in chat. Write a file in the repo only if the user asks or the audit spans several sessions. Then keep one short note (for example `docs/app-audit.md`) and condense it into a dated summary when the audit is complete.
