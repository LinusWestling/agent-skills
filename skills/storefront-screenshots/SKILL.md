---
name: storefront-screenshots
description: >-
  Research, audit, write, compare or render App Store and Google Play screenshots
  from real captures. Use for storefront design, ASO, impression-to-download
  conversion, creative testing, screenshot captions and Warm depth artwork.
  Excludes ordinary QA screenshots and website mockups.
---

# Storefront screenshots

Optimize for **qualified downloads**. A visitor should recognize the app's purpose, see a credible reason to choose it and find the promised experience after installation. Use visual craft to make that decision easier. Treat aesthetic preferences and predicted conversion gains as hypotheses.

Match the request. For an audit, prioritize problems and concrete replacements. For a copy brief, use storyboards. For a chosen direction, resize or focused edit, go straight to the requested work. For a new set, explore first. Respect the user's style, market and product constraints.

## 1. Find the reason to download

Read listing metadata, release features, purchase gates, captures, demo fixtures and design tokens. Identify the store, surface, language, territory, audience and query or campaign. Establish the baseline opening and what someone can understand without expanding it. Separate a reach problem from a conversion problem. Label assumptions.

For open-ended creative or ASO work, use [market research](references/research.md). Reuse current research from the user or a concurrent `app-audit-appstore` pass. Let that skill own the wider funnel diagnosis. Share the competitor scan, intent and measurement definitions. When permitted, use `delegate` for one read-only research pass while verifying claims against the app. Avoid duplicate research and questions.

Map each promising message to visible evidence, release availability and paid access. If a capture is missing, specify the exact state needed and label the proposal. Use mocked or recorded AI responses for sample states and walkthroughs. Never trigger a live model through a build or server. Keep private data out of sample content and research briefs.

## 2. Compare concepts at the size people see

Use [story and intent](references/story.md) and [layout choices](references/layout-and-hierarchy.md). For an open brief, compare **three genuinely different directions** with one to three frames each. Start with one representative locale and size. Use more frames when the sequence matters. The current listing is the control when available.

- **Clarity.** Show the outcome in recognizable UI with as little explanation as possible.
- **Differentiation.** Show a specific reason to choose this app over the nearest alternative.
- **Emotional appeal.** Make the desired situation tangible while keeping the product in use visible.

Adapt these starting points to the evidence. For each concept name the visitor, opening promise, exact copy, screen, proof and main risk. Changing the background alone rarely explores a different reason to download. When investigating a single design variable, deliberately hold the other elements fixed instead.

For visual work, render small samples from real captures and compare at equal scale. Check the first frame alone, then the opening strip with the icon, name and surrounding listing. Use [platform checks](references/platform-differences.md) for each target. Compare using the [review criteria](references/evaluation.md). Explain why one option deserves the next test and what evidence would change the choice.

For exploration, invite a choice or hybrid. Expand only the selected approach. If the user asked for a finished set and left the choice to you, select the strongest and continue.

## 3. Produce and verify

Use the [rendering guide](references/rendering.md), [example config](template/example.config.json), [renderer](template/render.mjs) and [comparison tool](template/preview.mjs) when suitable. Other production methods are welcome. Warm depth is one option alongside straight devices, close-ups and plain UI.

Inspect actual exports for crop, contrast, localization, device accuracy, sample data, access labels and size. Use clean output folders for final delivery. Keep review files separate from upload assets. Report what you checked, what was simulated and what remains uncertain.

When recommending a test, consult [experiment design](references/experimentation.md). For claims about what converts, use [evidence and limits](references/conversion-evidence.md) and verify current sources. A polished mockup, a competitor's ranking or a preference score cannot establish download lift.

Deliver the requested copy or exports, editable sources and previews. Publishing, changing live metadata and launching experiments need an explicit request.
