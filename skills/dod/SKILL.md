---
name: dod
description: Agree on a project's definition of done in a conversation with the user, and keep it as DEFINITION_OF_DONE.md in the project root. The AI reads the project, suggests goals, questions vague ones, and writes down criteria that can be checked. Also revises an existing definition and checks the project against it. Use when the user types /dod, says "definition of done", asks what is left before a project is finished, when it counts as finished, or wants to set finish-line goals, acceptance criteria or a launch checklist for a whole project.
---

# Definition of done

You and the user decide together what must be true for this project to count as finished. The result is
`DEFINITION_OF_DONE.md`, one of the project's root documents. People and agents use it to decide what to work on,
and when to stop.

You bring suggestions and questions. **The user decides.** A criterion the user has not agreed to does not go in.

## Pick the mode

Look for an existing definition first: `DEFINITION_OF_DONE.md` in any spelling, in the root or `docs/`, or a
"definition of done" section in another document.

| Situation | Do |
|---|---|
| None exists | **Create** |
| One exists, and the user wants to change it or gave no instruction | Say where it stands in two or three lines, then **Revise** |
| The user asks "are we done?", "what's left?" or "check" | **Check** |

In a monorepo, ask whether this is for the whole repo or one package, unless that is already clear.

## Create

### 1. Read before you ask

Skim the README, agent instructions (`AGENTS.md`, `CLAUDE.md`), roadmap and decision documents, package manifest,
tests, CI and release setup, and open issues if you can reach them. Never ask something the project already answers.
If the folder is empty, the conversation is your only source: start with what the project is for.

### 2. Open with a suggestion

In your first message, give the user something to react to:

- what you think the project is and who it is for, in one or two sentences
- what "finished" could mean here, as two or three finish lines of different size (for example: works for me, a first
  public release, handed over to a client), with the one you recommend and why
- one question: which one is it?

The finish line decides everything after it. A weekend tool and a paid app need very different lists.

For a mobile release, describe hands-on, installed-app QA in the proposed finish line. Distinguish readiness
to submit from store approval and public availability. If the user already chose a finish line, carry it forward.

### 3. Work through it together

Take one topic per message, with at most three questions, and suggest an answer to each so the user can simply say
"yes". Skip topics that do not matter for the chosen finish line.

1. **Outcomes:** what can a user do when it is finished?
2. **Not included:** what is tempting but left for later? Suggest candidates; this is what makes a project finishable.
3. **Quality:** tests, performance, accessibility, security, privacy, supported devices. Only what this project needs.
4. **Release and upkeep:** where it runs, how it is released, documentation, backups, monitoring, who looks after it.
5. **Sign-off:** who says it is done, and what they look at.

`references/prompts.md` has ideas per type of project. Read it when you need suggestions, and never paste it in whole.

For a mobile app, use the installed-app QA guidance below when discussing quality. Carry any requirements
the user already gave into the draft without asking for them again.

Be a useful sparring partner:

- **Make vague goals checkable.** "It should be fast" → "The start page loads in under 2 seconds on a mid-range phone
  on 4G. Is that the right bar?"
- **Push back.** Say when a goal is too big for the finish line, contradicts another goal, or is missing something the
  project cannot ship without. Give the reason once, then respect the answer.
- **Separate must from nice.** Ask: "If everything else were ready, would you hold the release for this?" If not, it
  goes under *Not included*.
- **Do not invent.** Suggested numbers, dates and legal requirements are proposals until the user confirms them.

If the user wants it quick ("just suggest something"), skip the topics: show one complete draft with your assumptions
marked, and ask for corrections.

### 4. Show the draft, then write it

Show the whole list in the chat and ask for a yes. A yes to the draft also confirms the assumptions you marked in it,
so remove the markers and write them as decided. *Open questions* is only for what the user still has to find out.
Once the user agrees:

1. Write `DEFINITION_OF_DONE.md` in the project root using the template below, in the language the project's other
   documents use.
2. Make it findable. Add one line to the agent instructions (`AGENTS.md`; `CLAUDE.md` if that is the only one) and,
   if there is a README, a link there:
   `Read DEFINITION_OF_DONE.md before planning work. It decides when this project is finished.`
   If neither file exists, do not create one for this.
