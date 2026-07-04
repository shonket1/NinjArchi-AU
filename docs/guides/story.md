# Project Story Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.story` produces a narrative history of your project—ideal for gate packs, retrospectives, and knowledge transfer.

---

## Inputs

- Multiple NinjArchi artefacts committed (principles, stakeholders, requirements, plan, reviews, assessments).
- Git history or file timestamps available to build timelines.
- Optional: metrics dashboards or service performance data to embed.

---

## Command

```bash
/ninjarchi.story Generate project story for <project>
```

Output: `projects/<id>/NRC-<id>-STORY-v1.0.md`

> **Auto-versioning**: Re-running this command when a document already exists automatically increments the version (minor for refreshed content, major for changed scope) instead of overwriting.

---

## Story Structure

| Section | Content | Use it for |
|---------|---------|------------|
| Executive summary | Highlights, investment outcome, next steps | Board updates |
| Timeline | Gantt, flowchart, event log | Show pacing, critical path, blockers |
| Narrative chapters | Foundation → Business Case → Requirements → Research → Procurement → Design → Delivery → Compliance | Retrospectives, onboarding |
| Traceability | Stakeholder → Requirement → Work item → Test | Assurance evidence |
| Governance achievements | Digital Service Standard, Service Standard, Secure by Design, AI Assurance Framework | Compliance pack |
| Lessons learned & actions | What worked, what didn’t, forward plan | Continuous improvement |

---

## Review Checklist

- Key decisions and approvals captured (link to minutes or tickets).
- Quantitative metrics (velocity, defect rate, uptime) included where relevant.
- Lessons learned have actionable follow-ups with owners/dates.
- Artefact references resolve to committed files.
- Sensitive information redacted before sharing externally.

---

## When to Regenerate

| Moment | Rationale |
|--------|-----------|
| Gate reviews (Discovery→Alpha, etc.) | Summarise progress and evidence |
| Quarterly portfolio reporting | Provide consistent executive view |
| Project closure | Archive knowledge for future teams |
| Major change or reset | Document rationale and new direction |

Store the story alongside meeting packs and share with stakeholders for transparency.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

