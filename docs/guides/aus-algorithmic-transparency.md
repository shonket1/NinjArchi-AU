# AI Transparency Statement Guide (Australia)

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.atrs` produces the **AI Transparency Statement** (aligned with the Australian Government *Policy on the responsible use of AI in government*) for algorithmic tools that influence decisions about people.

---

## Command

```bash
/ninjarchi.atrs Create AI Transparency Statement for <AI system>
```

Output: `projects/<id>/NRC-<id>-AITR-v1.0.md`.

---

## Record Template Highlights

| Section | Content | Source Artefacts |
|---------|---------|------------------|
| Organisation & contacts | Department/Agency, Senior Responsible Officer (SRO), contact email | Governance plan, project charter |
| Description & purpose | What the AI system does, why it exists, intended benefits | `/ninjarchi.story`, `/ninjarchi.sbc` |
| Decision impact | Human-in-the-loop oversight, automation level, appeal/contestability routes | `/ninjarchi.au-ai-ethics`, service runbooks |
| Data used | Sources, categories, retention, Australian Privacy Principle (APP) compliance | `/ninjarchi.data-model`, `/ninjarchi.au-privacy` |
| Risk & mitigation | Bias testing, fairness, security (Essential Eight), transparency measures | `/ninjarchi.au-ai-ethics`, `/ninjarchi.au-essential8`, risk register |
| Publication & review | URL (australia.gov.au or agency site), review cadence, change log | Project plan, communications plan |

---

## Publication Checklist

- [ ] Statement reviewed by Legal, Communications, and the AI Lead / SRO.
- [ ] Sensitive security details and Personal Identifiable Information (PII) removed.
- [ ] Contestability and appeal processes clearly signposted for impacted individuals.
- [ ] Review schedule established (aligned with the Policy on the responsible use of AI in government).
- [ ] Statement published on the agency's public website or relevant transparency portal.

---

## Alignment

Pair the Transparency Statement with `/ninjarchi.au-ai-ethics`, `/ninjarchi.au-privacy` (Privacy Impact Assessment), and `/ninjarchi.au-essential8` outputs to ensure a complete assurance posture for Australian Government AI deployments.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

