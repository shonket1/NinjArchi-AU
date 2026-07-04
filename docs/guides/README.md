# NinjArchi Command Guide Reference

This is the master index for all NinjArchi command guides. Each guide is the "man page" for a specific command — it explains what the command does, what inputs it needs, what artefacts it produces, and how it fits into the broader workflow.

**Quick navigation:** use Ctrl+F to find a command, or browse by category below.

---

## Getting Started

| Guide | What it covers |
|-------|---------------|
| [start.md](./start.md) | Interactive decision tree — which command should I run? |
| [end-to-end-architect-workflow.md](./end-to-end-architect-workflow.md) | Full project lifecycle: from scaffold to governance sign-off |
| [aus-user-guide.md](./aus-user-guide.md) | Architect's guide — IDE workflow, command patterns |
| [aus-business-guide.md](./aus-business-guide.md) | Business/BA guide — value proposition, lifecycle |
| [plugin-usage-guide.md](./plugin-usage-guide.md) | Setting up Claude Code, Copilot, Amazon Q, Kiro, Gemini |
| [mcp-servers.md](./mcp-servers.md) | MCP server configuration and optional plugins |
| [customize.md](./customize.md) | Customising templates for your organisation |
| [hooks.md](./hooks.md) | Claude Code automation hooks reference |
| [security-hooks.md](./security-hooks.md) | Secret detection and file protection hooks |
| [productivity.md](./productivity.md) | Converting NinjArchi Markdown output to Word, PDF, slides |

---

## Strategy & Planning

| Guide | Command | Output |
|-------|---------|--------|
| [strategy.md](./strategy.md) | `/ninjarchi.strategy` | Enterprise Architecture Strategy |
| [sbc.md](./sbc.md) | `/ninjarchi.sbc` | Strategic Business Case (5-Case Model, NSW TPG24-29) |
| [roadmap.md](./roadmap.md) | `/ninjarchi.roadmap` | Technology roadmap |
| [plan.md](./plan.md) | `/ninjarchi.plan` | Project plan |
| [research.md](./research.md) | `/ninjarchi.research` | General research findings |
| [stakeholders.md](./stakeholders.md) | `/ninjarchi.stakeholders` | Stakeholder analysis |
| [wardley.md](./wardley.md) | `/ninjarchi.wardley` | Wardley Map |
| [wardley-climate.md](./wardley-climate.md) | (sub-command) | Wardley Climate Assessment |
| [wardley-doctrine.md](./wardley-doctrine.md) | (sub-command) | Wardley Doctrine Assessment |
| [wardley-gameplay.md](./wardley-gameplay.md) | (sub-command) | Wardley Gameplay Analysis |
| [wardley-value-chain.md](./wardley-value-chain.md) | (sub-command) | Wardley Value Chain |

---

## Architecture & Design

| Guide | Command | Output |
|-------|---------|--------|
| [requirements.md](./requirements.md) | `/ninjarchi.requirements` | Requirements (BR, FR, NFR, DR, INT) |
| [principles.md](./principles.md) | `/ninjarchi.principles` | Architecture Principles |
| [diagram.md](./diagram.md) | `/ninjarchi.diagram` | C4 Context/Container/Component/Deployment diagrams (Mermaid) |
| [dfd.md](./dfd.md) | `/ninjarchi.dfd` | Data Flow Diagram with STRIDE annotations |
| [hld-review.md](./hld-review.md) | `/ninjarchi.hld-review` | High-Level Design Review (ARB verdict) |
| [dld-review.md](./dld-review.md) | `/ninjarchi.dld-review` | Detailed-Level Design Review |
| [design-review.md](./design-review.md) | (overview) | HLD vs DLD comparison guide |
| [adr.md](./adr.md) | `/ninjarchi.adr` | Architecture Decision Record |
| [data-model.md](./data-model.md) | `/ninjarchi.data-model` | Logical data model + PII classification |
| [data-mesh-contract.md](./data-mesh-contract.md) | `/ninjarchi.data-mesh-contract` | Data Mesh contract |
| [platform-design.md](./platform-design.md) | `/ninjarchi.platform-design` | Platform design document |
| [framework.md](./framework.md) | `/ninjarchi.framework` | Architecture framework document |
| [framework-comparison.md](./framework-comparison.md) | `/ninjarchi.framework-comparison` | Framework comparison |
| [maturity-model.md](./maturity-model.md) | `/ninjarchi.maturity-model` | Maturity model assessment |
| [narrative.md](./narrative.md) | `/ninjarchi.narrative` | Architecture narrative / story |

