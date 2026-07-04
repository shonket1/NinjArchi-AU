# APRA-Regulated Projects — Kiro Steering File

> Copy this file to `.kiro/steering/` for projects in APRA-regulated industries:
> banking, insurance, superannuation, non-bank lending, financial market infrastructure.
> Use alongside `ninjarchi-core.md` and `australian-gov.md` (if public-facing).

---

## Regulatory Scope

- **CPS 230**: Operational Risk Management (effective 1 July 2025)
- **CPS 234**: Information Security
- **CPG 235**: Data Risk Management
- **Privacy Act 1988**: Australian Privacy Principles (APPs 1–13)
- **CDR / Open Banking**: Consumer Data Right (if applicable)
- **TDIF**: Trusted Digital Identity Framework (if applicable)

---

## Mandatory Rules for This Project

- All **Critical Operations** must be identified with MTPD and RTO/RPO tolerance thresholds (CPS 230).
- At least **3 Severe but Plausible (SbP) scenarios** must be documented and tested.
- All **Material Service Providers** must be registered with fourth-party risk assessment.
- All sensitive financial data must remain in **HCF Certified Strategic regions** (`ap-southeast-2` or `ap-southeast-4`).
- **72-hour APRA notification** must be designed into incident response runbooks (CPS 234).
- All AI/ML decisioning must have an audit trail and contestability mechanism (AIAF + CPG 235).

---

## Key Thresholds

| Metric | Threshold |
|--------|-----------|
| APRA cyber incident notification | 72 hours |
| SOCI Act serious incident notification | 12 hours |
| Critical operation MTPD (example) | Defined per operation |
| Data retention (financial records) | 7 years minimum |
| Penetration testing frequency | At least annual |

---

## Procurement Rules

- Prefer **BuyICT** panels for ICT procurement.
- All contracts above $200K require AusTender open tender unless panel applies.
- All MSP contracts must include exit and transition-out provisions.
- Minimum 3-year contracts with renewal options — avoid lock-in.

---

## NinjArchi Commands — APRA Context

| Priority | Command | Purpose |
|----------|---------|---------|
| **1** | `/ninjarchi.risk` | CPS 230 SbP scenarios + critical operations register |
| **2** | `/ninjarchi.ism` | CPS 234 information security controls mapping |
| **3** | `/ninjarchi.secure` | HCF sovereignty and data residency audit |
| **4** | `/ninjarchi.au-privacy` | Privacy Act APPs assessment |
| **5** | `/ninjarchi.operationalize` | 72-hr / 12-hr incident notification runbooks |
| **6** | `/ninjarchi.evaluate` | MSP vendor evaluation with fourth-party risk |
| **7** | `/ninjarchi.traceability` | Trace requirements to APRA evidence |
