# File Migration Playbook

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`migrate-filenames.sh` converts legacy NinjArchi filenames to the standardized Document ID naming convention.

> **Platform note**: This migration script requires a bash shell (Linux, macOS, or Windows via Git Bash / WSL). It is a one-time migration utility and does not affect day-to-day NinjArchi command usage.

---

## Overview

NinjArchi uses standardized Document IDs for all artifacts:

```text
NRC-{PROJECT_ID}-{TYPE}-v{VERSION}.md
```

Examples:

- `NRC-001-REQ-v1.0.md` - Requirements for project 001
- `NRC-001-ADR-001-v1.0.md` - First ADR for project 001
- `NRC-000-PRIN-v1.0.md` - Global architecture principles

---

## Command

```bash
# Single project
${CLAUDE_PLUGIN_ROOT}/scripts/bash/migrate-filenames.sh projects/001-my-project

# Dry run (preview changes)
${CLAUDE_PLUGIN_ROOT}/scripts/bash/migrate-filenames.sh projects/001-my-project --dry-run

# All projects
${CLAUDE_PLUGIN_ROOT}/scripts/bash/migrate-filenames.sh --all

# Global directory only
${CLAUDE_PLUGIN_ROOT}/scripts/bash/migrate-filenames.sh --global
```

---

## Options

| Option | Description |
|--------|-------------|
| `--dry-run` | Preview changes without modifying files |
| `--all` | Migrate all projects in `projects/` directory |
| `--global` | Migrate only `projects/000-global/` |
| `--force` | Overwrite existing files if they exist |
| `--no-backup` | Skip creating backup (not recommended) |
| `--help`, `-h` | Show help message |

---

## File Mappings

### Core Documents

| Old Filename | Type Code | New Filename |
|--------------|-----------|--------------|
| `requirements.md` | REQ | `NRC-{PID}-REQ-v1.0.md` |
| `stakeholder-drivers.md` | STKE | `NRC-{PID}-STKE-v1.0.md` |
| `stakeholder-analysis.md` | STKE | `NRC-{PID}-STKE-v1.0.md` |
| `risk-register.md` | RISK | `NRC-{PID}-RISK-v1.0.md` |
| `sbc.md` | SBC | `NRC-{PID}-SBC-v1.0.md` |
| `data-model.md` | DATA | `NRC-{PID}-DATA-v1.0.md` |
| `research-findings.md` | RSCH | `NRC-{PID}-RSCH-v1.0.md` |
| `traceability-matrix.md` | TRAC | `NRC-{PID}-TRAC-v1.0.md` |
| `analysis-report.md` | ANALYSIS | `NRC-{PID}-ANALYSIS-v1.0.md` |

### Global Documents (000-global)

| Old Filename | Type Code | New Filename |
|--------------|-----------|--------------|
| `architecture-principles.md` | PRIN | `NRC-000-PRIN-v1.0.md` |
| `principles.md` | PRIN | `NRC-000-PRIN-v1.0.md` |

### Strategy & Operations

| Old Filename | Type Code | New Filename |
|--------------|-----------|--------------|
| `project-plan.md` | PLAN | `NRC-{PID}-PLAN-v1.0.md` |
| `roadmap.md` | ROAD | `NRC-{PID}-ROAD-v1.0.md` |
| `backlog.md` | BKLG | `NRC-{PID}-BKLG-v1.0.md` |
| `devops-strategy.md` | DEVOPS | `NRC-{PID}-DEVOPS-v1.0.md` |
| `mlops-strategy.md` | MLOPS | `NRC-{PID}-MLOPS-v1.0.md` |
| `finops-strategy.md` | FINOPS | `NRC-{PID}-FINOPS-v1.0.md` |
| `operational-readiness.md` | OPS | `NRC-{PID}-OPS-v1.0.md` |
| `servicenow-design.md` | SNOW | `NRC-{PID}-SNOW-v1.0.md` |
| `platform-design.md` | PLAT | `NRC-{PID}-PLAT-v1.0.md` |

### Procurement

