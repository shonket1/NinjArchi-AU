# Australian Government Conformance and Compliance Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.conformance` maps NinjArchi artefacts against **Australian Government compliance requirements**, including the DTA Digital Service Standard, ACSC Essential Eight, and the Privacy Act 1988.

---

## Conformance Mapping

| Domain | Mandatory Standard | NinjArchi Command |
|--------|--------------------|-----------------|
| **Digital** | DTA Digital Service Standard (13 Points) | `/ninjarchi.au-dta` |
| **Security** | Essential Eight Maturity Model / ISM | `/ninjarchi.au-essential8` |
| **Privacy** | Privacy Act 1988 (APPs) | `/ninjarchi.au-privacy` |
| **AI Ethics** | Policy on responsible use of AI in government | `/ninjarchi.au-ai-ethics` |
| **Data** | Australian Data Strategy | `/ninjarchi.data-model` |
| **Sourcing** | Commonwealth Procurement Rules (CPRs) | `[DELETED: USE /ninjarchi.buyict]` |

---

## Command

```bash
/ninjarchi.conformance Assess conformance for <service>
```

Output: `projects/<id>/NRC-<id>-CONF-v1.0.md`

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

