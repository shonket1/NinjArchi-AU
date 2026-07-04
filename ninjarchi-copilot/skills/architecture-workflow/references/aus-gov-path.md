# Australian Government Project Path

## When This Path Applies

- Australian Government civilian departments (Commonwealth)
- Projects subject to DTA Digital Service Standard
- ACSC Essential Eight or ISM alignment required
- Digital Marketplace (BuyICT) or AusTender procurement likely

## Compliance Frameworks

- DTA Digital Service Standard v2.0 (10 criteria)
- ACSC Essential Eight Maturity Model
- Information Security Manual (ISM)
- Australian Privacy Principles (APPs) / Privacy Act 1988
- Commonwealth Procurement Rules (CPRs)

## Phased Command Sequence

### Phase 1: Foundation (Mandatory)

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 1 | `/ninjarchi.principles` | Governance foundation — must align with DTA and Australian Government standards | NRC-000-PRIN-v1.0.md |
| 2 | `/ninjarchi.stakeholders` | Map APS roles, SROs, policy owners | NRC-{PID}-STKE-v1.0.md |
| 3 | `/ninjarchi.risk` | AS/NZS ISO 31000:2018 risk methodology | NRC-{PID}-RISK-v1.0.md |

### Phase 2: Business Justification

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 4 | `/ninjarchi.sbc` | Strategic Business Case (aligned with CPRs) | NRC-{PID}-SBC-v1.0.md |
| 5 | `/ninjarchi.requirements` | Requirements aligned to DTA Digital Service Standard | NRC-{PID}-REQ-v1.0.md |

### Phase 3: Design and Analysis

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 6 | `/ninjarchi.datascout` | Discover data.gov.au open data sources (DSS criterion 6) | NRC-{PID}-DSCT-v1.0.md |
| 7 | `/ninjarchi.data-model` | Data architecture with APP/Privacy considerations | NRC-{PID}-DMOD-v1.0.md |
| 8 | `/ninjarchi.au-privacy` | Privacy Impact Assessment (mandatory for personal data) | NRC-{PID}-APP-v1.0.md |
| 9 | `/ninjarchi.research` | Technology research with BuyICT/AusTender focus | NRC-{PID}-RES-v1.0.md |
| 10 | `/ninjarchi.wardley` | Strategic positioning for Sovereign Cloud components | NRC-{PID}-WARD-001-v1.0.md |
| 11 | `/ninjarchi.roadmap` | Roadmap aligned to Budget/FY cycles | NRC-{PID}-ROAD-v1.0.md |
| 12 | `/ninjarchi.diagram` | Architecture diagrams (C4, sequence, DFD) | NRC-{PID}-DIAG-001-v1.0.md |

### Phase 4: Procurement (BuyICT / AusTender)

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 13 | `/ninjarchi.austender-search` | Search AusTender for relevant notices | Console output |
| 14 | `/ninjarchi.evaluate` | Vendor evaluation with value-for-money assessment (CPRs) | NRC-{PID}-EVAL-v1.0.md |
| 15 | `/ninjarchi.statement-of-work` | Statement of work for procurement | NRC-{PID}-SOW-v1.0.md |

### Phase 5: Design Reviews

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 16 | `/ninjarchi.hld-review` | HLD review against DTA patterns | NRC-{PID}-HLDR-v1.0.md |
| 17 | `/ninjarchi.dld-review` | DLD review for security and performance | NRC-{PID}-DLDR-v1.0.md |
| 18 | `/ninjarchi.adr` | Architecture Decision Records | NRC-{PID}-ADR-001-v1.0.md |

### Phase 6: Implementation

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 19 | `/ninjarchi.backlog` | Product backlog from requirements and design | NRC-{PID}-BKLG-v1.0.md |

### Phase 7: Operations and Quality

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 20 | `/ninjarchi.devops` | CI/CD aligned to ASD/ISM technology standards | NRC-{PID}-DVOP-v1.0.md |
| 21 | `/ninjarchi.operationalize` | Operational readiness, service desk integration | NRC-{PID}-OPS-v1.0.md |
| 22 | `/ninjarchi.traceability` | End-to-end traceability matrix | NRC-{PID}-TRAC-v1.0.md |

### Phase 8: Compliance (Australian Government Specific)

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 23 | `/ninjarchi.au-dta` | DTA Digital Service Standard 10-point assessment | NRC-{PID}-SVCASS-v1.0.md |
| 24 | `/ninjarchi.ism` | ISM/IRAP assessment and Essential Eight maturity | NRC-{PID}-IRAP-v1.0.md |
| 25 | `/ninjarchi.au-ai-ethics` | Australian AI Assurance Framework compliance (8 principles) | NRC-{PID}-AIPB-v1.0.md |
| 26 | `/ninjarchi.atrs` | Algorithmic Transparency Statement (mandatory for public-facing algorithmic systems) | NRC-{PID}-ATRS-v1.0.md |
| 27 | `/ninjarchi.secure` | HCF sovereignty and Secure by Design audit | NRC-{PID}-SECD-v1.0.md |

### Phase 9: Reporting

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 28 | `/ninjarchi.narrative` | Project narrative for governance boards | NRC-{PID}-NARR-v1.0.md |
| 29 | `/ninjarchi.docs-site` | Publish documentation site | docs/index.html |

## Optional Commands

These can be added at the appropriate phase if needed:

- `/ninjarchi.au-cpr` — Deeper compliance check against Commonwealth Procurement Rules
- `/ninjarchi.au-soci` — SOCI Act CIRMP gap register (critical infrastructure projects)
- `/ninjarchi.cps-230` — CPS 230 operational resilience (APRA-regulated only)
- `/ninjarchi.framework-comparison` — Compare regulatory frameworks side-by-side
