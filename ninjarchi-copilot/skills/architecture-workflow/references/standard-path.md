# Standard Project Path

## When This Path Applies

- Private sector projects
- Non-Australian government public sector
- No AI/ML components
- No specific compliance framework requirements

## Phased Command Sequence

### Phase 1: Foundation (Mandatory)

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 1 | `/ninjarchi.principles` | Governance foundation — 21 downstream commands depend on this | NRC-000-PRIN-v1.0.md |
| 2 | `/ninjarchi.stakeholders` | Identify who cares and what they need — drives everything downstream | NRC-{PID}-STKE-v1.0.md |
| 3 | `/ninjarchi.risk` | Identify what could go wrong before committing resources | NRC-{PID}-RISK-v1.0.md |

### Phase 2: Business Justification

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 4 | `/ninjarchi.sbc` | Justify the investment before detailed technical work | NRC-{PID}-SBC-v1.0.md |
| 5 | `/ninjarchi.requirements` | Central artifact — 38 commands depend on this | NRC-{PID}-REQ-v1.0.md |

### Phase 3: Design and Analysis

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 6 | `/ninjarchi.data-model` | Define data structures from DR-xxx requirements | NRC-{PID}-DMOD-v1.0.md |
| 7 | `/ninjarchi.research` | Technology options, build vs buy, vendor landscape | NRC-{PID}-RES-v1.0.md |
| 8 | `/ninjarchi.wardley` | Strategic positioning and evolution analysis | NRC-{PID}-WARD-001-v1.0.md |
| 9 | `/ninjarchi.roadmap` | Multi-year timeline from strategy analysis | NRC-{PID}-ROAD-v1.0.md |
| 10 | `/ninjarchi.diagram` | Architecture diagrams (C4, DFD, sequence) | NRC-{PID}-DIAG-001-v1.0.md |

### Phase 4: Procurement (If Applicable)

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 11 | `/ninjarchi.statement-of-work` | Statement of work / RFP for vendors | NRC-{PID}-SOW-v1.0.md |
| 12 | `/ninjarchi.evaluate` | Vendor evaluation framework and scoring | NRC-{PID}-EVAL-v1.0.md |

### Phase 5: Design Reviews

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 13 | `/ninjarchi.hld-review` | Validate high-level design against requirements | NRC-{PID}-HLDR-v1.0.md |
| 14 | `/ninjarchi.dld-review` | Validate detailed design | NRC-{PID}-DLDR-v1.0.md |
| 15 | `/ninjarchi.adr` | Record key architecture decisions | NRC-{PID}-ADR-001-v1.0.md |

### Phase 6: Implementation

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 16 | `/ninjarchi.backlog` | Product backlog from requirements and design | NRC-{PID}-BKLG-v1.0.md |

### Phase 7: Operations and Quality

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 17 | `/ninjarchi.devops` | CI/CD, IaC, container orchestration strategy | NRC-{PID}-DEVOPS-v1.0.md |
| 18 | `/ninjarchi.operationalize` | Operational readiness, SRE, runbooks | NRC-{PID}-OPS-v1.0.md |
| 19 | `/ninjarchi.traceability` | End-to-end traceability matrix | NRC-{PID}-TRAC-v1.0.md |
| 20 | `/ninjarchi.principles-compliance` | Principles adherence assessment | NRC-{PID}-PCOMP-v1.0.md |
| 21 | `/ninjarchi.conformance` | ADR conformance checking | NRC-{PID}-CONF-v1.0.md |
| 22 | `/ninjarchi.analyze` | Deep governance analysis | NRC-{PID}-ANALYSIS-v1.0.md |

### Phase 8: Reporting

| # | Command | Rationale | Artifacts |
|---|---------|-----------|-----------|
| 23 | `/ninjarchi.narrative` | Comprehensive project narrative | NRC-{PID}-NARR-v1.0.md |
| 24 | `/ninjarchi.docs-site` | Documentation site generator | docs/index.html |

## Optional Commands

These can be added at the appropriate phase if needed:

| Command | When to Add | Phase |
|---------|-------------|-------|
| `/ninjarchi.strategy` | Executive strategy synthesis needed | After Phase 3 |
| `/ninjarchi.platform-design` | Multi-sided platform or marketplace | Phase 3 |
| `/ninjarchi.datascout` | External data sources needed | Phase 3, before data-model |
| `/ninjarchi.au-privacy` | Personal data is processed | Phase 3, after data-model |
| `/ninjarchi.finops` | Cloud cost management needed | Phase 7 |
| `/ninjarchi.deck` | Governance board slide deck | Phase 8 |

## Minimum Viable Path

For quick prototype documentation or proof of concept:

1. `/ninjarchi.principles`
2. `/ninjarchi.stakeholders`
3. `/ninjarchi.requirements`
4. `/ninjarchi.research`
5. `/ninjarchi.diagram`

## Duration

- **Full path**: 4–8 months
- **Minimum viable**: 1–2 weeks
