# Architecture Decision Record (ADR) Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.adr` produces MADR v4.0-compatible architecture decision records backed by governance metadata and Australian Government escalation requirements.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Requirements & principles | Provide evaluation criteria and constraints |
| Risk register | Ensures mitigations or accepts residual risk |
| HLD/DLD references | Supplies context diagrams and interfaces |
| Compliance artefacts | Link to Digital Service Standard, Secure by Design, AI Assurance Framework evidence when impacted |

---

## Command

```bash
/ninjarchi.adr Document architectural decision for <topic>, compare options A/B/C
```

Output: `projects/<id>/decisions/NRC-<id>-ADR-001-v1.0.md` (uses multi-instance numbering) plus optional summary table appended to `decisions/index.md`.

> **Auto-versioning**: Creating a new ADR auto-increments the ADR number. Updating an existing ADR (e.g., "update ADR-001") auto-increments the version (minor for updated evidence, major for changed decision outcome) instead of overwriting.

---

## MADR Structure

| Section | Notes |
|---------|-------|
| Context & Problem Statement | State trigger, affected capabilities, and non-negotiables |
| Decision Drivers | Reference stakeholder goals, NFRs, and compliance mandates |
| Considered Options | Minimum of two options; include baseline / do-nothing |
| Pros & Cons | Map to decision drivers; cite evidence from research or pilots |
| Decision Outcome | Selected option, rationale, status (Proposed/Accepted/Rejected) |
| Consequences | Positive/negative impacts, follow-on tasks, re-evaluation date |
| Governance & Approvals | Record design authorities, CABs, risk owners, sign-off dates |

---

## Usage Pattern

1. Run `/ninjarchi.adr` immediately after new insights from `/ninjarchi.research`, `/ninjarchi.hld-review`, or vendor clarifications.
2. Attach document IDs from `/ninjarchi.traceability` so requirements coverage stays auditable.
3. Version ADRs in git; never overwrite history—open new ADRs when reversing prior choices.
4. Feed summaries into `/ninjarchi.story` so programme leadership tracks pivotal decisions.

---

## Review Checklist

- Decision ties directly to stakeholder drivers or requirements IDs.
- Risks and mitigations reference the risk register entry numbers.
- Compliance impacts call out required evidence (Digital Service Standard point, Secure by Design activity, ATRS field).
- Follow-on actions list named owners and due dates; backlog items reference `/ninjarchi.backlog`.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

