# AI Transparency Statement Playbook (Australia)

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.atrs` generates an **AI Transparency Statement** (aligned with the Australian Government *Policy on the responsible use of AI in government*) for algorithmic tools used in public services.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Requirements (`NRC-<id>-REQ-v1.0.md`) | System purpose and user impact |
| AI Ethics & Assurance (`/ninjarchi.au-ai-ethics`) | Australian AI Ethics Principles context |
| Data model (`/ninjarchi.data-model`) | Data sources and processing |
| Privacy Impact Assessment (`/ninjarchi.au-privacy`) | APP compliance and privacy context |

---

## Command

```bash
/ninjarchi.atrs Create AI Transparency Statement for <algorithmic tool>
```

Output: `projects/<id>/NRC-<id>-AITR-v1.0.md`

---

## Transparency Statement Structure

| Section | Contents |
|---------|----------|
| Organisation & Contacts | Department, SRO, contact information |
| Description & Purpose | Why the tool exists and what decisions it supports |
| Decision Impact | Human-in-the-loop oversight and contestability |
| Data Used | Input data, sources, personal data handling (APP compliance) |
| Risk Management | Identified risks (bias, safety) and mitigations |
| Impact Assessment | Who is affected and how (Community impact) |
| Performance Monitoring | How accuracy and fairness are measured |
| Publication & Review | URL, review cadence, change log |

---

## Transparency Tiers (Guidance)

| Tier | Description | Disclosure Level |
|------|-------------|------------------|
| Tier 1 | Low impact, simple algorithms | Basic transparency disclosure |
| Tier 2 | Moderate impact, ML-based | Standard transparency record |
| Tier 3 | High impact, complex AI | Comprehensive Transparency Statement |

---

## One-Page Workflow

| Phase | Key Activities | NinjArchi Commands |
|-------|----------------|-----------------|
| Discovery | Define algorithmic tool and impact | `/ninjarchi.requirements`, `/ninjarchi.stakeholders` |
| Assessment | Assess AI ethics and privacy | `/ninjarchi.au-ai-ethics`, `/ninjarchi.au-privacy` |
| Transparency | Create Transparency Statement | `/ninjarchi.atrs` |
| Publication | Publish to agency website or australia.gov.au | Manual process |
| Review | Regular review and updates | Annual cycle (Policy requirement) |

---

## Review Checklist

- Tool purpose and scope clearly described in plain English.
- Technical description accessible to non-technical readers.
- All data sources identified with personal data flagged.
- Human-in-the-loop oversight mechanisms documented.
- Risk mitigations (Essential Eight, Bias testing) in place.
- Contestability and appeal processes clearly signposted.
- Performance metrics defined for ongoing monitoring.
- Contact information current and accessible.

---

## Publication Requirements

| Requirement | Description |
|-------------|-------------|
| Format | Clear, accessible, and structured format |
| Location | Published on agency public website or transparency portal |
| Review Cycle | Annual review minimum (per Policy) |
| Updates | Material changes require statement update |

---

## Key Principles (Australia)

1. **Plain Language**: Statements must be understandable by the public.
2. **Proactive Disclosure**: Publish to build public trust.
3. **Living Document**: Update when the system or its impact changes.
4. **Accountability**: Clearly identify the Senior Responsible Officer.
5. **Accessibility**: Information available to all affected individuals.
