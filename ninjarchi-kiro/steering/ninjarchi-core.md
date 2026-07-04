# NinjArchi Core — Kiro Steering File

> Copy this file to `.kiro/steering/` in your project root.
> This file gives Kiro persistent understanding of how NinjArchi works — artifact conventions,
> document IDs, the Dependency Matrix workflow, and the Traceability Chain.

---

## What NinjArchi Is

NinjArchi is an enterprise architecture governance toolkit. It provides 68+ slash commands that
generate structured, versioned architecture artifacts for AI coding assistants. All output
follows a strict document control standard and a dependency-ordered workflow.

---

## Artifact Naming Convention

All NinjArchi documents follow this pattern:
```
NRC-{PID}-{TYPE}-v{VERSION}.md
```
- `PID` = 3-digit project number (e.g., `001`)
- `TYPE` = document type code (see below)
- `VERSION` = semantic version (e.g., `v1.0`)

**Multi-instance types** add an instance number:
```
NRC-001-ADR-001-v1.0.md
NRC-001-DIAG-003-v1.0.md
```

---

## Key Document Type Codes

| Code | Document Type | NinjArchi Command |
|------|--------------|------------------|
| `PRIN` | Architecture Principles | `/ninjarchi.principles` |
| `STKE` | Stakeholder Analysis | `/ninjarchi.stakeholders` |
| `RISK` | Risk Register | `/ninjarchi.risk` |
| `SBC` | Strategic Business Case | `/ninjarchi.sbc` |
| `REQ` | Requirements Specification | `/ninjarchi.requirements` |
| `DMOD` | Data Model | `/ninjarchi.data-model` |
| `DIAG` | Architecture Diagram | `/ninjarchi.diagram` |
| `ADR` | Architecture Decision Record | `/ninjarchi.adr` |
| `SECD` | Security & Sovereignty | `/ninjarchi.secure` |
| `IRAP` | ISM/IRAP Assessment | `/ninjarchi.ism` |
| `E8` | Essential Eight | `/ninjarchi.au-essential8` |
| `SVCASS` | Service Assessment | `/ninjarchi.au-dta` |
| `APP` | Privacy Assessment | `/ninjarchi.au-privacy` |
| `ATRS` | Algorithmic Transparency | `/ninjarchi.atrs` |
| `BKLG` | Backlog | `/ninjarchi.backlog` |
| `DEVOPS` | DevOps Strategy | `/ninjarchi.devops` |
| `OPS` | Operationalize | `/ninjarchi.operationalize` |
| `TRAC` | Traceability Matrix | `/ninjarchi.traceability` |
| `SOW` | Statement of Work | `/ninjarchi.statement-of-work` |
| `EVAL` | Vendor Evaluation | `/ninjarchi.evaluate` |

---

## Project Directory Structure

```
projects/
├── 000-global/               # Cross-project governance artifacts
│   └── NRC-000-PRIN-v1.0.md  # Global architecture principles
└── 001-{project-name}/       # Numbered project directories
    ├── NRC-001-REQ-v1.0.md
    ├── NRC-001-STKE-v1.0.md
    ├── NRC-001-RISK-v1.0.md
    ├── decisions/            # ADRs
    ├── diagrams/             # Architecture diagrams
    ├── research/             # Research artifacts
    └── vendors/              # Vendor profiles and evaluations
```

---

## The Traceability Chain

NinjArchi enforces a strict dependency order:

```
Stakeholders → Goals → Requirements (BR/FR/NFR/INT/DR)
    → Data Model → Architecture Diagrams → Components → User Stories
```

**Always read existing NRC-* artifacts before generating new ones.**
**Never generate out-of-order** — check the Dependency Matrix first.

---

## Requirement ID Prefixes

| Prefix | Type |
|--------|------|
| `BR-xxx` | Business Requirements |
| `FR-xxx` | Functional Requirements |
| `NFR-xxx` | Non-Functional Requirements |
| `NFR-SEC-xxx` | Security NFRs |
| `NFR-P-xxx` | Performance NFRs |
| `INT-xxx` | Integration Requirements |
| `DR-xxx` | Data Requirements |

---

## Document Control Standard

Every NRC-* document must start with a Document Control table containing:
`Document ID | Document Type | Project | Classification | Status | Version | Created Date | Last Modified | Review Cycle | Next Review Date | Owner | Reviewed By | Approved By | Distribution`

**Status values**: `DRAFT | IN_REVIEW | APPROVED | PUBLISHED | SUPERSEDED | ARCHIVED`

---

## NinjArchi Commands — Kiro Format

In Kiro, NinjArchi commands use dot notation: `/ninjarchi.{command-name}`

Always run `/ninjarchi.analyze` after major generation commands to validate consistency.