---

## Compliance & Governance

| Guide | Command | Framework |
|-------|---------|-----------|
| [au-irap.md](./au-irap.md) | `/ninjarchi.au-irap` | IRAP Readiness / ISM |
| [au-ism.md](./au-ism.md) | `/ninjarchi.au-ism` | ISM Deep-Dive + PSPF |
| [au-essential8.md](./au-essential8.md) | `/ninjarchi.au-essential8` | ACSC Essential Eight (Levels 0–3) |
| [au-privacy.md](./au-privacy.md) | `/ninjarchi.au-privacy` | Privacy Act 1988 / 13 APPs overview |
| [au-pia.md](./au-pia.md) | `/ninjarchi.au-pia` | Privacy Impact Assessment (full) |
| [au-data-sovereignty.md](./au-data-sovereignty.md) | `/ninjarchi.au-data-sovereignty` | HCF / Sovereignty Assessment |
| [au-dta.md](./au-dta.md) | `/ninjarchi.au-dta` | DTA Digital Service Standard v2.0 |
| [au-ai-ethics.md](./au-ai-ethics.md) | `/ninjarchi.au-ai-ethics` | Australia's 8 AI Ethics Principles |
| [au-aiaf.md](./au-aiaf.md) | `/ninjarchi.au-aiaf` | Commonwealth National AI Assurance Framework |
| [au-nsw-ai.md](./au-nsw-ai.md) | `/ninjarchi.au-nsw-ai` | NSW AI Assurance Framework (AIAF) |
| [au-nsw-daf.md](./au-nsw-daf.md) | `/ninjarchi.au-nsw-daf` | NSW Digital Assurance Framework (DAF) |
| [au-soci.md](./au-soci.md) | `/ninjarchi.au-soci` | SOCI Act 2018 (11 sectors) |
| [au-tga-samd.md](./au-tga-samd.md) | `/ninjarchi.au-tga-samd` | TGA SaMD + ISO 13485 |
| [au-tdif.md](./au-tdif.md) | `/ninjarchi.au-tdif` | TDIF / Digital ID Act 2024 |
| [au-cdr.md](./au-cdr.md) | `/ninjarchi.au-cdr` | Consumer Data Right + FAPI 1.0 |
| [cps-230.md](./cps-230.md) | `/ninjarchi.cps-230` | APRA CPS 230 Operational Risk |
| [conformance.md](./conformance.md) | `/ninjarchi.conformance` | Conformance assessment |
| [principles-compliance.md](./principles-compliance.md) | `/ninjarchi.principles-compliance` | Architecture Principles compliance |
| [traceability.md](./traceability.md) | `/ninjarchi.traceability` | Requirements traceability matrix |

---

## Risk & Security

| Guide | Command | Output |
|-------|---------|--------|
| [risk.md](./risk.md) | `/ninjarchi.risk` | Risk register (ISO 31000:2018) |
| [risk-management.md](./risk-management.md) | (guide) | Risk management workflow guide |

---

## Cloud Research

| Guide | Command | Cloud |
|-------|---------|-------|
| [aws-research.md](./aws-research.md) | `/ninjarchi.aws-research` | AWS (ap-southeast-2/4) |
| [aws-resilience.md](./aws-resilience.md) | `/ninjarchi.aws-resilience` | AWS resilience architecture |
| [azure-research.md](./azure-research.md) | `/ninjarchi.azure-research` | Azure Australian regions |
| [gcp-research.md](./gcp-research.md) | `/ninjarchi.gcp-research` | GCP (australia-southeast1/2) |

---

## Procurement

| Guide | Command | Output |
|-------|---------|--------|
| [au-cpr.md](./au-cpr.md) | `/ninjarchi.au-cpr` | Commonwealth Procurement Rules assessment |
| [buyict.md](./buyict.md) | `/ninjarchi.buyict` | BuyICT panel alignment + RFQ |
| [austender-search.md](./austender-search.md) | `/ninjarchi.austender-search` | AusTender market scan |
| [evaluate.md](./evaluate.md) | `/ninjarchi.evaluate` | Vendor evaluation criteria |
| [statement-of-work.md](./statement-of-work.md) | `/ninjarchi.statement-of-work` | Statement of Work |
| [sow.md](./sow.md) | (guide) | SOW writing guide |
| [finops.md](./finops.md) | `/ninjarchi.finops` | FinOps / 3-year TCO assessment |

