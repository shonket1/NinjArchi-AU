# APRA-Regulated Project Path

This path applies to projects in **APRA-regulated industries**: banking, insurance, superannuation, non-bank lending, and financial market infrastructure.

**Core regulatory gates**: CPS 230, CPS 234, CDR (Open Banking), TDIF, Privacy Act 1988 (APPs).

---

## Recommended Command Sequence

| Step | Command | Purpose | Output Artifact |
|------|---------|---------|----------------|
| 1 | `/ninjarchi.principles` | Governance foundation aligned to APRA prudential standards | NRC-{PID}-PRIN-v1.0.md |
| 2 | `/ninjarchi.stakeholders` | Map Board, Risk Committee, CRO, CTO, Material Service Providers | NRC-{PID}-STKE-v1.0.md |
| 3 | `/ninjarchi.risk` | Full risk register: CPS 230 "Severe but Plausible" scenarios | NRC-{PID}-RISK-v1.0.md |
| 4 | `/ninjarchi.sbc` | Business case with APRA regulatory cost/benefit framing | NRC-{PID}-SBC-v1.0.md |
| 5 | `/ninjarchi.requirements` | Requirements with CPS 230/234 NFRs pre-populated | NRC-{PID}-REQ-v1.0.md |
| 6 | `/ninjarchi.secure` | Sovereignty and HCF audit — data residency for regulated data | NRC-{PID}-SECD-v1.0.md |
| 7 | `/ninjarchi.ism` | ISM/IRAP assessment for sensitive financial data | NRC-{PID}-IRAP-v1.0.md |
| 8 | `/ninjarchi.data-model` | Data architecture with APP/Privacy Act constraints | NRC-{PID}-DMOD-v1.0.md |
| 9 | `/ninjarchi.diagram` | C4 architecture diagram with CPS 230 resilience boundaries | NRC-{PID}-DIAG-001-v1.0.md |
| 10 | `/ninjarchi.au-privacy` | Privacy Impact Assessment (APPs 1–13) | NRC-{PID}-APP-v1.0.md |
| 11 | `/ninjarchi.evaluate` | Vendor evaluation matrix (CPR + APRA third-party risk criteria) | NRC-{PID}-EVAL-v1.0.md |
| 12 | `/ninjarchi.devops` | CI/CD strategy with APRA change management controls | NRC-{PID}-DEVOPS-v1.0.md |
| 13 | `/ninjarchi.operationalize` | Runbooks, SLAs, incident response (CPS 230 12-hour breach rule) | NRC-{PID}-OPS-v1.0.md |
| 14 | `/ninjarchi.traceability` | Trace requirements to design, test, and APRA evidence | NRC-{PID}-TRAC-v1.0.md |
| 15 | `/ninjarchi.analyze` | Final quality and consistency gate | — |

---

## Key APRA CPS 230 Gates

| Gate | What to Check | NinjArchi Command |
|------|--------------|------------------|
| Critical Operations Mapping | All critical operations identified with tolerance thresholds | `/ninjarchi.risk` |
| Material Service Providers | Fourth-party risk register complete | `/ninjarchi.risk`, `/ninjarchi.evaluate` |
| Severe but Plausible Scenarios | At least 3 SbP scenarios documented and tested | `/ninjarchi.risk` |
| Business Continuity | BCP tested and within tolerance | `/ninjarchi.operationalize` |
| Notification (12-hour rule) | Incident response runbook in place | `/ninjarchi.operationalize` |

---

## Key APRA CPS 234 Gates

| Gate | What to Check | NinjArchi Command |
|------|--------------|------------------|
| Information Security Capability | Commensurate with cyber threats and data sensitivity | `/ninjarchi.ism`, `/ninjarchi.secure` |
| Policy Framework | Information security policy board-approved | `/ninjarchi.principles` |
| Third-Party Controls | All material service providers under controls | `/ninjarchi.evaluate` |
| Incident Notification | APRA notification within 72 hours of material incident | `/ninjarchi.operationalize` |

---

## Optional Additions

| Condition | Add Command |
|-----------|------------|
| CDR / Open Banking | `/ninjarchi.data-model` (CDR data schema) |
| TDIF / Digital Identity | Review `/ninjarchi.au-privacy` for TDIF constraints |
| AI/ML decisioning | Apply [ai-ml-path.md](ai-ml-path.md) modifier |
| Public-facing digital service | Apply DTA DSS gate checks from [aus-gov-path.md](aus-gov-path.md) |
