# AWS Technology Research Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.aws-research` (adapted for Australia) explores AWS cloud services and generates architectural research artifacts aligned with Australian Government requirements (IRAP, ISM).

---

## AWS AU Compliance Reference

When researching AWS services for Australian Government projects, refer to:

- [AWS AU Compliance](https://aws.amazon.com/compliance/australia-compliance/) - IRAP and ISM alignment
- [AWS Regions (Australia)](https://aws.amazon.com/about-aws/global-infrastructure/regions_az/#Asia_Pacific) - Asia Pacific (Sydney) and Asia Pacific (Melbourne)
- [AWS Well-Architected Framework](https://aws.amazon.com/architecture/well-architected/) - ASD-aligned design guidance

---

## Command

```bash
/ninjarchi.aws-research Find AWS services for <requirement>
```

Output: `projects/<id>/NRC-<id>-AWSR-v1.0.md`

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

