# Agent skills

My favourite skills for AI coding agents, in the open [Agent Skills](https://agentskills.io) format (a folder with a
`SKILL.md`). They work in Cadre, Claude Code, Codex, Gemini CLI, Kimi, Cursor and other tools that read the format.

| Skill | What it does |
|---|---|
| [`dod`](skills/dod/SKILL.md) | Agree on when a project is finished, in a conversation with the AI. Saved as `DEFINITION_OF_DONE.md` in the project root, and can be checked later. |
| [`delegate`](skills/delegate/SKILL.md) | Hand work to sub-agents on the model and effort that suit it. Made for Cadre's hub tools; elsewhere it uses the tool's own sub-agents. |
| [`app-audit-appstore`](skills/app-audit-appstore/SKILL.md) | Audit onboarding, retention, conversion, monetization, distribution and platform features using live Apple and Google guidance. Recommends a starting platform and how to split the review. |
| [`retention`](skills/retention/SKILL.md) | Run a [seven-step app audit](skills/retention/references/audit.md) to explain voluntary repeat use, weigh [psychology studies](skills/retention/references/evidence.md) and recommend the next action. |
| [`storefront-screenshots`](skills/storefront-screenshots/SKILL.md) | Research competitors and reviews, compare three creative directions and render App Store and Google Play screenshots. |
| [`responsive-ux`](skills/responsive-ux/SKILL.md) | Audit how an app responds to input. Compare interactive wireframes for motion and haptics, then implement only approved changes. [Try five examples](skills/responsive-ux/assets/studies.html). |
| [`performance`](skills/performance/SKILL.md) | Trace bottlenecks, improve perceived speed and trim redundant tests and CI steps across languages and platforms. |

## Install

```sh
npx skills add LinusWestling/agent-skills -g
```

The installer asks which skills and which tools. `-g` installs for all your projects; leave it out to install in the
current project only. While this repository is private, you need git access to it.

- **Cadre:** choose Claude Code and Codex in the installer. Cadre reads the shared `~/.agents/skills` folder, so the
  skills show up in its skills list and in the `/` menu for every agent.
- **One skill only:** add `--skill dod`.
- **Update:** `npx skills update -g`
- **Without the installer:** copy a folder from `skills/` to `~/.agents/skills/`, or to `~/.claude/skills/` for Claude
  Code.

## Use

Type `/dod`, `/delegate`, `/app-audit-appstore`, `/retention`, `/storefront-screenshots`, `/responsive-ux` or `/performance` in Claude Code. In other agents, ask for it by name: "Use the dod skill".

Try `/retention` for an audit of the current app or `/retention Why do people log their first reading but skip the next weekly check?`

Try `/performance audit` for a read-only review, `/performance quick-wins` for low-risk fixes,
`/performance perceived` for responsiveness or `/performance optimize` to investigate and fix a bottleneck.
For a focused cleanup, try `/performance quick-wins remove duplicate tests and CI steps`.

## Add a skill

1. Create `skills/<name>/SKILL.md`. The folder name and the `name` field must match: lowercase letters, digits and
   hyphens.
2. Write a `description` (at most 1,024 characters) that says what it does and when to use it. Agents choose skills
   from it.
3. Put long reference material in `skills/<name>/references/` and add a row to the table above.
4. Check that it is found: `npx skills add . --list`

## Licence

[MIT](LICENSE)
