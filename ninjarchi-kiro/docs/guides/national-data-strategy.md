# Australian Data Strategy — NinjArchi Reference Guide

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

This guide maps the [Australian Data Strategy](https://www.finance.gov.au/publications/strategy/australian-data-strategy) and the Australian Government's vision for a data-driven economy to NinjArchi commands and artefacts. It focuses on how data should be used, managed, and governed across public services.

---

## Three Key Themes

| # | Theme | Description | NinjArchi Commands |
|---|-------|-------------|-----------------|
| 1 | **Maximising Value** | Using data to drive innovation, improve services, and inform policy | `/ninjarchi.data-model`, `/ninjarchi.data-mesh-contract`, `/ninjarchi.backlog` |
| 2 | **Trust and Protection** | Maintaining public trust through security, privacy, and ethics | `/ninjarchi.pia`, `/ninjarchi.principles`, `/ninjarchi.au-ai-ethics` |
| 3 | **Enabling Data Use** | Building capability, standards, and infrastructure | `/ninjarchi.data-model`, `/ninjarchi.strategy`, `/ninjarchi.plan` |

---

## Four Pillars of Data Action

| Pillar | Focus | NinjArchi Evidence |
|--------|-------|-----------------|
| **Foundations** | Standards, metadata, quality, and interoperability | `/ninjarchi.data-model` (Data dictionary, metadata standards) |
| **Capability** | Data literacy and analytical skills | `/ninjarchi.stakeholders` (Data roles), `/ninjarchi.operationalize` |
| **Access** | Data sharing, open data, and discovery | `/ninjarchi.datascout`, `/ninjarchi.data-mesh-contract` (SLAs) |
| **Trust** | Privacy, security, and ethics | `/ninjarchi.pia`, `/ninjarchi.au-essential8`, `/ninjarchi.risk` |

---

## Mission-to-Artefact Crosswalk

This table shows which NinjArchi artefacts provide evidence for each NDS mission during assurance reviews.

| NDS Mission | Artefact | What It Evidences |
|-------------|----------|-------------------|
| Mission 1 (Value) | Data Model (`NRC-*-DATA`) | Structured data assets, quality metrics, governance roles |
| Mission 1 (Value) | Data Mesh Contract (`NRC-*-DMC`) | Federated data products with SLAs and quality guarantees |
| Mission 2 (Trust) | PIA (`NRC-*-PIA`) | Lawful basis, privacy risks, data subject rights |
| Mission 2 (Trust) | Architecture Principles (`NRC-000-PRIN`) | Data governance and ethical data use principles |
| Mission 3 (Government) | Strategy (`NRC-*-STGY`) | Data strategy aligned to organisational objectives |
| Mission 3 (Government) | Plan (`NRC-*-PLAN`) | Milestones for data capability improvements |
| Mission 4 (Security) | Secure Assessment (`NRC-*-SECD`) | Essential Eight assessment, data protection controls (S3, B3) |
| Mission 5 (International) | PIA (`NRC-*-PIA`) | Cross-border data transfer safeguards |

---

## NDS Pillar Checklist

Use this checklist when reviewing NinjArchi artefacts for NDS alignment.

### Data Foundations

- [ ] Data standards defined (naming, formats, reference data)
- [ ] Metadata captured for all entities (data dictionary/catalogue)
- [ ] Interoperability requirements documented (APIs, open standards)
- [ ] Data quality dimensions defined with measurable targets
- [ ] Data quality monitoring and remediation process in place

### Skills

- [ ] Data ownership roles assigned (Owner, Steward, Custodian)
- [ ] Data literacy requirements identified for key stakeholders
- [ ] Training plan for data governance processes

### Availability

- [ ] Data access controls defined (CRUD matrix)
- [ ] Data sharing agreements documented (internal/external)
- [ ] Data products defined with SLAs (if data mesh architecture)
- [ ] Open data obligations assessed

### Responsibility

- [ ] PIA completed for personal data processing
- [ ] Data ethics considerations documented
- [ ] Data governance accountability clear (RACI)
- [ ] Public trust and transparency measures in place
- [ ] Data retention and disposal policies defined

---

## data.gov.au and National Data Assets

Projects building Australian Government data platforms should leverage:

- **data.gov.au**: The central source for Australian Government open data.
- **National Data Asset (NDA)**: High-value datasets for cross-agency use.
- **DATA Act 2022**: Framework for safe and effective data sharing.

These considerations are captured in `/ninjarchi.datascout` (discovery) and `/ninjarchi.data-model` (governance).

---

## Relationship to Other Standards

| Standard | Relationship |
|----------|--------------|
| **ABS Data Quality Framework** | Operational tool for data foundation and quality |
| **DTA Digital Service Standard** | Digital delivery standards supporting data use (Point 10) |
| **Privacy Act 1988 (APPs)** | Legal framework for the Trust and Protection theme |
| **Essential Eight / ISM** | Technical security framework for data protection |
| **AI Assurance Framework** | Requirements for data used in AI systems |

---

## References

- [Australian Data Strategy](https://www.finance.gov.au/publications/strategy/australian-data-strategy)
- [Data Availability and Transparency (DATA) Act 2022](https://www.datacommissioner.gov.au/data-sharing/data-availability-and-transparency-act-2022)
- [ABS Data Quality Framework](https://www.abs.gov.au/methodology/data-quality-framework)
- [DTA Data Standards](https://www.dta.gov.au/help-and-advice/technology-and-data/data-standards)
- [data.gov.au](https://data.gov.au)
