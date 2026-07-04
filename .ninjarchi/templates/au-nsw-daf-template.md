# [PROJECT_ID] - NSW Digital Assurance Framework (DAF) Assessment
**Version**: [VERSION]
**Date**: [DATE]
**Target Gateway**: [TARGET_GATEWAY]

---
<!-- prompt: Utilize the repository architecture documents and the provided ETC/Funding inputs to complete this independent, risk-based DAF assurance assessment. -->

## 1. Executive Summary
[Provide an executive summary of the project's DAF risk profile and Gateway readiness. Explicitly state whether the project should proceed to the next gate.]

**Overall Gateway Readiness**: [GREEN - Ready / AMBER - Proceed with Caution / RED - Do Not Proceed]
**GCIDO / DARAG Escalation**: [Required / Not Required]

---

## 2. NinjArchi Traceability & Ecosystem Linkage
| Artefact | ID / Link | Conformance Status | Notes |
|----------|-----------|--------------------|-------|
| **SBC** | [Link to na.sbc] | [Aligned / Deviates] | [Verify ETC and DRF funding declarations match DAF inputs] |
| **HLD / DLD** | [Link to na.hld-review] | [Aligned / Deviates] | [Validates Technical and Sourcing complexity scores] |
| **Cyber / Risk** | [Link to na.cps-234] | [Aligned / Deviates] | [Validates Cyber Security complexity score] |
| **AI Ethics** | [Link to na.au-ai-ethics]| [Aligned / Deviates] | [Validates AI integration and Change complexity] |
| **Sovereignty**| [Link to na.au-data-sovereignty]| [Aligned / Deviates] | [Validates sovereign hosting and supply-chain risk] |

---

## 3. Overall DAF Risk Score & Tier Rationale
**Overall DAF Risk Score**: [XX/100]
**Final Tier Classification**: [Tier X]
**Rationale / Uplift Trigger**: *[e.g., AI/ADM flag or sovereignty uplift increases the final Tier by one level if score > 65]*

---

## 4. Project Registration & Tier Classification

### 4.1 Eligibility
**Estimated Total Cost (ETC)**: [ESTIMATED_TOTAL_COST]
**DRF Funded**: [IS_DRF_FUNDED]
**DAF Mandatory**: *(Yes, if >$5M or DRF funded or AI/ADM involved)*

### 4.2 Predicted Project Tier
<!-- prompt: Calculate the Tier (1 to 5) based on the inputs and the risk score calculated below. -->
| Project Value (ETC) | DAF Risk Tier | GCIDO Escalation Required |
|---------------------|---------------|---------------------------|
| `[ETC Value]` | **[Tier 1 to 5]** | `[Yes/No]` |

---

## 5. Quantitative Risk Profile (The 7 Criteria)

| Criteria | Weighting | Raw Score (0-5) | Weighted Score | Evidence & Rationale |
| :--- | :--- | :--- | :--- | :--- |
| **Change Complexity** | 25% | | | *E.g., Degree of business change, reliance on automated decision-making.* |
| **Technical Complexity** | 15% | | | *E.g., Use of Generative AI, complex system integrations.* |
| **Agency Capability** | 15% | | | *E.g., Availability of skilled SME resources for the stack.* |
| **Government Priority** | 15% | | | *E.g., Mandates, election commitments, critical needs.* |
| **Interface Complexity** | 10% | | | *E.g., External API dependencies, inter-agency integration.* |
| **Sourcing Complexity** | 10% | | | *E.g., Multiple suppliers, complex vendor SaaS management.* |
| **Cyber Security** | 10% | | | *E.g., Data classification (PII, DLM), impact of data loss.* |

**Calculated Weighted Risk Score**: `[Total Score out of 100]`

### 5.1 Sensitivity Analysis
*If key project parameters change, how does the Tier shift?*
- **Scenario A**: [e.g., If AI Risk is reclassified to High, Tech Complexity increases, moving project from Tier 3 to Tier 2.]

---

## 6. Gateway Readiness Audit ([TARGET_GATEWAY])
<!-- prompt: Assess the repository's current artifacts against the requirements for the user-specified [TARGET_GATEWAY] (e.g., Gate 1 to Gate 6). Identify what is missing. -->

**Target**: `[TARGET_GATEWAY]`

### Readiness Gap Analysis
*What artifacts or evidence must the project finalize before submitting to the DCS Expert Reviewer Panel?*
- [ ] **Gap 1**: 
- [ ] **Gap 2**: 
- [ ] **Gap 3**: 

---

## 7. DRF Funding Risk & TCO Uplift
- **DRF Eligibility Status**: [Does the architecture meet DRF Digital Experience Policy standards?]
- **DAF Compliance TCO Uplift**: [e.g., +$100k required for mandated independent cyber assurance before Gate 3, using 2026 panel pricing.]

---

## 8. Proposed Close-out Actions

| Risk Area | Proposed Mitigation Action | Owner | TCO Impact |
| :--- | :--- | :--- | :--- |
| *(e.g., Technical Complexity)* | *(e.g., Conduct a targeted Deep Dive Review on the GenAI integration points)* | Technical Architect | [Cost] |
| | | | |

---

## 9. Board / Accountable Authority Assurance Statement
**Recommended Risk Statement for Board / Steering Committee**:
> "Management asserts that the [Project Name] architecture and business case have been independently assessed against the NSW Digital Assurance Framework. The project has been classified as a Tier [1-5] risk and is assessed as [Ready / Not Ready] to proceed to [Target Gateway]."

**Sign-off**
| Role | Name | Signature | Date |
|------|------|-----------|------|
| Principal DAF Assessor | | | |
| Project Sponsor | | | |