| Old Filename | Type Code | New Filename |
|--------------|-----------|--------------|
| `sow.md` | SOW | `NRC-{PID}-SOW-v1.0.md` |
| `dos-requirements.md` | DOS | `NRC-{PID}-DOS-v1.0.md` |
| `digital-marketplace-dos.md` | DOS | `NRC-{PID}-DOS-v1.0.md` |
| `gcloud-requirements.md` | GCLD | `NRC-{PID}-GCLD-v1.0.md` |
| `gcloud-clarification-questions.md` | GCLC | `NRC-{PID}-GCLC-v1.0.md` |
| `evaluation-criteria.md` | EVAL | `NRC-{PID}-EVAL-v1.0.md` |

### Compliance

| Old Filename | Type Code | New Filename |
|--------------|-----------|--------------|
| `dss-review.md` | DSS | `NRC-{PID}-DSS-v1.0.md` |
| `dss-assessment.md` | DSS | `NRC-{PID}-DSS-v1.0.md` |
| `ukgov-secure-by-design.md` | SECD | `NRC-{PID}-SECD-v1.0.md` |
| `secure-by-design.md` | SECD | `NRC-{PID}-SECD-v1.0.md` |
| `ism.md` | SECD-DoD | `NRC-{PID}-ISM-v1.0.md` |
| `ai-playbook-assessment.md` | AIPB | `NRC-{PID}-AIPB-v1.0.md` |
| `atrs-record.md` | ATRS | `NRC-{PID}-ATRS-v1.0.md` |
| `aiaf.md` | JSP936 | `NRC-{PID}-AIAF-v1.0.md` |
| `dpia.md` | PIA | `NRC-{PID}-PIA-v1.0.md` |
| `principles-compliance-assessment.md` | PRIN-COMP | `NRC-{PID}-PRIN-COMP-v1.0.md` |

### Reviews

| Old Filename | Type Code | New Filename |
|--------------|-----------|--------------|
| `hld-review.md` | HLDR | `NRC-{PID}-HLDR-v1.0.md` |
| `dld-review.md` | DLDR | `NRC-{PID}-DLDR-v1.0.md` |

### Other

| Old Filename | Type Code | New Filename |
|--------------|-----------|--------------|
| `PROJECT-STORY.md` | STORY | `NRC-{PID}-STORY-v1.0.md` |

---

## Subdirectory Handling

### Multi-Instance Documents

Files in these subdirectories are renamed with sequence numbers:

| Subdirectory | Type Code | New Pattern |
|--------------|-----------|-------------|
| `decisions/` | ADR | `NRC-{PID}-ADR-{NNN}-v1.0.md` |
| `diagrams/` | DIAG | `NRC-{PID}-DIAG-{NNN}-v1.0.md` |
| `wardley-maps/` | WARD | `NRC-{PID}-WARD-{NNN}-v1.0.md` |
| `data-contracts/` | DMC | `NRC-{PID}-DMC-{NNN}-v1.0.md` |
| `research/` | RSCH | `NRC-{PID}-RSCH-{NNN}-v1.0.md` |

### Research Files

Root-level research files are moved to `research/` subdirectory:

| Pattern | Migrated To |
|---------|-------------|
| `research-*.md` | `research/NRC-{PID}-RSCH-{NNN}-v1.0.md` |
| `research.md` | `research/NRC-{PID}-RSCH-{NNN}-v1.0.md` |

### Procurement Subdirectory

Files in `procurement/` are migrated to the project root:

```text
Before:
  projects/001-project/procurement/gcloud-requirements.md
  projects/001-project/procurement/digital-marketplace-dos.md

After:
  projects/001-project/NRC-001-GCLD-v1.0.md
  projects/001-project/NRC-001-DOS-v1.0.md
```

### Reviews Subdirectory

HLD and DLD review files are moved to `reviews/`:

```text
Before:
  projects/001-project/hld-review.md

After:
  projects/001-project/reviews/NRC-001-HLDR-v1.0.md
```

---

## Legacy Locations

### Global Principles

The migration script checks these legacy locations for principles:

| Legacy Location | Migrated To |
|-----------------|-------------|
| `.ninjarchi/memory/architecture-principles.md` | `projects/000-global/NRC-000-PRIN-v1.0.md` |
| `.ninjarchi/memory/principles.md` | `projects/000-global/NRC-000-PRIN-v1.0.md` |

