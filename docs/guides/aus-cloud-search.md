# Australian Cloud Marketplace Search Playbook

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.gcloud-search` (adapted for Australia) finds cloud services on the [BuyICT Cloud Marketplace](https://buyict.gov.au/buy/cloud) with live search and comparison capabilities.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Requirements (`NRC-<id>-REQ-v1.0.md`) | What cloud capabilities are needed |
| Architecture principles | Sovereign cloud and hosting standards |
| Budget constraints | Pricing parameters and FY cycles |

---

## Command

```bash
/ninjarchi.gcloud-search Find cloud services for <requirement>
```

Output: `projects/<id>/NRC-<id>-CLD-v1.0.md`

---

## Search Results Structure

| Section | Contents |
|---------|----------|
| Search Parameters | Keywords, categories, filters used |
| Service Summary | Overview of matching BuyICT services |
| Service Comparison | Side-by-side comparison table |
| Pricing Analysis | Cost comparison in AUD |
| Compliance Summary | IRAP status, ISM alignment, and security ratings |
| Recommendation | Shortlist for further evaluation |

---

## Cloud Marketplace Categories

| Category | Description | Examples |
|----------|-------------|----------|
| Infrastructure | IaaS services | AWS (Sydney), Azure (AU East) |
| Platform | PaaS services | Managed DBs, AI services |
| Software | SaaS applications | Office 365, Salesforce |
| Support | Cloud professional services | Migration, Managed Services |

---

## Key Filters (Australian context)

| Filter | Purpose |
|--------|---------|
| Service Category | Narrow by IaaS/PaaS/SaaS |
| SME Status | Preference for Australian SMEs |
| AGSVA Vetting | Suppliers with PV/NV cleared staff |
| Data Residency | Australian-based data centres (Sovereign Cloud) |
| Certifications | IRAP assessed, Essential Eight compliant |

---

## One-Page Workflow

| Phase | Key Activities | NinjArchi Commands |
|-------|----------------|-----------------|
| Requirements | Define what's needed | `/ninjarchi.requirements` |
| Search | Find matching services | `/ninjarchi.gcloud-search` |
| Shortlist | Compare and select candidates | Manual review |
| Clarify | Ask suppliers questions | `/ninjarchi.gcloud-clarify` |
| Evaluate | Score and select (CPRs) | `/ninjarchi.evaluate` |

---

## Review Checklist

- Search keywords match Australian Government terminology.
- Multiple service categories explored on BuyICT.
- Australian SME suppliers included in search.
- IRAP and security certifications filtered appropriately.
- Sovereign cloud / Data residency requirements considered.
- Price ranges captured in AUD for comparison.
- At least 3 services shortlisted for evaluation.

---

## BuyICT Search Tips

| Tip | Description |
|-----|-------------|
| Keyword Variation | Try synonyms used in APS context |
| Category Browse | Browse Cloud Marketplace categories |
| SME Filter | Use filters to find local providers |
| Feature Filter | Use feature checkboxes to narrow |
| Price Sort | Sort by price to understand range |

---

## Key Principles

1. **Sovereignty**: Preference for Australian-hosted data.
2. **Value for Money**: Best overall outcome, not just lowest price.
3. **Requirement Focus**: Search based on needs, not familiar vendors.
4. **Document Everything**: Record search criteria for audit trail.
5. **Fair Comparison**: Use consistent criteria across services.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

