# NinjArchi Extensibility Architecture

This document explains how to extend NinjArchi: how to add new hooks, teach the AI a new diagram format via skills, add scripts, and propagate changes to all platforms.

---

## 1. Hooks (`ninjarchi-claude/hooks/`)

Hooks are interceptors that sit between the user's prompt and the AI's response. They enforce governance rules automatically without user action.

### Available hooks

| File | Lifecycle | Purpose |
|------|-----------|---------|
| `secret-detection.mjs` | Pre-prompt | Scans the user's prompt for API keys, passwords, AWS keys, and high-entropy strings. Blocks the LLM call entirely if detected. |
| `validate-nrc-filename.mjs` | Pre-file-write | Intercepts file system writes. Blocks any filename that does not match `NRC-{PID}-{TYPE}-v{VERSION}.md`. |
| `validate-wardley-math.mjs` | Post-generation | Parses generated Wardley Maps to ensure X/Y axis coordinates are logically valid before rendering. |
| `governance-scan.mjs` | Post-generation | Scans final output for banned legacy acronyms or ghost commands. Triggers regeneration if detected. |

### Hook execution rules

- Hooks are registered in `ninjarchi-claude/hooks/hooks.json` under the lifecycle event: `pre_prompt`, `pre_file_write`, or `post_generation`.
- A hook that exits `0` allows the LLM to proceed.
- A hook that exits `>0` blocks execution and returns an error to the user.
- Claude Code executes hooks as Node.js (`.mjs`) natively.

### Adding a new hook

1. Create `ninjarchi-claude/hooks/my-new-hook.mjs`
2. Register it in `hooks.json` under the relevant lifecycle event
3. Exit `0` to pass, exit `1` with a descriptive message to block
4. Keep hooks fast — they run synchronously on every interaction

### Kiro hooks

`ninjarchi-kiro/hooks/` is the Kiro-native equivalent. Sample hook files are not yet shipped — see the README in that folder for the recommended on-save and on-commit patterns.

---

## 2. Skills (`ninjarchi-claude/skills/`)

Skills are localised, dense knowledge bases injected into the AI only when needed. They prevent bloating the system prompt by loading specialised context only when the trigger criteria are matched.

### Directory structure

```
ninjarchi-claude/skills/
└── mermaid-syntax/
    ├── SKILL.md             ← YAML frontmatter: trigger criteria + brief instruction
    └── references/          ← Markdown examples for few-shot prompting
        ├── c4-context.md
        ├── sequence.md
        └── deployment.md
```

- **`SKILL.md`** — YAML frontmatter defines when to load this skill (e.g., on `.mmd` files, on "draw a C4 diagram"). The body provides brief instructions.
- **`references/`** — Perfect, human-written examples. LLMs learn best via few-shot prompting; 5–10 well-formed examples eliminate syntax hallucinations.

### Available skills (Claude)

| Skill | Triggers on |
|-------|------------|
| `mermaid-syntax/` | `.mmd` files, C4/diagram requests |
| `wardley-mapping/` | Wardley map discussions |
| `plantuml-syntax/` | PlantUML files |
| `apra-cps-reference/` | CPS 230/234, SOCI Act artifacts |
| `aus-compliance-reference/` | Essential Eight, DSS, ISM artifacts |
| `au-procurement-reference/` | SOW, evaluation, BuyICT artifacts |
| `architecture-workflow/` | Getting started, workflow questions |

### Adding a new skill

1. Create `ninjarchi-claude/skills/{skill-name}/SKILL.md` with YAML frontmatter:
   ```yaml
   ---
   name: skill-name
   description: Activate when user asks about X or works on Y files.
   ---
   ```
2. Add 5–10 reference examples to `ninjarchi-claude/skills/{skill-name}/references/`
3. Run `python scripts/converter.py` to propagate to other platforms

---

## 3. Scripts (`ninjarchi-kiro/scripts/`)

Scripts handle physical repository management — bridging the gap between AI text generation and the actual filesystem.

### Available scripts

| Script | Purpose |
|--------|---------|
| `bash/create-project.sh` / `python/create-project.py` | Scaffolds numbered project directories (`projects/001-name/`), copies mandatory templates, initialises `.gitignore` rules |
| `bash/generate-document-id.sh` / `python/generate-document-id.py` | Assigns strict IDs (`NRC-001-REQ-v1.2`) by parsing existing files, preventing naming collisions |
| `bash/detect-stale-artifacts.sh` | Scans `projects/` — if a HLD was modified after a PIA was generated, flags the PIA as stale and prompts re-run |
| `bash/list-projects.sh` / `python/list-projects.py` | Lists all projects with artifact counts and completion status |
| `bash/migrate-filenames.sh` | Migrates legacy filenames to the current `NRC-*` convention |
| `bash/check-prerequisites.sh` | Checks all required tools are installed (Node.js, Python, git) |

### Language parity rule

Every Bash script must have a Python equivalent. This ensures the toolkit works on Windows (PowerShell/Python), macOS (bash/Python), and Linux (bash/Python) enterprise workstations.

### Agent integration

Scripts output clean JSON to `stdout` so the LLM can parse success/failure state:
```json
{"status": "success", "id": "NRC-002-REQ-v1.0", "path": "projects/002-project/"}
```

---

## 4. The Converter Pipeline (`scripts/converter.py`)

The converter maintains consistency across all 5 platforms from a single source of truth.

```
ninjarchi-claude/commands/*.md  ←  Source of truth
        │
        ▼  scripts/converter.py
        ├── ninjarchi-kiro/specs/*.spec.md
        ├── ninjarchi-copilot/prompts/*.prompt.md
        ├── ninjarchi-gemini/commands/ninjarchi/*.toml
        ├── ninjarchi-codex/.codex/prompts/ninjarchi.*.md
        └── ninjarchi-opencode/.opencode/commands/ninjarchi.*.md
```

**Never edit generated directories directly.** Always edit `ninjarchi-claude/commands/`, then run `python scripts/converter.py`.

The converter **never touches** these Kiro-specific handcrafted directories:
- `ninjarchi-kiro/steering/`
- `ninjarchi-kiro/powers/`
- `ninjarchi-kiro/subagents/`
- `ninjarchi-kiro/docs/kiro/`

---

## 5. Adding a New Command (Full Checklist)

1. Create `ninjarchi-claude/commands/{name}.md` with YAML frontmatter and 9-section pipeline
2. Create `ninjarchi-claude/templates/{name}-template.md`
3. Create `ninjarchi-claude/docs/guides/{name}.md`
4. If research-heavy (>10 web calls): create `ninjarchi-claude/agents/ninjarchi-{name}.md`
5. Run `python scripts/converter.py` — propagates to all 5 platforms
6. Update `COMMAND_DETAILS.md`, `FEATURE-SPEC-MAPPING.md`, `DEPENDENCY-MATRIX.md`
7. If the command has a Kiro-specific power or subagent: create those in `ninjarchi-kiro/powers/` or `ninjarchi-kiro/subagents/` manually

See [`ninjarchi-kiro/steering/ninjarchi-contributor.md`](../ninjarchi-kiro/steering/ninjarchi-contributor.md) for the full contributor golden rules.
