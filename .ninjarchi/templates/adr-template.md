# Architecture Decision Record: [DECISION_TITLE]

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.adr`
> **Frameworks**: AGA | TOGAF | SABSA | Gartner TCO

## Document Control

| Field | Value |
|-------|-------|
| **ADR ID** | NRC-[PROJECT_ID]-ADR-[DECISION_TITLE]-v[VERSION] |
| **Status** | [Proposed / Accepted / Deprecated / Superseded] |
| **Date** | [DATE] |
| **Author** | NinjArchi AI (Principal Enterprise Architect) |
| **Consulted** | [List of SMEs/Stakeholders] |
| **Approver(s)** | [e.g., Chief Architect / Architecture Review Board] |

---

## 1. Executive Summary & Risk Appetite
**Decision**: We will **[Adopt / Deprecate / Maintain]** **[Technology/Pattern/Standard]**.
**Organisational Risk Appetite**: [e.g., Conservative – prefer proven AGA platforms / Averse – zero tolerance for data sovereignty risk / Open – prioritize innovation speed]

[Brief 2-3 sentence executive justification highlighting the primary SABSA/Financial driver.]

## 2. Context & Forces
[Provide a deep analysis of the business and technical forces driving this decision. Why must this be decided now? What is the core conflict and linked business capability?]

## 3. Weighted Options Analysis Matrix

| Criteria (Weight %) | Option 1: [Chosen] | Option 2: [Alternative] | Option 3: [Status Quo] |
|---------------------|--------------------|-------------------------|------------------------|
| **Cost / TCO** (X%) | [Score 1-5] | [Score 1-5] | [Score 1-5] |
| **Security & ISM** (X%) | [Score 1-5] | [Score 1-5] | [Score 1-5] |
| **Complexity** (X%) | [Score 1-5] | [Score 1-5] | [Score 1-5] |
| **AGA/DTA Fit** (X%) | [Score 1-5] | [Score 1-5] | [Score 1-5] |
| **Strategic Fit** (X%) | [Score 1-5] | [Score 1-5] | [Score 1-5] |
| **Total Score** | **[Total]** | **[Total]** | **[Total]** |

## 4. The Decision & Justification
**We chose Option 1 because:**
[Provide a bulletproof justification. Cross-reference exact TOGAF principles (e.g., Buy before Build) and SABSA attributes (e.g., Confidentiality, Availability).]

## 5. AGA, ISM & Regulatory Alignment
- **AGA / Digital Marketplace**: [Reuse mandates and common platform alignment]
- **ISM / PSPF (PROTECTED)**: [Cryptography, sovereignty, access control implications]
- **Sovereignty & Resilience**: [HCF certified provider status, data egress risks]

## 6. TCO & Financial Implications
| Cost Category | Year 1 Impact | Year 2-3 Impact | Total TCO Impact | Notes |
|---------------|---------------|-----------------|------------------|-------|
| **CapEx** | $[X] | $[X] | $[X] | [e.g., +25% premium avoided by reuse] |
| **OpEx** | $[X] | $[X] | $[X] | [Licensing, SaaS fees, managed service] |
| **Risk/Exit** | - | - | $[X] | [Quantified exit cost / vendor lock-in] |

## 7. Consequences & Technical Debt Register

### 7.1 Positive Impacts
- [Benefit 1: e.g., Aligns perfectly with DTA Service Standard v2.0]
- [Benefit 2: e.g., Mitigates $1.2M Notifiable Data Breach risk]

### 7.2 Technical Debt Register
| Debt Item | "Debt Interest" Estimate | Mitigation Timeline | Owner |
|-----------|--------------------------|---------------------|-------|
| [Debt Description] | [e.g., +12% annual OpEx penalty if unmitigated] | [Target Phase/Sprint] | [Owner] |

## 8. Governance & Next Steps
- **Review Date**: [When should this ADR be re-evaluated?]
- **Escalation Path**: [e.g., Direct to Gateway Review / ARB Submission]

---

## Appendix: Evidence Traceability & Assumptions
- **Driven by Requirement**: [Link to REQ artifact]
- **Mitigates Risk**: [Link to RISK artifact]
- **Aligns to Strategy/SBC**: [Link to SBC artifact]
- **Key Assumption 1**: [Assumption that, if invalidated, voids this ADR]
