# GCP Technology Research Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.gcp-research` (adapted for Australia) explores Google Cloud services and generates architectural research artifacts aligned with Australian Government requirements (IRAP, ISM).

---

## GCP AU Compliance Reference

When researching GCP services for Australian Government projects, refer to:

- [GCP AU Compliance](https://cloud.google.com/security/compliance/australia-irap) - IRAP and ISM alignment
- [GCP Regions (Australia)](https://cloud.google.com/about/locations/#asia-pacific) - Sydney and Melbourne regions
- [GCP Security Foundations](https://cloud.google.com/security/foundations) - ASD-aligned security controls

---

## Command

```bash
/ninjarchi.gcp-research Find GCP services for <requirement>
```

Output: `projects/<id>/NRC-<id>-GCPR-v1.0.md`

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

