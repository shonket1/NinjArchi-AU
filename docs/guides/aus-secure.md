# Australian Government Secure Assessment Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.secure` (adapted for Australia) assembles security evidence against the **ACSC Essential Eight Maturity Model** and **Information Security Manual (ISM)**.

---

## Command

```bash
/ninjarchi.secure Assess Australian Government security for <service>
```

Output: `projects/<id>/NRC-<id>-SEC-v1.0.md`

---

## Assessment Structure

| Section | Focus |
|---------|-------|
| Essential Eight Maturity | Maturity Level (0-3) for all 8 strategies |
| ISM Compliance | Alignment with technical security controls |
| Classification | Data handling (OFFICIAL, PROTECTED, SECRET) |
| Risk Acceptance | Residual risks for SSE / CISO approval |

---

## Alignment

Pair with `/ninjarchi.au-essential8` for a detailed technical audit and `/ninjarchi.au-privacy` for privacy risk management.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

