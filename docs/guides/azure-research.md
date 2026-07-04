# Azure Technology Research Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.azure-research` (adapted for Australia) explores Azure cloud services and generates architectural research artifacts aligned with Australian Government requirements (IRAP, ISM).

---

## Azure AU Compliance Reference

When researching Azure services for Australian Government projects, refer to:

- [Azure AU Compliance](https://learn.microsoft.com/en-us/azure/compliance/offerings/offering-australia-irap) - IRAP and ISM alignment
- [Azure Regions (Australia)](https://azure.microsoft.com/en-au/explore/global-infrastructure/geographies/#australia) - Australia East, Australia Southeast, and Australia Central (Sovereign Cloud)
- [Azure Security Benchmark](https://learn.microsoft.com/security/benchmark/azure/) - ASD-aligned security controls

---

## Command

```bash
/ninjarchi.azure-research Find Azure services for <requirement>
```

Output: `projects/<id>/NRC-<id>-AZRE-v1.0.md`

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

