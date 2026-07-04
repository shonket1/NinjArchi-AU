# Upgrading NinjArchi

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

How to upgrade the NinjArchi CLI and update your existing projects.

---

## Step 1: Upgrade the CLI

```bash
# If installed with pip:
pip install --upgrade git+https://github.com/shonket1/ninjarchi.git

# If installed with uv:
uv tool upgrade ninjarchi-cli --from git+https://github.com/shonket1/ninjarchi.git

# Verify the new version:
ninjarchi --help
```

---

## Step 2: Update Your Existing Project

Navigate to your existing NinjArchi project directory and re-run init with `--here`:

```bash
cd /path/to/your-existing-project

# Re-initialize in place (updates commands, templates, scripts)
ninjarchi init --here
```

### What Gets Updated

| Updated | Preserved |
|---------|-----------|
| Skills (`.agents/skills/`) | Project data (`projects/`) |
| Default templates (`.ninjarchi/templates/`) | Custom templates (`.ninjarchi/templates-custom/`) |
| Helper scripts (`.ninjarchi/scripts/`) | |
| Documentation and guides (`docs/`) | |
| `VERSION`, `CHANGELOG.md` | |

> **Note:** For Claude Code users, commands and agents are provided by the NinjArchi plugin and update automatically via the marketplace. No `ninjarchi init` needed.

> **Note:** For Gemini CLI users, use the NinjArchi extension (`gemini extensions install https://github.com/shonket1/ninjarchi-gemini`). Updates via `gemini extensions update ninjarchi`.

> **Note:** `README.md` will be overwritten. If you've customized it, back it up first:
>
> ```bash
> cp README.md README.md.bak
> ninjarchi init --here
> mv README.md.bak README.md
> ```

### Options

| Flag | Description |
| `--minimal` | Skip updating docs and guides |

---

## Step 3 (Optional): Migrate Legacy Filenames

If upgrading from **v0.x** to **v1.x**, your project artifacts may use old-style filenames (e.g., `requirements.md`, `stakeholder-drivers.md`). NinjArchi v1.x uses standardized Document IDs:

```text
Old: requirements.md
New: NRC-001-REQ-v1.0.md
```

Run the migration script to rename files automatically:

```bash
# Preview changes first (no files modified)
.ninjarchi/scripts/bash/migrate-filenames.sh --all --dry-run

# Apply the migration
.ninjarchi/scripts/bash/migrate-filenames.sh --all
```

The script:

- Creates timestamped backups before making changes
- Skips files that are already migrated
- Handles subdirectories (decisions, diagrams, wardley-maps, etc.)
- Moves legacy locations (e.g., `.ninjarchi/memory/principles.md` to `projects/000-global/`)

See the [migration guide](migration.md) for the complete filename mapping table and advanced options.

---

## Checking Your Version

```bash
# Check installed CLI version
ninjarchi --help

# Check project version (in an NinjArchi project directory)
cat VERSION
```

---

## Troubleshooting

### "Directory already exists" error

Use `--here` (or `.`) to update an existing project in place:

```bash
# These are equivalent:
ninjarchi init --here
ninjarchi init .
```

### Commands not updating

Make sure you upgraded the CLI first (Step 1), then re-ran init (Step 2). The init command copies the latest commands from the installed package.

### Custom templates lost

Custom templates in `.ninjarchi/templates-custom/` are preserved across upgrades. Only default templates in `.ninjarchi/templates/` are refreshed. If you edited files in `.ninjarchi/templates/` directly (instead of `.ninjarchi/templates-custom/`), those edits will be overwritten. Use `/ninjarchi.customize` to set up the override workflow:

```bash
/ninjarchi.customize requirements   # Copy template for safe customization
```

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

