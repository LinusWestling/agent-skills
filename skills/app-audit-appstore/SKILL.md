---
name: app-audit-appstore
description: >-
  Audit growth for an iOS App Store or Google Play app. Use for ASO, listings,
  competitor comparisons, onboarding, activation, retention, paywalls, pricing,
  trials, churn and post-release or repeat audits. Connect store and product
  evidence to prioritized changes. For an open-ended invocation, ask about
  audit scope and parallel help first. Excludes release compliance reviews.
---

# App Store and Google Play growth audit

Find the biggest obstacle between discovering the app, reaching value, returning and paying. Explain what to change, what supports that judgment and what remains uncertain.

## Start with the user's decision

Read the whole request, including any other skills invoked. **For a bare invocation or a generic “audit my app”, ask these two questions together before beginning the audit or delegating.** Wait for the choices. Omit questions already answered and offer only execution options available here.

1. **What should we focus on?** Offer quick, pre-launch, full growth, a focused deep dive, post-release or a re-audit. Suggest the best fit if context supports one.
2. **How should we run it?** Recommend parallel help for independent passes. Offer sub-agents in this session, separate sub-sessions where supported, or this session alone. Explain briefly what could run in parallel. If only solo work is available, say so and skip this question.

For a concrete brief, infer the mode and get started. Respect an existing decision to work alone or delegate. Ask only for missing information that changes the work. Never interpret silence as authorization to spawn workers.

| Mode | Scope and useful output |
| --- | --- |
| Quick | Follow the most consequential path and give up to five evidence-backed opportunities. |
| Pre-launch | Compare proposed listing, available build or code and launch instrumentation. Flag hypotheses to check when real cohorts exist. |
| Full growth | Cover distribution, conversion, retention and monetization on each relevant platform. Rank across all four. |
| Deep dive | Answer the specific question, such as a trial drop or low search traffic. Follow adjacent steps only to explain the issue. |
| Post-release | Identify the change, rollout, exposed versions and comparable cohorts. Separate observed changes from attribution. |
| Re-audit | Recover the prior findings, scoring criteria and baselines. Show resolved, persistent, new and unverified items. Explain any break in comparability. |

## Coordinate once

Encourage parallel work where permitted and useful. Split independent evidence sources, for example store research, product walkthrough, code and analytics. Give each worker a distinct question, a bounded scope and the available evidence. Request traceable sources and limitations. Keep one owner for any device or interactive session. Share the same market, versions, cohort definitions and time period. Check decisive evidence yourself and reconcile conflicts before reporting.

When multiple skills apply, reuse their research, decisions and artifacts. Assign each question once and merge overlapping findings into one report. This skill owns growth priorities and evidence. Use these specialists when available and relevant to the request.

- `delegate` handles worker selection and coordination.
- `responsive-ux` handles interaction feedback and micro-interactions.
- `storefront-screenshots` handles screenshot storytelling and creative work.
- `unslop` handles visual polish and copy.

When a specialist is already running, use its findings directly. For example, if storefront-screenshots has compared competitors, extend that comparison only for missing business or pricing evidence. Keep each specialist's procedures in its own skill. Avoid duplicate discovery, prompts, scoring or deliverables. If a specialist is unavailable, continue within the requested audit and flag any material gap. An audit alone authorizes no product, store, billing or analytics changes.

## Plan the investigation

Identify the user's job, the listing promise, the first observable outcome that fulfills it, the natural return interval, business model, target markets and available evidence. Start with the platform or journey with the most at stake, breaking ties by evidence quality. If reach is too low to interpret downstream rates, investigate distribution first. Evaluate platform differences even with shared code.

Use only the relevant passes. For full growth, cover each applicable area.

- **Distribution and competitors.** Use [store research](references/store-research.md) to compare reach, positioning, listings and unmet needs by market.
- **Activation, retention and monetization.** Use [journey checks](references/journeys.md) for the first 60 seconds, recurring value, free limits and paid access.
- **Analytics.** Before interpreting rates or changes, use [measurement checks](references/measurement.md) to verify collection, platform definitions, denominators and cohort maturity.
- **Platform opportunities.** Open current [official sources](references/platform-sources.md) relevant to a finding. Verify availability, eligibility and dates where published. Cite the specific pages used. Recommend at most three features per platform and explain which loss each addresses.

Use authorized read-only evidence. Prefer an existing running build, recording or test environment. Get permission before starting a build or taking over a shared device. Use test accounts and sandbox billing for simulated transactions. Preserve the project's restrictions in every pass and worker brief. Where AI responses must be mocked, use fixtures or recordings and avoid live model calls through apps or servers.

Distinguish observed behavior, code paths, measured outcomes and hypotheses. Cite screens with timestamps, file and line, named reports with filters or dated review excerpts. Use aggregate or redacted evidence. When sources disagree, explain the discrepancy. Never invent rankings, benchmarks, uplift or causality.

## Report the findings

Use the owner's language and the screen names customers see. Apply the [scorecard and priority criteria](references/assessment.md) only to in-scope areas. Keep focused answers short.

1. Lead with the main finding and a compact scorecard showing evidence and confidence. Give up to three priorities and why they outrank the rest.
2. Rank concrete changes across the relevant outcomes. Connect each change to a user problem, evidence, affected platform, effort and a way to tell whether it helped. Choose the level of experiment detail to suit the decision.
3. Identify gaps that could reverse a decision. Name the missing report, event or check. State what was walked, what was inferred and what remains unverified.
4. Keep release compliance outside the audit. If incidentally observed, note a material blocker in one line with evidence.

Report in chat unless the user requests a file or the audit spans several sessions. In the latter case, keep one shared dated summary, respecting any read-only request.
