# Australian Government Digital Service Standard Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.dss` (adapted for Australia) assembles evidence for the 13-point **DTA Digital Service Standard**, flagging gaps and recommended actions for Australian Government projects.

---

## Command

```bash
/ninjarchi.dss Assess Digital Service Standard compliance for <project>
```

Output: `projects/<id>/NRC-<id>-SA-v1.0.md`.

---

## Evidence Matrix (Digital Service Standard)

| Point | Theme | Typical Evidence | Linked Commands |
|-------|-------|------------------|-----------------|
| 1 | Understand user needs | Stakeholder analysis, user research artifacts | `/ninjarchi.stakeholders`, `/ninjarchi.requirements` |
| 2 | Have a multidisciplinary team | RACI, skills matrix, DDaT alignment | `/ninjarchi.stakeholders`, `/ninjarchi.operationalize` |
| 3 | Agile and user-centred process | Product backlog, sprint plans, research notes | `/ninjarchi.backlog`, `/ninjarchi.story` |
| 4 | Understand tools and systems | Architecture diagrams, technology research | `/ninjarchi.diagram`, `/ninjarchi.research` |
| 5 | Make it secure | Essential Eight maturity, ISM alignment | `/ninjarchi.au-essential8`, `/ninjarchi.risk` |
| 6 | Consistent and responsive | DTA Design System usage, accessibility tests | `/ninjarchi.requirements`, design reviews |
| 7 | Use open standards and common platforms | myGovID integration, data.gov.au usage | `/ninjarchi.diagram`, `/ninjarchi.datascout` |
| 8 | Make source code open | GitHub/GitLab links, OSS usage policy | `/ninjarchi.research`, `/ninjarchi.devops` |
| 9 | Make it accessible | WCAG 2.1 compliance, accessibility statement | `/ninjarchi.requirements`, `/ninjarchi.au-dta` |
| 10 | Test the service | UAT results, performance testing, security testing | `/ninjarchi.operationalize`, `/ninjarchi.au-essential8` |
| 11 | Measure performance | KPI definitions, dashboard screenshots | `/ninjarchi.story`, `/ninjarchi.servicenow` |
| 12 | Don't forget the non-digital | Assisted digital plans, support channels | `/ninjarchi.operationalize`, `/ninjarchi.stakeholders` |
| 13 | Encourage usage | Communications plan, myGov integration | `/ninjarchi.plan`, `/ninjarchi.story` |

---

## Readiness Checklist

- [ ] Evidence attached for each of the 13 points.
- [ ] Gaps logged in backlog with assigned owners and due dates.
- [ ] myGov / myGovID integration verified (if citizen-facing).
- [ ] IRAP assessment status confirmed for cloud components.
- [ ] DTA Gate assessment preparation report shared with SRO and Service Owner.

---

## Cadence

| Stage | Frequency | Focus |
|-------|-----------|-------|
| Discovery | Once | Baseline alignment, identify high-level blockers |
| Alpha | Before Gate | Deep dive into user needs and architecture |
| Beta | Quarterly | Track implementation and accessibility |
| Live | Semi-annual | Ensure continued adherence and performance |

---

## Useful Links

- Official guidance: [DTA Digital Service Standard](https://www.dta.gov.au/help-and-advice/about-digital-service-standard)
- Parent strategy: [Policy on the responsible use of AI in government](https://www.dta.gov.au/help-and-advice/technology-and-data/artificial-intelligence/policy-responsible-use-ai-government)
- Align results with `/ninjarchi.plan` gates and `/ninjarchi.story` retrospectives for governance history.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

