# Journey checks

Trace the actual order of events. A paywall may precede first value, appear only at a free limit or never appear. Follow the relevant branches. Mark what a tester did separately from what customers did in aggregate.

## The first 60 seconds

Start at first launch, include loading time, and record the entry route and promise the user saw. Use a fresh test state when available. Record a short timeline of elapsed time, visible screen, required action, outcome and friction. Capture these points if they occur.

- First usable interaction, first meaningful result and first visible acknowledgement of success. Note a potentially rewarding moment without assuming how users felt.
- Cumulative required taps, screens, decisions and fields. Separate typing and optional exploration from required actions. Mark account creation, permission requests and the first paywall in order.
- At 60 seconds, state what the person has accomplished and what still stands between them and the promised outcome. If first value comes later, follow through when possible and report the actual time. Use the minute as an observation window. Judge acceptable timing against the actual task.

Use recording timestamps or measured time. If only code is available, give the reachable sequence and leave timing unknown. Test skip, denied permissions, empty state and failure recovery where relevant. Check large text, poor connectivity and a second supported locale when they could change the conclusion.

For each required step, ask what depends on it. Where friction matters, sketch a shorter alternative in screen order. Identify what can be removed, combined, deferred or personalized, preserving prerequisites and informed choices. Show how the alternative delivers the same promise.

## Retention at the app's natural interval

Trace a reason to start → action → useful result → feedback → value carried forward → next reason to return. Identify where the chain breaks using actual states, history and return events.

- **Recurring need.** What task becomes useful again, and when? For a weekly planner, check the next planning cycle. For an occasional tool, look for the next eligible need or use a completion measure if repeat use is inappropriate.
- **Enjoyment.** Look for evidence in interviews, reviews or observed behavior. Keep claims about motivation tentative.
- **Accumulated value.** Does history, personalization or saved work make a later visit easier? Compare first use, a routine visit and a return after a gap.
- **Reminders.** Follow notifications, widgets and deep links to the intended action. Compare meaningful completion with and without reminders when measurable. Separate a reminder open from task completion and avoid attributing causality to self-selection.

For example, an aquarium owner may log a water reading, see a trend and return for the next scheduled check. If the trend is hidden on return, investigate whether the saved history actually helps. Check the underlying need and access to prior work before proposing additional prompts.

## Free and paid journeys

Trace free access, limits, offer eligibility, localized price and duration, trial terms and what users retain if they decline. Compare the promise with the value delivered before payment. Inspect missing offers, failed or pending purchases, restore, entitlement refresh and access on a later launch. Follow renewal, cancellation, expiry, refund and win-back paths where relevant. Separate billing failure, voluntary cancellation and loss of access. Use code or recorded evidence for paths that cannot be safely exercised.
