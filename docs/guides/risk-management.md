# Risk Management Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.risk` builds an AS/NZS ISO 31000:2018 aligned risk register with scoring, treatment, and monitoring.

---

## Inputs & Timing

| Pre-requisite | Reason |
|---------------|--------|
| Stakeholder analysis | Provides owners and governance forums |
| Principles & requirements | Identify compliance and delivery risks |
| Business case / plan | Supplies cost, schedule, and dependency data |

Run after stakeholder analysis and before `/ninjarchi.sbc` so the business case incorporates risk-adjusted actions.

---

## Command

```bash
/ninjarchi.risk Create risk register for <project>
```

Output: `projects/<id>/NRC-<id>-RISK-v1.0.md` plus heatmap images.

---

## Register Layout

| Column | Description | Notes |
|--------|-------------|-------|
| Risk ID & Category | Strategic, Operational, Technical, Cyber Security, Compliance, Financial | Categories align with Commonwealth Risk Management Policy |
| Risk Event & Causes | Concise summary plus trigger | Use "Cause → Event → Effect" wording |
| Inherent Score | Likelihood × Consequence (1–5) before controls | Using the Australian Gov 5x5 Matrix |
| Treatment (4Ts) | Avoid / Mitigate (Reduce) / Transfer (Share) / Accept (Retain) | Include action owner, due date |
| Residual/Target Score | Post-mitigation rating | Must sit within risk appetite |
| Monitoring | Review cadence, indicators, linkage to backlog | Reference JIRA/ServiceNow ticket if applicable |

---

## Workflow

```text
1. Run /ninjarchi.risk
2. Review top 10 risks with delivery team
3. Assign actions (treat/transfer) and update backlog
4. Escalate risks breaching appetite to governance board
5. Re-run monthly or when major changes occur
```

---

## Heatmap Interpretation (Australian Gov Standard)

- **Extreme** → Immediate escalation to SRO/board; unacceptable risk.
- **High** → Senior management attention needed; proactive treatment required.
- **Medium** → Management responsibility must be specified; treat if cost-effective.
- **Low** → Manage by routine procedures; retain/accept.

---

## Linkages

- Optimism bias adjustments in `/ninjarchi.sbc`.
- Compliance actions in `/ninjarchi.au-essential8`, `/ninjarchi.au-privacy`, `/ninjarchi.ai-ethics`.
- Project plan contingencies via `/ninjarchi.plan`.
- Continuous monitoring in `/ninjarchi.analyze` and `/ninjarchi.story`.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

