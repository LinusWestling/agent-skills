# Models in this app: notes the live list does not give

Checked 2026-12-10. `list_agents` is the live truth; update this file when it disagrees.

## Owner's rule: no provider bias (2026-12-10)
Do not default to Claude models because you are Claude. Treat Claude, Codex (OpenAI) and Kimi as
equals and pick per task. The owner rates `kimi-code/k3.1-pro` and the Codex models (`gpt-6.2-sol`,
`gpt-6.2-astra`) as strong choices for grade 3–4 coding, UI work included. When several parts run
in parallel, spread them across providers rather than sending them all to Claude.

## Claude Code (claude-native)
Aliases: `haiku`, `sonnet`, `opus`, `fable`, `opusplan`. Efforts: low, medium, high, xhigh, max.
- `haiku`: fastest and cheapest. Grades 1–2.
- `sonnet`: balanced everyday coding. Grades 2–3.
- `opus`: strongest of these for hard reasoning and long autonomous work. Grades 4–5.
- `fable`: no verified notes here yet. Pick it only when the user asks.
- `opusplan`: Opus while planning, Sonnet while doing. Good for grade 4 work with a long build phase.

## Codex (codex-acp), plan: ChatGPT Plus
Efforts: low, medium, high, xhigh, max, ultra. `list_agents` carries Codex's own descriptions:
- `gpt-6-luna`: fast and affordable, easier tasks. Grade 1–2.
- `gpt-6.2-sol`: go-to for coding and everyday work. Grade 2–3.
- `gpt-6.2-astra`: most capable, complex coding. Grade 4–5.
- `gpt-6.1-terra`: visual understanding and computer use (screenshots, UI).
- `gpt-6.3-astra` (launched 2026-12-11, not yet in the hub list on 2026-12-12): reported ~3x the usage of 6.2 Astra on
  Plus, which puts its per-5h allowance roughly level with Sol. Once listed, it is a fair pick for grade 4–5 work.
- Skip `gpt-6.1-sol`, `gpt-6-astra`, `gpt-6-sol`, `gpt-5.6-luna` (previous generation or legacy).
- Verified here: a grade-1 smoke test on `gpt-6-luna` · low finished and reported correctly.

## Kimi Code (kimi-acp)
Efforts depend on the model: the default model has low/high/max; Highspeed has on/max.
- `kimi-code/kimi-for-coding` (K2.8 Preview): the default, works on this plan. Grades 2–4.
- `kimi-code/k3.1-pro`: Kimi's larger model. Owner recommends it for grade 3–4 coding (see no-bias rule).
- **Not on this plan:** `kimi-code/kimi-for-coding-highspeed` (fails with "subscription does not have access"),
  and likely `k3.1-pro-highspeed` (2x usage cost). Do not pick them.
- Skip `k3`, `k3-256k` (retiring 2026-12-18).
- Every Kimi spawn waits for the user's approval in the app.

## MiniMax Code (minimax-acp), added 2026-12-12
Official `mcode` CLI over ACP. Models: `minimax/MiniMax-M4` (flagship), `minimax/MiniMax-M3.1-Flash` (fast/cheap),
`minimax/MiniMax-M3#thinking` / `#none-thinking`. Efforts: low…max, default. Plan usage (5-hour + weekly) is polled
from `mcode /usage`. No verified task results here yet: start with grade 2–3 parts and check the output closely.
Suggested: M3.1-Flash for grade 1–2, M4 for grade 3–4. No Kimi-style approval rule.
Plan rules (MiniMax docs, 2026-12-12): windows start at first use. On Go/Explore/Build, M4 (and image/video) counts
ONLY toward the weekly window; all other models count toward both 5-hour and weekly. Scale has weekly only. 5-hour and
weekly reset independently; unused quota does not carry over. Rate limits (requests/concurrency, peak hours) are separate
from usage limits: a 429/rate-limit is not an exhausted plan, so back off and lower concurrency.
Owner's pacing rule: spend at most ~25% of the weekly window per day (from first use). Check used_pct against days
elapsed in the window; past the day's share, move MiniMax work to another provider until the next day.
Owner's routing rule (2026-12-12): easy, high-volume work (translation, exploration, reading and summarising text,
lookups, grade 1–2) goes to MiniMax's cheap non-M4 models first (`MiniMax-M3.1-Flash`, `MiniMax-M3`), which have very
generous token limits. Keep M4 for harder parts. Still spread work across providers to keep development speed even.
Other usage sources: `mmx quota` (MiniMax CLI) or the console Plan Usage page.

## Gemini
Not installed as of this date (Antigravity or Gemini CLI). If `list_agents` shows it available, read its live list.

## Owner's token budget (2026-12-10, overrides the no-bias rule above)
Prefer Claude `opus` for delegated work: the owner has the most tokens there. Avoid `gpt-6.2-astra` and `fable`
unless truly necessary. Codex is on ChatGPT Plus: five parallel Codex lanes hit its usage limit within ~30 minutes,
so use Codex only for single cross-checks, not parallel fan-out.

## Usage data caveat (2026-12-12)
A window whose `resets_at` is in the past is stale, not 0%: treat it as unknown. Kimi showed 0% while actually at its
5-hour limit. Codex Plus: 2–3 parallel Sol lanes used the whole 5-hour window in about an hour.
