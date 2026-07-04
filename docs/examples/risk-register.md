# Risk Register

**Command:** `/ninjarchi.risk`

NinjArchi generates a comprehensive risk register aligned with **ISO 31000:2018** and Australian Government expectations (APRA CPS 230, NSW Treasury risk guidelines). It reads your project artefacts automatically and produces an audit-ready Markdown document — not a spreadsheet, not a template you fill in by hand.

---

## How It Works

Invoke `/ninjarchi.risk` inside Claude Code, Copilot, or Kiro. NinjArchi silently reads all relevant `NRC-{PID}-*` artefacts (requirements, stakeholder analysis, SBC, operational artefacts) and applies a structured 5×5 Likelihood × Impact matrix with the 4Ts treatment framework (Tolerate, Treat, Transfer, Terminate).

**Output file:** `NRC-{PID}-RISK-v1.0.md`

---

## Example: Risk Register Excerpt

The following illustrates the kind of output `/ninjarchi.risk` produces for a regulated digital platform.

```markdown
# Risk Register — NRC-2026-042
**ISO 31000:2018 | APRA CPS 230 Aligned**
Assessment Date: 2026-05-01 | Risk Owner: Chief Risk Officer

---

## Executive Summary

| Metric | Value |
|--------|-------|
| Total Risks Identified | 18 |
| Inherent HIGH | 4 |
| Inherent MEDIUM | 9 |
| Inherent LOW | 5 |
| Risks Requiring Board Escalation | 2 |

---

## Risk Register

| ID | Risk Statement | Category | Likelihood | Impact | Inherent Score | Treatment | Residual Score | Owner |
|----|---------------|----------|-----------|--------|---------------|-----------|---------------|-------|
| RISK-001 | Ransomware attack disrupts critical payment processing operations | Cyber | 3 | 5 | 15 — HIGH | Treat: Essential Eight ML3, SIEM, DR testing | 6 — MEDIUM | CISO |
| RISK-002 | Cloud provider (AWS) outage affects PROTECTED workloads beyond MTPD | Operational | 2 | 5 | 10 — HIGH | Treat: Multi-AZ + DR to ap-southeast-4; Tolerate residual | 4 — LOW | CTO |
| RISK-003 | Third-party data processor breach exposes PII (APP 11 obligation) | Privacy | 3 | 4 | 12 — HIGH | Treat: OAIC-compliant DPA clauses; NDB breach response plan | 6 — MEDIUM | Privacy Officer |
| RISK-004 | Failure to complete IRAP assessment before go-live | Compliance | 2 | 4 | 8 — MEDIUM | Treat: Engage registered IRAP assessor by M+3 | 4 — LOW | Programme Director |

---

## CPS 230 Severe But Plausible Scenarios

| Scenario | Critical Operations Affected | MTD | Current Readiness |
|----------|----------------------------|-----|-------------------|
| Ransomware — complete system encryption | Payments, Customer portal | 4 hrs | ⚠️ DR playbook exists; last tested 8 months ago |
| AWS ap-southeast-2 full-region outage | All critical ops | 24 hrs | ✅ ap-southeast-4 warm standby active |
| Key personnel loss (cyber incident response team) | Incident response | 12 hrs | ❌ No documented backup response team |
```

---

## Ecosystem Linkage

- **`/ninjarchi.cps-230`** — CPS 230 critical operations and MTPD tolerances feed directly into the risk register
- **`/ninjarchi.au-irap`** — ISM control gaps surface as compliance risks
- **`/ninjarchi.au-privacy`** — APP breach scenarios appear as privacy risks
- **`/ninjarchi.aws-resilience`** — Resilience architecture decisions inform DR scenario ratings
