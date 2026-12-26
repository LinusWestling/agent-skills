---
name: responsive-ux
description: Audit or design how an app responds to input through micro-interactions, haptics, motion, and state changes. Use for onboarding, first-use moments, button presses, gestures, repeated actions, progress feedback, return visits, task completion, and delayed or failed operations. Show interactive wireframes and obtain explicit approval before implementing changes. Skip for viewport breakpoints or layout-only responsive design.
---

# Responsive UX

Keep the app calm at rest. Make every intentional action feel acknowledged immediately. Let users distinguish “I touched this”, “the app is working” and “it succeeded” even with motion and vibration disabled.

## Start with the existing experience

Inspect the relevant screens, shared controls, gesture handlers, mutation lifecycle, accessibility preferences and installed libraries read-only. Follow the journey from onboarding through first success and repeated use. Distinguish observed behavior from inferences. Use the user's product language and visual identity.

For an audit, prioritize missed acknowledgements, ambiguous outcomes and excessive feedback. For each important moment, describe the trigger, current response, consequence, proposed change and what should stay quiet. For a feature request, focus on that flow and affected shared controls. A shared button change may affect hundreds of unrelated actions.

## Show the proposal and wait

Before any product change, create a **separate, disposable interactive wireframe** using local sample state. Only create or revise review artifacts at this stage. Leave app files, settings, dependencies, data and live services untouched. This applies even to small fixes and requests that start with “implement”.

1. Show the proposed interactions both in isolation and in realistic screens that match this app. Provide interactive Before / After switching, adjustable intensity and replay or reset. Preserve input across comparisons. Label simulated baselines and haptics. Include the relevant first-use, repeat, pending, failure and retry paths.
2. Open or link the running prototype where the user can actually try it. If scripts are blocked in file preview, use an isolated local preview server. If interactive display is unavailable, explain the limitation and keep the approval gate closed.
3. Invite selections and notes. Iterate on the wireframes. Summarize exactly which screens, effects, shared controls and dependencies would change. Ask explicitly, for example, “May I implement the selected chore check and final-list celebration in Today, leaving other screens unchanged?”
4. **Stop until the user explicitly authorizes implementation of the displayed scope.** Praise, design selections, silence and approval of a different prototype do not grant permission. An audit ends with findings and wireframes unless the user requests implementation. For a new effect, dependency or wider scope, show the revised proposal and obtain fresh approval.

Use [the five interactive studies](assets/studies.html) as a runnable reference for the comparison controls and contrast. Try the first and last chore, coach choices, routine versus first set, a failed plan save followed by retry, and ten flashcards across simulated visits. Adapt the studies to the target app. They do not replace a project-specific preview.

## Choose the response

| Moment | Default response |
| --- | --- |
| Reading, browsing, idle | Keep content still. Avoid ambient loops and vibration during ordinary scrolling. |
| Button press or selection | Show contact on press-down. Pair an accepted tap with a light tactile cue where supported. Release cleanly on cancel or drag-away. |
| Onboarding | Respond crisply to each choice. Update the relevant illustration, advice or projection immediately. Advance progress only when a step advances. |
| Frequent action | Use a short local response that can restart mid-animation. Keep the next action available. |
| Drag, swipe, slider or reorder | Track the finger directly. Snap at meaningful boundaries and tick once per crossed detent, coalescing rapid updates. |
| First meaningful success or rare milestone | Coordinate a more expressive payoff with the result. Let the effect originate at the action and direct attention to what changed. |
| Failure | Preserve user input, show what failed and offer recovery. Use a distinct restrained cue. |

## Design for delight and repeated use

Choose the smallest response that makes the result clear and satisfying. Use these levels to describe the moment. The product’s tone, user preferences and frequency determine how expressive it feels.

| Level | When | Example |
| --- | --- | --- |
| 0 · Quiet | Reading or idle | Keep the current state visible. |
| 1 · Acknowledgement | A press, routine selection or rapid repeat | Compress on contact, settle on release, retain the selected state. |
| 2 · Satisfaction | A meaningful unit of work | Draw a check and advance the actual count in one beat. |
| 3 · Achievement | Closing a meaningful sequence | Let the last action finish the progress indicator and reveal the result. |
| 4 · Milestone | First meaningful outcome or personal best | Give the result a distinctive, brief response in the product’s own style. |

- Connect the action to visible progress. Show what remains before the last step, then let the result settle into a useful resting state. Keep the next action available throughout. Coordinate row, parent and screen so one event gets one tactile cue.
- Compare first success, early repetitions, established routine and return after a break when relevant. Teach once, shorten familiar feedback and keep earned progress visible on return. A rare settings change still warrants only acknowledgement.
- Derive firsts and records from confirmed history across sessions. Deduplicate by user and achievement across retries, rerenders, undo/redo and relaunch. If history is unknown, use routine feedback. Propose any new storage or tracking separately for approval.
- For repeatable actions, try ten quick repetitions in the wireframe. Compare a functional version with a more expressive one. Check whether the tenth still feels precise, whether any effect blocks input and whether users can stop comfortably. Vary motion, haptics, particles and optional sound independently where relevant.
- Support voluntary return with a useful next step. Avoid guilt about absences, fabricated urgency, random rewards and punitive streak resets. Treat improved retention as a hypothesis. Separate enjoyment and intent from measured repeat behavior. Avoid claims about endorphin or dopamine release.

For repeated actions, milestones or retention work, consult [interaction patterns and research](references/interaction-patterns.md) for examples, tradeoffs and ways to test the result.

## Separate acknowledgement from completion

- For reversible, low-risk actions, update optimistically when safe. Provide undo or reconcile on failure without overwriting newer input. Defer rewards that depend on confirmed persistence.
- For consequential or uncertain operations, acknowledge the press immediately, show pending state, prevent duplicate commits and wait for confirmation before success. Handle timeout, cancellation, retry and late responses.
- Keep state changes independent of animation completion. A user who immediately taps again, navigates away or interrupts a spring must see the correct result.

## Implement only the approved scope

Use the app's existing interaction primitives first. Choose motion that fits the product. A chore check might send particles toward a progress ring while a workout dial might give a precise tick at each increment. Use native springs, Reanimated, Skia or platform equivalents when they help achieve the approved effect. Keep continuous gestures off busy application threads where possible. Bound particle counts and stop work on exit.

Require immediate visual acknowledgement, accessible state changes and smooth performance at the device's active refresh rate. Honor reduced motion, disabled haptics and sound preferences. Replace travel, shake and particles with stable highlights, text or checks. Preserve focus, screen-reader semantics and keyboard behavior. Never make vibration, sound, motion or color the sole signal.

Verify rapid repeats, interrupted gestures, first versus subsequent use, slow and failed requests, retry, reduced motion and haptics off. Test state transitions and reward deduplication. Profile representative hardware where available, including frame pacing under load. Check tactile timing on a physical device. Report what was measured, what was simulated and any remaining gaps. A browser waveform cannot verify native haptics.
