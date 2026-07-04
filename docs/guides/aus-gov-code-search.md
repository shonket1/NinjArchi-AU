# Australian Government Code and Open Source Search Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.gov-code-search` finds open source code and reusable components from **Australian Government repositories** (GitHub, GitLab) to support **Digital Service Standard Point 8**: *Make source code open*.

---

## Key Australian Government Repositories

- [DTA GitHub](https://github.com/DigitalTransformationAgency)
- [Services Australia GitHub](https://github.com/servicesaustralia)
- [ABS GitHub](https://github.com/absgovau)
- [National Library of Australia GitHub](https://github.com/nla)
- [NSW Government GitHub](https://github.com/nswgov)

---

## Search Focus

| Focus Area | Objective |
|------------|-----------|
| **DTA Design System** | Reusable UI components and patterns |
| **API Clients** | Wrappers for myGov, data.gov.au, and agency APIs |
| **Security Tooling** | Essential Eight compliance scripts and ISM audits |
| **Data Pipelines** | Reusable ETL for Australian Data Strategy alignment |

---

## Command

```bash
/ninjarchi.gov-code-search Find open source components for <requirement>
```

Output: `projects/<id>/NRC-<id>-CODE-v1.0.md`

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

