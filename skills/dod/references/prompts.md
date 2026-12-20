# Ideas by type of project

Raw material for suggestions. Pick the few that matter for the finish line, make them specific to the project, and
leave the rest.

## Any project
- A new person (or agent) can set it up and run it from the README alone.
- The main flow works from start to finish with real data, not only the demo case.
- Errors a user can run into say what happened and what to do next.
- No known bug that loses data, blocks the main flow or exposes private information.
- No secrets in the repository or its history.
- Somebody is named as responsible after the finish, or the project is explicitly archived.

## Web app or website
- Works in the browsers and screen sizes the users have.
- Main flow works with a keyboard and a screen reader; text has enough contrast.
- Load time on a named device and connection.
- Own domain, HTTPS, page titles, share image, 404 page.
- Privacy policy, and consent if there is tracking.

## Mobile app
- Lead with installed-app QA. For each target platform, agree on the journeys, evidence and defects that
  block release. Follow the hands-on checks in SKILL.md. Include returning users and recovery from mistakes.
- For a shared app, have one person make a change on one platform and another respond on the other.
  Switch roles, interrupt the connection, then compare what both people see after reconnecting.
- For submission readiness, verify the release builds and store materials. Include store approval or public
  availability only when the chosen finish line calls for it.
- Works on the oldest supported OS version and without a network connection, or says why it cannot.
- Store listing, screenshots, privacy details and support address are in place.
- Purchases can be bought, restored and cancelled. Account deletion works.
- Crashes are reported somewhere that somebody reads.

## Desktop app
- Installs and opens on a clean computer without security warnings (signed and notarised).
- Updates itself, and keeps the user's data when it does.

## API or backend
- Documented endpoints, with an example for each.
- Every endpoint checks who is calling and what they may do.
- Backups exist, and a restore has been tried.
- Alerts reach a person when it is down.
- Monthly cost at the expected load is known and accepted.

## Library, CLI or developer tool
- Published, and installable with one command.
- The quick start in the README works when copied as is.
- Public interface documented, version number and changelog in place, licence chosen.

## AI feature
- A fixed set of example inputs, with a pass level agreed in advance.
- Known behaviour when the model is wrong, slow or unavailable.
- Cost per use is known and has a limit.

## Client or school project
- Every requirement in the brief maps to a criterion or is listed as not included.
- Handed over: access, accounts, documentation, and a walkthrough held.
- The receiver has approved it in writing.

## Data analysis or research
- The question is answered, with how certain the answer is.
- Someone else can rerun it from the raw data and get the same result.
- Sources and limitations are written down.
