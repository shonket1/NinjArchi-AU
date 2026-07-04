# Australian Government Reuse and Common Platforms Playbook

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

This guide focuses on **Digital Service Standard Point 7**: *Use open standards and common platforms* for Australian Government projects.

---

## Why Reuse?

- **Consistent Citizen Experience**: myGov and DTA standards provide a familiar interface.
- **Speed to Market**: Leverage existing, IRAP-assessed infrastructure.
- **Cost Efficiency**: Avoid building what already exists (Services Australia, DTA).
- **Interoperability**: Standardized APIs for cross-agency data sharing (DATA Act 2022).

---

## Common Australian Government Platforms

| Platform | Provider | Purpose | NinjArchi Command |
|----------|----------|---------|-----------------|
| **myGov** | Services Australia | Citizen portal and integration | `/ninjarchi.platform-design` |
| **myGovID** | ATO | Identity and authentication | `/ninjarchi.stakeholders` |
| **Notify** | DTA | SMS and email notifications | `/ninjarchi.story` |
| **Pay** | Services Australia | Payment processing | `/ninjarchi.finops` |
| **data.gov.au** | Finance | Open data publication | `/ninjarchi.datascout` |

---

## Reuse Checklist

- [ ] Evaluated existing Australian Government common components.
- [ ] Assessed data.gov.au for existing datasets.
- [ ] Checked DTA Cloud Marketplace for IRAP-assessed SaaS.
- [ ] Alignment with DTA Design System components.
- [ ] Justification documented for any custom-built "common" capability.

---

## Alignment

Use `/ninjarchi.au-dta` to assemble evidence for reuse (Point 7) and common platform integration.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

