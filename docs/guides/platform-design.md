# Platform Strategy Design Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.platform-design` designs multi-sided platforms using Platform Design Toolkit (PDT) methodology with 8 canvases for ecosystem analysis.

---

## Australian Government Context

When designing platforms for the Australian Government, align with:

1. **DTA Digital Service Standard**: 13 points covering user needs, security, and accessibility.
2. **Sovereign Cloud Policy**: Data residency and sovereignty requirements.
3. **Essential Eight**: Mandatory security maturity model from ACSC.
4. **ISM Alignment**: Detailed technical security controls for PROTECTED workloads.
5. **BuyICT / AusTender**: Compliant procurement routes for platform components.

Use `/ninjarchi.au-dta` and `/ninjarchi.au-essential8` to assemble evidence for platform assurance gates.

---

## Integration with NinjArchi Workflow

- `/ninjarchi.stakeholders` - Map platform entities (Supply, Demand, Support)
- `/ninjarchi.wardley` - Platform component evolution and ecosystem moats
- `/ninjarchi.data-mesh-contract` - Data product contracts for data platforms
- `/ninjarchi.diagram` - Platform architecture diagrams (C4 model)
- `/ninjarchi.backlog` - MVP features → user stories → sprints
- `/ninjarchi.au-dta` - DTA Digital Service Standard for platform services

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

