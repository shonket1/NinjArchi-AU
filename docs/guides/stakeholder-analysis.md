# Stakeholder Analysis Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.stakeholders` maps stakeholders to drivers, goals, outcomes, and engagement plans—forming the backbone for requirements, risks, and communications.

---

## Stakeholder Canvas

| Field | Description | Example |
|-------|-------------|---------|
| Role / Name | Individual or group | “Chief Finance Officer (CFO)” |
| Power / Interest | High / Medium / Low | “High power / High interest” |
| Drivers | Strategic, Operational, Financial, Compliance, Risk, Personal, Customer | “Financial – reduce run costs; Risk – avoid outages” |
| Goals | SMART statement derived from drivers | “Cut hosting costs by 30% within 12 months” |
| Outcomes | Measurable evidence that goal achieved | “Monthly FinOps report shows $1.8m annual saving” |
| Engagement | Communication cadence & format | “Weekly steering meeting, finance dashboard” |

NinjArchi produces this structure automatically; use it during workshops to confirm accuracy.

---

## Command

```bash
/ninjarchi.stakeholders Analyse stakeholders for <project>
```

Output: `projects/<id>/NRC-<id>-STKE-v1.0.md`

---

## Workflow Integration

| Follow-up | Reason |
|-----------|--------|
| `/ninjarchi.requirements` | Each requirement traces back to stakeholder goals |
| `/ninjarchi.risk` | Stakeholder concerns become risk owners and drivers |
| `/ninjarchi.sbc` | Benefits and investment rationale align with goals |
| `/ninjarchi.story` | Story chapters reference stakeholder outcomes |

---

## Engagement Checklist

- High power & high interest stakeholders receive frequent, detailed updates.
- Conflicts between stakeholders are documented with resolution actions.
- Change readiness level recorded (advocate, neutral, resistant).
- Communication plan covers weekly, monthly, and gate-specific touchpoints.
- Ensure australia.gov.au accessibility and language considerations for citizen stakeholders.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

