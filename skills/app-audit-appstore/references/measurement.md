# Measurement checks

## Find and qualify evidence

Discover available read-only integrations and exports. Verify app identifier, environment, platform and project before querying. Use only sources that bear on the question. Examples include App Store Connect and Play Console for reach and acquisition, PostHog for behavior, RevenueCat for subscriptions, Sentry for failures and authorized aggregate Supabase queries for persisted outcomes. Check the actual integration's coverage. If access is missing, use existing exports or code and identify the smallest remaining data request.

Before drawing conclusions, check the following for the decisive metrics.

- Confirm what fires the event, whether it signals an attempt or confirmed outcome, and which versions emit it. Inspect missing properties, retries, duplicate callbacks, client/server duplication, offline delays and instrumentation changes.
- Define the counting unit, entry cohort, numerator, denominator, window, time zone and source. Inspect anonymous-to-account transitions, multiple devices, reinstalls, test accounts, internal traffic, consent gaps, sampling and reporting thresholds.
- Reconcile against a second source when practical, such as successful saves versus recorded completions or billing transactions versus client events. Explain differences before treating a gap as customer drop-off.
- Segment by platform, release, territory and acquisition source where volume permits. Compare like populations across similar calendar windows. Check rollout exposure, holidays, campaigns, outages and shifts in mix.

If a quality issue could change the decision, rank the instrumentation fix alongside product changes. Specify the missing event or report, its trigger and how to verify it. Keep independent findings that other evidence supports.

## Respect each store's definitions

Open the linked definitions for the relevant report before interpreting an export. Check the period and report version, particularly for historical comparisons.

- [App Store Connect](https://developer.apple.com/help/app-store-connect-analytics/reference/metrics-definitions/) defines overall conversion using total downloads and pre-orders divided by unique device impressions. Total downloads include redownloads. Keep first-time downloads, product page views, installations and first opens separate. A pre-order counted at order time should not be counted again on download.
- [Google Play Console](https://support.google.com/googleplay/android-developer/answer/9859173) distinguishes listing click-through rate from acquisitions. Clicks can include Install, Open and Pre-register. Check the button and audience breakdown. Listing acquisitions count visitors who installed without the app already installed on another device. Distinguish users from devices and listing traffic from other Play surfaces.

Do not force all downloads through a product page or join unrelated aggregate reports as if they tracked the same people. Compare native metrics within each store. For cross-platform comparison use a consistently defined event such as first successful task per eligible first open, and state what coverage is lost.

## Follow real paths and mature cohorts

- **Activation.** Trace entry to first value, including branches, skips and early paywalls. Count users who had the opportunity to progress. A skipped optional step is not a lost user.
- **Retention.** Define the qualifying action and next eligible interval. Specify exact-day, windowed or on-or-after return. Use D1/D7/D30 only when appropriate. For a weekly product, compare completed planning in a later week among users with that full opportunity. Keep opens and meaningful returns separate.
- **Revenue.** Separate offer exposure, purchase start, trial, payment, entitlement and renewal. Keep direct purchasers separate from trials. For trial conversion, include only trials with a complete observation window and explain treatment of billing retry or grace periods. Check refunds, expirations and voluntary versus involuntary churn.
- **Post-release.** Compare exposed users to a credible baseline with equivalent follow-up. If tracking or definitions changed, reconcile the series or start a new baseline. A before/after change alone cannot identify its cause.

Show small samples as counts with the eligible total and note uncertainty. Avoid declaring one segment the winner on sparse evidence. If a valid denominator is missing, describe the observation and the measurement gap.
