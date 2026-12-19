---
name: storefront-screenshots
description: Plan, critique, write, or render App Store and Google Play screenshot sets in the Warm depth style. Use for storefront screenshots, screenshot captions, the first three search images, store listing storytelling, or an ASO review of screenshot order and conversion. Uses real app captures, brand gradients, tilted devices and lifted UI cards. Ordinary QA screenshots and general website mockups are outside this skill.
---

# Storefront screenshots · Warm depth

Start with the moment someone needs the app. Make the first picture answer their question, then let each swipe answer a new one.

Match the request. For an audit, rank fixes by likely impact and show concrete replacements. For copy or strategy, deliver the storyboard and capture gaps. For production, continue through rendering and visual review. Keep approved copy or existing art direction when requested.

## 1. Find the promise

Read the current listing, icon, subtitle, relevant release features, purchase gates and available captures. Look for fastlane metadata, marketing folders, demo fixtures and design tokens. Use supplied search, acquisition, review or support evidence if available. Separate observations from guesses. Never invent query volumes, reviews or performance.

Write one short brief with the store, locale, audience, search phrase or referral context, moment of need, desired result and strongest visible evidence. If data is thin, pick a plausible intent and label it a hypothesis. Ask only for a missing decision that would change the work. If captures are missing, specify exactly what to capture and keep working on copy.

Read [Story and ASO](references/story.md) when planning or reviewing a sequence, tailoring a listing, localizing or designing a test.

## 2. Storyboard before styling

- Compare two openings when the direction is open. Try the outcome and a concrete situation. Prefer the one the capture proves most clearly at thumbnail size.
- Make frame 1 stand alone. Frames 2 and 3 should demonstrate how the result happens and why this app fits. Change that order if a bigger objection stands in the way. A video or a different orientation can change what appears in search.
- For each frame record **visitor question → headline → supporting line → exact screen and visible proof → access or evidence gap**. Carry the same example through the story when useful. End when another swipe adds no reason to choose the app.
- Read the headlines alone alongside the app name and subtitle. Cut repeated promises, vague superlatives, keyword lists and feature labels. If two frames can trade headlines without anyone noticing, rewrite them.
- Show a shipping feature in use with believable sample data. State paid access on the affected frame using the real plan name. Avoid price, “free”, unsupported guarantees, fabricated UI and private data. Downgrade or remove unverified claims.

## 3. Compose in Warm depth

Use the [rendering guide](references/rendering.md) and [example config](template/example.config.json) for production. The bundled [renderer](template/render.mjs) uses Node 22+ and Chrome. No npm dependencies.

1. Choose a brand gradient, soft film grain and one oversized, faint icon shape. Alternate light and dark grounds and left/right tilt to separate neighboring frames.
2. Use bold rounded type, usually one or two lines, three at most. Emphasize the meaningful phrase with `<em>`. Let a short sub-line add evidence or resolve a doubt. Omit it if the image already does the job.
3. Put the real capture in the tilted titanium device. Lift the single row, card or result that proves the words. Keep enough surrounding context to understand it. For dense reports or full-screen imagery, try a larger unobstructed screen instead.
4. Compose the opening first. Check the strip at phone size before finishing the set. Rework copy, crop or contrast before adding effects. Recheck every requested device and language.

## 4. Review and hand off

Look at frame 1 alone, then the opening strip without zooming, then each full image. Can a stranger name the task, point to proof and explain what the next swipe adds? Flag any claim that depends on reading tiny text. Verify local language, sample data continuity, plan labels, contrast, crops, device chrome and actual exported sizes. Distinguish a visual self-check from feedback by real viewers.

Deliver the requested copy or exports in order, the editable config when rendered, the opening preview if available, unresolved gaps and one prioritized experiment when relevant. Report what you actually checked. Keep previews out of upload assets. Publishing, changing live metadata and launching experiments need an explicit request.
