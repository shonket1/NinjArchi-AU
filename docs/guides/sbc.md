# Strategic Business Case Playbook

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.sbc` creates a Strategic Business Case (SBC) using the **NSW Treasury Business Case Guidelines (TPG24-29)** and **Benefits Realisation Framework (TPG24-31)**.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Requirements (`NRC-<id>-REQ-v1.0.md`) | What the project must deliver |
| Stakeholder drivers | Business context and strategic alignment |
| Risk register | Key risks and assumptions |
| Architecture principles | Technology constraints and standards |

---

## Command

```bash
/ninjarchi.sbc Create SBC for <initiative>
```

Output: `projects/<id>/NRC-<id>-SBC-v1.0.md`

> **Auto-versioning**: Re-running this command when a document already exists automatically increments the version (minor for refreshed content, major for changed scope) instead of overwriting.

---

## SBC Structure (Commonwealth Business Case Model)

| Case | Contents |
|------|----------|
| **Strategic Case** | Why is change needed? Strategic fit, policy alignment, objectives |
| **Economic Case** | What delivers best value? Options analysis, cost-benefit, VfM |
| **Commercial Case** | How will it be procured? Procurement strategy, market engagement |
| **Financial Case** | Is it affordable? Funding, budget, financial implications |
| **Management Case** | How will it be delivered? Governance, timeline, assurance |

---

## Strategic Case Components

| Component | Contents |
|-----------|----------|
| Strategic Context | Policy drivers, strategic priorities |
| Case for Change | Current situation, problems, why change is needed |
| Investment Objectives | SMART objectives for the investment |
| Existing Arrangements | Current state and its limitations |
| Business Needs | What the organization requires |
| Scope | What's included/excluded |
| Benefits | Expected benefits and how measured |
| Risks | Key strategic risks |
| Constraints | Boundaries and limitations |
| Dependencies | Related projects and external factors |

---

## Economic Case - Options (TPG24-29 Mandated)

| Option Type | Description |
|-------------|-------------|
| **Option 0: Do Nothing** | Continue as-is (baseline) with escalating risk |
| **Option 1: Minimal Viable** | Non-build, SaaS, or Digital Marketplace reuse |
| **Option 2: Preferred Option** | Recommended approach with highest public value |
| **Option 3: Alternative Viable** | Feasible but non-preferred approach |

*Note: A separate Phase 1 Logic Model and a 7% real discount rate TCO must be calculated for each option.*

---

## Business Case Lifecycle

| Stage | Document | Purpose |
|-------|----------|---------|
| Pre-SOC | Strategic Assessment | Initial exploration |
| SOC | Strategic Outline Case | Strategic direction |
| **SBC** | Strategic Business Case | Preferred way forward |
| OBC | Outline Business Case | Detailed analysis |
| FBC | Full Business Case | Investment decision |

---

## One-Page Workflow

| Phase | Key Activities | NinjArchi Commands |
|-------|----------------|-----------------|
| Discovery | Define requirements and stakeholders | `/ninjarchi.requirements`, `/ninjarchi.stakeholders` |
| Risk | Identify and assess risks | `/ninjarchi.risk` |
| Business Case | Create SBC | `/ninjarchi.sbc` |
| Architecture | High-level design | `/ninjarchi.diagram`, `/ninjarchi.hld-review` |
| Procurement | Market engagement | `/ninjarchi.sow`, `/ninjarchi.gcloud-search` |

---

## Review Checklist (Tier 10 (Regulated Industry) Readiness)

- **Board Summary & Executive Dashboard** included at the top (DAF, DRF, Net Zero).
- **NinjArchi Ecosystem Traceability** explicitly links to `na.risk`, `na.hld-review`, and `na.au-essential8`.
- Strategic fit with government priorities (Net Zero, First Nations, Gender) is clear.
- At least 4 options considered with independent Phase 1 Logic Models.
- NPV calculations strictly use the **7% real discount rate**.
- Procurement route aligns with Digital Marketplace / DTA panels.

---

## NSW Treasury Approval & Risk Tiers (TPG24-29)

| Risk Tier | Estimated Cost | Governance Path |
|-----------|----------------|-----------------|
| **Tier 4** | < $5m | Agency / Departmental Approval |
| **Tier 3** | $5m - $25m | Department + Gateway Gate 1/2 |
| **Tier 2** | $25m - $100m | ERC + NSW Treasury (Fast-track eligible) |
| **Tier 1** | > $100m | ERC + NSW Treasury + INSW |

*Note: Digital projects >$10m require Digital Restart Fund (DRF) alignment and DAF gating.*

---

## Key Principles

1. **Evidence-Based**: All claims supported by data and analysis.
2. **Options Appraisal**: Genuinely consider alternatives.
3. **Benefits Focus**: Clear, measurable benefits with owners.
4. **Risk Awareness**: Honest about risks and uncertainties.
5. **Proportionate**: Detail appropriate to investment size.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

