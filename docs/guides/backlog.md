# Product Backlog Quick Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

Generate a sprint-ready backlog from existing NinjArchi artefacts with `/ninjarchi.backlog`. The command converts requirements into groomed stories, groups them into sprints, and exports markdown, CSV, and JSON for tooling.

---

## Input Readiness

| Must Have | Why it matters |
|-----------|----------------|
| `NRC-<id>-REQ-v1.0.md` with BR/FR/NFR/INT/DR IDs | Feeds epics, stories, and non-functional tasks |
| Approved HLD/DLD | Ensures stories reference actual components |
| Stakeholder analysis | Provides personas for story wording |

*Strongly recommended*: risk register (for priority), business case (for value), traceability matrix (for gaps).

---

## Command Patterns

```bash
/ninjarchi.backlog                      # default: 8 sprints, 20 pts each
/ninjarchi.backlog VELOCITY=25 SPRINTS=12 FORMAT=all
/ninjarchi.backlog PRIORITY=risk        # other options: value, moscow, multi
```

Outputs land in `projects/<id>/NRC-<id>-BKLG-v1.0.*`.

---

## Backlog Workflow

| Stage | Action |
|-------|--------|
| 1. Gather inputs | Confirm artefacts above are up to date |
| 2. Run command | Choose velocity/sprint count that matches team capacity |
| 3. Review exports | Check epic grouping, dependencies, and MoSCoW tags |
| 4. Sprint slicing | Adjust sprint boundaries to respect change freeze / compliance windows |
| 5. Tool import | Use CSV/JSON for Jira, Azure DevOps, or Trello |

---

## Sprint Planning Checklist

- Stories tie back to requirement IDs in description.
- Acceptance criteria reflect regulatory constraints (WCAG, Privacy Act 1988 (APPs), security).
- Risks flagged as HIGH appear in Sprint 1–2 for mitigation.
- Each sprint finishes a vertical slice (discovery, build, test).
- Service management work (e.g., `/ninjarchi.servicenow`) placed before go-live.

---

## Useful References

- DTA Digital Service Standard on [Agile delivery](https://www.dta.gov.au/standard/agile-delivery) (estimation guidance).
- `/ninjarchi.traceability` to spot requirements without coverage before backlog generation.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

