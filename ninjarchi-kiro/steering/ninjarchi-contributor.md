# NinjArchi Contributor — Kiro Steering File

> Copy this file to `.kiro/steering/` when **contributing to the NinjArchi toolkit itself**
> (not when using NinjArchi on a client project).
> This gives Kiro persistent understanding of the codebase architecture and development rules.

---

## Repository Structure

```
ninjarchi/
├── ninjarchi-claude/          # Source of truth — Claude Code plugin
│   ├── commands/              # Slash command prompts (*.md with YAML frontmatter)
│   ├── agents/                # Autonomous agents for heavy research commands
│   ├── skills/                # Auto-invoked reference skills (SKILL.md per skill)
│   ├── templates/             # Document templates
│   ├── hooks/                 # Claude Code hooks (*.mjs)
│   └── docs/guides/           # Command usage guides
├── ninjarchi-kiro/            # Kiro agentic platform
│   ├── specs/                 # Generated command specs (from converter.py)
│   ├── steering/              # Persistent context files (NEVER overwritten)
│   ├── powers/                # Composable capability modules (NEVER overwritten)
│   ├── skills/                # Reference skills (partially generated)
│   ├── subagents/             # Kiro custom subagents (NEVER overwritten)
│   └── docs/kiro/             # Kiro-specific docs (NEVER overwritten)
├── ninjarchi-gemini/          # Generated — Gemini CLI extension
├── ninjarchi-copilot/         # Generated — GitHub Copilot
├── ninjarchi-amazon-q/        # Amazon Q Developer (supported until Apr 2027)
├── ninjarchi-codex/           # Generated — Codex CLI
├── ninjarchi-opencode/        # Generated — OpenCode CLI
├── src/ninjarchi_cli/         # Python CLI (ninjarchi init, ninjarchi check)
└── scripts/
    ├── converter.py           # Generates all non-Claude platform formats
    ├── fix_ghost_commands.py  # Bulk command alias fixer
    └── cleanup_legacy_guides.py
```

---

## Golden Rules for Contributors

1. **`ninjarchi-claude/commands/` is the source of truth** — always edit here, never in generated dirs.
2. **Run `python scripts/converter.py`** after any command, agent, or guide change to propagate to all platforms.
3. **Never edit generated directories directly**: `ninjarchi-gemini/`, `ninjarchi-copilot/`, `ninjarchi-codex/`, `ninjarchi-opencode/`.
4. **`ninjarchi-kiro/steering/`, `powers/`, `subagents/`, `docs/kiro/`** are Kiro-specific — the converter does NOT touch them. Edit directly.
5. **All financial figures use AUD ($)** — never AUD or USD without explicit context.
6. **Australian English only** — "organised", "authorise", "recognise", "programme".
7. **NinjArchi** — always TitleCase, never NinjArchi or NINJARCHI.

---

## Adding a New Command

1. Create `ninjarchi-claude/commands/{name}.md` with YAML frontmatter
2. Create `ninjarchi-claude/templates/{name}-template.md`
3. Create `ninjarchi-claude/docs/guides/{name}.md`
4. If research-heavy (>10 web calls): also create `ninjarchi-claude/agents/ninjarchi-{name}.md`
5. Run `python scripts/converter.py`
6. Update `COMMAND_DETAILS.md`, `FEATURE-SPEC-MAPPING.md`, `DEPENDENCY-MATRIX.md`

---

## Command Naming Convention (v5.0 AU Standard)

| Category | Pattern | Examples |
|----------|---------|---------|
| Core workflow | `/ninjarchi.{name}` | `init`, `plan`, `requirements`, `risk` |
| AU Government | `/ninjarchi.au-{name}` | `au-dta`, `au-essential8`, `au-irap`, `au-privacy` |
| Procurement | `/ninjarchi.{name}` | `buyict`, `austender-search`, `evaluate` |
| Security | `/ninjarchi.{name}` | `secure`, `ism`, `atrs` |

> **Ghost commands** (non-existent aliases) to avoid: `au-data-sovereignty` → use `secure`; `aus-gov-atrs` → use `atrs`; `pia` → use `au-privacy`.

---

## Version Management

- **Plugin version** (independent): `ninjarchi-claude/VERSION` → `plugin.json`
- **CLI version**: `VERSION` → `pyproject.toml`
- **Extension versions** track plugin: run `scripts/bump-version.sh {X.Y.Z}` to update all 13 files

---

## Converter Pipeline

`scripts/converter.py` → reads `ninjarchi-claude/commands/*.md` → outputs:
- Codex: `.codex/prompts/ninjarchi.*.md`
- OpenCode: `.opencode/commands/ninjarchi.*.md`
- Gemini: `ninjarchi-gemini/commands/ninjarchi/*.toml`
- Copilot: `ninjarchi-copilot/prompts/ninjarchi-*.prompt.md`
- Kiro: `ninjarchi-kiro/specs/*.spec.md`
