# Stakeholder Analysis Playbook

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.stakeholders` analyzes stakeholder drivers, goals, and measurable outcomes to establish project foundation.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Project brief | Initial context and objectives |
| Organization charts | Identify key stakeholders |
| Existing documentation | Current state understanding |
| Interview notes | Stakeholder perspectives |

---

## Command

```bash
/ninjarchi.stakeholders Analyze stakeholders for <project>
```

Output: `projects/<id>/NRC-<id>-STKE-v1.0.md`

---

## Stakeholder Analysis Structure

| Section | Contents |
|---------|----------|
| Stakeholder Catalog | List of all stakeholders with roles |
| Stakeholder Profiles | Detailed profile per stakeholder |
| Drivers & Concerns | What motivates and worries each group |
| Goals & Outcomes | What success looks like |
| Power/Interest Grid | Prioritization matrix |
| Communication Plan | Engagement approach per stakeholder |
| RACI Matrix | Responsibility assignment |

---

## Stakeholder Profile Format

| Field | Description |
|-------|-------------|
| Name/Role | Who they are |
| Organization | Where they sit |
| Interest | What they care about |
| Influence | Power to affect project |
| Drivers | What motivates them |
| Concerns | What worries them |
| Goals | What they want to achieve |
| Success Metrics | How they measure success |

---

## Power/Interest Grid

| | Low Interest | High Interest |
|---|--------------|---------------|
| **High Power** | Keep Satisfied | Manage Closely |
| **Low Power** | Monitor | Keep Informed |

---

## RACI Matrix

| Role | Description |
|------|-------------|
| **R**esponsible | Does the work |
| **A**ccountable | Ultimately answerable (one per task) |
| **C**onsulted | Input required before decision |
| **I**nformed | Notified after decision |

---

## One-Page Workflow

| Phase | Key Activities | NinjArchi Commands |
|-------|----------------|-----------------|
| Discovery | Identify and analyze stakeholders | `/ninjarchi.stakeholders` |
| Requirements | Capture requirements from stakeholders | `/ninjarchi.requirements` |
| Planning | Plan based on stakeholder needs | `/ninjarchi.sbc`, `/ninjarchi.plan` |
| Execution | Regular stakeholder engagement | Governance meetings |
| Closure | Validate outcomes with stakeholders | `/ninjarchi.story` |

---

## Review Checklist

- All relevant stakeholders identified.
- Each stakeholder has documented drivers and concerns.
- Goals are specific and measurable.
- Power/interest mapping completed.
- RACI matrix covers key decisions.
- Communication plan appropriate for each group.
- Conflicting interests identified and addressed.
- Executive sponsor clearly identified.

---

## Common Stakeholder Types

| Type | Typical Concerns |
|------|------------------|
| Executive Sponsor | Budget, timeline, business value |
| Product Owner | Features, user needs, prioritization |
| Technical Lead | Architecture, quality, feasibility |
| Operations | Supportability, reliability, handover |
| Security | Risk, compliance, data protection |
| Users | Usability, training, change impact |
| Finance | Cost, ROI, budget approval |

### Australian Government Digital Roles (GovS 005)

For Australian Government projects, also consider the mandatory digital governance roles defined by [GovS 005](https://www.gov.au/government/publications/government-functional-standard-govs-005-digital):

| Role | Typical Concerns |
|------|------------------|
| SRO (Senior Responsible Owner) | Accountability, spend control, outcomes |
| Service Owner | End-to-end service quality, user satisfaction |
| Product Manager | Feature prioritisation, user needs, policy alignment |
| Delivery Manager | Delivery cadence, risks, dependencies |
| CDDO | Spend control thresholds, cross-government standards |
| CDIO | Departmental digital strategy, technology oversight |
| DDaT Profession Lead | Capability framework, recruitment, career paths |

---

## Key Principles

1. **Early Engagement**: Identify stakeholders before requirements.
2. **Active Listening**: Understand concerns, not just stated needs.
3. **Balanced Representation**: Don't let loudest voice dominate.
4. **Clear Accountability**: One accountable person per decision.
5. **Continuous Engagement**: Stakeholder management is ongoing.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

