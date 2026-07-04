# Project Plan Playbook

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.plan` creates a DTA-aligned delivery plan with phases, gates, dependencies, and Mermaid timelines.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Stakeholder analysis & principles | Populate governance roles and success criteria |
| Risk register & business case | Feed gate actions and critical path |
| Requirements overview | Determines key activities across phases |

---

## Command

```bash
/ninjarchi.plan Create project plan for <initiative>
```

Output: `projects/<id>/NRC-<id>-PLAN-v1.0.md` plus Mermaid diagrams.

---

## Plan Structure

| Section | Contents |
|---------|----------|
| Timeline overview | Discovery → Alpha → Beta → Live with dates and milestones |
| Phase detail | Activities, deliverables, owners, entry/exit criteria |
| Gate checklist | Evidence required for DTA Discovery/Alpha/Beta/Live assessments |
| Dependency matrix | NinjArchi commands sequenced with predecessors |
| Risk & mitigation | Key timeline threats with contingency |

---

## One-Page Workflow

| Phase | Key Activities | NinjArchi Commands |
|-------|----------------|-----------------|
| Discovery | Stakeholders, problem framing, initial business case | `/ninjarchi.stakeholders`, `/ninjarchi.principles`, `/ninjarchi.sbc` |
| Alpha | Detailed requirements, architecture, procurement | `/ninjarchi.requirements`, `/ninjarchi.diagram`, `/ninjarchi.sow`, `/ninjarchi.hld-review` |
| Beta | Build, test, operational readiness | `/ninjarchi.dld-review`, `/ninjarchi.backlog`, `/ninjarchi.analyze`, `/ninjarchi.servicenow` |
| Live | Go-live, transition to BAU, continuous improvement | `/ninjarchi.story`, `/ninjarchi.traceability`, `/ninjarchi.analyze` (cadence) |

---

## Review Checklist

- Phases align to DTA guidance and organisational governance.
- Each gate lists approvers and evidence (business case, design review, PIA).
- Dependencies cover compliance artefacts (Digital Service Standard, AI Assurance Framework, Secure by Design).
- Buffer time included for procurement, assurance, and change freeze windows.
- Risks highlight delivery blockers (supplier delay, funding approval, staffing).

---

## Updating the Plan

- Refresh monthly and after major decisions; version documents in git.
- Share Mermaid Gantt to stakeholders via docs or static site.
- Feed changes into `/ninjarchi.story` to capture project history.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

