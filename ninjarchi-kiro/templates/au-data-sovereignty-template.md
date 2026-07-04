> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.au-data-sovereignty`

# [PROJECT_ID] - Data Sovereignty Assessment

## 1. Executive Summary & Overall Sovereignty Rating

**Data Classification Assessed**: [e.g., PROTECTED / OFFICIAL: Sensitive]  
**Overall Sovereignty Rating**: **Strong** / **Moderate** / **Weak**  
**HCF Tier Recommendation**: **Strategic** / **Assured** / **Not Recommended**

**Key Findings**:
[2–4 sentence summary of the architecture’s sovereignty posture, highlighting any pseudo-sovereign risks.]

**Critical Issues**: [Number and brief description of blocking issues]

## 2. Data Residency & Flow Analysis

| Data Type / Classification | Storage Location          | Transit Path                  | Residency Status     | Notes |
|----------------------------|---------------------------|-------------------------------|----------------------|-------|
| [e.g., Primary Application Data] | ap-southeast-2 (Sydney)  | Within Australia             | Compliant            |       |
| [e.g., Backup / DR]        | ap-southeast-4 (Melbourne)| Within Australia             | Compliant            |       |
| [e.g., Logs / Metadata]    | [Location]               | [Path]                       | [Status]             |       |
| [e.g., Support / Admin Access] | [Location]            | [Path]                       | [Status]             |       |

**Summary of Data Residency**:
[Assessment of whether all data at rest and in transit remains within Australian borders.]

## 3. True Sovereignty vs Pseudo-Sovereignty Assessment

**Administrative Access Evaluation**:
[Assessment of who can access systems and data administratively — provider staff, foreign support teams, or foreign jurisdictions.]

**Pseudo-Sovereignty Risks Identified**:
[List any arrangements where data is stored in Australia but administrative control or access resides outside Australian jurisdiction.]

**True Sovereignty Verdict**:
[Clear statement on whether the solution delivers genuine sovereignty or represents a pseudo-sovereign arrangement.]

## 4. Hosting Certification Framework (HCF) Tiering

**Recommended HCF Tier**: **Strategic** / **Assured**

**Justification**:
[Explanation of why the solution meets (or fails to meet) the requirements for the recommended tier, particularly in relation to data classification and administrative control.]

**HCF Requirements Gap Analysis**:
| HCF Requirement              | Current State                  | Gap Identified                  | Remediation Required                     |
|------------------------------|--------------------------------|---------------------------------|------------------------------------------|
| Onshore Data Residency       | [Status]                       | [Gap]                           | [Action]                                 |
| Administrative Control       | [Status]                       | [Gap]                           | [Action]                                 |
| Personnel Clearance          | [Status]                       | [Gap]                           | [Action]                                 |
| Audit & Assurance            | [Status]                       | [Gap]                           | [Action]                                 |

## 5. CLOUD Act & Extraterritorial Access Risk

**Risk Assessment**:
[Evaluation of the risk that foreign governments (particularly under the US CLOUD Act) could compel access to data or systems.]

**Key Risk Factors**:
- Provider headquarters jurisdiction
- Administrative access model
- Contractual protections and transparency commitments
- Technical controls (e.g., customer-managed keys, sovereign cloud configurations)

**Recommended Mitigations**:
[List specific contractual, technical, or architectural mitigations to reduce extraterritorial access risk.]

**Residual Risk Level**: Low / Medium / High

## 6. Personnel Clearance & Support Model Assessment

**Support Model Evaluated**:
[Description of proposed support arrangements, including follow-the-sun models.]

**Clearance Requirements**:
| Support Function             | Required Clearance Level | Current / Proposed Model          | Gap / Risk                              | Remediation |
|------------------------------|--------------------------|-----------------------------------|-----------------------------------------|-------------|
| Level 1 / 2 Support          | NV1 / NV2                | [Details]                         | [Gap]                                   | [Action]    |
| Level 3 / Engineering        | NV2                        | [Details]                         | [Gap]                                   | [Action]    |
| On-call / After Hours        | NV1 / NV2                | [Details]                         | [Gap]                                   | [Action]    |

**Assessment**:
[Overall evaluation of whether the proposed support model meets sovereignty and clearance requirements.]

## 7. Prioritised Remediation Roadmap

| ID   | Gap / Risk                              | Recommended Remediation                          | Priority | Target Phase |
|------|-----------------------------------------|--------------------------------------------------|----------|--------------|
| S-01 | [Gap description]                       | [Specific action]                                | High     | Sprint X     |
| S-02 | [Gap description]                       | [Specific action]                                | Medium   | Sprint Y     |

## 8. Board / Governance Summary

**Summary for Accountable Authority**:
[Concise summary suitable for executive or board-level review, focusing on sovereignty posture, key risks, HCF tier recommendation, and required actions.]

**Recommended Position**:
[Suggested stance or decision for governance bodies regarding the current architecture’s sovereignty compliance.]

---

**Compliance Disclaimer**  
This document was generated by an AI architecture assistant as an internal assessment and gap analysis tool. It does not constitute certified legal or architectural advice. Australian data sovereignty requirements, the Hosting Certification Framework, and DTA guidelines evolve over time. All outputs must be reviewed and validated by a qualified human expert before being used to support any formal certification, procurement, or governance decision.

**AI-Generated Content Warning**  
AI systems can make mistakes or misinterpret sovereignty and regulatory requirements. Always verify current HCF tier requirements and DTA guidance with appropriate experts before proceeding.

---

> **Generated by**: NinjArchi Documentation Pipeline  
> **Region / Framework**: Australia (DTA Data Sovereignty / Hosting Certification Framework)  
> **Command**: `/ninjarchi.au-data-sovereignty`  
> **Document Version**: [VERSION]  
> **Assessment Type**: Internal Data Sovereignty & HCF Compliance Assessment
