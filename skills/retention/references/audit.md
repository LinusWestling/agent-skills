# How to audit an app for voluntary repeat use

**Deliver one decision the owner can act on.** Explain where repeat value breaks down, the strongest competing explanations and what would change your recommendation.

## 1. Define success before inspecting results

“When [situation] recurs, will [audience] choose [tool] over [actual alternative] to achieve [observable outcome]?” Include doing nothing. Start with one important job. Reuse earlier audits.

Record platform, version, period, counting unit (person, household or team), first success, next opportunity, confirmed repeat outcome, window and exclusions. Match the window to the job. For one-off jobs judge completion, for automation continued delivery, and for compulsory use avoidable effort. Identify when genuine choice exists.

## 2. Establish what the evidence supports

Use authorized read-only evidence and mocked or recorded AI responses. No outreach, live experiments or product changes. Cite each decisive source with a screen and timestamp, file and line, redacted account, or reproducible query and filters.

Code shows possible behavior. A walkthrough shows one path. Interviews describe particular occasions. Validated events establish frequency in the measured population. None alone identifies motive. Resolve conflicting sources or flag the uncertainty.

**Without reliable outcomes**, use steps 3 and 5, apply the final checks in step 7, then deliver one page covering the decision, observed friction, two plausible explanations, one observation to collect and what each answer would change. Omit rates and rankings. With only a description, label hypotheses explicitly.

## 3. Reconstruct three occasions

Trace cue → choice → action → result → value carried forward. Record actual screens, saved state and unknowns. Mark simulations. Include success and interruption.

| Occasion | Inspect |
|---|---|
| First success | What immediate benefit was visible? Could the person trust the result? |
| Next need | What did they reach for first? What did saved work make easier? |
| After a gap or error | What could bring them back before opening? How easily could they recover afterward? |

Check existing prompts, streaks, obligations, lock-in and favors to the developer. Separate prompted and apparently spontaneous returns where observable. A timing association cannot establish what caused the return.

## 4. Account for everyone

Validate outcomes against saves, identity changes, retries, delayed events and release changes. For first repeat, divide units completing the job on a distinct next occasion by all first successes with a full observation window, counting each eligible unit once. Include non-openers. For a shared list, one partner may create it and another finish it. Separate household success from individual preference. Show counts at each transition. Distinguish no return, return without completion, completion through another route, sustained use and recovery as applicable. For irregular jobs without an independent opportunity signal, label calendar repeat use a proxy. Check a second plausible window and report any reversal.

**Name the largest observed gap and the best-supported problem separately.** When these differ, fixing one leaves the other open. If a tracking flaw could reverse a conclusion, withhold that claim and specify the cross-check.

## 5. Explain the choice

Check for defects, access barriers, successful completion elsewhere and missing need. List what remains possible. Reconstruct the last occasion in order before asking why. Compare people with similar opportunities who made different choices.

| Pattern | Explanation predicts | Rival predicts | Inspect or propose asking |
|---|---|---|---|
| Need recurred, no return | Forgot → remembered only later | Deliberate switch → considered the app first | “What did you do first? When did the app cross your mind?” |
| Old tool won | Habit → opened it automatically | Capability gap → used a particular missing feature | Reconstruct the first move and what was copied |
| Stopped after an error | Distrust → rechecked even correct results | Effort → abandoned lengthy corrections | Compare easy and difficult corrections, allowing for error severity |
| Little reason to repeat | Weak payoff → unclear benefit | Goal achieved → no remaining need | “How did you know it worked? What was left?” |

Read the relevant sections of [the research guide](evidence.md). For psychological claims, separate observation, study finding and product prediction. Cite the closest study with population, comparison, endpoint, duration and transfer limits. Look for conflicting findings. If the guide lacks a match, verify a primary source or mark the explanation unsupported.

## 6. Choose the next action

Lead with one verdict. **Fix** a confirmed defect, **investigate** unresolved causes, **test** a plausible change, **remove** demonstrated harmful pressure or **leave alone** a successful outcome. Rank at most three priorities by harm, reach, evidence and effort. Never pad the list.

For a proposed test, check eligible volume against the smallest worthwhile effect first. Name the screen or trigger, what changes and how to opt out. Where feasible, randomize eligible units before exposure and keep a holdout. Specify the immediate response, later completed outcome, follow-up window, harm threshold and decision rule. Include all assigned units. Check persistence after incentives end. If traffic is sparse, propose an observation that distinguishes the explanations. For a seasonal packing app with only volunteer testers, ask about the last trip, including whether anyone tried it as a favor.

## 7. Deliver and challenge the verdict

Start with the decision, then the three occasions and counts where valid. Explain why the first priority wins and flag what remains unverified. Use one format per finding.

**Moment and source → observation → explanation and rival → confidence → verdict → next action → reversal condition.**

Rate confidence separately for existence and cause. Reproduction can establish a defect. Converging sources support an explanation. A plausible untested motive stays tentative. Reserve causal claims for credible comparisons.

Before sending, ask **Can the change reach the person before the loss? What evidence would reverse this decision?**

---

## Worked example · fictional weekly planner

Of 100 eligible first-time planners with a full following week, 60 reopened and 30 saved another plan. Saving requires opening. Repeat completion was **30/100**. Among returners it was **30/60**. These answer different questions.

**Largest gap — investigate the 40 who never reopened.** We do not know who needed another plan. Reconstruct the most recent planning occasion with consenting participants using existing interviews, or propose these questions for future research.

- “What came up that week? What did you use first? When did this app occur to you?”
- If people remembered only after planning, test an optional cue at their usual planning moment. Measure completed plans and opt-outs.
- If they considered the app but chose paper to jot items down immediately, investigate faster capture. A reminder would miss the problem.
- If an earlier plan still covered their needs, revisit the weekly definition before changing the product.

**Best-supported problem — fix carryover.** In this example a recorded test repeatedly shows “Reuse last week” dropping recurring items. Verify the copied plan and check for duplicates. Confidence is high that the defect exists and low that it explains all 30 unfinished returns. Someone may have opened a plan solely to read it. The repair cannot reach people who never reopen.