### Root-Level Diagrams

Files matching these patterns are moved to `diagrams/`:

| Pattern | Migrated To |
|---------|-------------|
| `*-diagram.md` | `diagrams/NRC-{PID}-DIAG-{NNN}-v1.0.md` |
| `diagram-*.md` | `diagrams/NRC-{PID}-DIAG-{NNN}-v1.0.md` |

### Root-Level Wardley Maps

Files matching these patterns are moved to `wardley-maps/`:

| Pattern | Migrated To |
|---------|-------------|
| `*-wardley.md` | `wardley-maps/NRC-{PID}-WARD-{NNN}-v1.0.md` |
| `*-map.md` | `wardley-maps/NRC-{PID}-WARD-{NNN}-v1.0.md` |

---

## Date-Suffixed Files

Some compliance files have date suffixes. These are handled specially:

| Pattern | Migrated To |
|---------|-------------|
| `principles-compliance-assessment-YYYY-MM-DD.md` | `NRC-{PID}-PRIN-COMP-v1.0.md` |
| `service-assessment-*-prep.md` | `NRC-{PID}-SVCASS-v1.0.md` |

---

## Backups

By default, the script creates a timestamped backup before making changes:

```text
projects/001-project/.backup/20260128_143022/
├── requirements.md
├── stakeholder-drivers.md
└── risk-register.md
```

Use `--no-backup` to skip backups (not recommended).

---

## Examples

### Preview All Changes

```bash
${CLAUDE_PLUGIN_ROOT}/scripts/bash/migrate-filenames.sh --all --dry-run
```

Output:

```text
[INFO] Migrating project: 001-payment-gateway (ID: 001)
[DRY-RUN] Would rename: requirements.md → NRC-001-REQ-v1.0.md
[DRY-RUN] Would rename: stakeholder-drivers.md → NRC-001-STKE-v1.0.md
[DRY-RUN] Would rename: risk-register.md → NRC-001-RISK-v1.0.md
[DRY-RUN] No changes made
```

### Migrate Global Principles

```bash
${CLAUDE_PLUGIN_ROOT}/scripts/bash/migrate-filenames.sh --global
```

This will:

1. Create `projects/000-global/` if it doesn't exist
2. Check `.ninjarchi/memory/` for legacy principles files
3. Migrate to `projects/000-global/NRC-000-PRIN-v1.0.md`

### Migrate Single Project

```bash
${CLAUDE_PLUGIN_ROOT}/scripts/bash/migrate-filenames.sh projects/001-payment-gateway
```

### Force Overwrite Existing

```bash
${CLAUDE_PLUGIN_ROOT}/scripts/bash/migrate-filenames.sh projects/001-payment-gateway --force
```

---

## Post-Migration Steps

1. **Review backups**: Check `.backup/` directories for original files
2. **Update references**: Search for old filenames in documentation
3. **Run pages command**: Regenerate documentation site with `/ninjarchi.pages`
4. **Commit changes**: Add migrated files to version control

---

## Troubleshooting

### "Cannot extract project ID"

Project directories must follow the pattern `{NNN}-{name}`:

- Valid: `001-payment-gateway`, `002-user-auth`
- Invalid: `payment-gateway`, `project1`

### "Target exists, skipping"

A file with the new name already exists. Use `--force` to overwrite.

### Files Not Migrated

Check that the filename matches a known mapping. The script only migrates recognized NinjArchi artifact names.

---

## Review Checklist

- [ ] Ran `--dry-run` first to preview changes
- [ ] Verified backup directory was created
- [ ] Checked all expected files were migrated
- [ ] Updated cross-references in documentation
- [ ] Regenerated GitHub Pages with `/ninjarchi.pages`
- [ ] Committed changes to version control

---

## Key Principles

1. **Non-destructive**: Original files are backed up before migration
2. **Idempotent**: Already-migrated files are skipped
3. **Predictable**: Consistent naming pattern across all projects
4. **Traceable**: Document IDs enable cross-referencing
