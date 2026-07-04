# Critical Infrastructure — Kiro Steering File

> Copy this file to `.kiro/steering/` for projects involving assets or systems
> regulated under the **Security of Critical Infrastructure (SOCI) Act 2018**.
> SOCI sectors: communications, financial services & markets, water & sewerage,
> energy, health care & medical, higher education & research, food & grocery,
> transport, defence industry, space, data storage & processing.
> Use alongside `ninjarchi-core.md`.

---

## Regulatory Scope

- **SOCI Act 2018** (amended 2022): Security of Critical Infrastructure
- **CIRMP**: Critical Infrastructure Risk Management Program (mandatory)
- **ISM**: Australian Government Information Security Manual
- **ACSC Essential Eight**: Mandatory baseline for critical infrastructure operators
- **Privacy Act 1988**: APPs for any personal data processed

---

## Mandatory Rules for This Project

- A **Critical Infrastructure Risk Management Program (CIRMP)** must be prepared and reviewed annually.
- The CIRMP must address all **4 hazard categories**: physical/natural, cyber, supply chain, personnel.
- **12-hour notification** to the ASD is required for serious cyber incidents.
- **30-day notification** to the relevant Commonwealth minister for ownership/interest changes.
- All systems handling OFFICIAL:Sensitive or higher must meet **IRAP PROTECTED** baseline.
- All data must remain in **AU sovereign jurisdiction** — no offshore processing without explicit approval.

---

## CIRMP 4-Pillar Framework

| Pillar | Focus | NinjArchi Command |
|--------|-------|------------------|
| **Physical & Natural Hazards** | Physical access, natural disaster resilience | `/ninjarchi.risk` |
| **Cyber & Information Security** | ISM controls, network segmentation, SIEM | `/ninjarchi.ism`, `/ninjarchi.secure` |
| **Supply Chain** | Vendor risk, fourth-party dependency | `/ninjarchi.evaluate`, `/ninjarchi.risk` |
| **Personnel** | Insider threat, vetting, access control | `/ninjarchi.risk` |

---

## 12-Hour Incident Notification — Design Requirements

The architecture must include:
1. Real-time SIEM alerting with sub-1-hour detection capability
2. Defined escalation runbook reaching the ASD notification within 12 hours
3. Incident classification matrix distinguishing "serious" from "significant" incidents
4. Evidence collection and preservation procedures
5. Communication plan for affected parties and regulators

---

## NinjArchi Commands — SOCI Context

| Priority | Command | Purpose |
|----------|---------|---------|
| **1** | `/ninjarchi.au-soci` | CIRMP 4-pillar gap register |
| **2** | `/ninjarchi.risk` | Critical infrastructure risk register |
| **3** | `/ninjarchi.ism` | ISM controls mapping |
| **4** | `/ninjarchi.secure` | HCF sovereignty audit |
| **5** | `/ninjarchi.au-essential8` | ACSC Essential Eight maturity |
| **6** | `/ninjarchi.operationalize` | 12-hour notification runbooks |
| **7** | `/ninjarchi.devops` | Resilient CI/CD with SOCI controls |