3. Tell the user what you wrote and the first criterion worth working on. Do not commit unless asked.

## Template

```markdown
# Definition of done

**Finish line:** <one sentence: what is finished, and for whom>
**Agreed:** <YYYY-MM-DD> · **Signed off by:** <person or role>

The project is done when every box below is checked. New ideas go under "Not included", not in the list,
unless we agree to move the finish line.

## Outcomes
- [ ] **O1** <what is true when it is finished>. *Check:* <how anyone can verify it>

## Quality
- [ ] **Q1** … *Check:* …

## Release and upkeep
- [ ] **R1** … *Check:* …

## Not included
- <thing>: <why it can wait>

## Open questions
- <question>: <who answers it>

## Changes
- <YYYY-MM-DD>: First version.
```

Leave out sections that would be empty. Keep ids stable: never renumber, and never reuse a removed id.

A good criterion:

- describes a **result**, not a task ("A new user can sign up and reach the start page", not "Build sign-up")
- has a *Check* that someone else could carry out: a command, a page to open, steps to follow, a number to read, or a
  named person's approval
- covers one thing, so that it is either true or not
- would really hold up the finish

Aim for 5–15 in total. With more than that, the finish line is probably too far away: suggest splitting it into a
first and a later version. This is for the project as a whole; rules for each change, such as "tests pass on every
pull request", belong in the contribution guide or agent instructions.

## Revise

Ask what has changed, or suggest what looks outdated after reading the project. Discuss it the same way as above, show
the changes as before → after, and write them once the user agrees. Add a dated line with the reason under *Changes*.
If a changed criterion was already checked, uncheck it until it is verified again.

## Installed-app QA for mobile releases

When creating or revising a mobile release definition, propose a separate, release-blocking quality
criterion for each target platform. Write the checks so another agent can perform them directly.
When checking an agreed criterion, use the following approach.

- Reuse compatible installed builds during exploratory QA. For React Native projects, prefer an existing
  Metro session with Fast Refresh or a full JavaScript reload. Compile only when the installed native
  binary cannot run the changes or a required release check needs a new build.
- Install and launch the candidate build on the iOS Simulator for iOS and the Android Emulator for Android,
  as applicable. Exercise device-only features on appropriate hardware when needed. Report any gaps.
- Walk through every in-scope feature through the visible UI on each platform. Start with a clean install,
  then return with saved data. Tap, type, scroll, navigate back, cancel, and retry. Follow realistic journeys
  across features and roles. Explore beyond a scripted happy path, including mistakes and interruptions.
- Assess the experience at each step. Can someone discover what to do, tell what changed, and recover?
  Look for misleading status, obscured controls, awkward keyboards, lost progress, and unnecessary work.
  Try relevant failure cases such as denied permissions, offline changes, reconnecting, and relaunching.
- Inspect runtime logs for crashes, hangs and unhandled errors. Record the build, OS, simulated device or
  hardware, scenarios, expected and observed results, UX issues, and reproduction steps per platform.
  Use test data and redact sensitive evidence. After fixes, repeat failed journeys and related regressions.
- A build, automated suite, prototype walkthrough, or screenshots alone cannot establish hands-on QA.
  UI automation can drive the installed app when the agent observes the results and explores what it finds.
  Leave the affected criterion unchecked if coverage is missing or a release blocker remains. Report what
  was actually observed and any untested risks. Never claim that testing proves there are no latent bugs.

## Check

1. Carry out each *Check* for real: run the command, open the page, read the code. "Probably" is not checked. Do not
   deploy, publish, pay, or touch production data to verify something; ask the user instead.
2. Report one line per criterion: **met**, **not met**, or **needs you** (a human decision, or something you cannot
   reach), each with its evidence.
3. Make the boxes match the report. The *Check* decides: tick every criterion that passes it today, even if it passes
   by luck or later work might break it (say so in the report; the next check will catch it), and untick any that no
   longer hold. Change nothing else in the file. Count the boxes for the total.
4. Finish with the verdict: done, or what is left, with the most important item first. If only *needs you* items
   remain, list exactly what the user has to do.

**Never lower the bar to reach it.** Do not reword, weaken or remove a criterion because it fails. Suggest a revision
and let the user decide. The project is done when the person under "Signed off by" says so, not when you do.
