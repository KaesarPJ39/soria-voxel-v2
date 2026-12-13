# Soria Voxel V2 - local agent context

This directory is an **independent Git repository** for game `soria-voxel-v2`.
Open it directly in Orca ADE or run any CLI here.

## Read first
- Design: `docs/GDD.md`
- Plan: `state/roadmap.json`
- Human priorities: `state/notes.json` (open notes override the roadmap)
- Contract: `C:\Users\cesar\Documents\AI GAME DEV STUDIO\skills\_core\studio-contract.md`
- Rubric (reviewer only): `C:\Users\cesar\Documents\AI GAME DEV STUDIO\skills\_core\reviewer-rubric.md`
- Production gate: `C:\Users\cesar\Documents\AI GAME DEV STUDIO\skills\_core\production-gate.md`

## Rules
1. Never modify `studio/core/audit-playwright.mjs`, the reviewer rubric, or
   `state/status.json.engine_hashes`.
2. Never invent wiki entities. Wiki data comes from the running engine.
3. Respect `locked_keep` in `state/roadmap.json`.
4. Commit only after audit + review; atomic message format
   `auto(round_XX): score X/10`.
5. Template: `web-single-html`; source in `game/`.

## Commands (from studio root; `.` works from this repo)
```bash
gamestudio audit .
gamestudio note . "Priority note"
gamestudio run . --rounds 6
gamestudio compare soria-voxel-v2
```
If the CLI is not on PATH, use the absolute wrapper:
```bash
"C:\Users\cesar\Documents\AI GAME DEV STUDIO\gamestudio.cmd" audit .
```

Worktree-safe: project root is resolved through `git rev-parse --show-toplevel`,
free ports are allocated dynamically, and captures are isolated under
`state/captures/<branch>/`.
