# EduNest anti-slop installation and audit

Audit: `npx -y unslop-mcp audit .` (2026-12-03).

Design Craft Score: **36/100 (F)**. Scanned 121 files. 235 errors, 646 warnings, 6 informational findings.

## Interpretation

This is the unfiltered requested root audit. It includes 17 Hallmark fixture files, including intentional failures. The top ten below group application-only findings by rule, sorted by severity then frequency, without double-counting legacy rule aliases. These are static-tool flags, not ten independently confirmed browser defects. In particular, shared CSS defines focus, hover, active, and disabled states, and many controls have wrapping labels; the analyzer does not reliably connect those definitions.

Unslop installed the default Linear Precision preset (dark and indigo), which conflicts with the user’s explicit preserved orange/teal EduNest design. Installation has not switched the application theme. Hallmark is installed for future design work; explicit project requirements take precedence over incompatible generic skill rules.

## Top ten application issue groups

| # | Rule | Automated finding | Locations | Example |
|---|---|---|---:|---|
| 1 | SLOP-UX-003 | Missing focus-visible treatment. | 120 | app/error.tsx:2 |
| 2 | SLOP-COLOR-005 | WCAG AA contrast failure: Text contrast is 2.64:1; WCAG 2.1 AA requires 4.5:1 for normal text. | 35 | app/globals.css:3 |
| 3 | SLOP-UX-009 | Unlabelled input. | 15 | components/App.tsx:44 |
| 4 | SLOP-UX-010 | Unlabelled select. | 7 | components/App.tsx:52 |
| 5 | SLOP-UX-004 | Missing hover state. | 120 | app/error.tsx:2 |
| 6 | SLOP-UX-005 | Missing active state. | 120 | app/error.tsx:2 |
| 7 | SLOP-UX-006 | Missing disabled state. | 120 | app/error.tsx:2 |
| 8 | SLOP-COLOR-008 | Hardcoded component color. | 40 | app/globals.css:3 |
| 9 | SLOP-TOKEN-001 | Semantic token bypass. | 40 | app/globals.css:3 |
| 10 | SLOP-TYPE-009 | Missing display tracking: Display typography lacks negative optical letter spacing. | 19 | app/globals.css:3 |

## Installed files

- `.agents/skills/hallmark/SKILL.md`: Hallmark 2.0.0 with references and scripts.
- `skills-lock.json`: project installation record for Nutlope/hallmark.
- `.agents/skills/unslop/SKILL.md`: unslop 2.1.2 generated skill.
- `AGENTS.md`: original 56-line EduNest instructions verified unchanged against the user-supplied download; one unslop managed block appended.
- `.mcp.json`: generated unslop STDIO configuration.
- `.codex/config.toml`: project-scoped Codex STDIO configuration; no global configuration changed.
- The initializer also generated `.claude/skills/unslop/SKILL.md`, `CLAUDE.md`, `.claude-plugin/plugin.json`, `.cursor/rules/unslop.mdc`, `.cursor/mcp.json`, `.cursorrules`, `.clinerules`, `.windsurfrules`, `.github/copilot-instructions.md`, `.vscode/mcp.json`, `.zed/settings.json`, and `opencode.json`.

MCP handshake and tools/list verified. Tools: unslop_audit, unslop_list_presets, unslop_extract_dna, unslop_apply_preset, unslop_refactor_plan. The current chat has not hot-loaded the server tool namespace; reload/reopen the trusted project session to load the project config.

Full machine-readable results: `artifacts/unslop-audit.json`.

A second audit after the responsive fixes also returned 36/100 (F), 235 errors and 646 warnings across 121 files. See `unslop-audit-final.json`. Hallmark’s sloplint command-line entrypoint was also verified.

## Requested reinstall verification

Reran the exact project-local Hallmark installation successfully (exit 0). Reran `npx -y unslop-mcp@latest init` successfully (exit 0); every managed file was unchanged. AGENTS.md was byte-for-byte unchanged with one managed block. Reran `npx -y unslop-mcp audit .`; the score remained 36/100 (F). Audit exit 1 indicates findings, not installation failure. Logs: `hallmark-install.log`, `unslop-install.log`, `unslop-audit.txt`.
