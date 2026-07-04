# NinjArchi Documentation

Complete documentation for NinjArchi — Australian-first Enterprise Architecture Governance toolkit.
68 slash commands across Claude Code, Kiro, GitHub Copilot, Gemini CLI, Amazon Q, Codex, and OpenCode.

---

## How the toolkit works

- **[Execution Logic](LOGIC.md)** — How commands, templates, agents, skills, and hooks work together (the Brain + Skeleton model)
- **[Extensibility Architecture](EXTENSIBILITY_ARCHITECTURE.md)** — How to add hooks, skills, scripts, and new commands
- **[Workflow Diagrams](WORKFLOW-DIAGRAMS.md)** — Mermaid dependency graphs for all 6 project paths
- **[Security Policy](security.md)** — Vulnerability reporting, credential protection, extension security

---

## Platform documentation

| Platform | Folder | Documentation |
|----------|--------|--------------|
| Claude Code | `ninjarchi-claude/` | [Getting Started](getting-started/installation.md) |
| Kiro | `ninjarchi-kiro/` | [Kiro README](../ninjarchi-kiro/README.md) · [Cheat Sheet](../ninjarchi-kiro/docs/kiro/kiro-cheat-sheet.md) · [Q → Kiro migration](../ninjarchi-kiro/docs/kiro/q-to-kiro-migration.md) |
| GitHub Copilot | `ninjarchi-copilot/` | [Getting Started](getting-started/installation.md#github-copilot) |
| Gemini CLI | `ninjarchi-gemini/` | [Getting Started](getting-started/installation.md#gemini-cli) |
| Amazon Q | `ninjarchi-amazon-q/` | [Getting Started](getting-started/installation.md#amazon-q) |

---

## Getting started

1. [Installation](getting-started/installation.md) — Install NinjArchi in your IDE
2. [Quickstart](getting-started/quickstart.md) — Run your first command in under 5 minutes
3. [First architecture](getting-started/first-architecture.md) — End-to-end walkthrough using 14 commands

---

## Command guides (all 68 commands)

Full guide index: **[docs/guides/README.md](guides/README.md)**

### By category

| Category | Key commands |
|----------|-------------|
| **Foundation** | `init`, `start`, `principles`, `stakeholders`, `risk`, `onboard` |
| **Business justification** | `sbc`, `strategy`, `roadmap`, `plan`, `narrative` |
| **Requirements & data** | `requirements`, `data-model`, `datascout`, `data-mesh-contract`, `dfd` |
| **Design & research** | `diagram`, `wardley`, `adr`, `research`, `aws-research`, `azure-research`, `gcp-research`, `hld-review`, `dld-review`, `framework`, `platform-design` |
| **AU compliance** | `secure`, `ism`, `au-essential8`, `au-dta`, `au-privacy`, `au-ai-ethics`, `atrs`, `au-soci`, `au-tga-samd`, `au-irap`, `cps-230`, `au-cdr`, `au-tdif`, `au-cpr`, `conformance`, `framework-comparison` |
| **Procurement** | `buyict`, `austender-search`, `statement-of-work`, `evaluate` |
| **Delivery** | `backlog`, `devops`, `mlops`, `finops`, `operationalize`, `traceability`, `analyze`, `health`, `principles-compliance`, `maturity-model` |
| **Reporting** | `deck`, `glossary`, `docs-site`, `scaffold-template`, `theme-manager`, `board-export`, `cmdb-export` |

---

## Architecture

- **[architecture/](architecture/)** — Detailed architecture documents, ecosystem overview, dependency matrix

---

## About

- **[about/](about/)** — About the project and Presira AI

---

## Governance

- **[governance/](governance/)** — Regulatory framework documentation, data sovereignty
- **[community/](community/)** — Contributing, roadmap, community

---

## Examples

- **[examples/](examples/)** — Worked examples across different project types

---

## Kiro-specific reference

| Resource | Purpose |
|----------|---------|
| [`ninjarchi-kiro/steering/`](../ninjarchi-kiro/steering/) | 8 persistent context files — copy to `.kiro/steering/` |
| [`ninjarchi-kiro/powers/`](../ninjarchi-kiro/powers/) | 9 on-demand capability modules (RAG scorecards, gate checks) |
| [`ninjarchi-kiro/subagents/`](../ninjarchi-kiro/subagents/) | 3 autonomous agents (sovereignty, CPS 230, procurement) |
| [`ninjarchi-kiro/skills/`](../ninjarchi-kiro/skills/) | 7 auto-activating reference skills |
| [`ninjarchi-kiro/specs/`](../ninjarchi-kiro/specs/) | 68 generated Kiro spec files (one per command) |

---

> **All outputs are AI-generated. Review by qualified human experts before any regulatory submission, board decision, or tender use.**
