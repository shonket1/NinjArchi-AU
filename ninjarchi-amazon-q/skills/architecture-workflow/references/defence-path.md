# Defence Project Path

## When This Path Applies

- Department of Defence (DoD) projects
- Defence contractors working on DoD programmes
- Projects subject to DSPPF (Defence Security Principles Framework)
- Projects subject to the ISM (Information Security Manual)
- Security clearance requirements for team (NV1/NV2/TSPV)

## Compliance Frameworks

- DSPPF (Defence Security Principles Framework)
- ISM (Information Security Manual)
- ACSC Essential Eight
- Digital Service Standard v2.0 (DTA)
- Australian Government AI Assurance Framework (AIAF) — if AI/ML components

## Phased Command Sequence

### Phase 1: Foundation (Mandatory)

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 1 | `/ninjarchi.principles` | Governance foundation — must align with DoD architecture standards | NRC-000-PRIN-v1.0.md |
| 2 | `/ninjarchi.stakeholders` | Map DDaT roles, security officers, sponsors | NRC-{PID}-STKE-v1.0.md |
| 3 | `/ninjarchi.risk` | Defence risk methodology with security classification | NRC-{PID}-RISK-v1.0.md |

### Phase 2: Business Justification

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 4 | `/ninjarchi.sbc` | Strategic Business Case with defence considerations | NRC-{PID}-SBC-v1.0.md |
| 5 | `/ninjarchi.requirements` | Requirements with security and interoperability constraints | NRC-{PID}-REQ-v1.0.md |

### Phase 3: Design and Analysis

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 6 | `/ninjarchi.datascout` | Discover data sources within DoD | NRC-{PID}-DSCT-v1.0.md |
| 7 | `/ninjarchi.data-model` | Data architecture with classification levels | NRC-{PID}-DMOD-v1.0.md |
| 8 | `/ninjarchi.au-privacy` | Australian Privacy Impact Assessment | NRC-{PID}-APP-v1.0.md |
| 9 | `/ninjarchi.research` | Technology research with defence supplier focus | NRC-{PID}-RES-v1.0.md |
| 10 | `/ninjarchi.wardley` | Strategic positioning for defence capabilities | NRC-{PID}-WARD-001-v1.0.md |
| 11 | `/ninjarchi.roadmap` | Multi-year roadmap aligned to defence planning | NRC-{PID}-ROAD-v1.0.md |
| 12 | `/ninjarchi.diagram` | Architecture diagrams (C4, sequence, DFD) | NRC-{PID}-DIAG-001-v1.0.md |

### Phase 4: Procurement

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 13 | `/ninjarchi.au-cpr` | Commonwealth Procurement Rules Assessment | NRC-{PID}-CPR-v1.0.md |
| 14 | `/ninjarchi.statement-of-work` | Statement of work for procurement | NRC-{PID}-SOW-v1.0.md |
| 15 | `/ninjarchi.evaluate` | Vendor evaluation with security vetting requirements | NRC-{PID}-EVAL-v1.0.md |

### Phase 5: Design Reviews

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 16 | `/ninjarchi.hld-review` | HLD review against DoD architecture standards | NRC-{PID}-HLDR-v1.0.md |
| 17 | `/ninjarchi.dld-review` | DLD review with security architecture focus | NRC-{PID}-DLDR-v1.0.md |
| 18 | `/ninjarchi.adr` | Architecture Decision Records | NRC-{PID}-ADR-001-v1.0.md |

### Phase 6: Implementation

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 19 | `/ninjarchi.backlog` | Product backlog from requirements and design | NRC-{PID}-BKLG-v1.0.md |

### Phase 7: Operations and Quality

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 20 | `/ninjarchi.devops` | CI/CD with secure pipeline requirements | NRC-{PID}-DEVOPS-v1.0.md |
| 21 | `/ninjarchi.operationalize` | Operational readiness with DoD service management | NRC-{PID}-OPS-v1.0.md |
| 22 | `/ninjarchi.traceability` | End-to-end traceability matrix | NRC-{PID}-TRAC-v1.0.md |

### Phase 8: Compliance (Defence Specific)

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 23 | `/ninjarchi.au-dta` | DTA Digital Service Standard Assessment | NRC-{PID}-SVCASS-v1.0.md |
| 24 | `/ninjarchi.ism` | Security alignment (DSPPF, ISM, Essential Eight) | NRC-{PID}-IRAP-v1.0.md |
| 25 | `/ninjarchi.principles-compliance` | Principles adherence | NRC-{PID}-PCOMP-v1.0.md |
| 26 | `/ninjarchi.conformance` | ADR conformance checking | NRC-{PID}-CONF-v1.0.md |
| 27 | `/ninjarchi.analyze` | Deep governance analysis | NRC-{PID}-ANALYSIS-v1.0.md |

### Phase 9: Reporting

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 28 | `/ninjarchi.narrative` | Project narrative for governance boards | NRC-{PID}-NARR-v1.0.md |
| 29 | `/ninjarchi.docs-site` | Documentation site | docs/index.html |

## Minimum Viable Path

For initial security assessment preparation:

1. `/ninjarchi.principles`
2. `/ninjarchi.stakeholders`
3. `/ninjarchi.requirements`
4. `/ninjarchi.risk`
5. `/ninjarchi.ism`

## Critical Gates

- DSPPF and ISM compliance required before Beta
- Security clearances required for all team members
- AIAF AI assurance required before Beta (AI projects only)
