# Quickstart Guide

This guide gets you from zero to your first NinjArchi output in under 5 minutes using **Claude Code** — the primary integration.

If you are using Copilot, Kiro, or Amazon Q, the commands are identical — only the invocation prefix differs. See the [Plugin Usage Guide](../guides/plugin-usage-guide.md).

---

## Step 1: Initialise a project

Open Claude Code in your workspace and run:

```text
/ninjarchi.init
```

This creates a `projects/` directory structure:

```
projects/
└── 001-my-project/
    ├── context.md          ← Your living project context
    ├── decisions/          ← ADR files
    ├── diagrams/           ← Architecture diagrams
    └── research/           ← Cloud and vendor research
```

---

## Step 2: Describe your project context

Edit `projects/001-my-project/context.md` with a brief description of what you are building. This is the input every NinjArchi command reads automatically.

**Example context:**
```markdown
# Project: SmartGrants Portal

Australian Government grants management platform.
- Agency: Department of Industry
- Classification: OFFICIAL: Sensitive
- Cloud: AWS ap-southeast-2 (IRAP PROTECTED)
- Key obligations: Privacy Act 1988 (APPs), DTA Digital Service Standard v2.0, Essential Eight ML2
- Tech stack: React, Node.js, PostgreSQL on RDS, S3
```

---

## Step 3: Run your first governance command

```text
/ninjarchi.hld-review
```

NinjArchi reads your `context.md` and any existing artefacts, then produces a structured High-Level Design Review with ARB verdict (Approved / Approved with Conditions / Rejected).

**Output saved as:** `NRC-001-HLDR-v1.0.md`

---

## Step 4: Chain to a compliance command

```text
/ninjarchi.au-essential8
```

NinjArchi reads the HLD review output and assesses your architecture against the ACSC Essential Eight Maturity Model (Levels 0–3).

**Output saved as:** `NRC-001-E8-v1.0.md`

---

## Step 5: Generate a risk register

```text
/ninjarchi.risk
```

NinjArchi reads all prior artefacts and builds an ISO 31000:2018 aligned risk register with 5×5 scoring and APRA CPS 230 severe-but-plausible scenarios.

**Output saved as:** `NRC-001-RISK-v1.0.md`

---

## Command execution model

Every command follows the same 4-step pipeline:

```mermaid
graph LR
    A["1. The Brain<br/>(command .md)"] --> B["2. The Harvest<br/>(reads NRC-* artefacts)"]
    B --> C["3. The Skeleton<br/>(output template .md)"]
    C --> D["4. The Pour<br/>(writes NRC-PID-TYPE-v1.0.md)"]
```

- **The Brain** — the command file defines the persona, reasoning steps, and evaluation framework
- **The Harvest** — NinjArchi automatically reads your project artefacts for context
- **The Skeleton** — the matching output template enforces document structure
- **The Pour** — the final artefact is written with the NRC naming convention

---

## Common next steps

| Goal | Command |
|------|---------|
| Generate requirements | `/ninjarchi.requirements` |
| Cloud hosting research | `/ninjarchi.aws-research` or `/ninjarchi.azure-research` |
| Privacy impact assessment | `/ninjarchi.au-pia` |
| IRAP readiness assessment | `/ninjarchi.au-irap` |
| Strategic business case | `/ninjarchi.sbc` |
| FinOps / TCO model | `/ninjarchi.finops` |
| Agile backlog | `/ninjarchi.backlog` |

→ **Next:** [Build Your First Architecture End-to-End](./first-architecture.md)

→ **All commands:** see the [Command Reference](../../ninjarchi-claude/docs/guides/) or type `/ninjarchi.start` for an interactive decision tree.
