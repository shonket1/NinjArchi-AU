# Australian Cloud Marketplace Clarification Questions Playbook

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`/ninjarchi.gcloud-clarify` (adapted for Australia) analyzes Cloud Marketplace service gaps and generates supplier clarification questions for procurement.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Requirements (`NRC-<id>-REQ-v1.0.md`) | What the service must deliver |
| Cloud search results | Services being evaluated from BuyICT |
| Architecture principles | Sovereign cloud and governance standards to verify |
| Security requirements | ACSC Essential Eight, ISM requirements |

---

## Command

```bash
/ninjarchi.gcloud-clarify Generate clarification questions for <service>
```

Output: `projects/<id>/NRC-<id>-CLDC-v1.0.md`

---

## Clarification Document Structure

| Section | Contents |
|---------|----------|
| Service Summary | BuyICT service being evaluated |
| Requirements Mapping | How service maps to requirements |
| Gap Analysis | Requirements not clearly addressed by supplier |
| Clarification Questions | Specific questions for supplier |
| Evaluation Impact | How answers affect value-for-money scoring |

---

## Question Categories

| Category | Purpose | Examples |
|----------|---------|----------|
| Functional | Feature capabilities | "Does the service support X?" |
| Technical | Architecture and integration | "What APIs are available?" |
| Security | ISM compliance and IRAP | "What IRAP level is the PaaS layer?" |
| Commercial | Pricing and AUD terms | "Is the price fixed in AUD?" |
| Support | Service levels and SLAs | "What support hours are in AEST?" |
| Data | Data sovereignty | "Is all data stored in Australia?" |

---

## Gap Types

| Gap Type | Description | Question Focus |
|----------|-------------|----------------|
| Missing | Requirement not mentioned | Does service support it? |
| Unclear | Vague description | Can supplier clarify? |
| Partial | Some but not all features | What's included/excluded? |
| Conflicting | Service description contradicts | Which is correct? |

---

## One-Page Workflow

| Phase | Key Activities | NinjArchi Commands |
|-------|----------------|-----------------|
| Requirements | Define what's needed | `/ninjarchi.requirements` |
| Search | Find candidate services | `/ninjarchi.gcloud-search` |
| Analysis | Generate clarification questions | `/ninjarchi.gcloud-clarify` |
| Clarification | Send questions to suppliers | Manual via BuyICT |
| Evaluation | Score services with answers | `/ninjarchi.evaluate` |

---

## Review Checklist

- Questions reference specific requirements (e.g., NFR-SEC-001).
- Questions are specific and answerable by supplier.
- Security questions cover required ISM controls.
- Data residency (Sovereign Cloud) questions asked if relevant.
- Pricing questions clarify AUD fixed pricing.
- SLA questions align with availability requirements.
- Integration questions cover required Australian Government APIs.

---

## BuyICT Clarification Process

| Step | Description |
|------|-------------|
| 1 | Identify services via Cloud Marketplace search |
| 2 | Generate clarification questions |
| 3 | Submit via BuyICT portal messaging |
| 4 | Supplier responds (per marketplace SLAs) |
| 5 | Evaluate responses against value-for-money criteria |

---

## Key Principles

1. **Requirement Traceability**: Every question links to a requirement.
2. **Specificity**: Avoid vague questions that get vague answers.
3. **Fairness**: Ask same questions to all shortlisted suppliers.
4. **Completeness**: Cover all unclear areas before scoring.
5. **Documentation**: Record questions and answers for probity.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

