# Model access and usage notes

Checked 2026-12-18. Refresh the live catalog before every wave. Apply the newest-within-class
rule in SKILL.md before weighing effort, cost or provider capacity.

- **Codex** has a larger ChatGPT plan. Keep at most two parallel Codex sessions and check
  live windows before each wave. Classes, strongest first: Astra, Sol, Terra, Luna (owner, 2026-12-20).
  Use the newest version of the class that fits the task; small tasks belong on Terra or Luna.
- **Claude Code** exposes aliases. Check their live descriptions. Reserve Fable for explicit
  requests or when necessary. Use another provider if the latest eligible model is unclear.
- **Kimi Code** normally needs the user's approval. Follow the Kimi permission rules in SKILL.md.
  Highspeed variants may require a different subscription or double usage.
- **MiniMax Code** reports five-hour and weekly windows. Verify results closely.
- **Gemini** availability depends on the installed backend. Check the live list.

A window whose reset time has passed is stale. Treat its remaining capacity as unknown.

## MiniMax usage and pacing

Plan rules (MiniMax docs, 2026-12-12): windows start at first use. On Go/Explore/Build, M4 (and image/video) counts
ONLY toward the weekly window; all other models count toward both 5-hour and weekly. Scale has weekly only. 5-hour and
weekly reset independently; unused quota does not carry over. Rate limits (requests/concurrency, peak hours) are separate
from usage limits: a 429/rate-limit is not an exhausted plan, so back off and lower concurrency.
Owner's pacing rule: spend at most ~25% of the weekly window per day (from first use). Check used_pct against days
elapsed in the window; past the day's share, move MiniMax work to another provider until the next day.
Other usage sources: `mmx quota` (MiniMax CLI) or the console Plan Usage page.
