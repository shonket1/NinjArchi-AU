# Getting Started with NinjArchi

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.start` and `/ninjarchi.init` are your entry points to NinjArchi. Start gives you orientation and routes you to the right workflow; init creates the project structure.

---

## Quick Start

```bash
# Step 1: Get oriented — see project status and available commands
/ninjarchi.start

# Step 2: Initialize project structure (if no projects/ directory exists)
/ninjarchi.init

# Step 3: Create architecture principles (prerequisite for most commands)
/ninjarchi.principles
```

---

## `/ninjarchi.start` — Get Oriented

**Inputs**: None required. Optionally provide a focus area.

```bash
# Full onboarding experience
/ninjarchi.start

# Jump to a specific workflow area
/ninjarchi.start new project
/ninjarchi.start procurement
/ninjarchi.start governance review
```

Output: Console only (no file created). This is a navigation aid, not a governance artifact.

### What It Does

1. **Welcome banner** — shows NinjArchi version, command count, and mode
2. **Project detection** — scans `projects/` for existing artifacts and estimates completeness
3. **Tool survey** — checks for connected MCP servers (AWS Knowledge, Microsoft Learn, Google Developer)
4. **Command decision tree** — visual routing guide organised by workflow area
5. **Context-aware recommendations** — suggests 3-5 next steps based on your project maturity
6. **Conversational entry points** — three quick-start paths for common scenarios

### Example Output

```text
NinjArchi — Enterprise Architecture Governance Toolkit
Version 4.7.1 | 68 commands | Plugin mode

Your AI-powered assistant for architecture governance, vendor procurement,
and compliance — all driven by templates and traceability.

Projects
--------
🟢 [001] medicare-appointment (12 artifacts, ~75% complete)
🟠 [002] data-platform   (4 artifacts, ~30% complete)

Global foundations:
  ✓ Architecture Principles (NRC-000-PRIN-v1.0.md)
  ✓ Policies directory
  ✗ No external reference documents

Connected Tools
---------------
✓ AWS Knowledge — AWS service research and architecture patterns
✓ Microsoft Learn — Azure and Microsoft documentation
✗ Google Developer — not connected (GCP research available via web search fallback)

What are you working on?

Starting a new project
├── No project structure?     → /ninjarchi.init
├── Need principles first?    → /ninjarchi.principles
├── Planning phases & gates?  → /ninjarchi.plan
└── Ready to scope?           → /ninjarchi.stakeholders → /ninjarchi.requirements

...

Suggested next steps
--------------------
1. Project [002] data-platform needs attention (30% complete)
2. Run /ninjarchi.research for data-platform to evaluate technology options
3. Run /ninjarchi.health to scan all projects for stale artifacts

How can I help today?

1. "I'm starting a new project"
2. "I need to make an architecture decision"
3. "I want to review existing work"
```

---

## `/ninjarchi.init` — Create Project Structure

**Inputs**: None required.

```bash
# Initialize project structure
/ninjarchi.init
```

Output: Creates `projects/` directory structure. No governance artifact is generated.

### What It Does

1. **Checks for existing structure** — looks for a `projects/` directory in the current working directory
2. **Creates the global directory** — sets up `projects/000-global/` with `policies/` and `external/` subdirectories
3. **Shows next steps** — recommends the first commands to run

### Example Output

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

Individual projects will be created automatically in numbered directories (001-*, 002-*).
```

### Project Structure

After initialization and running a few commands, your project grows into:

```text
projects/
├── 000-global/
│   ├── NRC-000-PRIN-v1.0.md      (architecture principles)
│   ├── policies/                   (organization-wide policies)
│   └── external/                   (external reference documents)
├── 001-project-name/
│   ├── NRC-001-REQ-v1.0.md        (requirements)
│   ├── NRC-001-STKE-v1.0.md       (stakeholder analysis)
│   ├── NRC-001-RISK-v1.0.md       (risk register)
│   └── vendors/                    (vendor evaluations)
└── 002-another-project/
    └── ...
```

Each command automatically creates numbered project directories (001-\*, 002-\*) as needed.

---

## Workflow Paths

`/ninjarchi.start` connects to all five standard NinjArchi workflows:

| Workflow | Entry Point | Key Commands |
|----------|-------------|--------------|
| Standard Delivery | "I'm starting a new project" | `init` → `principles` → `stakeholders` → `requirements` |
| Australian Government | Compliance focus | `service-assessment`, `dss`, `secure`, `ai-playbook` |
| AI/ML Projects | Architecture decisions | `research` → `adr` → `mlops` → `ai-playbook` |
| Cloud Migration | Platform strategy | `aws-research` / `azure-research` → `platform-design` → `wardley` |
| Data Platform | Data architecture | `data-model` → `datascout` → `data-mesh-contract` |

See [WORKFLOW-DIAGRAMS.md](../WORKFLOW-DIAGRAMS.md) for visual workflow diagrams.

---

## Tips

- **Run `/ninjarchi.start` at the beginning of any session** — it gives you a quick snapshot of where things stand and what to do next.
- **Run `/ninjarchi.init` once per repository** — it creates the project structure. Safe to re-run if the structure already exists.
- **Use a focus argument** like `/ninjarchi.start procurement` to skip directly to that section of the decision tree.
- **Principles next** — after init, run `/ninjarchi.principles` as most commands depend on architecture principles.
- **Pairs well with `/ninjarchi.health`** — start gives you navigation, health gives you artifact-level diagnostics.

---

## Related Commands

- `/ninjarchi.principles` — Create architecture principles (run after init)
- `/ninjarchi.plan` — Create project plan with timeline and phases
- `/ninjarchi.health` — Detailed artifact health scan
- `/ninjarchi.customize` — Customize document templates