---

## Delivery & Operations

| Guide | Command | Output |
|-------|---------|--------|
| [backlog.md](./backlog.md) | `/ninjarchi.backlog` | Product backlog (Epics, Stories, AC) |
| [devops.md](./devops.md) | `/ninjarchi.devops` | DevSecOps pipeline strategy |
| [mlops.md](./mlops.md) | `/ninjarchi.mlops` | MLOps strategy |
| [operationalize.md](./operationalize.md) | `/ninjarchi.operationalize` | Operational readiness |
| [health.md](./health.md) | `/ninjarchi.health` | Project health check |
| [datascout.md](./datascout.md) | `/ninjarchi.datascout` | Data source discovery |

---

## Reporting & Export

| Guide | Command | Output |
|-------|---------|--------|
| [deck.md](./deck.md) | `/ninjarchi.deck` | Presentation / slide deck |
| [narrative.md](./narrative.md) | `/ninjarchi.narrative` | Stakeholder narrative |
| [glossary.md](./glossary.md) | `/ninjarchi.glossary` | Project glossary |
| [board-export.md](./board-export.md) | `/ninjarchi.board-export` | Trello/Linear board export |
| [cmdb-export.md](./cmdb-export.md) | `/ninjarchi.cmdb-export` | CMDB export |
| [docs-site.md](./docs-site.md) | `/ninjarchi.docs-site` | Project docs site generation |

---

## Analysis & Research

| Guide | Command | Output |
|-------|---------|--------|
| [analyze.md](./analyze.md) | `/ninjarchi.analyze` | General analysis report |
| [datascout.md](./datascout.md) | `/ninjarchi.datascout` | Data source discovery |
| [aus-gov-code-search.md](./aus-gov-code-search.md) | (research) | AU Government code reuse search |
| [aus-gov-landscape.md](./aus-gov-landscape.md) | (research) | Government landscape analysis |
| [aus-gov-reuse.md](./aus-gov-reuse.md) | (research) | Government solution reuse |

---

## Reference Guides (Australian Context)

| Guide | What it covers |
|-------|---------------|
| [aus-standards-map.md](./aus-standards-map.md) | Map of all AU digital policy standards and how they relate |
| [AU_Compliance_Frameworks.md](./AU_Compliance_Frameworks.md) | Australian compliance frameworks reference (2026) |
| [ECOSYSTEM_LINKAGES.md](./ECOSYSTEM_LINKAGES.md) | Command dependency graph (Blackboard Pattern) |
| [Adding_New_Frameworks.md](./Adding_New_Frameworks.md) | How to add a new command to NinjArchi |
| [autoresearch.md](./autoresearch.md) | Automated overnight research mode |
| [knowledge-compounding.md](./knowledge-compounding.md) | How artefacts build on each other |
| [aus-secure-by-design.md](./aus-secure-by-design.md) | Secure by Design guide for AU Gov |

---

## Utility & Configuration

| Guide | What it covers |
|-------|---------------|
| [init.md](./init.md) | `/ninjarchi.init` — scaffold project structure |
| [onboard.md](./onboard.md) | `/ninjarchi.onboard` — team onboarding |
| [scaffold-template.md](./scaffold-template.md) | `/ninjarchi.scaffold-template` — template management |
| [theme-manager.md](./theme-manager.md) | Theme customisation |
| [upgrading.md](./upgrading.md) | Upgrading NinjArchi to a new version |
| [migration.md](./migration.md) | Migrating from older versions |
| [session-memory.md](./session-memory.md) | Claude Code session memory guide |

---

## Other Integration Guides

| Guide | What it covers |
|-------|---------------|
| [trello.md](./trello.md) | Exporting backlog to Trello |
| [servicenow.md](./servicenow.md) | ServiceNow integration |
| [stakeholder-analysis.md](./stakeholder-analysis.md) | Stakeholder analysis deep dive |
| [c4-layout-science.md](./c4-layout-science.md) | C4 diagram layout best practices |
| [regulatory-versioning-strategy.md](./regulatory-versioning-strategy.md) | Managing regulatory version changes |
| [pages.md](./pages.md) | NinjArchi pages dashboard |

---

> **Can't find a command?** Type `/ninjarchi.start` in your IDE for an interactive decision tree that recommends the right command for your situation.
