# AusTender Market Engagement Playbook

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.austender-search` scans AusTender for historical market engagement data, determining viable procurement pathways and evaluating existing contracts.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Requirements (`NRC-<id>-REQ-v1.0.md`) | What outcomes or capabilities are needed |
| Stakeholder drivers | Business context and success criteria |
| Budget constraints | Funding envelope and commercial model |
| Timeline | Required delivery dates |

---

## Command

```bash
/ninjarchi.austender-search Search market engagement for <requirement>
```

Output: `projects/<id>/NRC-<id>-AUSTND-v1.0.md`

---

## AusTender Documentation Structure

| Section | Contents |
|---------|----------|
| Opportunity Summary | Brief description for AusTender search |
| Historical Precedents | Previous similar engagements |
| Contract Evaluation | Review of existing supplier performance |
| Procurement Pathway | Recommended purchasing vehicle (e.g. DTA panels) |
| Work Phases | Breakdown of work (discovery, alpha, beta, etc.) |
| Supplier Landscape | Active suppliers in the domain |

---

## Evaluation Criteria Mapping

| Criterion | Typical Weight | Focus |
|-----------|----------------|-------|
| Technical Approach | 35% | How they'll deliver outcomes |
| Team & Experience | 25% | Skills, CVs, relevant experience |
| Understanding | 20% | Grasp of problem and context |
| Price | 20% | Value for money (CPR alignment) |

---

## One-Page Workflow

| Phase | Key Activities | NinjArchi Commands |
|-------|----------------|-----------------|
| Discovery | Define requirements and outcomes | `/ninjarchi.requirements`, `/ninjarchi.stakeholders` |
| Preparation | Scan AusTender history | `/ninjarchi.austender-search` |
| Sourcing | Generate Statement of Work | `/ninjarchi.sow` |
| Evaluation | Score supplier proposals | `/ninjarchi.evaluate` |

---

## Review Checklist

- Historical AusTender data is actively referenced.
- Value for Money (VfM) is demonstrated through precedent.
- Recommended panels strictly align with Commonwealth Procurement Rules (CPRs).
- Assessment questions are tailored based on past supplier responses.

---

## Key Principles

1. **Outcomes Over Outputs**: Buy results, not activities.
2. **Fair Competition**: Requirements shouldn't favor one supplier.
3. **Clear Evaluation**: Suppliers must know how they'll be scored.
4. **Market Awareness**: Leverage AusTender data to inform expectations.
