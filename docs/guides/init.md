# Init Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.init` initializes the NinjArchi project structure for enterprise architecture governance, creating the foundational directory layout and global artifacts needed before any project work begins.

---

## Purpose

Every NinjArchi project needs a consistent directory structure to organise architecture artifacts, maintain cross-project governance, and enable commands to locate templates and scripts. Without initialization, commands cannot find project directories, generate document IDs, or apply global principles.

The `/ninjarchi.init` command **creates the foundational structure** that:

- Establishes the `projects/` root directory for all architecture work
- Creates `000-global/` for cross-project artifacts (principles, policies, external references)
- Sets up subdirectories for organisation-wide policies and external documents
- Provides clear next steps to guide users into their first project
- Ensures all subsequent NinjArchi commands can locate and create artifacts correctly

---

## Inputs

| Artifact | Requirement | What It Provides |
|----------|-------------|------------------|
| None | N/A | This command has no prerequisites -- it is the starting point |

> **Note**: This is typically the first NinjArchi command you run. No existing artifacts or project structure is needed.

---

## Command

```bash
/ninjarchi.init
```

Outputs: Console output only (directory structure created, next steps displayed). No governance artifact file is produced.

---

## Output Structure

| Item | Contents |
|------|----------|
| **projects/** | Root directory for all architecture projects |
| **projects/000-global/** | Cross-project artifacts shared across all projects |
| **projects/000-global/policies/** | Organisation-wide policies and standards |
| **projects/000-global/external/** | External reference documents (regulations, frameworks, vendor materials) |
| **Console output** | Directory tree visualisation and numbered next steps |

---

## Workflow Position

The init command is the entry point for all NinjArchi work -- everything starts here:

```text
              ┌─────────────────────┐
              │    /ninjarchi.init     │
              └──────────┬──────────┘
                         │
            ┌────────────┼────────────┐
            ▼            ▼            ▼
     ┌────────────┐ ┌──────────┐ ┌──────────────┐
     │ /ninjarchi    │ │ /ninjarchi  │ │   /ninjarchi    │
     │.principles │ │ .plan    │ │.stakeholders │
     └────────────┘ └──────────┘ └──────────────┘
            │
            ▼
     ┌────────────┐
     │ /ninjarchi    │
     │  .start    │
     └────────────┘
```

**Best Practice**: Run `/ninjarchi.init` once when starting a new repository or workspace. After initialization, proceed to `/ninjarchi.principles` to establish governance foundations, or `/ninjarchi.start` for a guided onboarding experience.

---

## Example Usage

### Basic Initialization

```bash
/ninjarchi.init
```

### Initialize and Follow Up

```bash
# Step 1: Initialize the project structure
/ninjarchi.init

# Step 2: Create global architecture principles
/ninjarchi.principles Create architecture principles for our organisation

# Step 3: Start your first project
/ninjarchi.stakeholders Analyze stakeholders for Medicare Appointment System
```

### Re-running on an Existing Structure

```bash
# If projects/ already exists, the command will inform you and ask
# whether to continue -- it will not overwrite existing artifacts
/ninjarchi.init
```

---

## Tips

- **Run once per repository**: The init command only needs to run once. Subsequent NinjArchi commands create individual project directories (001-*, 002-*) automatically via the `create-project.sh` helper script.

- **Start with principles**: After initialization, `/ninjarchi.principles` creates the global architecture principles document (`NRC-000-PRIN-v1.0.md`) in `000-global/`. This document governs all subsequent projects.

- **Use /ninjarchi.start for guided onboarding**: If you are new to NinjArchi, run `/ninjarchi.start` after init for a guided walkthrough that helps you choose the right commands for your project.

- **Safe to re-run**: If the `projects/` directory already exists, the command detects this and asks before proceeding. It will not overwrite existing artifacts.

- **Place external documents early**: After init, add any existing architecture documents, regulations, or vendor materials to `projects/000-global/external/`. NinjArchi commands will read these to inform artifact generation.

- **This is for the plugin workflow**: If you are using the CLI (`ninjarchi init`), the CLI handles initialization differently by also scaffolding `.ninjarchi/` directories. The `/ninjarchi.init` slash command is specifically for the Claude Code plugin workflow.

---

## Follow-On Commands

After initializing the project structure, typical next steps include:

| Command | Purpose |
|---------|---------|
| `/ninjarchi.principles` | Create global architecture principles that govern all projects |
| `/ninjarchi.plan` | Plan your architecture engagement and identify which commands to run |
| `/ninjarchi.stakeholders` | Analyze stakeholders for your first project |
| `/ninjarchi.start` | Guided onboarding walkthrough for new NinjArchi users |

---

## Output Example

```text
NinjArchi project structure initialized:

projects/
├── 000-global/
│   ├── policies/   (organization-wide policies)
│   └── external/   (external reference documents)

Next steps:
1. Run /ninjarchi.principles to create architecture principles
2. Run /ninjarchi.stakeholders to analyze stakeholders for a project
3. Run /ninjarchi.requirements to create requirements

Individual projects will be created automatically in numbered
directories (001-*, 002-*).
```

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

