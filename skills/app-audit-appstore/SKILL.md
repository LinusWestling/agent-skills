---
name: app-audit-appstore
description: Audit an iOS App Store or Android Google Play app against live Apple and Google developer documentation, news and help. Use for mobile app growth or release audits covering onboarding, retention, conversion, monetization, distribution or recommended platform features. Recommend which platform to start with and how to split a thorough review across passes or sessions.
---

# app-audit-appStore

## Understand the app

Use a low-cost sub-agent for read-only discovery when available and permitted. Otherwise do the brief
exploration yourself. If a delegation skill is active, let it handle model selection and scheduling.

Summarize what available project files, listings, release history and analytics establish about the app.

- Who uses the app, its category, the problem it solves and the main journey to first value.
- Maturity, upcoming releases, business model, pricing and known friction or measurement gaps.
- Platforms, OS versions, devices, markets, existing integrations and adopted platform features.

Connect these facts to the user's goal and explain how they affect audit priorities. Flag assumptions.
Ask only for missing details that would change the first pass. On resume, refresh only what changed.

## Recommend a plan first

Respect requested limits. For a full audit, cover all six topics on every supported platform.
Lead with **the first platform, the topics in pass one, the reason and the remaining sequence**.
For a planning request, stop after the plan. For an audit, carry out the requested scope in the proposed order.
A batch boundary is a checkpoint. Keep going when the user requested the full audit and resources allow.

- **Platform order.** Start with the only relevant platform or the one facing a rejection, imminent deadline or
  launch. Otherwise compare the impact on the user's goal using affected users, revenue at risk or measured
  drop-off. Break ties with better evidence or easier reproduction. If still tied, start with iOS as an explicit
  scheduling choice. When both are in scope, say what would reverse the order. Check each platform independently, even with shared code.
- **Depth per pass.** Count one topic on one platform as a unit. Recommend **one** for a complex purchase flow,
  multiple cohorts or a disputed policy. Choose **two** for a linked journey such as conversion and onboarding,
  **three** for a simple funnel extending into retention, or **four** for a small app with a single journey and
  readily inspectable evidence. Name the topics and explain the choice. Reduce the count if a topic would
  otherwise get only a superficial check.
- **Separate sessions.** For distinct native implementations, many markets, user roles or payment models,
  recommend splitting sessions by platform, then journey. Give each session the app profile, build,
  market and assigned topics. Run independent investigations in parallel when permitted. Keep dependent
  work sequential. The lead combines evidence and links, preserves platform differences and owns the audit note.

For example, a small two-store app might take three topics per pass on the first platform, then repeat on the
second. Start with conversion, onboarding and retention, then cover monetization, distribution and features.
Move distribution to the front for a blocked release.

## Research live at audit time

For each platform in scope, open recent developer news and release updates, then follow relevant links into
current documentation **and** developer help for the topics under review. Check deadlines and policy changes.
Look back to the last audit when known. Older rules may still apply. Use these maintained entry points to find
specific pages, including localized guidance when relevant.

| Source | iOS and App Store | Android and Google Play |
|---|---|---|
| News and changes | [Apple Developer News](https://developer.apple.com/news/), [What's New on the App Store](https://developer.apple.com/app-store/whats-new/), [App Store Connect release notes](https://developer.apple.com/help/app-store-connect/release-notes/) | [Android Developers Blog](https://developer.android.com/blog), [What's new in Play](https://google.play/business/whats-new/), [Play announcements](https://support.google.com/googleplay/android-developer/announcements/13412212) |
| Design and engineering | [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/), [Technology updates](https://developer.apple.com/documentation/updates/), [Developer documentation](https://developer.apple.com/documentation/) | [Design](https://developer.android.com/design), [App quality](https://developer.android.com/quality), [Development](https://developer.android.com/develop) |
| Growth, commerce and help | [App Store](https://developer.apple.com/app-store/), [App Store Connect Help](https://developer.apple.com/help/app-store-connect/) | [Distribution](https://developer.android.com/distribute), [Play Console Help](https://support.google.com/googleplay/android-developer/) |
| Rules and dates | [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/), [Upcoming requirements](https://developer.apple.com/support/upcoming-requirements/) | [Developer Policy Center](https://play.google/developer-content-policy/), [Program deadlines](https://support.google.com/googleplay/android-developer/table/12921780) |

Open the underlying page before citing it. If a link moves or fails, search the publisher's official sites for
its successor. Distinguish publication date, effective date and actual rollout. Check OS, region, account,
app category and distribution channel before applying guidance. Resolve discrepancies against the applicable
current policy or technical documentation. Report unresolved conflicts. If live access fails, identify what
remains unverified and limit conclusions to observed app behavior. Never substitute remembered rules or save
copies of source documents in this skill.

## Investigate each selected topic

Use these questions to guide the investigation on **each** platform. Derive criteria from the live sources.

| Topic | What to trace |
|---|---|
| Onboarding | Can a new user reach the first useful outcome? Walk through sign-in, permission refusal, recovery and time to first success. |
| Retention | What gives users a reason to return? Follow a returning user and compare repeat success by acquisition cohort at the app's natural usage interval. |
| Conversion | Does the store promise match the first session? Separate listing view to install, install to activation and trial to paid. Locate the largest evidenced loss. |
| Monetization | Trace applicable paid, subscription or ad experiences. Check offer clarity, failed or interrupted transactions, restored access and cancellation where relevant. |
| Distribution | Compare release configuration, listing, disclosures, review access, device coverage and rollout plan with current channel and market requirements. |
| Recommended features | Which current platform recommendations fit a real user need? Check existing adoption, device reach and fallback behavior. |

For recommended features, reuse the news check for a short opportunity scan. A low-cost sub-agent with
web access can do this when available and permitted. Use the app profile to shortlist up to three relevant
new capabilities, store tools or developer programs per platform. For each, link the announcement, check
availability and eligibility, and weigh likely benefit against effort. Say whether you recommend it and
why. Leave adoption to the user. If nothing fits, say so briefly.

Use an inspected screen, reproducible flow, code path, console setting or metric for each app claim. Distinguish
implementation from shipped behavior. For rates, state numerator, denominator, cohort and window. Avoid comparing
incompatible store metrics. Missing data calls for a verification step. Never invent performance or uplift.

## Report and hand off

- Show the audit date, build, markets and a coverage table with topics as rows and platforms as columns.
  Mark each cell reviewed, partial, pending, out of scope or inapplicable. Explain gaps and exclusions.
- Rank findings by release risk, user impact, confidence and effort. Separate binding requirements, official
  recommendations and your own experiments. For each, give app evidence, the specific official link and
  relevant dates, why it matters, a proposed change and a reproducible check or success metric.
- Summarize relevant changes from the news check and link the announcements. If none surfaced, state the
  scope searched. Include the sources checked for areas with no findings.

For multi-pass audits, keep one working note in the audited project, normally `docs/app-audit.md`. Use a
fresh filename if that path contains unrelated work or a previous summary. In read-only sessions, provide
the same note in chat. After each pass, update the profile, coverage, findings, evidence locations, dated
links, open questions and next assignment. On resume, read the note and recheck relevant live sources.

When the requested scope is complete, condense this audit's working notes in place into a short dated
summary. Keep scope, coverage, key recommendations, supporting evidence and links, verification steps and
unresolved gaps. Remove interim handoffs and repetition. Preserve user edits and earlier audit summaries.
