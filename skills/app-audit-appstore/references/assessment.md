# Score the evidence and prioritize decisions

## Compact scorecard

Use one row per relevant area with its rating, confidence and a short reason. For a narrowly scoped audit a single line can suffice. A rating describes the observed experience in the stated market and version. Keep factual metrics alongside judgments.

| Area | What earns a strong assessment |
| --- | --- |
| Discoverability | The app reaches the intended audience for relevant searches or referral paths. |
| Store conversion | The localized listing communicates a credible outcome and qualified visitors acquire the app. |
| First impression | The entry screen delivers continuity with the listing and makes the next action clear. |
| Onboarding | Setup collects necessary information at a useful time and users can recover from refusals. |
| Activation | Eligible newcomers reach the promised result reliably, with little avoidable effort. |
| Interaction quality | People can tell what happened and complete the task without avoidable errors. Use specialist findings when available. |
| Retention | Users return to accomplish the recurring job when it becomes relevant again. |
| Monetization | The offer fits the value users receive and paid access works reliably. |
| Trust and usability | People understand consequential choices and can recover from mistakes. |
| Analytics quality | Decisive measures have verifiable definitions, adequate coverage and comparable cohorts. |

Use five anchors out of ten to avoid spurious precision. **2** means the core outcome is blocked, **4** means substantial friction or repeated failures, **6** means it works with a material gap, **8** means it works reliably with minor friction, and **10** means the relevant paths have been checked with corroborating evidence and no material gap was found. Name the observed reason. Mark insufficient evidence **unknown** and irrelevant areas **N/A**. Do not average unrelated dimensions or grade live performance from a pre-launch prototype.

Confidence is independent of severity. **High** requires corroborating, relevant evidence or a directly reproducible deterministic defect. **Medium** fits one credible but partial source. **Low** fits indirect evidence or plausible competing explanations. Confidence in a defect does not establish confidence in the size of its business impact.

For re-audits retain the earlier anchors, scope and evidence window where possible. If a new source changes confidence, distinguish that from an actual product improvement.

## Prioritize changes

Rank the likely benefit to the user's goal against confidence, effort and downside. Prefer a short explanation of close calls over a numerical formula.

- **Impact** is high when a frequent or critical outcome is blocked for a meaningful audience, medium for substantial friction on a narrower path, low for isolated inconvenience. Look at reach and consequence together. If reach is unknown, say so.
- **Effort** is small for a contained change, medium for a change spanning a flow and its tests, large for coordinated work across systems or releases. Name dependencies that affect the estimate.
- Prefer well-supported, high-impact work at comparable cost. If the ranking depends on a weak assumption, prioritize a way to resolve it. A common cosmetic issue can rank below a rare loss of paid access.

Choose verification that fits the risk. A reproducible fault may need a regression check. A disputed design may need a walkthrough. For a consequential experiment, consider a baseline, eligible audience, decision metric, guardrail and stopping or reversal criteria. Only estimate sample requirements with stated assumptions. With little traffic, use observed tasks, interviews, historical counts or a reversible limited rollout when appropriate. Leave uncertain or risky changes open until evidence improves.
