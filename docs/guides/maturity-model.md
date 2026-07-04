# Australian Government Digital Maturity Model Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.maturity-model` assesses the **digital maturity** of Australian Government agencies and projects, aligned with DTA digital transformation goals and the Australian Data Strategy.

---

## Maturity Domains (Australian context)

| Domain | Level 1 (Initial) | Level 5 (Optimised) |
|--------|------------------|-------------------|
| **User-Centred** | No user research | DSS compliant, continuous research |
| **Security** | Minimal patching | Essential Eight Level 3, ISM aligned |
| **Data Use** | Data silos | Australian Data Strategy aligned, open data |
| **Technology** | Legacy systems | API-first, cloud-native (Sovereign Cloud) |
| **Capability** | Fragmented teams | DDaT aligned, multidisciplinary teams |

---

## Command

```bash
/ninjarchi.maturity-model Assess maturity for <agency/project>
```

Output: `projects/<id>/NRC-<id>-MAT-v1.0.md`

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

