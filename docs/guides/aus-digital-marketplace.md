# Australian Digital Marketplace Playbook (BuyICT)

> **Guide Origin**: Official | **NinjArchi Version**: [VERSION]

`[DELETED: USE /ninjarchi.buyict]` (adapted for Australia) generates procurement documentation for the [BuyICT Digital Marketplace](https://buyict.gov.au). It aligns with the Commonwealth Procurement Rules (CPRs) and DTA sourcing requirements.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Requirements (`NRC-<id>-REQ-v1.0.md`) | What outcomes or capabilities are needed |
| Stakeholder drivers | Business context and value-for-money criteria |
| Budget constraints | Funding envelope and commercial model |
| Timeline | Required delivery dates and milestones |

---

## Command

```bash
[DELETED: USE /ninjarchi.buyict] Create marketplace procurement for <requirement>
```

Output: `projects/<id>/NRC-<id>-MKT-v1.0.md`

---

## Marketplace Documentation Structure

| Section | Contents |
|---------|----------|
| Opportunity Summary | Brief description for BuyICT / AusTender |
| Background | Agency context and current ecosystem |
| Problem Statement | What challenge needs an Australian Government solution |
| Outcomes Required | Specific, measurable benefits expected |
| Work Phases | Discovery, Alpha, Beta, Live (DTA Agile) |
| Essential Skills | Mandatory capabilities (e.g., NV1 cleared devs) |
| Nice-to-Have Skills | Desirable but not mandatory |
| Evaluation Criteria | Technical, Cultural, and Price weightings |
| Budget & Timeline | Funding constraints and FY alignment |
| Assessment Process | Stages: Shortlisting, Questions, Presentations |

---

## BuyICT Panel Categories

| Panel | Description | When to Use |
|-------|-------------|-------------|
| Cloud Services | IaaS, PaaS, and managed cloud (AWS, Azure, GCP via sovereign resellers) | Cloud hosting, compute, storage, managed databases |
| Software Licensing & SaaS | Commercial off-the-shelf software and SaaS subscriptions | Enterprise applications, productivity tools, specialist software |
| Hardware | Servers, networking, end-user devices, peripherals | On-premises infrastructure, edge computing, workplace devices |
| Telecommunications | WAN, internet, unified comms, mobile services | Network connectivity, voice, video conferencing |
| ICT Contractors | Specialist roles (e.g., Solution Architects, DevSecOps Engineers) | Resource augmentation, surge capacity, niche skills |

---

## Evaluation Criteria (CPRs Aligned)

| Criterion | Typical Weight | Focus |
|-----------|----------------|-------|
| Technical Approach | 30-40% | How they'll deliver against DSS |
| Team & Experience | 20-30% | APS context and relevant expertise |
| Cultural Fit | 10-20% | Alignment with Agency values |
| Value for Money | 20-30% | Total cost of ownership and quality |

---

## One-Page Workflow

| Phase | Key Activities | NinjArchi Commands |
|-------|----------------|-----------------|
| Discovery | Define requirements and outcomes | `/ninjarchi.requirements`, `/ninjarchi.stakeholders` |
| Preparation | Create BuyICT documentation | `[DELETED: USE /ninjarchi.buyict]` |
| Publication | Publish on BuyICT.gov.au | Manual |
| Evaluation | Score supplier proposals | `/ninjarchi.evaluate`, `/ninjarchi.score` |
| Award | Contract negotiation (CPRs) | Manual |

---

## Review Checklist

- Outcomes are specific and measurable (not vague).
- Essential skills are genuine requirements (e.g., AGSVA vetting).
- Evaluation criteria total 100% with clear value-for-money focus.
- Budget is realistic and aligns with FY spend controls.
- Timeline allows for DTA Gate assessments.
- No requirement that only one supplier can meet (fair competition).

---

## BuyICT Requirements

| Requirement | Description |
|-------------|-------------|
| SME Participation | Commonwealth target for 20% spend with SMEs |
| Indigenous Procurement | Compliance with IPP requirements |
| Sovereign Cloud | Preference for Australian-owned/hosted cloud |
| DTA Compliance | Adherence to Digital Service Standard |

---

## Key Principles

1. **Value for Money**: Not just lowest price, but best overall outcome.
2. **Encouraging Competition**: Accessible to SMEs and diverse suppliers.
3. **Transparency**: Clear criteria and feedback for suppliers.
4. **Agile Sourcing**: Support for iterative delivery phases.
5. **Ethics and Probity**: High standards of integrity in sourcing.

## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.

