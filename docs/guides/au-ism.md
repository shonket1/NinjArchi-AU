# Australian Government Protective Security — NinjArchi Reference Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

This guide maps the [Protective Security Policy Framework (PSPF)](https://www.pspf.gov.au/) to NinjArchi commands and artefacts. The PSPF is the baseline for protective security across the Australian Government, complemented by the [Information Security Manual (ISM)](https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism) and the [Essential Eight Maturity Model](https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model).

---

## Governance Hierarchy

```text
Protective Security Policy Framework (PSPF) (functional standard — 16 policies)
  └── Information Security Manual (ISM) (technical controls — PROTECTED, SECRET)
        └── Essential Eight Maturity Model (operational — 8 strategies)
              └── /ninjarchi.au-essential8 assessment (evidence & tracking)
```

---

## Key PSPF Principles and Policies

| # | PSPF Policy / Principle | Description | NinjArchi Command / Artefact |
|---|-------------------------|-------------|---------------------------|
| 1 | Security Governance | Governance structures support agency objectives | `/ninjarchi.au-essential8`, `/ninjarchi.stakeholders` (CISO/SSE roles) |
| 2 | Security Risk Management | Decisions based on assessed security risk | `/ninjarchi.risk` (risk register), `/ninjarchi.au-essential8` |
| 3 | Security embedded in lifecycle | Security considered from Discovery through to Live | `/ninjarchi.au-essential8`, `/ninjarchi.au-dta` (Point 6) |
| 4 | Personnel Security | Vetting and suitability checks (AGSVA) | `/ninjarchi.stakeholders` (Vetting status tracking) |
| 5 | Physical Security | Premises and facility protection (Zones) | Specialist area — noted in `/ninjarchi.au-essential8` |
| 6 | Information Security | Protecting confidentiality, integrity, availability | `/ninjarchi.au-essential8` (ISM alignment), `/ninjarchi.data-model` |
| 7 | Proportionality | Controls matched to classification and risk | `/ninjarchi.au-essential8` (classification-driven controls) |
| 8 | Continuous Improvement | Regular review and maturity progression | `/ninjarchi.au-essential8`, `/ninjarchi.operationalize` |
| 9 | Compliance | Statutory and regulatory compliance | `/ninjarchi.pia`, `/ninjarchi.pia` |

---

## Security Lifecycle (Australian context)

The PSPF and ISM define a security lifecycle. The table below maps these to NinjArchi commands.

| Phase | Activities | NinjArchi Commands |
|-------|------------|-----------------|
| **Plan & Design** | Define security strategy, risk appetite, classification, roles | `/ninjarchi.principles`, `/ninjarchi.risk`, `/ninjarchi.stakeholders` |
| **Implement & Assess** | Implement ISM controls, assess Essential Eight maturity | `/ninjarchi.au-essential8`, `/ninjarchi.diagram`, `/ninjarchi.pia` |
| **Maintain & Monitor** | Detect, respond, report, recover (NDB scheme) | `/ninjarchi.operationalize` (runbooks), `/ninjarchi.servicenow` |
| **Review & Evaluate** | Annual security maturity report, post-incident review | `/ninjarchi.au-essential8` (updated), `/ninjarchi.risk` |

---

## Protective Security Disciplines (Australia)

| Discipline | Scope | Primary NinjArchi Artefact |
|------------|-------|-------------------------|
| **Cyber Security** | Network, systems, ISM, Essential Eight | `/ninjarchi.au-essential8` (Maturity assessment) |
| **Physical Security** | Premises, facilities, Zones (1-5), SCEC | Specialist area — flag in `/ninjarchi.au-essential8` |
| **Personnel Security** | Vetting (Baseline, NV1, NV2, PV), AGSVA | `/ninjarchi.stakeholders` (RACI with vetting) |
| **Information Security** | Classification (OFFICIAL, PROTECTED, SECRET) | `/ninjarchi.data-model`, `/ninjarchi.pia` |
| **Supply Chain Security** | Supplier/contractor security (CPRs, Sovereignty) | `/ninjarchi.au-essential8` (Supply chain section) |

**Supporting practices**: Risk Management (`/ninjarchi.risk`), Privacy Impact (`/ninjarchi.pia`), Cloud Security (IRAP).

---

## Key Security Roles (Australia)

| Role | Responsibility | NinjArchi Appearance |
|------|----------------|-------------------|
| **Agency Head** | Ultimate accountability for agency security | `/ninjarchi.au-essential8` sign-off |
| **Chief Information Security Officer (CISO)** | Information security leadership and ISM strategy | `/ninjarchi.stakeholders`, `/ninjarchi.au-essential8` |
| **Senior Security Executive (SSE)** | Oversight of protective security governance | `/ninjarchi.stakeholders`, `/ninjarchi.au-essential8` |
| **ITSA (IT Security Advisor)** | Day-to-day technical security and ISM guidance | `/ninjarchi.stakeholders`, `/ninjarchi.au-essential8` |

---

## Relationship to Other Standards

| Standard | Relationship |
|----------|--------------|
| **Information Security Manual (ISM)** | Technical implementation guide for information security |
| **Essential Eight** | Mandatory baseline for all Commonwealth entities |
| **IRAP** | Australian signals directorate assessment of cloud providers |
| **Privacy Act 1988 (APPs)** | Legal framework for protecting personal information |
| **DTA Digital Service Standard** | Standard for digital services (Point 6: Security) |

---

## References

- [Protective Security Policy Framework (PSPF)](https://www.pspf.gov.au/)
- [Information Security Manual (ISM)](https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism)
- [Essential Eight Maturity Model](https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model)
- [ACSC GovASSURE (Australian context)](https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/govassure)
- [ASD - Cyber Security Strategies](https://www.cyber.gov.au)

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

