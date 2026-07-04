# Australian Government Technology Landscape Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.gov-landscape` maps the project against the **Australian Government digital ecosystem**, identifying touchpoints with central agencies (DTA, Finance, ASD) and common platforms (myGov, BuyICT).

---

## Ecosystem Map (Australian context)

| Entity | Role | Key Standards |
|--------|------|---------------|
| **DTA** | Digital strategy and assurance | Digital Service Standard, AI Policy |
| **Finance** | Procurement and Data Strategy | CPRs, data.gov.au, Australian Data Strategy |
| **ASD / ACSC** | Technical security standards | ISM, Essential Eight, IRAP |
| **OAIC** | Privacy and data protection | Privacy Act 1988, APPs |
| **Services Australia** | Service delivery and platforms | myGov, myGovID, myHealthRecord |
| **DISR** | Industry and AI standards | Australia's AI Ethics Principles |

---

## Strategic Touchpoints

- **myGov integration**: For all citizen-facing digital services.
- **BuyICT procurement**: Mandatory for ICT sourcing per CPRs.
- **Essential Eight**: Mandatory security baseline for all entities.
- **DTA Gate assessments**: Assurance lifecycle for high-budget/risk projects.

---

## Command

```bash
/ninjarchi.gov-landscape Map landscape for <project>
```

Output: `projects/<id>/NRC-<id>-LAND-v1.0.md`

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

