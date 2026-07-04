# Australian Government Secure by Design Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.au-essential8` captures ACSC Essential Eight maturity, Information Security Manual (ISM), and Privacy Act 1988 (APPs) evidence for Australian Government services.

---

## Command

```bash
/ninjarchi.au-essential8 Assess Australian Government Secure by Design for <service>
```

Output: `projects/<id>/NRC-<id>-SECU-v1.0.md`.

---

## Evidence Checklist

| Theme | Key Questions | Artefacts |
|-------|---------------|-----------|
| Context & classification | What data do we hold? Which classification (PROTECTED / OFFICIAL-SENSITIVE)? | Data model, PIA, risk register |
| Governance & roles | Who is the SRO/CISO? Who approves security exceptions? | RACI, project plan, service runbook |
| Essential Eight | What is the maturity level for all 8 strategies? | `/ninjarchi.au-essential8` output, audit logs |
| Identity & access | How is privileged access controlled? myGovID integration? | IAM documentation, Terraform/PAM configs |
| Protection & resilience | How do we protect data at rest/in transit? Backups? DR? | Deployment diagrams, recovery runbooks |
| Monitoring & response | What logging/alerting is in place? Cyber incident response plan? | `/ninjarchi.servicenow`, logging architecture |
| Supply chain | How are suppliers assessed and monitored? IRAP status? | Procurement docs, contract clauses, assurance |

---

## Mapping to Standards

| Control Set | Covered By |
|-------------|------------|
| ACSC Essential Eight Maturity Model | `/ninjarchi.au-essential8` output sections, configuration audits |
| Information Security Manual (ISM) | Infrastructure-as-Code, operations procedures, SSP |
| Privacy Act 1988 (APPs) | `/ninjarchi.au-privacy`, data retention, APP 11 compliance |

---

## Cadence

| Phase | Activity |
|-------|----------|
| Discovery / Alpha | Baseline assessment, identify high-risk gaps against Essential Eight |
| Beta | Update with security testing, IRAP assessment prep, operational readiness |
| Live | Review quarterly or after major change / incident (as per ISM) |

Link actions into risk register and backlog; track completion before passing Australian Government assurance gates.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

