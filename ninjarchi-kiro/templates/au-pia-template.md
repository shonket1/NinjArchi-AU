> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.au-pia`

# [PROJECT_ID] - Australian Privacy Impact Assessment (PIA)

## 1. Executive Summary
[Provide a concise executive summary of the architecture’s privacy risk posture and overall compliance with the Australian Privacy Principles. Highlight the most significant gaps and the overall residual regulatory risk.]

## 2. PIA Verdict & Residual Risk Statement
**Overall Alignment**: [High / Moderate / Low] alignment with the Australian Privacy Principles.  
**Residual Legal/Regulatory Risk Level**: [Low / Moderate / High]  
**Justification**: [1–2 sentences explaining the verdict based on key controls and gaps identified.]

## 3. Data Lifecycle & PII Flow Analysis

| Lifecycle Stage       | Data Types Involved          | Systems / Components          | Controls Applied                  | Risks Identified                          | Evidence Location          |
|-----------------------|------------------------------|-------------------------------|-----------------------------------|-------------------------------------------|----------------------------|
| **Collection**        | [e.g., Standard PII, Sensitive] | [e.g., Web API, Mobile App]  | [e.g., Data Minimisation, Consent] | [e.g., Over-collection of identity docs] | [NRC-XXX-DATA-01]         |
| **Storage**           | [e.g., Standard PII]         | [e.g., Primary Database]     | [e.g., AES-256 at rest]           | [e.g., Unencrypted backups]               | [NRC-XXX-PLAT-02]         |
| **Processing**        | [e.g., Sensitive]            | [e.g., Analytics / AI Engine]| [e.g., Dynamic Masking]           | [e.g., Inference / re-identification risk]| [NRC-XXX-REQ-05]          |
| **Disclosure/Sharing**| [e.g., Standard PII]         | [e.g., 3rd Party / SaaS]     | [e.g., Mutual TLS, Contracts]     | [e.g., Offshore routing without safeguards]| [NRC-XXX-DATA-03]        |
| **Archiving/Destruction** | [e.g., Standard PII]     | [e.g., Cloud Storage]        | [e.g., Auto-delete policies]      | [e.g., Indefinite retention]              | [NRC-XXX-PLAT-04]         |

## 4. APP Compliance Deep Dive (13 APPs Assessed)

### APP 1–5: Openness, Anonymity & Collection
**Status**: ✅ / ⚠️ / ❌  
**Assessment**: [Evaluation of privacy by design, consent mechanisms, data minimisation, and collection practices. Challenge necessity of data collected.]  
**Key Gaps**: [List specific gaps]  
**Evidence Location**: [File references]  
**Residual Risk**: Low / Medium / High

### APP 6–9: Use, Disclosure & Cross-Border
**Status**: ✅ / ⚠️ / ❌  
**Assessment**: [Deep evaluation of APP 6 (Use or disclosure) and APP 8 (Cross-border disclosure). Assess data sovereignty, offshore SaaS access, and contractual safeguards.]  
**Key Gaps**: [List specific gaps, especially APP 8]  
**Evidence Location**: [File references]  
**Residual Risk**: Low / Medium / High

### APP 10–11: Quality & Security of Personal Information
**Status**: ✅ / ⚠️ / ❌  
**Assessment**: [Focus on APP 11 security controls — encryption, TLS 1.3, DLP, RBAC, access logging — to prevent Notifiable Data Breaches. Link to `na.ism` where relevant.]  
**Key Gaps**: [List specific gaps]  
**Evidence Location**: [File references]  
**Residual Risk**: Low / Medium / High

### APP 12–13: Access & Correction
**Status**: ✅ / ⚠️ / ❌  
**Assessment**: [Assess operational burden of APP 12 access requests. Are processes manual or automated? Evaluate correction mechanisms.]  
**Key Gaps**: [List specific gaps]  
**Evidence Location**: [File references]  
**Residual Risk**: Low / Medium / High

## 5. ADM Transparency & Automated Decision-Making (if applicable)
**Applicable?**: [Yes / No]  
**Assessment against Proposed Dec 2026 ADM Rules**:
- **Notice of ADM Use**: [How are individuals notified that automated decisions are being made?]
- **Explainability & Right to Explanation**: [Existence of explainability logs and API pathways for users to request explanations]
- **Human Review & Appeal**: [Pathways for human review and contesting automated decisions]
**Key Gaps**: [List gaps]  
**Evidence Location**: [File references]  
**Residual Risk**: Low / Medium / High

## 6. SABSA Business Impact Mapping

| Privacy Gap / Risk          | SABSA Layer          | Exposed Business Attribute       | Quantified Risk / Impact                     |
|-----------------------------|----------------------|----------------------------------|----------------------------------------------|
| [e.g., Offshore data access without safeguards] | Conceptual / Strategic | Regulatory Compliance, Brand Trust | OAIC fines, loss of government contracts, reputational damage |

## 7. Technical Debt Register with TCO Estimates

| Privacy Debt Item              | Operational Friction (OpEx Impact)      | Capital Expense (CapEx Impact) | Debt Classification |
|--------------------------------|-----------------------------------------|--------------------------------|---------------------|
| [e.g., Manual APP 12 access requests] | [+40 hours per request (Helpdesk)]     | $0 (deferred automation)       | Critical / High     |
| [e.g., Indefinite PII retention]       | High storage & breach exposure cost    | Future migration cost          | High                |

## 8. Prioritised Remediation Roadmap (POA&M)

| ID   | Finding / Gap                        | Recommended Architectural Remediation                  | Priority | Target Phase     |
|------|--------------------------------------|---------------------------------------------------------|----------|------------------|
| P-01 | [Gap description]                    | [Specific technical remediation step]                   | High     | Sprint 3         |
| P-02 | [Gap description]                    | [Specific technical remediation step]                   | Medium   | Sprint 4         |

## 9. Appendix: Evidence Traceability Matrix

| Claimed Privacy Control                  | Artifact / Evidence Reference                  | Status                  |
|------------------------------------------|------------------------------------------------|-------------------------|
| [e.g., PII encrypted at rest]            | [e.g., NRC-XXX-PLAT-v1.md Section 3.2]         | Verified / Assumption / Missing |
| [e.g., Cross-border transfer safeguards] | [e.g., NRC-XXX-DATA-03 + contract reference]   | Verified / Assumption / Missing |

---

**Compliance Disclaimer**  
This document was generated by an AI architecture assistant as an internal acceleration and gap analysis tool. It does not constitute certified legal, privacy, security, or architectural advice. The Australian Privacy Act 1988, OAIC Guidelines, and proposed ADM transparency rules evolve over time. All outputs must be reviewed and validated by a qualified human privacy expert or legal counsel before submission to governance boards, OAIC, or any regulatory body.

**AI-Generated Content Warning**  
AI systems can make mistakes or misinterpret regulatory nuances. Always double-check facts, risk assessments, and evidence references with appropriate subject matter experts.

---

> **Generated by**: NinjArchi Documentation Pipeline  
> **Region / Framework**: Australia (Privacy Act 1988 / OAIC APP Guidelines Oct 2025 / Proposed Dec 2026 ADM Rules)  
> **Command**: `/ninjarchi.au-pia`  
> **Document Version**: [VERSION]  
> **Assessment Type**: Internal Privacy Impact Assessment & APP Compliance Review
