# Australian Government AI Assurance Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.au-ai-ethics` (formerly referencing DSPF 936) provides AI Ethics and Assurance documentation for Australian Government systems. It aligns with the **Policy on the responsible use of AI in government** and **Australia's AI Ethics Principles**.

---

## Before You Run

| Artefact | Purpose |
|----------|---------|
| Requirements & architecture | Identify AI components, data flows, and human interaction |
| Risk register & security assessment | Seed ethical, safety, and bias risks |
| Data model & PIA | Map personal data and APP compliance |
| Governance roles | Confirm SRO, Agency AI Lead, and project lead |

---

## Command

```bash
/ninjarchi.au-ai-ethics Generate AI ethics and assurance for <AI system>
```

Output: `projects/<id>/NRC-<id>-AIA-v1.0.md`

---

## Assessment Structure

| Section | Focus | Key Evidence |
|---------|-------|--------------|
| Risk Classification | Likelihood × impact (aligned with Voluntary AI Safety Standard) | Score triggers approval path (SRO, Agency AI Lead, DTA) |
| Ethical Principles | Human-centricity, Privacy, Fairness, Transparency, Accountability | Actions and mitigations per Principle |
| Lifecycle Phases | Design → Monitoring (per Policy) | Evidence across planning, testing, deployment |
| Governance | Roles, accountability, and oversight | RACI, SRO approval, contestability mechanisms |
| Continuous Monitoring | Drift detection, performance metrics, and retraining | Links to incident response and operational runbooks |

---

## Review Playbook

1. Validate risk classification and approval route with agency governance.
2. Confirm human-in-the-loop controls and contestability/appeal paths.
3. Check bias and fairness mitigations include testing against protected groups.
4. Ensure supplier assurance (if using third-party/COTS AI) is documented.
5. Log required actions in backlog with assigned owners and dates.

---

## Update Cadence

| Trigger | Action |
|---------|--------|
| New AI capability or model retraining | Re-run `/ninjarchi.au-ai-ethics` and update evidence |
| Risk classification change | Notify Agency AI Lead; revisit approval pathway |
| Annual assurance review | Refresh assessment as per Policy requirement |

Store signed copies in the project's NinjArchi repository and agency records management system.
