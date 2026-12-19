# Story and ASO

## Start with the acquisition context

Check where people arrive from. A broad searcher may need the category explained. Someone following a campaign about a particular feature expects to see that feature immediately. For an existing set, first describe what the current opening appears to promise without reading the description. Compare that with the traffic source and what the app actually does.

| Evidence available | Decision |
|---|---|
| Search terms, campaign copy, support questions, reviews | Group phrases by the task people want to finish. Keep their vocabulary and identify one recurring frustration. Check that the release solves it. |
| Only the listing and app | Infer two possible intents. Pick one using product fit and visible proof. Record the other for a future test. |
| Different audiences want different things | Give the default page one coherent story. Consider a separate custom product page for a distinct, supported intent with its own opening and matching acquisition source. |
| Existing analytics | Separate low visibility from weak conversion. Compare like sources, territories and periods. A change in traffic mix can mimic a creative win. |

**Discovery.** Compare the chosen intent with the title, subtitle, keywords and category on Apple. Flag a mismatch separately from screenshot suggestions. Apple's [search guidance](https://developer.apple.com/app-store/search/) describes text relevance and user behavior. Treat caption wording as a way to help people recognize a match. Avoid promising indexing or rank gains.

**Conversion.** Place the app icon, name and subtitle beside the first image. If the subtitle says “Home maintenance planner”, the image can answer “What should I do this weekend?” with a scheduled task list. If the name and subtitle are abstract, restore the category in the headline. Check both readings. Apple's [product page guidance](https://developer.apple.com/app-store/product-page/) describes one to three search images depending on orientation when there's no preview video. Inspect any video poster and opening too.

## Compare small creative directions

These are examples for the same home maintenance app. Suggest different ideas when the research points elsewhere. A direction can work in a single image. A second image can reveal cause and effect, and a third can settle a remaining doubt.

| Motivation | Sample opening and possible follow-up | Visual idea | Tradeoff |
|---|---|---|---|
| Get control of a busy weekend | “This weekend’s home tasks” | One full device showing a short plan with time estimates | Easy to recognize, but may resemble a generic task list. |
| Avoid setting up a schedule manually | “Pick your appliances” → “See your maintenance plan” | A connected background across two real states, from appliance selection to generated tasks | The transition explains automation, but some people may see only the opener. |
| Stop duplicating household work | “Who cleaned the filter?” → “See what’s done” → “Check what’s next” | Close-up of a named completion, then a shared list and the next due date | Specific to shared households. Disclose paid access wherever it applies. |

Compare the options on intent match, distinction from observed alternatives, credibility of the visible proof and readability at thumbnail size. Explain which visitor each serves best and recommend one. When search demand is unknown, describe what evidence would change the pick.

For a pet records search, “All your pet records” is broad and repeats the subtitle. “One card for vet visits” earns its space if a single card visibly groups microchip, allergy and vaccine information. “Never miss a dose” promises an outcome that a schedule cannot prove. “Which doses are due today?” is a credible lead for a medication search.

### Example expansion after choosing the weekend plan

Assume the build really generates a schedule from selected appliances and sharing requires Pro. These are illustrative claims to verify for each product.

| Visitor question | Headline | Supporting line | What the capture must show |
|---|---|---|---|
| Where do I start? | Your home’s upkeep, planned | See what needs doing this weekend. | A populated weekend plan. Consider lifting the summary with two tasks and their estimate. |
| How much setup? | Pick what you own | Choose your appliances to build a schedule. | Selected dishwasher and smoke alarm with a generated task count. |
| Has someone done it already? | See who finished the job | Share the household plan with Pro. | Completion activity for the same dishwasher, including a household member and date. |
| Will I remember next time? | Know when it’s due again | Check the next filter cleaning date. | The same task with its next due date. Drop this frame if only a generic calendar exists. |

Notice the chain from a small weekend plan to the person who did the work. Each screen supplies a fact the previous one lacked. A settings page, empty dashboard or second view of the same list needs a stronger reason to stay.

## Edit and test

- **Proof check.** Cover the headline. Identify exactly which visible detail would make you believe it. If the detail is absent, request a specific state, change the promise or cut the frame. Verify claims about speed, automation, offline use, privacy and paid features against the build or documentation.
- **Glance check.** Hide sub-lines and shrink to roughly 110 px per portrait image. Look for a concrete task in the first image and distinct ideas across the strip. If possible show it briefly to an unfamiliar target reader and ask “What would you use this for?” Record their words. A self-review cannot establish conversion lift.
- **Localization.** Start from how local users describe the task. Rework the headline and emphasis, capture localized UI and check reading order, date formats, units and plan names. Re-render long translations. Shorten wording before shrinking type.
- **Audit output.** For each priority give the observed problem, consequence for this audience, proposed copy or screen and how to verify it. Lead with mismatched promises and missing evidence before cosmetic changes.
- **Experiment.** State a falsifiable hypothesis, control, treatment, primary metric, audience, decision rule and what stays fixed. Example — for the English default page, test “This weekend’s home tasks” against “Your home’s upkeep, planned” over the identical task list. Keep the subtitle, rest of the set, icon and layout fixed. Compare download conversion in [Apple Product Page Optimization](https://developer.apple.com/app-store/product-page-optimization/). Set a worthwhile improvement and time budget using baseline traffic before starting. Check the console’s confidence and uncertainty, record concurrent releases or promotions, and keep the control if inconclusive. A bundled copy and image change tests the whole concept. It cannot isolate the effect of one word.
