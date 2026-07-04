# Data Model Quick Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.data-model` transforms Data Requirements (DR-xxx) into an ERD, governance catalogue, and Privacy Act 1988 (APPs) compliance pack.

---

## Inputs Checklist

| Artefact | Purpose |
|----------|---------|
| `NRC-<id>-REQ-v1.0.md` with DR-xxx entries | Defines entities and attributes |
| Up-to-date stakeholders & risk register | Drives governance roles and retention risk |
| Latest architecture diagrams | Populate CRUD matrix and integrations |

---

## Command

```bash
/ninjarchi.data-model Create data model for <project name>
```

Output: `projects/<id>/NRC-<id>-DATA-v1.0.md`

---

## Deliverable Snapshot

| Section | Highlights | Next Action |
|---------|------------|-------------|
| Mermaid ERD | Normalised entity diagram ready for mermaid.live | Share with architects for validation |
| Entity catalogue | Attributes, data types, keys, derived fields | Flag unknown data types for modelling session |
| Privacy Act 1988 (APPs) pack | PII inventory, legal basis, retention, data subject rights | Review with DPO; schedule PIA if high risk |
| Governance matrix | Owner, steward, custodian, classification | Update RACI and onboarding materials |
| CRUD & integrations | Component ↔ entity access + upstream/downstream feeds | Align with API contracts and ETL plans |
| Data quality | KPIs, controls, monitoring cadence | Feed into ServiceNow service design |

---

## Compliance Focus

- **Identify PII** – mark direct/indirect PII in the catalogue.
- **Retention** – confirm duration against organisation policy.
- **Security** – ensure encryption/segmentation controls align with risk appetite.
- **Subject rights** – validate mechanism for access/erasure/export.

Use the output to enrich `/ninjarchi.au-privacy` (automatic when run afterwards).

---

## Review Tips

- Run the command whenever requirements change materially.
- Ask data stewards to sign off catalogue rows before build.
- Store diagrams alongside other architecture artefacts for audit trails.

---

## Related Commands

- `/ninjarchi.au-privacy` - Generate Data Protection Impact Assessment (auto-references data model)
- `/ninjarchi.data-mesh-contract` - Create federated data product contracts from entities (mesh architecture)
- `/ninjarchi.traceability` - Link entities to requirements and test cases

## Australian Government Data Policy

For Australian Government data projects, the data model provides evidence for the **Office of the National Data Commissioner (ONDC)** — particularly regarding the **DATA Scheme** (metadata standards, safe sharing) and **Availability** controls (data access, sharing agreements). The Data Quality Framework section aligns with the **Australian Government Data Quality Framework** (ensuring accuracy, consistency, and sovereign control).

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

