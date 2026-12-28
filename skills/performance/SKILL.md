---
name: performance
description: Audit or improve runtime speed, perceived responsiveness, resource use and CI time in any codebase. Use for slow startup, laggy interactions, expensive queries, excessive transfers, performance regressions or removing redundant tests and pipeline steps.
---

# Performance

Follow a user action or workload from trigger to useful result. Find what makes it wait, what runs too often and what keeps running after it ends.

## Choose the scope

Follow the user's intent, with or without a mode name. Default to an audit when invoked without a goal.

- **audit** — Inspect and rank findings without changing the repo.
- **quick-wins** — Apply small, low-risk, reversible fixes with clear evidence. Flag larger changes separately.
- **perceived** — Focus on how soon people get feedback, see useful results and can act again. Only edit when asked to implement.
- **optimize** — Investigate and fix the most consequential bottleneck in scope. Measure again before deciding whether another change is worthwhile.

## Trace the work

Start with the reported path. For a broad review, sample frequent actions and expensive workloads. Compare first use with a repeat, small inputs with realistic large ones, or active use with idle time, whichever best exposes the cost.

Establish a baseline with existing traces, a profiler or a timed example. Separate time to first useful output from time to completion. Pick a signal that explains the delay or waste, such as calls per action, bytes moved, queue time, peak memory or items processed per second. For AI workloads, use only mocked or recorded responses. Never benchmark against a live model.

Ask what can be removed, reused, done less often, overlapped, deferred or prepared in advance. What actually has to finish before the next step?

## Find avoidable work

Use only the prompts relevant to the path.

| Signal | What to check |
|---|---|
| A small result needs a large read | Filter and aggregate at the source. Retrieve only needed fields and rows. Check query plans, indexes and per-item lookups. |
| One action triggers many calls | Share identical in-flight reads. Batch small transfers, send deltas and overlap independent requests with bounded concurrency. Check the wait introduced by batching. |
| One change rebuilds everything | Trace invalidation and subscriptions. Keep stable identities to avoid remounts. Update affected items and render visible content first. |
| Returning repeats setup | Reuse common data and restore useful state such as position, selection or drafts. Define freshness, invalidation, size limits and account boundaries before caching. |
| Startup blocks useful work | Identify which initialization, assets or scans can wait. Prefetch likely next steps only when the expected benefit justifies the cost. |
| Cost grows sharply with input | Check repeated scans, nested lookups, sorting, copying and serialization. Try processing only changes or streaming bounded chunks. |
| Work outlives demand | Check abandoned requests, idle polling, accumulating listeners, unbounded queues and reconnect bursts. Cancel obsolete work without disrupting other consumers. |

## When a person is waiting

Acknowledge input immediately. Keep valid results visible during refresh, preserve focus and let unrelated actions continue. Show partial output or meaningful progress when available. Skip loading flashes and transitions that delay input.

For reversible actions, show the expected result optimistically when failure can be reconciled. Keep pending and confirmed outcomes distinct. A late failure must preserve newer edits. Wait for confirmation before claiming irreversible success.

## Trim tests and CI

Include CI in repo-wide reviews. Trace triggers through scripts and dependent jobs. Look for suites run twice, repeated setup or builds, and outputs nobody consumes. Distinguish time to a required result from total compute time.

When implementing, remove or merge a redundant test only after identifying what still catches the same failure under the same conditions. Compare inputs, assertions and environments. Speed and pass rate alone cannot establish redundancy. Investigate or flag flaky tests.

Remove steps that do no useful work or repeat it. For valuable checks, consider reusing build outputs or running independent jobs in parallel. Preserve required checks, distinct environments, security checks and downstream artifacts. If uncertain, keep it and report what needs checking. Validate the affected workflow and run the surviving checks.

## Verify and report

Repeat the same workload under comparable conditions. Check correctness and the most relevant interruption, such as cancellation, a late reply or a change of account. Test for regressions in the work removed or bounded. Check whether a gain shifts cost to startup, memory, bandwidth or the next interaction.

Rank findings by impact and frequency, weighing effort and risk. For each material finding, give the affected path, code location, evidence, proposed or applied fix and how to verify it. Report measured changes separately from estimates. If measurement is unavailable, state what remains uncertain and the smallest check that would resolve it.
